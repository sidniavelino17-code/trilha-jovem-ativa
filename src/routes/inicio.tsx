import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/lib/account';
import { ArrowRight, Sparkles, Gamepad2, Brain, ChartNoAxesCombined, BookOpen, HeartHandshake, Lightbulb, Megaphone, Medal, Trophy, Target, Compass, Map, Info } from 'lucide-react';
import { activities, categories, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { ProgressNote } from '@/components/app/shell';

export const Route = createFileRoute('/inicio')({
  head: () => metadata('Início', 'Sua central de atividades, inspiração e crescimento na Trilha Jovem Ativa.'),
  component: Home,
});

const features = [
  { to: '/brincadeiras', title: 'Atividades', subtitle: 'Dinâmicas para seus encontros', detail: 'Encontre brincadeiras e dinâmicas organizadas por categorias, com orientações para colocar cada ideia em prática.', icon: Gamepad2 },
  { to: '/50-dicas', title: '50 dicas', subtitle: 'Fortaleça sua fé', detail: 'Leia dicas, reflexões e orientações práticas para fortalecer sua caminhada de fé.', icon: Lightbulb },
  { to: '/quiz', title: 'Quiz', subtitle: 'Teste seus conhecimentos', detail: 'Responda perguntas bíblicas e outros desafios. Aprenda enquanto participa.', icon: Brain },
  { to: '/jornada', title: 'Minha jornada', subtitle: 'Metas e conquistas', detail: 'Organize seus objetivos, acompanhe suas etapas e veja suas conquistas ao longo do tempo.', icon: Medal },
  { to: '/viagem-pela-biblia', title: 'Viagem pela Bíblia', subtitle: 'Descubra histórias bíblicas', detail: 'Percorra seis etapas com leituras, personagens, desafios e medalhas.', icon: Map },
  { to: '/torneios', title: 'Torneios', subtitle: 'Desafios especiais', detail: 'Participe de rodadas de conhecimento e acompanhe seus resultados.', icon: Trophy },
  { to: '/progresso', title: 'Meu progresso', subtitle: 'Acompanhe sua evolução', detail: 'Confira as atividades concluídas e veja como sua participação está avançando.', icon: ChartNoAxesCombined },
];

function Home() {
  const { completed } = useProgress();
  const completionPercent = activities.length ? Math.min(100, Math.round((completed.length / activities.length) * 100)) : 0;
  const { user } = useAccount();
  const announcements = useQuery({ queryKey: ['member-announcements'], enabled: !!user, queryFn: async () => {
    const { data, error } = await supabase.from('announcements').select('id,title,body,created_at').eq('published', true).order('created_at', { ascending: false }).limit(5);
    if (error) throw error;
    return data ?? [];
  }});
  return <>
    <div className="page-heading home-heading">
      <span className="eyebrow">TRILHA JOVEM ATIVA</span>
      <h1>Olá! Por onde vamos começar?</h1>
      <p>Escolha uma opção e siga no seu ritmo.</p>
    </div>
    {!!announcements.data?.length && <section className="home-announcements" aria-label="Comunicados">
      <div className="home-announcements-heading"><Megaphone size={18}/><h2>Comunicados</h2></div>
      {announcements.data.map(item => <article className="home-announcement" key={item.id}><strong>{item.title}</strong><p>{item.body}</p><small>{new Date(item.created_at).toLocaleDateString('pt-BR')}</small></article>)}
    </section>}
    <Link to="/jornada" className="home-journey-card" aria-label="Abrir Minha Jornada de Evolução">
      <div className="home-journey-top"><span className="home-journey-icon"><Target size={21}/></span><span className="home-journey-kicker">SEU CAMINHO, SEU RITMO</span><ArrowRight size={18}/></div>
      <h2>Minha Jornada de Evolução</h2>
      <p>Acompanhe suas conquistas.</p>
      <div className="home-journey-progress"><div><strong>{completed.length}</strong><span>atividades concluídas</span></div><span>{completionPercent}%</span></div>
      <div className="home-journey-track" role="progressbar" aria-label="Atividades concluídas" aria-valuemin={0} aria-valuemax={100} aria-valuenow={completionPercent}><span style={{ width: `${completionPercent}%` }}/></div>
      <span className="home-journey-action">Continuar <ArrowRight size={14}/></span>
    </Link>
    <div className="home-shortcut-heading"><span><Compass size={16}/> ACESSO RÁPIDO</span><small>Toque para abrir</small></div>
    <Link to="/desafio-do-dia" className="daily-home-card">
      <span className="daily-home-icon"><Sparkles size={22} aria-hidden="true" /></span>
      <span><strong>Desafio do dia</strong><small>Uma ideia para hoje</small></span>
      <ArrowRight size={19} aria-hidden="true" />
    </Link>
    <Link to="/pao-nosso" className="pao-home-card"><span><BookOpen size={22} /></span><div><strong>Pão Nosso</strong><small>Uma meditação por dia</small></div><ArrowRight size={19} /></Link>
    <div className="section-heading home-tools-heading"><h2>EXPLORE O APLICATIVO</h2></div>
    <div className="home-feature-grid home-feature-grid-simple">
      {features.map(({ to, title, subtitle, detail, icon: Icon }) => <article className="home-intuitive-card" key={to}>
        <Link to={to} className="home-intuitive-main">
          <span className="home-intuitive-icon"><Icon size={22} aria-hidden="true"/></span>
          <span className="home-intuitive-copy"><strong>{title}</strong><small>{subtitle}</small></span>
          <ArrowRight size={17} aria-hidden="true"/>
        </Link>
        <details className="home-intuitive-details">
          <summary><Info size={14}/> Saiba mais</summary>
          <p>{detail}</p>
        </details>
      </article>)}
      <article className="home-intuitive-card home-intuitive-soon">
        <div className="home-intuitive-main">
          <span className="home-intuitive-icon"><HeartHandshake size={22} aria-hidden="true"/></span>
          <span className="home-intuitive-copy"><strong>Assistente de reunião</strong><small>Em preparação</small></span>
        </div>
        <details className="home-intuitive-details"><summary><Info size={14}/> Saiba mais</summary><p>Um espaço de apoio com ideias e materiais para ajudar na preparação de encontros.</p></details>
      </article>
    </div>
    <ProgressNote />
    <p className="page-footnote">Pequenas atitudes. Grandes conexões. <span aria-hidden="true">✦</span></p>
  </>;
}
