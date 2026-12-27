import { Link, useRouterState } from '@tanstack/react-router';
import { ClipboardCheck, BookOpen, ChartNoAxesCombined, ChevronRight, House, Check, Search, UserRound, Brain, Gamepad2, Lightbulb, Trophy, Target, Sparkles, LockKeyhole, Map, Menu, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import type { ActivitySummary } from '@/lib/catalog';
import { categories, completionLabel } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { useAccount } from '@/lib/account';

export function AppShell({ children }: { children: ReactNode }) {
 const path = useRouterState({ select: s => s.location.pathname });
 const welcome = path === '/';
 const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
 const { warning, ready: progressReady } = useProgress();
 const { user, admin, ready: accountReady } = useAccount();
 const homeActive = path === '/inicio';
 const tipsActive = path === '/50-dicas';
 const moreActive = linksActiveOutsidePrimary(path);
 const playActive = path === '/brincadeiras' || path.startsWith('/categoria') || path.startsWith('/dinamica');
 const links = [
  { to: '/inicio' as const, label: 'Início', icon: House, active: homeActive },
  { to: '/brincadeiras' as const, label: 'Brincadeiras', icon: Gamepad2, active: playActive },
  { to: '/50-dicas' as const, label: '50 Dicas', icon: Lightbulb, active: tipsActive },
  { to: '/quiz' as const, label: 'Quiz', icon: Brain, active: path === '/quiz' || path === '/torneios' },
  { to: '/coordenador' as const, label: 'Coordenador', icon: ClipboardCheck, active: path === '/coordenador' },
  { to: '/jornada' as const, label: 'Minha jornada', icon: Target, active: path === '/jornada' || path === '/desafio-do-dia' || path === '/pao-nosso' },
  { to: '/viagem-pela-biblia' as const, label: 'Viagem pela Bíblia', icon: Map, active: path.startsWith('/viagem-pela-biblia') },
  { to: '/torneios' as const, label: 'Torneios', icon: Trophy, active: path === '/torneios' },
  { to: '/progresso' as const, label: 'Progresso', icon: ChartNoAxesCombined, active: path === '/progresso' },
  { to: '/conta' as const, label: admin ? 'Central ADM' : user ? 'Minha conta' : 'Entrar', icon: UserRound, active: path === '/conta' || path === '/admin' },
 ];
 useEffect(() => { setMobileMenuOpen(false); }, [path]);
 useEffect(() => {
  if (!mobileMenuOpen) return;
  const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMobileMenuOpen(false); };
  window.addEventListener('keydown', closeOnEscape);
  return () => window.removeEventListener('keydown', closeOnEscape);
 }, [mobileMenuOpen]);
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
  {!welcome && <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>}
  {!welcome && <aside className="desktop-sidebar" aria-label="Menu principal">
   <Link to="/inicio" className="sidebar-brand"><span className="brand-mark"><BookOpen size={25}/></span><span><strong>FJU</strong><small>TRILHA JOVEM ATIVA</small></span></Link>
   <span className="sidebar-caption">MENU PRINCIPAL</span>
   <nav>{links.map(item => { const Icon = item.icon; return <Link key={item.label} to={item.to} className={'sidebar-link' + (item.active ? ' active' : '')} aria-current={item.active ? 'page' : undefined}><Icon size={18}/><span>{item.label}</span>{item.active && <i/>}</Link>; })}</nav>
   <div className="sidebar-note"><Sparkles size={17}/><strong>Cada passo tem valor.</strong><small>Aprenda, participe e cresça no seu ritmo.</small></div>
  </aside>}
  <div className="app-content">
   {!welcome && <header className="brand-header"><Link to="/" className="brand-link" aria-label="FJU — Trilha Jovem Ativa"><span className="brand-mark" aria-hidden="true"><BookOpen size={25} strokeWidth={2.1}/></span><span><strong>FJU</strong><span className="brand-subtitle">Trilha Jovem Ativa</span></span></Link><span className="header-spark" aria-hidden="true">✧</span></header>}
   <main id="conteudo" className={welcome ? 'welcome-main' : 'page-main'}>{children}{warning && <p className="storage-warning" role="status">{warning}</p>}</main>
  </div>
  {!welcome && <nav className="bottom-nav" aria-label="Navegação principal">
   {links.filter(item => ['/inicio','/brincadeiras','/50-dicas','/quiz'].includes(item.to)).map(item => { const Icon = item.icon; return <Link key={item.label} to={item.to} className={item.active ? 'nav-item active' : 'nav-item'} aria-current={item.active ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}><Icon size={20} aria-hidden="true"/><span>{item.label === 'Brincadeiras' ? 'Atividades' : item.label}</span></Link>; })}
   <button type="button" className={'nav-item nav-more' + (mobileMenuOpen || moreActive ? ' active' : '')} aria-expanded={mobileMenuOpen} aria-controls="mobile-more-menu" onClick={() => setMobileMenuOpen(value => !value)}><span className="nav-more-icon">{mobileMenuOpen ? <X size={20}/> : <Menu size={20}/>}</span><span>Mais opções</span></button>
  </nav>}
  {!welcome && mobileMenuOpen && <div className="mobile-menu-backdrop" onClick={() => setMobileMenuOpen(false)}>
   <section id="mobile-more-menu" className="mobile-more-menu" aria-label="Todas as áreas do aplicativo" onClick={event => event.stopPropagation()}>
    <div className="mobile-more-heading"><div><span className="eyebrow">EXPLORE O APLICATIVO</span><h2>Mais opções</h2></div><button type="button" aria-label="Fechar menu" onClick={() => setMobileMenuOpen(false)}><X size={19}/></button></div>
    <div className="mobile-more-grid">{links.filter(item => !['/inicio','/brincadeiras','/50-dicas','/quiz'].includes(item.to)).map(item => { const Icon = item.icon; return <Link key={item.to} to={item.to} className={'mobile-more-link' + (item.active ? ' active' : '')} aria-current={item.active ? 'page' : undefined} onClick={() => setMobileMenuOpen(false)}><Icon size={19}/><span>{item.label}</span><ChevronRight size={16}/></Link>; })}</div>
   </section>
  </div>}
 </div>;
}
function linksActiveOutsidePrimary(path: string) {
 const primary = ['/inicio','/brincadeiras','/50-dicas','/quiz'];
 const matchesPrimary = primary.some(item => path === item || (item === '/brincadeiras' && (path.startsWith('/categoria') || path.startsWith('/dinamica'))));
 return !matchesPrimary && path !== '/';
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
