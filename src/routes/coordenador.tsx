import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Clock, Gamepad2, Sparkles, ShieldCheck, BookOpen } from 'lucide-react';
import { metadata } from '@/lib/catalog';
import { useAccount } from '@/lib/account';
import { requestCoordinator } from '@/lib/coordinator.functions';
import { questionBank, type QuizQuestion } from '@/lib/quiz-questions';
import { supabase } from '@/integrations/supabase/client';
import { packs } from '@/components/app/activity-materials-assistant';

export const Route=createFileRoute('/coordenador')({
  head:()=>metadata('Coordenador','Ferramentas para conduzir o encontro.'),
  component:Coordinator,
});

function Coordinator(){
  const {user,ready,admin,coordinatorStatus:status,checkingCoordinator,coordinatorError}=useAccount();
  const client=useQueryClient();
  const attempted=useRef('');
  const request=useMutation({
    mutationFn:(renew:boolean)=>requestCoordinator({data:{renew}}),
    onSuccess:()=>client.invalidateQueries({queryKey:['coordinator',user?.id]}),
  });
  useEffect(()=>{
    if(!ready||!user||admin||checkingCoordinator||coordinatorError||status!=='none'||attempted.current===user.id)return;
    attempted.current=user.id;
    request.mutate(false);
  },[ready,user,admin,status,checkingCoordinator,coordinatorError,request.mutate]);
  if(!ready||(!admin&&checkingCoordinator))return <p className="admin-state">Conferindo seu acesso…</p>;
  if(!user)return <Link to="/conta" className="primary-button">Entrar na conta</Link>;
  if(admin||(!coordinatorError&&status==='approved'))return <Resources key={user.id}/>;
  const failed=coordinatorError||request.isError;
  const revoked=status==='revoked';
  return <section className="mx-auto max-w-md space-y-4 rounded-3xl border border-sky-400/40 bg-sky-500/10 p-6 text-center">
    <Clock size={36} className="mx-auto text-sky-400"/>
    <h1 className="text-2xl font-bold">Coordenador</h1>
    <p role="status">{failed?'Não foi possível confirmar o pedido.':request.isPending?'Enviando solicitação…':revoked?'Seu acesso não está ativo. Você pode pedir uma nova avaliação.':status==='pending'?'Pedido enviado ao ADM. Você pode sair desta tela. A liberação ficará salva na sua conta até o ADM retirá-la.':'Enviando seu pedido ao ADM…'}</p>
    {failed?<button className="primary-button" onClick={()=>{attempted.current='';request.reset();void client.invalidateQueries({queryKey:['coordinator',user.id]})}}>Tentar novamente</button>:
      revoked?<button className="primary-button" disabled={request.isPending} onClick={()=>request.mutate(true)}>Solicitar novamente</button>:
      <button className="secondary-button" onClick={()=>void client.invalidateQueries({queryKey:['coordinator',user.id]})}>Verificar liberação</button>}
    <Link className="back-link" to="/inicio">Voltar ao início</Link>
  </section>;
}
const clean=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function Resources(){
  const [term,search]=useState('');
  const [cat,filter]=useState('');
  const [limit,more]=useState(15);
  const [material,find]=useState('');
  const custom=useQuery({
    queryKey:['coordinator-quiz'],
    retry:false,
    queryFn:async()=>{
      const {data,error}=await supabase.from('admin_quiz_questions').select('question,options,answer,category,difficulty,reference,explanation,reflection').eq('active',true);
      if(error)throw error;
      return data as unknown as QuizQuestion[];
    }
  });
  const bank=[...questionBank,...(custom.data??[])];
  const needle=clean(term.trim());
  const list=bank.filter(q=>(!cat||q.category===cat)&&clean([q.question,q.reference,...q.options].join(' ')).includes(needle));
  const field="w-full min-w-0 rounded-xl border bg-background p-3";
  return <div className="mx-auto max-w-3xl space-y-4 [overflow-wrap:anywhere]">
    <section className="space-y-2 rounded-3xl bg-gradient-to-br from-blue-700 to-blue-950 p-5 text-white">
      <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><ShieldCheck size={18}/> Acesso liberado</span>
      <h1 className="text-2xl font-black">Coordenador</h1>
      <div className="grid grid-cols-2 gap-2 pt-2 text-sm font-bold">
        <Link className="rounded-2xl bg-white/15 p-3" to="/brincadeiras"><Gamepad2/>Brincadeiras</Link>
        <Link className="rounded-2xl bg-white/15 p-3" to="/assistente-reuniao"><Sparkles/>Assistente de reunião</Link>
      </div>
    </section>
    <details className="space-y-3 rounded-2xl border p-4">
      <summary className="cursor-pointer font-bold"><BookOpen size={18} className="inline"/> Materiais reserva</summary>
      <input className={field} type="search" aria-label="Buscar material reserva" placeholder="Buscar material ou tema" value={material} onChange={e=>find(e.target.value)}/>
      {Object.values(packs).map(pack=>{
        const lines=pack.items.filter(item=>clean(pack.title+' '+item).includes(clean(material.trim())));
        return lines.length?<details key={pack.title} className="border-t py-2">
          <summary className="cursor-pointer font-semibold">{pack.title} · {lines.length}</summary>
          <p className="my-2 text-sm">{pack.description}</p>
          <ol className="list-decimal space-y-2 pl-5">{lines.map((x,i)=><li key={i}>{x}</li>)}</ol>
        </details>:null;
      })}
    </details>
    <h2 className="text-xl font-bold">Quiz com respostas · {list.length}</h2>
    <input className={field} type="search" placeholder="Buscar pergunta, alternativa ou referência" aria-label="Buscar pergunta" value={term} onChange={e=>{search(e.target.value);more(15)}}/>
    <select className={field} aria-label="Categoria do quiz" value={cat} onChange={e=>{filter(e.target.value);more(15)}}>
      <option value="">Todas as categorias</option>
      {Array.from(new Set(bank.map(q=>q.category))).map(c=><option key={c}>{c}</option>)}
    </select>
    {custom.isError&&<p className="text-sm">Exibindo o banco original. Não foi possível carregar perguntas extras.</p>}
    {!list.length&&<p>Nenhuma pergunta encontrada.</p>}
    {list.slice(0,limit).map((q,i)=><article key={q.question+i} className="space-y-3 rounded-2xl border bg-card p-4">
      <small>{q.category} · {q.difficulty}</small>
      <h3 className="font-bold">{i+1}. {q.question}</h3>
      {q.options.map((x,j)=><div key={j} className={j===q.answer?'rounded-xl bg-sky-500/15 p-3 font-bold':'px-3'}>{'ABCD'[j]}) {x}{j===q.answer?' ✓ Correta':''}</div>)}
      <p className="text-sm">{q.explanation}</p>
      {q.reference&&<strong>{q.reference}</strong>}
      {q.reflection&&<p>{q.reflection}</p>}
    </article>)}
    {list.length>limit&&<button className="primary-button" onClick={()=>more(limit+15)}>Mais perguntas</button>}
  </div>;
}
