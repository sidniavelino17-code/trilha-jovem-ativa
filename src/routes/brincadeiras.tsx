import { createFileRoute, Link } from '@tanstack/react-router';
import { Search, X, Sparkles, Info } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { activities, categories, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { useAccount } from '@/lib/account';
import { ActivityCard, EmptyState } from '@/components/app/shell';

import '@/brincadeiras.css';

export const Route = createFileRoute('/brincadeiras')({
  validateSearch: (search: Record<string, unknown>): { q?: string } => typeof search['q'] === 'string' && search['q'] ? { q: search['q'] } : {},
  head: () => metadata('Brincadeiras e dinâmicas', 'Explore as categorias de brincadeiras, dinâmicas e atividades para grupos de jovens.'),
  component: PlayActivities,
});

function PlayActivities() {
  const { q = '' } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { completed } = useProgress();
  const { user, ready, allowed, admin, coordinator } = useAccount();
  const meetingAssistantFlag = useQuery({ queryKey: ['feature-flag', 'meeting-assistant'], enabled: !!user, queryFn: async () => { const { data, error } = await supabase.from('app_feature_flags').select('enabled').eq('key', 'meeting_assistant').maybeSingle(); if (error) throw error; return data?.enabled === true; } });
  const overrides = useQuery({ queryKey: ['activity-overrides'], queryFn: async () => { const { data, error } = await supabase.from('activity_overrides').select('activity_id,title,summary,people,duration'); if (error) return []; return data ?? []; }});
  const mergedActivities = activities.map(item => { const edit = overrides.data?.find(row => row.activity_id === item.id); return edit ? { ...item, title: edit.title, summary: edit.summary, people: edit.people, duration: edit.duration } : item; });
  const normalizedQuery = q.trim().toLocaleLowerCase('pt-BR');
  const found = !normalizedQuery ? [] : mergedActivities.filter(item => `${item.title} ${item.summary} ${categories.find(category => category.id === item.category)?.name ?? ''}`.toLocaleLowerCase('pt-BR').includes(normalizedQuery)).filter(item => !!user && allowed(item));
  function setQuery(value: string) {
    void navigate({ to: '.', search: value ? { q: value } : {}, replace: true, resetScroll: false });
  }

  return <div className="play-catalog">
    <header className="play-title">
      <h1>Explore as categorias</h1>
      <span>{categories.length} para descobrir</span>
    </header>
    <div className="play-tools">
      <label>
        <Search size={18} aria-hidden="true" />
        <input type="search" aria-label="Buscar brincadeira ou categoria" placeholder="Buscar..." value={q} onChange={e => setQuery(e.target.value)} />
      </label>
      {q && <button aria-label="Limpar busca" onClick={() => setQuery('')}><X size={18} /></button>}
      {(admin || coordinator || meetingAssistantFlag.data === true) && (
        <Link to="/assistente-reuniao" aria-label="Assistente de reunião" title="Assistente de reunião"><Sparkles size={19} /></Link>
      )}
      <details>
        <summary aria-label="Como usar esta área?"><Info size={19} /></summary>
        <p>Escolha uma categoria ou pesquise uma brincadeira para ver os materiais e as orientações. Marque as dinâmicas concluídas para acompanhar seu progresso.</p>
      </details>
    </div>
    {q.trim() ? <section>{!ready ? <p className="admin-state">Verificando suas liberações...</p> : !user ? <div className="locked-material"><p>Entre na sua conta para pesquisar as atividades liberadas para você.</p><Link to="/conta" className="primary-button">Entrar ou cadastrar</Link></div> : <><div className="section-heading"><h2>RESULTADOS DA BUSCA</h2><span role="status">{found.length} {found.length === 1 ? 'resultado' : 'resultados'}</span></div>{found.length ? <div className="activity-list">{found.map(item => <ActivityCard item={item} key={item.id} />)}</div> : <EmptyState clear={() => setQuery('')} />}</>}</section> : (
      <div className="play-list">
        {categories.map(category => {
          const items = activities.filter(item => item.category === category.id);
          const count = items.filter(item => completed.includes(item.id)).length;
          return (
            <Link to="/categoria/$slug" params={{ slug: category.id }} className="play-tile" key={category.id}>
              <span className="play-icon" aria-hidden="true">{category.emoji}</span>
              <span className="play-copy">
                <strong>{category.name}</strong>
                <small>{items.length} {items.length === 1 ? 'dinâmica' : 'dinâmicas'} • <span>{count} {count === 1 ? 'concluída' : 'concluídas'}</span></small>
              </span>
              <span className="play-arrow" aria-hidden="true">›</span>
            </Link>
          );
        })}
      </div>
    )}
    <p className="play-quote">Pequenas atividades. Grandes conexões. <span aria-hidden="true">✦</span></p>
    <nav className="play-nav" aria-label="Navegação de brincadeiras">
      <Link to="/inicio">Início<span aria-hidden="true">🏠</span></Link>
      <Link to="/progresso">Meu progresso<span aria-hidden="true">📈</span></Link>
    </nav>
  </div>;
}
