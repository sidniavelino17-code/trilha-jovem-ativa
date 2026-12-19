import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Bot, CalendarDays, Lightbulb, LoaderCircle, Send, Sparkles, Users } from "lucide-react";
import { askTrilhaAssistant } from "@/lib/assistant";

type Message = { role: "user" | "assistant"; content: string };

const quickPrompts = [
  { icon: CalendarDays, label: "Planejar reunião", prompt: "Monte um roteiro de reunião de 45 minutos para um grupo de 12 jovens, com acolhimento, uma dinâmica e reflexão final." },
  { icon: Lightbulb, label: "Encontrar dinâmica", prompt: "Sugira três quebra-gelos do catálogo para um grupo que ainda não se conhece bem, sem precisar de materiais." },
  { icon: Sparkles, label: "Criar quiz bíblico", prompt: "Crie um quiz bíblico com 8 perguntas sobre parábolas de Jesus, quatro alternativas por pergunta e gabarito separado com referências." },
  { icon: Users, label: "Atividade em equipe", prompt: "Crie uma missão cooperativa de 20 minutos para um grupo de jovens, com participação voluntária e sem materiais especiais." },
];

export function TrilhaAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Olá! Sou o Assistente IA da Trilha Jovem Ativa. Posso ajudar a planejar reuniões, encontrar dinâmicas do catálogo, criar quizzes bíblicos e preparar desafios em equipe. O que vamos organizar hoje?",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading]);

  async function sendMessage(value = draft) {
    const question = value.trim();
    if (!question || loading) return;

    const nextMessages: Message[] = [...messages, { role: "user", content: question }];
    setMessages(nextMessages);
    setDraft("");
    setLoading(true);

    try {
      const answer = await askTrilhaAssistant(question, nextMessages);
      setMessages([...nextMessages, { role: "assistant", content: answer }]);
    } catch (error) {
      const message = error instanceof Error ? error.message : "";
      const friendlyMessage = /app.?check|403|permission|not.?enabled|not.?found/i.test(message)
        ? "O serviço de IA ainda precisa ser ativado no Firebase. No Console, abra Serviços de IA → Lógica de IA, clique em Começar e conclua a configuração da API Gemini Developer. Depois, confira a configuração do App Check."
        : "Não consegui conectar ao assistente agora. Confira se o Firebase AI Logic já foi ativado no Console do Firebase e tente novamente.";
      setMessages([...nextMessages, { role: "assistant", content: friendlyMessage }]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage();
    }
  }

  return (
    <section className="assistant-page" aria-label="Assistente IA">
      <div className="assistant-hero">
        <span className="assistant-orb"><Bot size={31} aria-hidden="true" /></span>
        <div>
          <span className="assistant-kicker">SEU PARCEIRO DE PLANEJAMENTO</span>
          <h2>Ideias que viram encontros.</h2>
          <p>Planeje, crie e adapte atividades para seu grupo.</p>
        </div>
      </div>

      <div className="assistant-quick">
        <div className="assistant-section-title">
          <strong>O que você quer preparar?</strong>
          <span>ATALHOS</span>
        </div>
        <div className="assistant-quick-grid">
          {quickPrompts.map(({ icon: Icon, label, prompt }) => (
            <button className="assistant-quick-card" type="button" key={label} onClick={() => void sendMessage(prompt)} disabled={loading}>
              <Icon size={19} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="assistant-chat">
        <div className="assistant-chat-heading">
          <span className="assistant-avatar"><Sparkles size={17} aria-hidden="true" /></span>
          <div><strong>Conversa com a IA</strong><span>Assistente para líderes</span></div>
          <span className="assistant-status">GEMINI</span>
        </div>

        <div className="assistant-messages" aria-live="polite" aria-relevant="additions">
          {messages.map((message, index) => (
            <div className={"assistant-message " + (message.role === "user" ? "from-user" : "from-assistant")} key={index}>
              {message.role === "assistant" && <span className="assistant-message-avatar"><Bot size={15} aria-hidden="true" /></span>}
              <p>{message.content}</p>
            </div>
          ))}
          {loading && (
            <div className="assistant-thinking"><LoaderCircle size={16} className="assistant-spinner" /> Preparando uma ideia para você...</div>
          )}
          <div ref={bottomRef} />
        </div>

        <form className="assistant-composer" onSubmit={handleSubmit}>
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ex.: monte uma reunião sobre união..."
            rows={2}
            maxLength={1200}
            aria-label="Escreva sua pergunta para o assistente"
            disabled={loading}
          />
          <button type="submit" aria-label="Enviar mensagem" disabled={loading || !draft.trim()}>
            {loading ? <LoaderCircle size={19} className="assistant-spinner" /> : <Send size={19} />}
          </button>
        </form>
        <p className="assistant-disclaimer">A IA pode cometer erros. Confira referências bíblicas e adapte as sugestões à realidade do grupo.</p>
      </div>
    </section>
  );
}
