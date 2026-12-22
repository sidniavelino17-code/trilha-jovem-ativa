import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAccount } from '@/lib/account';
import { ArrowRight, Sparkles, Gamepad2, Brain, ChartNoAxesCombined, BookOpen, HeartHandshake, Lightbulb, Megaphone, Medal, Trophy, Target, Compass, Map } from 'lucide-react';
import { activities, categories, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { ProgressNote } from '@/components/app/shell';

export const Route = createFileRoute('/inicio')({
  head: () => metadata('Início', 'Sua central de atividades, inspiração e crescimento na Trilha Jovem Ativa.'),
  component: Home,
});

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
      <span className="eyebrow">SUA JORNADA COMEÇA AQUI</span>
      <h1>Bem-vindo à Trilha!</h1>
      <p>Um espaço para aprender, participar e fortalecer conexões.</p>
    </div>
    {!!announcements.data?.length && <section className="home-announcements" aria-label="Comunicados">
      <div className="home-announcements-heading"><Megaphone size={18}/><h2>Comunicados</h2></div>
      {announcements.data.map(item => <article className="home-announcement" key={item.id}><strong>{item.title}</strong><p>{item.body}</p><small>{new Date(item.created_at).toLocaleDateString('pt-BR')}</small></article>)}
    </section>}
    <Link to="/jornada" className="home-journey-card" aria-label="Abrir Minha Jornada de Evolução">
      <div className="home-journey-top"><span className="home-journey-icon"><Target size={21}/></span><span className="home-journey-kicker">SEU CAMINHO, SEU RITMO</span><ArrowRight size={18}/></div>
      <h2>Minha Jornada de Evolução</h2>
      <p>Acompanhe seus passos, organize objetivos e celebre cada conquista.</p>
      <div className="home-journey-progress"><div><strong>{completed.length}</strong><span>atividades concluídas</span></div><span>{completionPercent}%</span></div>
      <div className="home-journey-track" role="progressbar" aria-label="Atividades concluídas" aria-valuemin={0} aria-valuemax={100} aria-valuenow={completionPercent}><span style={{ width: `${completionPercent}%` }}/></div>
      <span className="home-journey-action">Continuar minha jornada <ArrowRight size={14}/></span>
    </Link>
    <div className="home-shortcut-heading"><span><Compass size={16}/> EXPLORE A TRILHA</span><small>Escolha por onde começar</small></div>
    <Link to="/desafio-do-dia" className="daily-home-card">
      <span className="daily-home-icon"><Sparkles size={22} aria-hidden="true" /></span>
      <span><strong>Desafio do dia</strong><small>Uma reflexão bíblica e uma missão prática para hoje.</small></span>
      <ChevronRightIcon />
    </Link>
    <Link to="/pao-nosso" className="pao-home-card"><span><BookOpen size={22} /></span><div><strong>Pão Nosso</strong><small>365 Dias com a Palavra · Uma meditação por dia.</small></div><ArrowRight size={19} /></Link>
    <section className="home-verse-card">
      <span className="home-verse-icon"><BookOpen size={19} aria-hidden="true" /></span>
      <div><span className="small-label">PALAVRA PARA HOJE</span><p>Há um tempo certo para cada propósito e cada etapa da vida.</p><strong>Eclesiastes 3:1</strong></div>
    </section>
    <div className="section-heading"><h2>SEU ESPAÇO DE CRESCIMENTO</h2></div>
    <div className="home-feature-grid">
      <Link to="/brincadeiras" className="home-feature-card"><span><Gamepad2 size={21} /></span><strong>Brincadeiras</strong><small>{activities.length} atividades em {categories.length} categorias</small><em>Explorar <ArrowRight size={14} /></em></Link>
      <Link to="/50-dicas" className="home-feature-card"><span><Lightbulb size={21} /></span><strong>50 Dicas</strong><small>Reflexões e atitudes práticas para fortalecer a fé.</small><em>Fortalecer a fé <ArrowRight size={14} /></em></Link>
      <Link to="/quiz" className="home-feature-card"><span><Brain size={21} /></span><strong>Quiz</strong><small>Perguntas bíblicas, gerais e pegadinhas.</small><em>Jogar agora <ArrowRight size={14} /></em></Link>
      <Link to="/jornada" className="home-feature-card"><span><Medal size={21} /></span><strong>Minha Jornada</strong><small>Metas pessoais, etapas e conquistas.</small><em>Ver minha jornada <ArrowRight size={14} /></em></Link>
      <Link to="/viagem-pela-biblia" className="home-feature-card"><span><Map size={21} /></span><strong>Viagem pela Bíblia</strong><small>Explore seis etapas com histórias, referências e desafios bíblicos.</small><em>Começar a viagem <ArrowRight size={14} /></em></Link>
      <Link to="/torneios" className="home-feature-card"><span><Trophy size={21} /></span><strong>Torneios</strong><small>Participe de rodadas especiais de conhecimento.</small><em>Desafiar conhecimento <ArrowRight size={14} /></em></Link>
      <Link to="/progresso" className="home-feature-card"><span><ChartNoAxesCombined size={21} /></span><strong>Meu progresso</strong><small>{completed.length} atividades concluídas até agora.</small><em>Acompanhar <ArrowRight size={14} /></em></Link>
      <div className="home-feature-card home-feature-soon"><span><HeartHandshake size={21} /></span><strong>Assistente IA</strong><small>Um espaço de apoio para ideias e preparação de encontros.</small><em>Em preparação</em></div>
    </div>
    <ProgressNote />
    <p className="page-footnote">Pequenas atitudes. Grandes conexões. <span aria-hidden="true">✦</span></p>
  </>;
}

function ChevronRightIcon() {
  return <ArrowRight size={19} aria-hidden="true" />;
}
