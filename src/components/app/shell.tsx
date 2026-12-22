import { Link, useRouterState } from '@tanstack/react-router';
import { BookOpen, ChartNoAxesCombined, ChevronRight, House, Check, Search, UserRound, Brain, Gamepad2, Lightbulb, Trophy, Target, Sparkles, LockKeyhole, Map } from 'lucide-react';
import { type ReactNode } from 'react';
import type { ActivitySummary } from '@/lib/catalog';
import { categories, completionLabel } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { useAccount } from '@/lib/account';

export function AppShell({ children }: { children: ReactNode }) {
 const path = useRouterState({ select: s => s.location.pathname });
 const welcome = path === '/';
 const { warning, ready: progressReady } = useProgress();
 const { user, admin, ready: accountReady } = useAccount();
 const homeActive = path === '/inicio' || path === '/desafio-do-dia';
 const tipsActive = path === '/50-dicas';
 const playActive = path === '/brincadeiras' || path.startsWith('/categoria') || path.startsWith('/dinamica');
 const links = [
  { to: '/inicio' as const, label: 'Início', icon: House, active: homeActive },
  { to: '/brincadeiras' as const, label: 'Brincadeiras', icon: Gamepad2, active: playActive },
  { to: '/50-dicas' as const, label: '50 Dicas', icon: Lightbulb, active: tipsActive },
  { to: '/quiz' as const, label: 'Quiz', icon: Brain, active: path === '/quiz' },
  { to: '/jornada' as const, label: 'Minha jornada', icon: Target, active: path === '/jornada' },
  { to: '/viagem-pela-biblia' as const, label: 'Viagem pela Bíblia', icon: Map, active: path === '/viagem-pela-biblia' },
  { to: '/torneios' as const, label: 'Torneios', icon: Trophy, active: path === '/torneios' },
  { to: '/progresso' as const, label: 'Progresso', icon: ChartNoAxesCombined, active: path === '/progresso' },
  { to: '/conta' as const, label: admin ? 'Central ADM' : user ? 'Minha conta' : 'Entrar', icon: UserRound, active: path === '/conta' || path === '/admin' },
 ];
 if (path !== '/conta' && (!accountReady || !user)) {
  return <div className="app-frame auth-required" data-testid="auth-required">
   <main id="conteudo" className="page-main">
    <section className="account-page auth-gate">
     <div className="account-icon"><LockKeyhole size={27} /></div>
     <span className="eyebrow">TRILHA JOVEM ATIVA</span>
     <h1>{accountReady ? 'Entre para continuar' : 'Verificando seu acesso...'}</h1>
     <p className="account-muted">{accountReady ? 'Para acessar as atividades, sua jornada e os recursos do aplicativo, entre na sua conta ou faça seu cadastro gratuito.' : 'Só um instante. Estamos confirmando sua sessão com segurança.'}</p>
     {accountReady && <Link to="/conta" className="primary-button">Entrar ou criar conta</Link>}
     <p className="account-footnote">Seu acesso é individual e suas informações permanecem vinculadas à sua conta.</p>
    </section>
   </main>
  </div>;
 }
 return <div className={'app-frame' + (welcome ? ' is-welcome' : '')} data-testid="app-frame" data-ready={progressReady} data-account-ready={accountReady}>
  {!welcome && <aside className="desktop-sidebar" aria-label="Menu principal">
   <Link to="/inicio" className="sidebar-brand"><span className="brand-mark"><BookOpen size={25}/></span><span><strong>FJU</strong><small>TRILHA JOVEM ATIVA</small></span></Link>
   <span className="sidebar-caption">MENU PRINCIPAL</span>
   <nav>{links.map(item => { const Icon = item.icon; return <Link key={item.label} to={item.to} className={'sidebar-link' + (item.active ? ' active' : '')}><Icon size={18}/><span>{item.label}</span>{item.active && <i/>}</Link>; })}</nav>
   <div className="sidebar-note"><Sparkles size={17}/><strong>Cada passo tem valor.</strong><small>Aprenda, participe e cresça no seu ritmo.</small></div>
  </aside>}
  <div className="app-content">
   {!welcome && <header className="brand-header"><Link to="/" className="brand-link" aria-label="FJU — Trilha Jovem Ativa"><span className="brand-mark" aria-hidden="true"><BookOpen size={25} strokeWidth={2.1}/></span><span><strong>FJU</strong><span className="brand-subtitle">Trilha Jovem Ativa</span></span></Link><span className="header-spark" aria-hidden="true">✧</span></header>}
   <main id="conteudo" className={welcome ? 'welcome-main' : 'page-main'}>{children}{warning && <p className="storage-warning" role="status">{warning}</p>}</main>
  </div>
  {!welcome && <nav className="bottom-nav" aria-label="Navegação principal">
   {links.filter(item => ['/inicio','/brincadeiras','/50-dicas','/quiz','/conta'].includes(item.to)).map(item => { const Icon = item.icon; return <Link key={item.label} to={item.to} className={item.active ? 'nav-item active' : 'nav-item'}><Icon size={20} aria-hidden="true"/><span>{item.label === 'Brincadeiras' ? 'Atividades' : item.label === 'Minha conta' || item.label === 'Central ADM' ? 'Conta' : item.label}</span></Link>; })}
  </nav>}
 </div>;
}
export function BackLink({ category }: { category?: string }) {
 return category ? <Link className="back-link" to="/categoria/$slug" params={{ slug: category }}>← Voltar à categoria</Link> : <Link className="back-link" to="/inicio">← Voltar ao início</Link>;
}
export function ActivityCard({ item }: { item: ActivitySummary }) {
 const { completed } = useProgress(); const done = completed.includes(item.id);
 return <Link to="/dinamica/$slug" params={{ slug: item.id }} className={`activity-card ${done ? 'done' : ''}`}><div className="activity-card-top"><span className="small-label">{categories.find(c => c.id === item.category)?.name}</span>{done && <span className="done-label"><Check size={12} aria-hidden="true"/>Concluída</span>}</div><div className="activity-card-title"><h3>{item.title}</h3><ChevronRight size={18} aria-hidden="true"/></div><p>{item.summary}</p><span className="activity-meta">{item.people} <span>·</span> {item.duration}</span></Link>;
}
export function EmptyState({ clear }: { clear?: () => void }) { return <div className="empty-state"><Search size={30} aria-hidden="true"/><h2>Nenhuma dinâmica encontrada</h2><p>Tente outro nome ou busque por uma categoria.</p>{clear && <button className="secondary-button" onClick={clear}>Limpar busca</button>}</div>; }
export function ProgressNote() { const { completed } = useProgress(); return <Link to="/progresso" className="progress-note"><span className="note-icon"><BookOpen size={20} aria-hidden="true"/></span><span><strong>Cada encontro é um novo começo.</strong><span>{completed.length ? completionLabel(completed.length) : 'Escolha uma dinâmica e viva esse momento.'}</span></span><ChevronRight size={18} aria-hidden="true"/></Link>; }
