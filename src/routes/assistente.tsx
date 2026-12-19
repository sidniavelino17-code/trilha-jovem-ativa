import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import { metadata } from "@/lib/catalog";
import { TrilhaAssistant } from "@/components/app/assistant";

export const Route = createFileRoute("/assistente")({
  head: () => metadata("Assistente IA", "Planeje reuniões, atividades, quizzes e dinâmicas com o Assistente IA da Trilha Jovem Ativa."),
  component: AssistantPage,
});

function AssistantPage() {
  return (
    <>
      <div className="page-heading">
        <span className="eyebrow">IDEIAS, PLANEJAMENTO E CRIATIVIDADE</span>
        <h1><Sparkles size={25} aria-hidden="true" /> Assistente IA</h1>
        <p>Uma ajuda para transformar suas ideias em encontros especiais.</p>
      </div>
      <TrilhaAssistant />
    </>
  );
}
