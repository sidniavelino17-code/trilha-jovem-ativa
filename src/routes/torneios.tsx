import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, BookOpen, Brain, CheckCircle2, Clock3, RotateCcw, Sparkles, Trophy, XCircle } from 'lucide-react';
import { metadata } from '@/lib/catalog';
import { questionBank, type QuizQuestion } from '@/lib/quiz-questions';
import { supabase } from '@/integrations/supabase/client';
import { recordMemberActivity } from '@/lib/member-activity';
import { readTournamentHistory, saveTournamentResult, type TournamentResult } from '@/lib/tournament-history';
import { BackLink } from '@/components/app/shell';

type Category = 'Mix de categorias' | QuizQuestion['category'];
const categories: Category[] = ['Mix de categorias', 'Bíblia', 'Conhecimentos gerais', 'Pegadinhas'];

function shuffle<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function drawTournament(bank: QuizQuestion[], category: Category, amount: number): QuizQuestion[] {
  if (category !== 'Mix de categorias') return shuffle(bank.filter(item => item.category === category)).slice(0, amount);
  const general = shuffle(bank.filter(item => item.category === 'Conhecimentos gerais'));
  const bible = shuffle(bank.filter(item => item.category === 'Bíblia'));
  const tricky = shuffle(bank.filter(item => item.category === 'Pegadinhas'));
  const generalCount = Math.ceil(amount / 3);
  const bibleCount = Math.floor(amount / 3);
  const trickyCount = amount - generalCount - bibleCount;
  return shuffle([
    ...general.slice(0, generalCount),
    ...bible.slice(0, bibleCount),
    ...tricky.slice(0, trickyCount),
  ]);
}

export const Route = createFileRoute('/torneios')({
  head: () => metadata('Torneios de conhecimento', 'Participe de rodadas de conhecimento bíblico, geral e desafios de raciocínio.'),
  component: Tournaments,
});

