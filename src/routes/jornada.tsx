import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { ArrowRight, Award, BookOpen, Check, MapPin, CheckCircle2, Circle, Flame, Gamepad2, Medal, Plus, Sparkles, Target, Trash2, Trophy } from 'lucide-react';
import { activities, completionLabel, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { useAccount } from '@/lib/account';
import { readTournamentHistory, type TournamentResult } from '@/lib/tournament-history';
import { supabase } from '@/integrations/supabase/client';
import { BackLink } from '@/components/app/shell';

type GoalArea = 'espiritualidade' | 'aprendizado' | 'servico' | 'desenvolvimento';
type JourneyGoal = {
  id: string;
  user_id: string;
  title: string;
  area: GoalArea;
  target: string;
  completed: boolean;
  created_at: string;
  updated_at: string;
};
type ActivityEvent = { id: number; event_type: string; reference_id: string; created_at: string };

const areas: { id: GoalArea; label: string; hint: string }[] = [
  { id: 'espiritualidade', label: 'Vida espiritual', hint: 'Leitura, reflexão e aprendizado bíblico' },
  { id: 'aprendizado', label: 'Aprendizado', hint: 'Conhecimentos e novas habilidades' },
  { id: 'servico', label: 'Serviço e comunidade', hint: 'Contribuir e ajudar outras pessoas' },
  { id: 'desenvolvimento', label: 'Desenvolvimento pessoal', hint: 'Comunicação, organização e bons hábitos' },
];

export const Route = createFileRoute('/jornada')({
  head: () => metadata('Minha Jornada de Evolução', 'Acompanhe seus objetivos, aprendizados e conquistas na Trilha Jovem Ativa.'),
  component: YouthJourney,
});

function YouthJourney() {
  const { completed } = useProgress();
  const { user } = useAccount();
  const qc = useQueryClient();
  const [tournaments, setTournaments] = useState<TournamentResult[]>([]);
  const [title, setTitle] = useState('');
  const [area, setArea] = useState<GoalArea>('espiritualidade');
  const [target, setTarget] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => setTournaments(readTournamentHistory()), []);

  const goals = useQuery({
    queryKey: ['member-journey-goals', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from('member_journey_goals').select('*').eq('user_id', user!.id).order('created_at', { ascending: false });
      if (error) throw error;
      return (data ?? []) as JourneyGoal[];
    },
  });
  const events = useQuery({
    queryKey: ['member-journey-events', user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase.from('member_activity_events').select('id,event_type,reference_id,created_at').eq('user_id', user!.id).order('created_at', { ascending: false }).limit(12);
      if (error) throw error;
      return (data ?? []) as ActivityEvent[];
    },
  });

  const addGoal = useMutation({
    mutationFn: async () => {
      if (!user) throw new Error('Entre na sua conta para salvar objetivos.');
      const { error } = await supabase.from('member_journey_goals').insert({ user_id: user.id, title: title.trim(), area, target: target.trim() });
      if (error) throw error;
    },
    onSuccess: async () => {
      setTitle(''); setTarget(''); setFormOpen(false); setNotice('Objetivo adicionado à sua jornada.');
      await qc.invalidateQueries({ queryKey: ['member-journey-goals', user?.id] });
    },
    onError: () => setNotice('Não foi possível salvar agora. Tente novamente.'),
  });
  const toggleGoal = useMutation({
    mutationFn: async (goal: JourneyGoal) => {
      const { error } = await supabase.from('member_journey_goals').update({ completed: !goal.completed, updated_at: new Date().toISOString() }).eq('id', goal.id).eq('user_id', user!.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['member-journey-goals', user?.id] }),
    onError: () => setNotice('Não foi possível atualizar esse objetivo.'),
  });
  const deleteGoal = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from('member_journey_goals').delete().eq('id', id).eq('user_id', user!.id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ['member-journey-goals', user?.id] }),
    onError: () => setNotice('Não foi possível remover esse objetivo.'),
  });

  const percentage = Math.round(completed.length / Math.max(activities.length, 1) * 100);
  const average = tournaments.length
    ? Math.round(tournaments.reduce((sum, item) => sum + item.score / Math.max(item.total, 1), 0) / tournaments.length * 100)
    : 0;
  const name = typeof user?.user_metadata?.name === 'string' ? user.user_metadata.name.split(' ')[0] : '';
  const goalList = goals.data ?? [];
  const finishedGoals = goalList.filter(item => item.completed).length;
  const achievements = useMemo(() => [
    { title: 'Primeiro passo', description: 'Conclua sua primeira dinâmica.', unlocked: completed.length >= 1, icon: Check },
    { title: 'Em movimento', description: 'Conclua 5 dinâmicas.', unlocked: completed.length >= 5, icon: Gamepad2 },
    { title: 'Explorador da Trilha', description: 'Conclua 10 dinâmicas.', unlocked: completed.length >= 10, icon: BookOpen },
    { title: 'Primeiro torneio', description: 'Participe de uma rodada.', unlocked: tournaments.length >= 1, icon: Trophy },
    { title: 'Mente afiada', description: 'Alcance 80% em um torneio.', unlocked: tournaments.some(item => item.score / Math.max(item.total, 1) >= .8), icon: Flame },
    { title: 'Constância', description: 'Participe de 5 torneios.', unlocked: tournaments.length >= 5, icon: Medal },
    { title: 'Trilha completa', description: 'Conclua todas as dinâmicas disponíveis.', unlocked: completed.length >= activities.length, icon: Award },
    { title: 'Planejador', description: 'Cadastre seu primeiro objetivo pessoal.', unlocked: goalList.length >= 1, icon: Target },
    { title: 'Objetivo alcançado', description: 'Conclua seu primeiro objetivo pessoal.', unlocked: finishedGoals >= 1, icon: CheckCircle2 },
    { title: 'Passos consistentes', description: 'Conclua 3 objetivos pessoais.', unlocked: finishedGoals >= 3, icon: Sparkles },
  ], [completed.length, tournaments, goalList.length, finishedGoals]);
  const unlocked = achievements.filter(item => item.unlocked).length;
  const milestones = [
    { title: 'Começo da jornada', detail: 'Seu espaço de evolução está pronto.', done: true, icon: Sparkles },
    { title: 'Primeira atividade', detail: 'Conclua uma dinâmica.', done: completed.length >= 1, icon: Gamepad2 },
    { title: 'Cinco experiências', detail: 'Complete 5 dinâmicas.', done: completed.length >= 5, icon: BookOpen },
    { title: 'Dez passos dados', detail: 'Complete 10 dinâmicas.', done: completed.length >= 10, icon: Flame },
    { title: 'Primeiro objetivo', detail: 'Conclua um objetivo pessoal.', done: finishedGoals >= 1, icon: Target },
    { title: 'Três objetivos alcançados', detail: 'Conclua 3 objetivos pessoais.', done: finishedGoals >= 3, icon: CheckCircle2 },
    { title: 'Primeiro torneio', detail: 'Participe de um torneio.', done: tournaments.length >= 1, icon: Trophy },
  ];
  const nextMilestone = milestones.find(item => !item.done);


  function submitGoal(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (title.trim().length < 3) { setNotice('Escreva um objetivo com pelo menos 3 caracteres.'); return; }
    setNotice('');
    addGoal.mutate();
  }
  function eventLabel(event: ActivityEvent) {
    if (event.event_type === 'dynamic_completed') return activities.find(item => item.id === event.reference_id)?.title ?? 'Dinâmica concluída';
    if (event.event_type === 'quiz_completed') return 'Quiz concluído';
    if (event.event_type === 'tip_read') return 'Dica estudada';
    if (event.event_type === 'daily_challenge_completed') return 'Desafio do dia concluído';
    if (event.event_type === 'pao_nosso_read') return 'Leitura do Pão Nosso';
    return 'Participação registrada';
  }

  return <>
    <BackLink />
    <div className="page-heading">
      <span className="eyebrow">CADA PASSO TEM VALOR</span>
      <h1><Sparkles size={25} aria-hidden="true" /> {name ? 'Sua jornada, ' + name : 'Minha Jornada de Evolução'}</h1>
      <p>Um espaço seu para reconhecer conquistas, definir objetivos e acompanhar seu crescimento, sem comparação com outras pessoas.</p>
    </div>
    <details className="simple-help-panel"><summary>Como aproveitar sua jornada?</summary><p>Acompanhe suas conquistas, escolha objetivos que façam sentido para você e registre cada avanço. Os objetivos podem ser marcados como concluídos quando forem alcançados. Seu progresso é pessoal: avance no seu ritmo.</p></details>

    <section className="journey-overview">
      <div className="journey-overview-top"><span><Trophy size={20} /> SEU CAMINHO ATÉ AQUI</span><strong>{unlocked}/{achievements.length} conquistas</strong></div>
      <div className="journey-main-stat"><strong>{percentage}%</strong><span>do acervo de dinâmicas explorado</span></div>
      <div className="progress-track" role="progressbar" aria-label="Progresso das dinâmicas" aria-valuenow={percentage} aria-valuemin={0} aria-valuemax={100}>
        <span style={{ width: percentage + '%' }} />
      </div>
      <p>{completionLabel(completed.length)} de {activities.length} dinâmicas concluídas.</p>
      <div className="journey-mini-stats">
        <div><strong>{completed.length}</strong><span>Dinâmicas</span></div>
        <div><strong>{tournaments.length}</strong><span>Torneios</span></div>
        <div><strong>{average}%</strong><span>Média nos torneios</span></div>
      </div>
    </section>

    <section className="journey-map" aria-labelledby="journey-map-title">
      <div className="section-heading"><h2 id="journey-map-title"><MapPinJourneyIcon /> MAPA DA SUA EVOLUÇÃO</h2><span>{milestones.filter(item => item.done).length}/{milestones.length} etapas</span></div>
      <p className="journey-section-copy">Cada etapa representa uma experiência sua. As próximas aparecem como objetivos possíveis, sem prazo ou competição.</p>
      <div className="journey-map-track">
        {milestones.map((item, index) => {
          const Icon = item.icon;
          const isNext = nextMilestone?.title === item.title;
          return <article className={'journey-map-step ' + (item.done ? 'is-done' : isNext ? 'is-next' : 'is-locked')} key={item.title}>
            <span className="journey-map-node">{item.done ? <Check size={17}/> : <Icon size={17}/>}</span>
            <div><span className="journey-map-index">ETAPA {String(index + 1).padStart(2, '0')} · {item.done ? 'CONCLUÍDA' : isNext ? 'PRÓXIMO PASSO' : 'NO SEU TEMPO'}</span><strong>{item.title}</strong><small>{item.detail}</small></div>
          </article>;
        })}
      </div>
      {nextMilestone && <p className="journey-map-next"><Sparkles size={15}/> Seu próximo marco: <strong>{nextMilestone.title}</strong></p>}
    </section>

    <section className="journey-goals">
      <div className="section-heading"><h2><Target size={16} /> MEUS OBJETIVOS</h2><span>{finishedGoals}/{goalList.length} concluídos</span></div>
      <p className="journey-section-copy">Escolha pequenos passos que façam sentido para você. Seus objetivos são particulares e não aparecem para outros membros.</p>
      {!user ? <div className="journey-empty"><strong>Entre na sua conta para criar seus objetivos.</strong><p>Assim, eles ficam associados à sua conta e podem acompanhar você em outros aparelhos.</p><Link to="/conta" className="secondary-button">Entrar ou cadastrar <ArrowRight size={15}/></Link></div> : <>
        {goals.isLoading ? <p className="journey-empty">Carregando seus objetivos...</p> : goals.error ? <p className="journey-empty">Não foi possível carregar seus objetivos agora. Tente atualizar a página.</p> : goalList.length ? <div className="journey-goal-list">
          {goalList.map(goal => <article className={'journey-goal ' + (goal.completed ? 'done' : '')} key={goal.id}>
            <button type="button" className="journey-goal-check" aria-label={goal.completed ? 'Marcar objetivo como em andamento' : 'Concluir objetivo'} onClick={() => toggleGoal.mutate(goal)} disabled={toggleGoal.isPending}>{goal.completed ? <CheckCircle2 size={21}/> : <Circle size={21}/>}</button>
            <div className="journey-goal-copy"><span>{areas.find(item => item.id === goal.area)?.label ?? 'Objetivo pessoal'}</span><strong>{goal.title}</strong>{goal.target && <small>{goal.target}</small>}<em>{goal.completed ? 'Concluído' : 'Em andamento'}</em></div>
            <button type="button" className="journey-goal-delete" aria-label={'Excluir objetivo ' + goal.title} onClick={() => deleteGoal.mutate(goal.id)} disabled={deleteGoal.isPending}><Trash2 size={16}/></button>
          </article>)}
        </div> : <div className="journey-empty"><strong>Seu próximo passo começa com um objetivo.</strong><p>Você pode começar com algo simples, como reservar alguns minutos para aprender algo novo.</p></div>}
        {formOpen ? <form className="journey-goal-form" onSubmit={submitGoal}>
          <label htmlFor="journey-goal-title">Qual objetivo você quer alcançar?</label>
          <input id="journey-goal-title" value={title} onChange={event => setTitle(event.target.value)} maxLength={100} minLength={3} required placeholder="Ex.: estudar um tema bíblico por semana"/>
          <label htmlFor="journey-goal-area">Área</label>
          <select id="journey-goal-area" value={area} onChange={event => setArea(event.target.value as GoalArea)}>
            {areas.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
          <label htmlFor="journey-goal-target">Pequeno passo (opcional)</label>
          <input id="journey-goal-target" value={target} onChange={event => setTarget(event.target.value)} maxLength={180} placeholder="Ex.: separar 15 minutos aos domingos"/>
          <div className="journey-form-actions"><button type="button" className="secondary-button" onClick={() => setFormOpen(false)}>Cancelar</button><button type="submit" className="primary-button" disabled={addGoal.isPending}>{addGoal.isPending ? 'Salvando...' : 'Salvar objetivo'}</button></div>
        </form> : <button type="button" className="secondary-button journey-add-goal" onClick={() => { setNotice(''); setFormOpen(true); }}><Plus size={16}/> Adicionar objetivo</button>}
        {notice && <p className="account-muted" role="status">{notice}</p>}
      </>}
    </section>

    <section className="journey-actions">
      <Link to="/torneios"><span><Trophy size={19} /></span><div><strong>Participar de um torneio</strong><small>Teste seus conhecimentos e conquiste medalhas.</small></div><ArrowRight size={18} /></Link>
      <Link to="/progresso"><span><Gamepad2 size={19} /></span><div><strong>Ver minhas dinâmicas</strong><small>Acompanhe tudo o que você já realizou.</small></div><ArrowRight size={18} /></Link>
    </section>

    <section className="journey-achievements">
      <div className="section-heading"><h2><Medal size={16} /> MINHAS CONQUISTAS</h2><span>{unlocked} desbloqueadas</span></div>
      <div className="journey-badge-grid">
        {achievements.map(item => {
          const Icon = item.icon;
          return <article className={'journey-badge ' + (item.unlocked ? 'unlocked' : 'locked')} key={item.title}>
            <span><Icon size={22} /></span>
            <strong>{item.title}</strong>
            <small>{item.description}</small>
            <em>{item.unlocked ? 'Conquistada' : 'Continue participando'}</em>
          </article>;
        })}
      </div>
    </section>

    <section className="journey-timeline">
      <div className="section-heading"><h2><Sparkles size={16} /> ATIVIDADES RECENTES</h2><span>Seu histórico</span></div>
      {!user ? <p className="journey-empty">Entre na sua conta para construir um histórico pessoal entre dispositivos.</p> : events.isLoading ? <p className="journey-empty">Carregando seu histórico...</p> : events.error ? <p className="journey-empty">Seu histórico não está disponível neste momento.</p> : events.data?.length ? <div className="journey-timeline-list">
        {events.data.map(event => <article className="journey-timeline-item" key={event.id}><span><CheckCircle2 size={16}/></span><div><strong>{eventLabel(event)}</strong><small>{new Date(event.created_at).toLocaleString('pt-BR', { dateStyle: 'medium', timeStyle: 'short' })}</small></div></article>)}
      </div> : <p className="journey-empty">Suas próximas participações registradas aparecerão aqui. Comece explorando uma atividade!</p>}
    </section>

    <section className="tournament-history">
      <div className="section-heading"><h2><Trophy size={15} /> ÚLTIMOS TORNEIOS</h2><Link to="/torneios">Ver torneios <ArrowRight size={13} /></Link></div>
      {tournaments.length ? tournaments.slice(0, 4).map(item => <article className="tournament-history-row" key={item.id}>
        <span><strong>{item.category}</strong><small>{new Date(item.playedAt).toLocaleDateString('pt-BR')}</small></span>
        <strong>{item.score}/{item.total}</strong>
      </article>) : <p className="journey-empty">Seu primeiro torneio pode começar quando você quiser. Escolha uma categoria e participe!</p>}
    </section>

    <p className="page-footnote">Seus objetivos e seu histórico são privados e vinculados à sua conta. Sua evolução é pessoal: avance no seu ritmo, sem comparações.</p>
  </>;
}


function MapPinJourneyIcon() {
  return <MapPin size={16} aria-hidden="true" />;
}
