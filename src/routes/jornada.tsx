import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Award, BookOpen, Check, Flame, Gamepad2, Medal, Sparkles, Trophy } from 'lucide-react';
import { activities, completionLabel, metadata } from '@/lib/catalog';
import { useProgress } from '@/lib/progress';
import { useAccount } from '@/lib/account';
import { readTournamentHistory, type TournamentResult } from '@/lib/tournament-history';
import { BackLink } from '@/components/app/shell';

export const Route = createFileRoute('/jornada')({
  head: () => metadata('Jornada do Jovem', 'Acompanhe suas conquistas, atividades e evolução na Trilha Jovem Ativa.'),
  component: YouthJourney,
});

function YouthJourney() {
  const { completed } = useProgress();
  const { user } = useAccount();
  const [tournaments, setTournaments] = useState<TournamentResult[]>([]);
  useEffect(() => setTournaments(readTournamentHistory()), []);
  const percentage = Math.round(completed.length / activities.length * 100);
  const average = tournaments.length
    ? Math.round(tournaments.reduce((sum, item) => sum + item.score / Math.max(item.total, 1), 0) / tournaments.length * 100)
    : 0;
  const name = typeof user?.user_metadata?.name === 'string' ? user.user_metadata.name.split(' ')[0] : '';

  const achievements = useMemo(() => [
    { title: 'Primeiro passo', description: 'Conclua sua primeira dinâmica.', unlocked: completed.length >= 1, icon: Check },
    { title: 'Em movimento', description: 'Conclua 5 dinâmicas.', unlocked: completed.length >= 5, icon: Gamepad2 },
    { title: 'Explorador da Trilha', description: 'Conclua 10 dinâmicas.', unlocked: completed.length >= 10, icon: BookOpen },
    { title: 'Primeiro torneio', description: 'Participe de uma rodada.', unlocked: tournaments.length >= 1, icon: Trophy },
    { title: 'Mente afiada', description: 'Alcance 80% em um torneio.', unlocked: tournaments.some(item => item.score / Math.max(item.total, 1) >= .8), icon: Flame },
    { title: 'Constância', description: 'Participe de 5 torneios.', unlocked: tournaments.length >= 5, icon: Medal },
    { title: 'Trilha completa', description: 'Conclua todas as dinâmicas disponíveis.', unlocked: completed.length >= activities.length, icon: Award },
  ], [completed.length, tournaments]);

  const unlocked = achievements.filter(item => item.unlocked).length;
  return <>
    <BackLink />
    <div className="page-heading">
      <span className="eyebrow">CADA PASSO TEM VALOR</span>
      <h1><Sparkles size={25} aria-hidden="true" /> {name ? 'Sua jornada, ' + name : 'Jornada do Jovem'}</h1>
      <p>Veja suas conquistas e acompanhe seu caminho de aprendizado, no seu ritmo.</p>
    </div>

    <section className="journey-overview">
      <div className="journey-overview-top"><span><Trophy size={20} /> SUA EVOLUÇÃO</span><strong>{unlocked}/{achievements.length} conquistas</strong></div>
      <div className="journey-main-stat"><strong>{percentage}%</strong><span>das dinâmicas concluídas</span></div>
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

    <div className="journey-actions">
      <Link to="/torneios"><span><Trophy size={19} /></span><div><strong>Participar de um torneio</strong><small>Teste seus conhecimentos e conquiste medalhas.</small></div><ArrowRight size={18} /></Link>
      <Link to="/progresso"><span><Gamepad2 size={19} /></span><div><strong>Ver minhas dinâmicas</strong><small>Acompanhe tudo o que você já realizou.</small></div><ArrowRight size={18} /></Link>
    </div>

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

    <section className="tournament-history">
      <div className="section-heading"><h2><Trophy size={15} /> ÚLTIMOS TORNEIOS</h2><Link to="/torneios">Ver torneios <ArrowRight size={13} /></Link></div>
      {tournaments.length ? tournaments.slice(0, 4).map(item => <article className="tournament-history-row" key={item.id}>
        <span><strong>{item.category}</strong><small>{new Date(item.playedAt).toLocaleDateString('pt-BR')}</small></span>
        <strong>{item.score}/{item.total}</strong>
      </article>) : <p className="journey-empty">Seu primeiro torneio pode começar quando você quiser. Escolha uma categoria e participe!</p>}
    </section>

    <p className="page-footnote">Seu progresso e histórico de torneios ficam salvos neste aparelho e navegador. Cada pessoa pode avançar no próprio ritmo.</p>
  </>;
}
