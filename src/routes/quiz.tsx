import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BookOpen, CheckCircle2, CircleHelp, RotateCcw, Trophy, XCircle, Sparkles } from "lucide-react";
import { metadata } from "@/lib/catalog";
import { BackLink } from "@/components/app/shell";
import { questionBank, TOTAL_QUESTIONS, type QuizQuestion } from "@/lib/quiz-questions";
import { recordMemberActivity } from "@/lib/member-activity";
import { supabase } from "@/integrations/supabase/client";

const QUESTIONS_PER_ROUND = 10;

function drawRound(bank: QuizQuestion[] = questionBank): QuizQuestion[] {
  const pick = (category: QuizQuestion["category"], amount: number) => {
    const pool = bank.filter((item) => item.category === category);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool.slice(0, amount);
  };
  const selected = [
    ...pick("Conhecimentos gerais", 4),
    ...pick("Bíblia", 3),
    ...pick("Pegadinhas", 3),
  ];
  for (let i = selected.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [selected[i], selected[j]] = [selected[j], selected[i]];
  }
  return selected.slice(0, Math.min(QUESTIONS_PER_ROUND, bank.length));
}

export const Route = createFileRoute("/quiz")({
  head: () => metadata("Quiz de conhecimentos", "Teste seus conhecimentos gerais, bíblicos e desafios de raciocínio com pegadinhas."),
  component: BibleQuiz,
});

function BibleQuiz() {
  const customQuestions = useQuery({
    queryKey: ["quiz-custom-questions"],
    queryFn: async () => {
      const { data, error } = await supabase.from("admin_quiz_questions").select("id,question,options,answer,category,difficulty,reference,explanation,reflection").eq("active", true);
      if (error) return [] as QuizQuestion[];
      return (data ?? []).map((item) => ({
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
  const allQuestions = useMemo(() => [...questionBank, ...(customQuestions.data ?? [])], [customQuestions.data]);
  const [round, setRound] = useState<QuizQuestion[]>(() => drawRound(questionBank));
  useEffect(() => {
    if (customQuestions.data?.length) setRound(drawRound(allQuestions));
  }, [customQuestions.data, allQuestions]);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const finished = index >= round.length;
  const current = round[index];

  function choose(option: number) {
    if (selected !== null || !current) return;
    setSelected(option);
    if (option === current.answer) setScore((value) => value + 1);
  }

  function next() {
    if (index === round.length - 1) void recordMemberActivity("quiz_completed", String(score) + "/" + String(round.length));
    setIndex((value) => value + 1);
    setSelected(null);
  }

  function restart() {
    setRound(drawRound(allQuestions));
    setIndex(0);
    setSelected(null);
    setScore(0);
  }

  const generalCount = allQuestions.filter((item) => item.category === "Conhecimentos gerais").length;
  const bibleCount = allQuestions.filter((item) => item.category === "Bíblia").length;
  const trickCount = allQuestions.filter((item) => item.category === "Pegadinhas").length;

  return (
    <>
      <BackLink />
      <div className="page-heading">
        <span className="eyebrow">APRENDA BRINCANDO</span>
        <h1><CircleHelp size={25} aria-hidden="true" /> Quiz de conhecimentos</h1>
        <p>Responda, aprenda e avance uma pergunta por vez.</p>
        <details className="simple-help-panel"><summary><CircleHelp size={15}/> Como funciona?</summary><p>São até 10 perguntas por rodada. Escolha uma alternativa para ver a explicação e, quando estiver pronto, toque em “Próxima pergunta”. No final, confira sua pontuação e poderá iniciar outra rodada.</p></details>
      </div>
      <section className="progress-panel">
        {finished ? (
          <>
            <Trophy size={30} aria-hidden="true" />
            <span className="small-label">RESULTADO DA RODADA</span>
            <strong>{score} de {round.length}</strong>
            <p>{score === round.length ? "Excelente! Você acertou todas." : "Muito bem por participar! Cada pergunta é uma oportunidade de aprender."}</p>
            <button className="primary-button" onClick={restart}><RotateCcw size={17} /> Nova rodada</button>
          </>
        ) : (
          <>
            <div className="section-heading">
              <span className="small-label">PERGUNTA {index + 1} DE {round.length}</span>
              <span>{score} acertos</span>
            </div>
            <div className="progress-track" role="progressbar" aria-label="Progresso do quiz" aria-valuenow={index} aria-valuemin={0} aria-valuemax={round.length}>
              <span style={{ width: `${(index / round.length) * 100}%` }} />
            </div>
            <div className="quiz-category-label"><Sparkles size={14} /> {current.category} · {current.difficulty}</div>
            <h2>{current.question}</h2>
            <div className="quiz-options">
              {current.options.map((option, optionIndex) => {
                const isCorrect = selected !== null && optionIndex === current.answer;
                const isWrong = selected === optionIndex && optionIndex !== current.answer;
                return (
                  <button
                    key={option}
                    type="button"
                    className={`quiz-option ${isCorrect ? "correct" : ""} ${isWrong ? "incorrect" : ""}`}
                    onClick={() => choose(optionIndex)}
                    disabled={selected !== null}
                  >
                    <span>{String.fromCharCode(65 + optionIndex)}</span>{option}
                    {isCorrect && <CheckCircle2 size={18} />}
                    {isWrong && <XCircle size={18} />}
                  </button>
                );
              })}
            </div>
            {selected !== null && (
              <div className="quiz-feedback" role="status">
                <strong>{selected === current.answer ? "Resposta correta!" : "Vamos aprender juntos!"}</strong>
                <p>{current.explanation}</p>
                {current.reference && <span><BookOpen size={15} aria-hidden="true" /> Referência: {current.reference}</span>}
                {current.reflection && <p><strong>Para refletir:</strong> {current.reflection}</p>}
                <button className="primary-button" onClick={next}>{index === round.length - 1 ? "Ver resultado" : "Próxima pergunta"}</button>
              </div>
            )}
          </>
        )}
      </section>
      <div className="page-footnote">
        <p><strong>Banco atual: {TOTAL_QUESTIONS + (customQuestions.data?.length ?? 0)} perguntas</strong></p>
        <p>{generalCount} de conhecimentos gerais · {bibleCount} bíblicas · {trickCount} pegadinhas</p>
        <p>Cada rodada mistura 4 perguntas gerais, 3 bíblicas e 3 pegadinhas, em ordem aleatória. O banco será ampliado em novos lotes.</p>
      </div>
    </>
  );
}
