import { Link, useRouterState } from '@tanstack/react-router';
import { BookOpen, ChartNoAxesCombined, ChevronRight, House, Check, Search, UserRound, Brain, Gamepad2, Lightbulb } from 'lucide-react';
import { type ReactNode } from 'react';
import type { ActivitySummary } from '@/lib/catalog';
import { categories, completionLabel } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { useAccount } from '@/lib/account';
export function AppShell({ children }: { children: ReactNode }) {
 const path = useRouterState({ select: s => s.location.pathname });
 const welcome = path === '/';
 const { warning, ready } = useProgress();
 const { user, admin } = useAccount();
 const homeActive = path === '/inicio' || path === '/desafio-do-dia';
 const tipsActive = path === '/50-dicas';
 const playActive = path === '/brincadeiras' || path.startsWith('/categoria') || path.startsWith('/dinamica');
 return <div className="app-frame" data-testid="app-frame" data-ready={ready}>
  {!welcome && <header className="brand-header"><Link to="/" className="brand-link" aria-label="Trilha Jovem Ativa — início"><span className="brand-mark" aria-hidden="true"><BookOpen size={29} strokeWidth={2.1} /></span><span><strong>Trilha Jovem<br />Ativa</strong><span className="brand-subtitle">Atividades para encontros,<br className="mobile-break" /> cultos e grupos de jovens</span></span></Link><span className="header-spark" aria-hidden="true">✧</span></header>}
  <main id="conteudo" className={welcome ? 'welcome-main' : 'page-main'}>{children}{warning && <p className="storage-warning" role="status">{warning}</p>}</main>
  {!welcome && <nav className="bottom-nav" aria-label="Navegação principal"><Link to="/inicio" className={homeActive ? 'nav-item active' : 'nav-item'}><House size={21} aria-hidden="true" />Início</Link><Link to="/brincadeiras" className={playActive ? 'nav-item active' : 'nav-item'}><Gamepad2 size={21} aria-hidden="true" />Brincadeiras</Link><Link to="/50-dicas" className={tipsActive ? 'nav-item active' : 'nav-item'}><Lightbulb size={21} aria-hidden="true" />50 Dicas</Link><Link to="/quiz" className={path === '/quiz' ? 'nav-item active' : 'nav-item'}><Brain size={21} aria-hidden="true" />Quiz</Link><Link to="/progresso" className={path === '/progresso' ? 'nav-item active' : 'nav-item'}><ChartNoAxesCombined size={21} aria-hidden="true" />Progresso</Link><Link to="/conta" className={path === '/conta' || path === '/admin' ? 'nav-item active' : 'nav-item'}><UserRound size={21} aria-hidden="true" />{admin ? 'ADM' : user ? 'Conta' : 'Entrar'}</Link></nav>}
 </div>;
}
export function BackLink({ category }: { category?: string }) {
 return category ? <Link className="back-link" to="/categoria/$slug" params={{ slug: category }}>← Voltar à categoria</Link> : <Link className="back-link" to="/inicio">← Voltar ao início</Link>;
}
export function ActivityCard({ item }: { item: ActivitySummary }) {
 const { completed } = useProgress(); const done = completed.includes(item.id);
 return <Link to="/dinamica/$slug" params={{ slug: item.id }} className={`activity-card ${done ? 'done' : ''}`}><div className="activity-card-top"><span className="small-label">{categories.find(c => c.id === item.category)?.name}</span>{done && <span className="done-label"><Check size={12} aria-hidden="true" />Concluída</span>}</div><div className="activity-card-title"><h3>{item.title}</h3><ChevronRight size={18} aria-hidden="true" /></div><p>{item.summary}</p><span className="activity-meta">{item.people} <span>·</span> {item.duration}</span></Link>;
}
export function EmptyState({ clear }: { clear?: () => void }) { return <div className="empty-state"><Search size={30} aria-hidden="true" /><h2>Nenhuma dinâmica encontrada</h2><p>Tente outro nome ou busque por uma categoria.</p>{clear && <button className="secondary-button" onClick={clear}>Limpar busca</button>}</div>; }
export function ProgressNote() { const { completed } = useProgress(); return <Link to="/progresso" className="progress-note"><span className="note-icon"><BookOpen size={20} aria-hidden="true" /></span><span><strong>Cada encontro é um novo começo.</strong><span>{completed.length ? completionLabel(completed.length) : 'Escolha uma dinâmica e viva esse momento.'}</span></span><ChevronRight size={18} aria-hidden="true" /></Link>; }
