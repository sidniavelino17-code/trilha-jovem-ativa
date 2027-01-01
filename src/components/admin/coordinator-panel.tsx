import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { decideCoordinator, readCoordinators } from '@/lib/coordinator.functions';
import { type CoordinatorRow } from '@/lib/coordinator';

const labels={review:'Para avaliar',pending:'Pedidos',approved:'Liberados',revoked:'Recusados ou revogados',none:'Sem pedido',all:'Todos'};
export function CoordinatorPanel({adminId}:{adminId:string}){
  const client=useQueryClient();
  const [filter,choose]=useState<keyof typeof labels>('review');
  const [search,find]=useState('');
  const [message,say]=useState('');
  const [confirm,ask]=useState('');
  const [limit,more]=useState(12);
  const key=['admin-coordinators',adminId];
  const directory=useQuery({queryKey:key,queryFn:()=>readCoordinators(),refetchInterval:30000,refetchOnWindowFocus:'always',retry:1});
  const members=(directory.data??[]).filter(m=>m.id!==adminId);
  const pending=members.filter(m=>m.status==='pending').length;
  const unreviewed=members.filter(m=>m.status==='none').length;
  const approved=members.filter(m=>m.status==='approved').length;
  const matches=members.filter(m=>(filter==='all'||filter===m.status||(filter==='review'&&(m.status==='none'||m.status==='pending')))&&
    [m.email,m.name].join(' ').toLocaleLowerCase('pt-BR').includes(search.trim().toLocaleLowerCase('pt-BR')));
  const change=useMutation({
    mutationFn:({row,approve}:{row:CoordinatorRow;approve:boolean})=>decideCoordinator({data:{id:row.id,approve}}),
    onSuccess:async (status,{row})=>{
      ask('');
      say((status==='approved'?'Acesso liberado para ':row.status==='approved'?'Acesso retirado de ':'Acesso recusado para ')+row.email+'.');
      void client.invalidateQueries({queryKey:['coordinator-count',adminId]});
      await client.invalidateQueries({queryKey:key});
    },
    onError:()=>say('Não foi possível salvar. Atualize e tente novamente.'),
  });
  function decide(row:CoordinatorRow,approve:boolean){
    say('');
    change.mutate({row,approve});
  }
  return <section className="my-4 min-w-0 space-y-3 rounded-2xl border border-sky-400/40 bg-sky-500/10 p-4">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-lg font-bold">Coordenadores</h2>
      <button className="rounded-xl border px-3 py-2 text-sm" disabled={directory.isFetching} onClick={()=>void directory.refetch()}>Atualizar</button>
    </div>
    <p role="status" className="font-bold">{directory.isPending?'Buscando pedidos…':directory.isError?'Não foi possível consultar as solicitações.':unreviewed+' sem pedido · '+pending+' pedidos · '+approved+' liberados'}</p>
    <p className="text-sm">Coordenadores podem consultar respostas, brincadeiras, materiais e o assistente. Só o ADM gerencia acessos.</p>
    <details open={pending+unreviewed>0||undefined}>
      <summary className="cursor-pointer py-2 font-semibold">Gerenciar acessos</summary>
      <div className="grid min-w-0 gap-3">
        <select aria-label="Situação do coordenador" className="rounded-xl border bg-background p-3" value={filter} onChange={e=>{choose(e.target.value as keyof typeof labels);find('');more(12);ask('')}}>
          {Object.entries(labels).map(([id,label])=><option key={id} value={id}>{label}</option>)}
        </select>
        <input type="search" className="min-w-0 rounded-xl border bg-background p-3" aria-label="Buscar coordenador" placeholder="Nome ou e-mail" value={search} onChange={e=>{find(e.target.value);more(12)}}/>
        <p className="text-xs">Contas confirmadas aparecem aqui mesmo sem pedido. Recusar mantém o acesso normal ao aplicativo.</p>
        {directory.isSuccess&&!matches.length&&<p>Nenhuma conta nesta seleção.</p>}
        {matches.slice(0,limit).map(m=><article key={m.id} className="min-w-0 space-y-2 rounded-xl bg-background p-3 [overflow-wrap:anywhere]">
          <strong>{m.name||'Membro'}</strong><p>{m.email}</p><small>{labels[m.status]}</small>
          <div className="flex flex-wrap gap-2">
            {m.status!=='approved'&&<button disabled={change.isPending} className="rounded-xl bg-blue-600 px-4 py-3 font-bold text-white" onClick={()=>decide(m,true)}>Liberar</button>}
            {m.status!=='revoked'&&(confirm===m.id?<>
              <button className="rounded-xl border p-3" disabled={change.isPending} onClick={()=>decide(m,false)}>{m.status==='approved'?'Confirmar retirada':'Confirmar recusa'}</button>
              <button className="p-3" onClick={()=>ask('')}>Cancelar</button>
            </>:<button className="rounded-xl border p-3" onClick={()=>ask(m.id)}>{m.status==='approved'?'Retirar acesso':'Recusar'}</button>)}
          </div>
        </article>)}
        {matches.length>limit&&<button onClick={()=>more(limit+12)}>Mostrar mais</button>}
      </div>
    </details>
    {message&&<p role="status">{message}</p>}
  </section>;
}
