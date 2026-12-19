import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, CheckCircle2, CircleHelp, RotateCcw, Trophy, XCircle } from "lucide-react";
import { metadata } from "@/lib/catalog";
import { BackLink } from "@/components/app/shell";

const questions = [
  { question: "Quem construiu a arca antes do dilúvio?", options: ["Moisés", "Noé", "Abraão", "Davi"], answer: 1, reference: "Gênesis 6:13–22", explanation: "Deus orientou Noé a construir a arca." },
  { question: "Em qual cidade Jesus nasceu?", options: ["Nazaré", "Jerusalém", "Belém", "Jericó"], answer: 2, reference: "Mateus 2:1", explanation: "Jesus nasceu em Belém da Judeia." },
  { question: "Quem foi lançado na cova dos leões?", options: ["Daniel", "José", "Elias", "Pedro"], answer: 0, reference: "Daniel 6:16", explanation: "Daniel foi lançado na cova, e Deus o guardou." },
  { question: "Quantos discípulos Jesus escolheu como apóstolos?", options: ["7", "10", "12", "40"], answer: 2, reference: "Lucas 6:13", explanation: "Jesus escolheu doze discípulos, aos quais chamou apóstolos." },
  { question: "Quem derrotou Golias?", options: ["Saul", "Davi", "Salomão", "Josué"], answer: 1, reference: "1 Samuel 17:45–50", explanation: "Davi enfrentou Golias confiando em Deus." },
  { question: "Qual é o primeiro livro da Bíblia?", options: ["Êxodo", "Salmos", "Mateus", "Gênesis"], answer: 3, reference: "Gênesis 1:1", explanation: "Gênesis abre a Bíblia com o relato da criação." },
  { question: "Quem recebeu os Dez Mandamentos?", options: ["Moisés", "Arão", "Josué", "Samuel"], answer: 0, reference: "Êxodo 31:18", explanation: "Moisés recebeu as tábuas da aliança." },
  { question: "Qual discípulo negou conhecer Jesus três vezes?", options: ["João", "Tomé", "Pedro", "André"], answer: 2, reference: "Lucas 22:54–62", explanation: "Pedro negou Jesus três vezes antes do cantar do galo." },
  { question: "Qual destes é um fruto do Espírito citado em Gálatas?", options: ["Orgulho", "Paciência", "Inveja", "Vaidade"], answer: 1, reference: "Gálatas 5:22–23", explanation: "A paciência aparece na lista do fruto do Espírito." },
  { question: "Quem interpretou os sonhos do faraó no Egito?", options: ["José", "Daniel", "Elias", "Neemias"], answer: 0, reference: "Gênesis 41", explanation: "José explicou os sonhos do faraó e orientou a preparação para os anos de fome." },
];

export const Route = createFileRoute("/quiz")({
  head: () => metadata("Quiz bíblico", "Teste seus conhecimentos bíblicos com perguntas e respostas."),
  component: BibleQuiz,
});

function BibleQuiz() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const finished = index >= questions.length;
  const current = questions[index];

  function choose(option: number) {
    if (selected !== null) return;
    setSelected(option);
    if (option === current.answer) setScore((value) => value + 1);
  }

  function next() {
    setIndex((value) => value + 1);
    setSelected(null);
  }

  function restart() {
    setIndex(0);
    setSelected(null);
    setScore(0);
  }

  return (
    <>
      <BackLink />
      <div className="page-heading">
        <span className="eyebrow">APRENDA BRINCANDO</span>
        <h1><CircleHelp size={25} aria-hidden="true" /> Quiz bíblico</h1>
        <p>Perguntas e respostas para aprender mais sobre a Bíblia.</p>
      </div>
      <section className="progress-panel">
        {finished ? (
          <>
            <Trophy size={30} aria-hidden="true" />
            <span className="small-label">RESULTADO FINAL</span>
            <strong>{score} de {questions.length}</strong>
            <p>{score === questions.length ? "Excelente! Você acertou todas." : "Muito bem por participar! Continue aprendendo e consulte as referências."}</p>
            <button className="primary-button" onClick={restart}><RotateCcw size={17} /> Jogar novamente</button>
          </>
        ) : (
          <>
            <div className="section-heading">
              <span className="small-label">PERGUNTA {index + 1} DE {questions.length}</span>
              <span>{score} acertos</span>
            </div>
            <div className="progress-track" role="progressbar" aria-label="Progresso do quiz" aria-valuenow={index} aria-valuemin={0} aria-valuemax={questions.length}>
              <span style={{ width: `${(index / questions.length) * 100}%` }} />
            </div>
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
                <span><BookOpen size={15} aria-hidden="true" /> Referência: {current.reference}</span>
                <button className="primary-button" onClick={next}>{index === questions.length - 1 ? "Ver resultado" : "Próxima pergunta"}</button>
              </div>
            )}
          </>
        )}
      </section>
      <p className="page-footnote">Confira as referências na tradução bíblica utilizada pelo seu grupo.</p>
    </>
  );
}
