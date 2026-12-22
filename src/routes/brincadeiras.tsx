import { createFileRoute, Link } from '@tanstack/react-router';
import { Search, ChevronRight, X, Sparkles, ArrowRight, Info } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { activities, categories, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { useAccount } from '@/lib/account';
import { ActivityCard, EmptyState, ProgressNote } from '@/components/app/shell';

export const Route = createFileRoute('/brincadeiras')({
  validateSearch: (search: Record<string, unknown>): { q?: string } => typeof search['q'] === 'string' && search['q'] ? { q: search['q'] } : {},
  head: () => metadata('Brincadeiras e dinâmicas', 'Explore as categorias de brincadeiras, dinâmicas e atividades para grupos de jovens.'),
  component: PlayActivities,
});

function PlayActivities() {
  const { q = '' } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { completed } = useProgress();
  const { user, ready, allowed } = useAccount();
  const meetingAssistantFlag = useQuery({ queryKey: ['feature-flag', 'meeting-assistant'], enabled: !!user, queryFn: async () => { const { data, error } = await supabase.from('app_feature_flags').select('enabled').eq('key', 'meeting_assistant').maybeSingle(); if (error) throw error; return data?.enabled === true; } });
  const overrides = useQuery({ queryKey: ['activity-overrides'], queryFn: async () => { const { data, error } = await supabase.from('activity_overrides').select('activity_id,title,summary,people,duration'); if (error) return []; return data ?? []; }});
  const mergedActivities = activities.map(item => { const edit = overrides.data?.find(row => row.activity_id === item.id); return edit ? { ...item, title: edit.title, summary: edit.summary, people: edit.people, duration: edit.duration } : item; });
  const normalizedQuery = q.trim().toLocaleLowerCase('pt-BR');
  const found = mergedActivities.filter(item => `${item.title} ${item.summary} ${categories.find(category => category.id === item.category)?.name ?? ''}`.toLocaleLowerCase('pt-BR').includes(normalizedQuery)).filter(item => !!user && allowed(item));
  function setQuery(value: string) {
    void navigate({ to: '.', search: value ? { q: value } : {}, replace: true, resetScroll: false });
  }

  return <>
    <div className="page-heading home-heading">
      <div className="flex flex-wrap items-center gap-2"><span className="eyebrow">ESCOLHA COMO SE CONECTAR</span>{meetingAssistantFlag.data === true && <Link to="/assistente-reuniao" className="inline-flex items-center gap-2 rounded-full border border-sky-300/40 bg-sky-300/10 px-3 py-2 text-[10px] font-black tracking-[.1em] text-sky-100 transition hover:bg-sky-300/20"><Sparkles size={13}/> ASSISTENTE DE REUNIÃO <ArrowRight size={13}/></Link>}</div>
      <h1>Brincadeiras</h1>
      <p>Encontre uma ideia para o próximo encontro.</p>
      <details className="simple-help-panel"><summary><Info size={15}/> Como usar esta área?</summary><p>Escolha uma categoria para ver as atividades. Abra uma dinâmica para conferir os materiais, as orientações e como conduzir a proposta. Use a busca se já tiver algo em mente.</p></details>
    </div>
    <div className="stats-grid">
      <div><strong>{activities.length}</strong><span>ATIVIDADES</span></div>
      <div><strong>{categories.length}</strong><span>CATEGORIAS</span></div>
      <Link to="/progresso"><strong>{completed.length}</strong><span>CONCLUÍDAS</span></Link>
    </div>
    <div className="search-field"><Search size={19} aria-hidden="true" /><input type="search" aria-label="Buscar brincadeira ou categoria" placeholder="Buscar brincadeira ou categoria..." value={q} onChange={e => setQuery(e.target.value)} />{q && <button aria-label="Limpar busca" onClick={() => setQuery('')}><X size={17} /></button>}</div>
    {q.trim() ? <section>{!ready ? <p className="admin-state">Verificando suas liberações...</p> : !user ? <div className="locked-material"><p>Entre na sua conta para pesquisar as atividades liberadas para você.</p><Link to="/conta" className="primary-button">Entrar ou cadastrar</Link></div> : <><div className="section-heading"><h2>RESULTADOS DA BUSCA</h2><span role="status">{found.length} {found.length === 1 ? 'resultado' : 'resultados'}</span></div>{found.length ? <div className="activity-list">{found.map(item => <ActivityCard item={item} key={item.id} />)}</div> : <EmptyState clear={() => setQuery('')} />}</>}</section> : <>
      <div className="section-heading"><h2>EXPLORE AS CATEGORIAS</h2><span>{categories.length} para descobrir</span></div>
      <div className="category-list">{categories.map((category, index) => { const count = activities.filter(a => a.category === category.id && completed.includes(a.id)).length; return <Link to="/categoria/$slug" params={{ slug: category.id }} className="category-card" key={category.id}><span className={`emoji-tile tone-${index % 6}`} aria-hidden="true">{category.emoji}</span><span className="category-copy"><strong>{category.name}</strong><span>{activities.filter(a => a.category === category.id).length} dinâmicas <span className="meta-dot">·</span> <span className={count ? 'completed-count' : ''}>{count} {count === 1 ? 'concluída' : 'concluídas'}</span></span></span><ChevronRight size={18} aria-hidden="true" /></Link>; })}</div>
      <ProgressNote />
    </>}
    <p className="page-footnote">Toda brincadeira pode virar uma oportunidade de criar laços. <span aria-hidden="true">✦</span></p>
  </>;
}
