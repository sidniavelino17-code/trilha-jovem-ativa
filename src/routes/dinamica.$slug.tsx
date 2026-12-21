import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { Check, Users, Clock, Target, Package, ListOrdered, Lightbulb, Share2, LockKeyhole } from 'lucide-react';
import { useState } from 'react';
import { activities, categories, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { BackLink } from '@/components/app/shell';
import { useAccount } from '@/lib/account';
import { readMaterial } from '@/lib/access.functions';
import { supabase } from '@/integrations/supabase/client';
import { ActivityMaterialsAssistant } from '@/components/app/activity-materials-assistant';

export const Route = createFileRoute('/dinamica/$slug')({
  loader: ({ params }) => { const item = activities.find(a => a.id === params.slug); if (!item) throw notFound(); return item; },
  head: ({ loaderData }) => metadata(loaderData?.title ?? 'Dinâmica não encontrada', loaderData?.summary ?? 'Atividades para cultos de jovens.'),
  notFoundComponent: () => <div className="empty-state"><h1>Dinâmica não encontrada</h1><p>Esse endereço não está no nosso acervo.</p><Link to="/inicio" className="primary-button">Voltar ao início</Link></div>,
  errorComponent: () => <div className="empty-state"><h1>Não foi possível abrir a dinâmica</h1><p>Entre na sua conta e tente novamente.</p><Link to="/conta" className="primary-button">Acessar minha conta</Link><BackLink /></div>,
  component: Detail
});
function Detail() {
  const summary = Route.useLoaderData();
  const category = categories.find(c => c.id === summary.category);
  const { user, ready, allowed } = useAccount();
  const permitted = allowed(summary);
  const detail = useQuery({ queryKey: ['protected-material', summary.id, user?.id], enabled: ready && !!user && permitted, retry: false, queryFn: () => readMaterial({ data: { id: summary.id } }) });
  const activityOverride = useQuery({ queryKey: ['activity-overrides'], enabled: ready && !!user && permitted, queryFn: async () => { const { data, error } = await supabase.from('activity_overrides').select('activity_id,title,summary,people,duration,objective,materials,free,steps,tip'); if (error) return []; return data ?? []; }});
  const edit = activityOverride.data?.find(row => row.activity_id === summary.id);
  const item = detail.data ? { ...detail.data, ...(edit ? { title: edit.title, summary: edit.summary, people: edit.people, duration: edit.duration, objective: edit.objective, materials: edit.materials, free: edit.free, steps: edit.steps, tip: edit.tip } : {}) } : undefined;
  const { completed, toggle, ready: progressReady } = useProgress();
  const done = completed.includes(summary.id);
  const [shareMessage, setShareMessage] = useState('');
  async function share() { try { await navigator.clipboard.writeText(window.location.href); setShareMessage('Link copiado! Compartilhe com seu grupo.'); } catch { setShareMessage('Copie o endereço desta página para compartilhar.'); } }
  if (!ready) return <p className="admin-state">Verificando suas liberações...</p>;
  if (!user) return <div className="locked-material"><LockKeyhole size={30}/><h1>Acesse sua conta</h1><p>Entre para conferir quais dinâmicas foram liberadas para você.</p><Link to="/conta" className="primary-button">Entrar ou cadastrar</Link></div>;
  if (!permitted) return <div className="locked-material"><LockKeyhole size={30}/><h1>Dinâmica ainda não liberada</h1><p>O ADM precisa liberar este conteúdo para sua conta.</p><Link to="/inicio" className="secondary-button">Voltar ao início</Link></div>;
  if (detail.isLoading) return <p className="admin-state">Carregando dinâmica...</p>;
  if (detail.error || !item) return <div className="locked-material"><h1>Não foi possível confirmar sua liberação</h1><p>Tente novamente. O conteúdo permanece protegido.</p><button className="secondary-button" onClick={() => detail.refetch()}>Tentar novamente</button></div>;
  return <><BackLink category={summary.category}/><div className="detail-heading"><span className="category-pill">{category?.emoji} {category?.name}</span><h1>{item.title}</h1><p>{item.summary}</p><div className="detail-meta"><span><Users size={16} aria-hidden="true"/>{item.people}</span><span><Clock size={16} aria-hidden="true"/>{item.duration}</span></div></div>
    <section className="detail-section"><h2><Target size={19}/>Objetivo</h2><p>{item.objective}</p></section>
    <section className="detail-section"><h2><Package size={19}/>Materiais necessários</h2><p>{item.materials}</p><div className="free-option"><strong>🌱 Opção sem custo</strong><p>{item.free}</p></div></section>
    <section className="detail-section"><h2><ListOrdered size={19}/>Como realizar</h2><ol className="steps">{item.steps.map((step,index)=><li key={step}><span className="step-number">{index+1}</span><p>{step}</p></li>)}</ol></section>
    <section className="leader-tip"><h2><Lightbulb size={19}/>Dica para o líder</h2><p>{item.tip}</p></section>
    <ActivityMaterialsAssistant item={item} />
    <button className={`primary-button complete-button ${done?'is-complete':''}`} disabled={!progressReady} aria-pressed={done} onClick={()=>toggle(item.id)}><Check size={19}/>{done?'Concluída · desmarcar':'Marcar como concluída'}</button><p className="save-caption" role="status">{done?'Dinâmica concluída. Seu progresso foi atualizado.':'Depois de realizar, marque e acompanhe sua jornada.'}</p><button className="share-button" onClick={share}><Share2 size={16}/>Copiar link da dinâmica</button>{shareMessage&&<p className="save-caption" role="status">{shareMessage}</p>}</>;
}