function Tournaments() {
  const [category, setCategory] = useState<Category>('Mix de categorias');
  const [amount, setAmount] = useState(10);
  const [round, setRound] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState<TournamentResult[]>([]);
  const [started, setStarted] = useState(false);
  const customQuestions = useQuery({
    queryKey: ['tournament-custom-questions'],
    queryFn: async () => {
      const { data, error } = await supabase.from('admin_quiz_questions')
        .select('question,options,answer,category,difficulty,reference,explanation,reflection')
        .eq('active', true);
      if (error) return [] as QuizQuestion[];
      return (data ?? []).map(item => ({
        question: item.question,
        options: item.options as [string, string, string, string],
        answer: item.answer,
        category: item.category,
        difficulty: item.difficulty,
        reference: item.reference ?? undefined,
        explanation: item.explanation,
        reflection: item.reflection ?? undefined,
      } satisfies QuizQuestion));
    },
  });
  const bank = useMemo(() => [...questionBank, ...(customQuestions.data ?? [])], [customQuestions.data]);
  const finished = started && index >= round.length;
  const current = round[index];

  useEffect(() => {
    setHistory(readTournamentHistory());
  }, []);

  function begin() {
    const next = drawTournament(bank, category, amount);
    setRound(next);
    setIndex(0);
    setSelected(null);
    setScore(0);
    setStarted(next.length > 0);
  }

  function answer(option: number) {
    if (selected !== null || !current) return;
    setSelected(option);
    if (option === current.answer) setScore(value => value + 1);
  }

  function next() {
    if (index < round.length - 1) {
      setIndex(value => value + 1);
      setSelected(null);
      return;
    }
    const finalScore = score;
    const result: TournamentResult = {
      id: String(Date.now()),
      category,
      score: finalScore,
      total: round.length,
      playedAt: new Date().toISOString(),
    };
    setHistory(saveTournamentResult(result));
    void recordMemberActivity('quiz_completed', 'torneio:' + category + ':' + finalScore + '/' + round.length);
    setIndex(round.length);
  }

  function reset() {
    setStarted(false);
    setRound([]);
    setIndex(0);
    setSelected(null);
    setScore(0);
  }

  return <>
    <BackLink />
    <div className="page-heading">
      <span className="eyebrow">DESAFIE SEU CONHECIMENTO</span>
      <h1><Trophy size={25} aria-hidden="true" /> Torneios de conhecimento</h1>
      <p>Rodadas especiais com perguntas bíblicas, conhecimentos gerais e pegadinhas.</p>
    </div>
    <details className="simple-help-panel"><summary>Como participar de um torneio?</summary><p>Escolha a categoria e a quantidade de perguntas antes de iniciar. Leia cada questão com atenção, selecione uma resposta e acompanhe o resultado ao final da rodada. Você pode experimentar outra categoria ou repetir uma rodada para aprender mais.</p></details>

    {!started ? <section className="tournament-setup">
      <div className="tournament-intro-icon"><Brain size={28} /></div>
      <h2>Prepare sua rodada</h2>
      <p>Escolha uma categoria e o tamanho do desafio. Cada rodada traz perguntas diferentes.</p>
      <label htmlFor="tournament-category">Categoria</label>
      <select id="tournament-category" value={category} onChange={event => setCategory(event.target.value as Category)}>
        {categories.map(item => <option key={item} value={item}>{item}</option>)}
      </select>
      <label htmlFor="tournament-amount">Quantidade de perguntas</label>
      <select id="tournament-amount" value={amount} onChange={event => setAmount(Number(event.target.value))}>
        <option value={10}>10 perguntas · Rodada rápida</option>
        <option value={15}>15 perguntas · Rodada média</option>
        <option value={20}>20 perguntas · Grande desafio</option>
      </select>
      <button className="primary-button" type="button" onClick={begin} disabled={customQuestions.isPending}>
        {customQuestions.isPending ? 'Preparando perguntas...' : 'Começar torneio'} <ArrowRight size={17} />
      </button>
      <small className="tournament-bank-note">{bank.length} perguntas disponíveis · As 600 perguntas originais continuam preservadas.</small>
    </section> : finished ? <section className="tournament-result">
      <Trophy size={36} aria-hidden="true" />
      <span className="small-label">RESULTADO DO TORNEIO</span>
      <strong>{score} de {round.length}</strong>
      <p>{Math.round(score / round.length * 100)}% de aproveitamento nesta rodada.</p>
      <p>{score === round.length ? 'Rodada perfeita! Excelente atenção.' : score >= round.length * .7 ? 'Muito bom! Continue aprendendo e evoluindo.' : 'Cada rodada é uma oportunidade para aprender mais.'}</p>
      <button className="primary-button" onClick={begin}><RotateCcw size={17} /> Jogar novamente</button>
      <button className="secondary-button" onClick={reset}>Escolher outra categoria</button>
    </section> : <section className="progress-panel tournament-question">
      <div className="section-heading">
        <span className="small-label">PERGUNTA {index + 1} DE {round.length}</span>
        <span>{score} acertos</span>
      </div>
      <div className="progress-track" role="progressbar" aria-label="Progresso do torneio" aria-valuenow={index} aria-valuemin={0} aria-valuemax={round.length}>
        <span style={{ width: (index / round.length * 100) + '%' }} />
      </div>
      <div className="quiz-category-label"><Sparkles size={14} /> {current.category} · {current.difficulty}</div>
      <h2>{current.question}</h2>
      <div className="quiz-options">
        {current.options.map((option, optionIndex) => {
          const correct = selected !== null && optionIndex === current.answer;
          const wrong = selected === optionIndex && optionIndex !== current.answer;
          return <button key={optionIndex} type="button" className={'quiz-option ' + (correct ? 'correct' : '') + (wrong ? ' incorrect' : '')} disabled={selected !== null} onClick={() => answer(optionIndex)}>
            <span>{String.fromCharCode(65 + optionIndex)}</span>{option}
            {correct && <CheckCircle2 size={18} />}
            {wrong && <XCircle size={18} />}
          </button>;
        })}
      </div>
      {selected !== null && <div className="quiz-feedback" role="status">
        <strong>{selected === current.answer ? 'Resposta correta!' : 'Vamos aprender juntos!'}</strong>
        <p>{current.explanation}</p>
        {current.reference && <span><BookOpen size={15} /> Referência: {current.reference}</span>}
        {current.reflection && <p><strong>Para refletir:</strong> {current.reflection}</p>}
        <button className="primary-button" onClick={next}>{index === round.length - 1 ? 'Finalizar torneio' : 'Próxima pergunta'}</button>
      </div>}
    </section>}

    {!!history.length && <section className="tournament-history">
      <div className="section-heading"><h2><Clock3 size={15} /> SEUS ÚLTIMOS RESULTADOS</h2><span>{history.length} registrados neste aparelho</span></div>
      {history.slice(0, 5).map(item => <article className="tournament-history-row" key={item.id}>
        <span><strong>{item.category}</strong><small>{new Date(item.playedAt).toLocaleDateString('pt-BR')}</small></span>
        <strong>{item.score}/{item.total}</strong>
      </article>)}
    </section>}
    <p className="page-footnote">O histórico fica salvo neste aparelho e navegador. Limpar os dados do navegador apaga esses resultados.</p>
  </>;
}
