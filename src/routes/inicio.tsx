import { createFileRoute, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { pendingCoordinatorCount } from '@/lib/coordinator.functions';
import { useAccount } from '@/lib/account';
import { ArrowRight, Sparkles, Gamepad2, Brain, ChartNoAxesCombined, BookOpen, HeartHandshake, Lightbulb, Megaphone, Medal, Trophy, Target, Compass, Map, Info } from 'lucide-react';
import { activities, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { ProgressNote } from '@/components/app/shell';

export const Route = createFileRoute('/inicio')({
  head: () => metadata('Início', 'Sua central de atividades, inspiração e crescimento na Trilha Jovem Ativa.'),
  component: Home,
});

function Home() {
  const { completed } = useProgress();
  const completionPercent = activities.length ? Math.min(100, Math.round((completed.length / activities.length) * 100)) : 0;
  const { user, admin } = useAccount();
  const requests = useQuery({
    queryKey: ['coordinator-count', user?.id],
    enabled: admin && !!user,
    queryFn: () => pendingCoordinatorCount(),
    refetchOnWindowFocus: 'always',
    refetchInterval: 30000,
    retry: 1,
  });
  const rawName = user?.user_metadata?.full_name ?? user?.user_metadata?.name;
  const displayName = typeof rawName === 'string' ? rawName.trim().split(/\s+/)[0] : '';
  const announcements = useQuery({ queryKey: ['member-announcements'], enabled: !!user, queryFn: async () => {
    const { data, error } = await supabase.from('announcements').select('id,title,body,created_at').eq('published', true).order('created_at', { ascending: false }).limit(5);
    if (error) throw error;
    return data ?? [];
  }});
  return <>
    <div className="page-heading home-heading">
      <span className="eyebrow">TRILHA JOVEM ATIVA</span>
      <h1>{displayName ? `Olá, ${displayName}!` : 'Olá! Que bom ter você aqui.'}</h1>
      <p>Escolha por onde começar e siga no seu ritmo.</p>
    </div>
    {admin && requests.isSuccess && requests.data > 0 && (
      <Link to="/admin" className="my-3 flex items-center gap-3 rounded-2xl bg-blue-700 p-4 text-white">
        <Megaphone size={20}/>
        <span role="status" className="min-w-0 flex-1 font-bold">
          {requests.data === 1 ? '1 conta para avaliar como coordenador' : requests.data + ' contas para avaliar como coordenador'}
          <small className="block font-normal">Revisar na Central ADM</small>
        </span>
        <ArrowRight size={18}/>
      </Link>
    )}
    <Link to="/coordenador" className="my-3 flex items-center gap-3 rounded-2xl border border-sky-400/40 bg-sky-500/10 p-4">
      <BookOpen size={22}/><span className="min-w-0 flex-1"><strong>Coordenador</strong><small className="block">Quiz com respostas e materiais de reunião</small></span><ArrowRight size={18}/>
    </Link>
    {!!announcements.data?.length && <section className="home-announcements" aria-label="Comunicados">
      <div className="home-announcements-heading"><Megaphone size={18}/><h2>Comunicados</h2></div>
      {announcements.data.map(item => <article className="home-announcement" key={item.id}><strong>{item.title}</strong><p>{item.body}</p><small>{new Date(item.created_at).toLocaleDateString('pt-BR')}</small></article>)}
    </section>}
    <Link to="/jornada" className="home-journey-card" aria-label="Abrir Minha Jornada de Evolução">
      <div className="home-journey-top"><span className="home-journey-icon"><Target size={21}/></span><span className="home-journey-kicker">SEU CAMINHO, SEU RITMO</span><ArrowRight size={18}/></div>
      <h2>Minha Jornada de Evolução</h2>
      <p>Acompanhe suas conquistas e descubra seu próximo passo.</p>
      <div className="home-journey-progress"><div><strong>{completed.length}</strong><span>atividades concluídas</span></div><span>{completionPercent}%</span></div>
      <div className="home-journey-track" role="progressbar" aria-label="Atividades concluídas" aria-valuemin={0} aria-valuemax={100} aria-valuenow={completionPercent}><span style={{ width: `${completionPercent}%` }}/></div>
      <span className="home-journey-action">Continuar minha jornada <ArrowRight size={14}/></span>
    </Link>
    <div className="home-shortcut-heading"><span><Compass size={16}/> ACESSO RÁPIDO</span><small>Toque para abrir</small></div>
    <Link to="/desafio-do-dia" className="daily-home-card">
      <span className="daily-home-icon"><Sparkles size={22} aria-hidden="true" /></span>
      <span><strong>Desafio do dia</strong><small>Uma ideia para colocar em prática hoje.</small></span>
      <ChevronRightIcon />
    </Link>
    <Link to="/pao-nosso" className="pao-home-card"><span><BookOpen size={22} /></span><div><strong>Pão Nosso</strong><small>Uma meditação por dia.</small></div><ArrowRight size={19} /></Link>
    <section className="home-verse-card">
      <span className="home-verse-icon"><BookOpen size={19} aria-hidden="true" /></span>
      <div><span className="small-label">PALAVRA PARA HOJE</span><p>Há um tempo certo para cada propósito e cada etapa da vida.</p><strong>Eclesiastes 3:1</strong></div>
    </section>
    <section className="anime-discovery" aria-labelledby="anime-discovery-title">
      <div className="section-heading"><h2 id="anime-discovery-title">DESCUBRA SEU CAMINHO</h2><span>Explore em seu ritmo</span></div>
      <div className="anime-discovery-grid">
        <Link to="/brincadeiras" className="anime-discovery-card">
          <img src="/illustrations/sou-aluno.webp" alt="Jovem estudante em ilustração anime" loading="lazy" />
          <span className="anime-discovery-shade" />
          <span className="anime-discovery-copy"><strong>Sou Aluno</strong><small>Aprenda, participe e evolua.</small><span>Explorar <ArrowRight size={14}/></span></span>
        </Link>
        <Link to="/jornada" className="anime-discovery-card">
          <img src="/illustrations/chamado-biblico.webp" alt="Jovem com a Bíblia, em ilustração anime" loading="lazy" />
          <span className="anime-discovery-shade" />
          <span className="anime-discovery-copy"><strong>Sou Chamado Bíblico</strong><small>Descubra seus próximos passos.</small><span>Conhecer <ArrowRight size={14}/></span></span>
        </Link>
        <Link to="/viagem-pela-biblia" className="anime-discovery-card">
          <img src="/illustrations/historias-biblicas.webp" alt="Jovem em ilustração anime para histórias bíblicas" loading="lazy" />
          <span className="anime-discovery-shade" />
          <span className="anime-discovery-copy"><strong>Histórias Bíblicas</strong><small>Conheça personagens e jornadas.</small><span>Começar <ArrowRight size={14}/></span></span>
        </Link>
      </div>
    </section>
    <div className="section-heading home-tools-heading"><h2>EXPLORE O APLICATIVO</h2></div>
    <div className="home-feature-grid home-feature-grid-simple">
      <article className="home-intuitive-card">
        <Link to="/brincadeiras" className="home-intuitive-main"><span className="home-intuitive-icon"><Gamepad2 size={22}/></span><span className="home-intuitive-copy"><strong>Atividades</strong><small>Dinâmicas para seus encontros</small></span><ArrowRight size={17}/></Link>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Encontre brincadeiras e dinâmicas organizadas por categorias, com orientações para colocar cada ideia em prática.</p></details>
      </article>
      <article className="home-intuitive-card">
        <Link to="/50-dicas" className="home-intuitive-main"><span className="home-intuitive-icon"><Lightbulb size={22}/></span><span className="home-intuitive-copy"><strong>50 dicas</strong><small>Fortaleça sua fé</small></span><ArrowRight size={17}/></Link>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Leia as dicas e encontre orientações práticas para fortalecer sua caminhada de fé.</p></details>
      </article>
      <article className="home-intuitive-card">
        <Link to="/quiz" className="home-intuitive-main"><span className="home-intuitive-icon"><Brain size={22}/></span><span className="home-intuitive-copy"><strong>Quiz</strong><small>Teste seus conhecimentos</small></span><ArrowRight size={17}/></Link>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Responda perguntas e desafios, acompanhe o resultado e aprenda durante a participação.</p></details>
      </article>
      <article className="home-intuitive-card">
        <Link to="/jornada" className="home-intuitive-main"><span className="home-intuitive-icon"><Medal size={22}/></span><span className="home-intuitive-copy"><strong>Minha jornada</strong><small>Metas e conquistas</small></span><ArrowRight size={17}/></Link>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Organize objetivos pessoais e acompanhe suas etapas e conquistas.</p></details>
      </article>
      <article className="home-intuitive-card">
        <Link to="/viagem-pela-biblia" className="home-intuitive-main"><span className="home-intuitive-icon"><Map size={22}/></span><span className="home-intuitive-copy"><strong>Viagem pela Bíblia</strong><small>Descubra histórias bíblicas</small></span><ArrowRight size={17}/></Link>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Percorra etapas com leituras, personagens, desafios e medalhas.</p></details>
      </article>
      <article className="home-intuitive-card">
        <Link to="/torneios" className="home-intuitive-main"><span className="home-intuitive-icon"><Trophy size={22}/></span><span className="home-intuitive-copy"><strong>Torneios</strong><small>Desafios especiais</small></span><ArrowRight size={17}/></Link>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Participe de rodadas de conhecimento e acompanhe seus resultados.</p></details>
      </article>
      <article className="home-intuitive-card">
        <Link to="/progresso" className="home-intuitive-main"><span className="home-intuitive-icon"><ChartNoAxesCombined size={22}/></span><span className="home-intuitive-copy"><strong>Meu progresso</strong><small>${completed.length} atividades concluídas até agora</small></span><ArrowRight size={17}/></Link>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Confira as atividades concluídas e veja como sua participação está avançando.</p></details>
      </article>
      <article className="home-intuitive-card home-intuitive-soon">
        <div className="home-intuitive-main"><span className="home-intuitive-icon"><HeartHandshake size={22}/></span><span className="home-intuitive-copy"><strong>Assistente de reunião</strong><small>Em preparação</small></span></div>
        <details className="home-intuitive-details"><summary><Info size={14}/> Como funciona?</summary><p>Um espaço de apoio com ideias e materiais para ajudar na preparação de encontros.</p></details>
      </article>
    </div>
    <ProgressNote />
    <p className="page-footnote">Pequenas atitudes. Grandes conexões. <span aria-hidden="true">✦</span></p>
  </>;
}

function ChevronRightIcon() {
  return <ArrowRight size={19} aria-hidden="true" />;
}
