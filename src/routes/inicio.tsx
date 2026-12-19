import { createFileRoute, Link } from '@tanstack/react-router';
import { Search, ChevronRight, X } from 'lucide-react';
import { activities, categories, searchActivities, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { ActivityCard, EmptyState, ProgressNote } from '@/components/app/shell';
export const Route = createFileRoute('/inicio')({ validateSearch: (search: Record<string, unknown>): { q?: string } => typeof search['q'] === 'string' && search['q'] ? { q: search['q'] } : {}, head: () => metadata('Encontre sua próxima dinâmica', 'Explore 12 categorias e 372 dinâmicas para cultos, células e encontros de jovens.'), component: Home });
function Home() {
 const { q = '' } = Route.useSearch(); const navigate = Route.useNavigate(); const { completed } = useProgress();
 const found = searchActivities(q);
 function setQuery(value: string) { void navigate({ to: '.', search: value ? { q: value } : {}, replace: true, resetScroll: false }); }
 return <><div className="page-heading home-heading"><span className="eyebrow">SEU PRÓXIMO ENCONTRO</span><h1>Vamos criar conexões?</h1><p>Uma dinâmica certa pode transformar o dia.</p></div>
 <div className="stats-grid"><div><strong>{activities.length}</strong><span>DINÂMICAS</span></div><div><strong>{categories.length}</strong><span>CATEGORIAS</span></div><Link to="/progresso"><strong>{completed.length}</strong><span>CONCLUÍDAS</span></Link></div>
 <div className="search-field"><Search size={19} aria-hidden="true" /><input type="search" aria-label="Buscar dinâmica ou categoria" placeholder="Buscar dinâmica ou categoria..." value={q} onChange={e => setQuery(e.target.value)} />{q && <button aria-label="Limpar busca" onClick={() => setQuery('')}><X size={17} /></button>}</div>
 {q.trim() ? <section><div className="section-heading"><h2>RESULTADOS DA BUSCA</h2><span role="status">{found.length} {found.length === 1 ? 'resultado' : 'resultados'}</span></div>{found.length ? <div className="activity-list">{found.map(item => <ActivityCard item={item} key={item.id} />)}</div> : <EmptyState clear={() => setQuery('')} />}</section> : <><div className="section-heading"><h2>EXPLORE AS CATEGORIAS</h2><span>12 para descobrir</span></div><div className="category-list">{categories.map((category, index) => { const count = activities.filter(a => a.category === category.id && completed.includes(a.id)).length; return <Link to="/categoria/$slug" params={{ slug: category.id }} className="category-card" key={category.id}><span className={`emoji-tile tone-${index % 6}`} aria-hidden="true">{category.emoji}</span><span className="category-copy"><strong>{category.name}</strong><span>{activities.filter(a => a.category === category.id).length} dinâmicas <span className="meta-dot">·</span> <span className={count ? 'completed-count' : ''}>{count} {count === 1 ? 'concluída' : 'concluídas'}</span></span></span><ChevronRight size={18} aria-hidden="true" /></Link>; })}</div><ProgressNote /></>}
 <p className="page-footnote">Pequenas atividades. Grandes conexões. <span aria-hidden="true">✦</span></p></>;
}
