import { getAI, getGenerativeModel, GoogleAIBackend } from "firebase/ai";
import { firebaseApp } from "@/lib/firebase";
import { activities, categories, normalize, type Activity } from "@/lib/catalog";

type ChatTurn = { role: "user" | "assistant"; content: string };

let cachedModel: ReturnType<typeof getGenerativeModel> | undefined;

function getModel() {
  if (!firebaseApp) {
    throw new Error("O Firebase ainda não foi inicializado neste navegador.");
  }

  if (!cachedModel) {
    const ai = getAI(firebaseApp, { backend: new GoogleAIBackend() });
    cachedModel = getGenerativeModel(ai, { model: "gemini-4-hydrogen" });
  }

  return cachedModel;
}

function findRelevantActivities(query: string): Activity[] {
  const words = normalize(query).split(/\\s+/).filter((word) => word.length > 2);
  if (!words.length) return [];

  return activities
    .map((activity) => {
      const category = categories.find((item) => item.id === activity.category)?.name ?? "";
      const title = normalize(activity.title);
      const summary = normalize(activity.summary);
      const objective = normalize(activity.objective);
      const details = normalize([activity.steps.join(" "), activity.tip, category].join(" "));
      const score = words.reduce((total, word) => {
        return total
          + (title.includes(word) ? 5 : 0)
          + (objective.includes(word) ? 3 : 0)
          + (summary.includes(word) ? 2 : 0)
          + (details.includes(word) ? 1 : 0);
      }, 0);
      return { activity, category, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 7)
    .map((item) => item.activity);
}

function formatActivity(activity: Activity): string {
  const category = categories.find((item) => item.id === activity.category)?.name ?? activity.category;
  return [
    "- " + activity.title + " (" + category + ")",
    "Objetivo: " + activity.objective,
    "Público: " + activity.people + " | Duração: " + activity.duration,
    "Materiais: " + activity.materials,
    "Resumo: " + activity.summary,
    "Etapas: " + activity.steps.slice(0, 3).join(" "),
  ].join("\\n");
}

export async function askTrilhaAssistant(question: string, history: ChatTurn[]): Promise<string> {
  const matches = findRelevantActivities(question);
  const catalogContext = matches.length
    ? matches.map(formatActivity).join("\\n\\n")
    : "Nenhuma atividade do catálogo foi identificada com segurança para este pedido. Não invente nomes de atividades existentes.";

  const conversation = history
    .slice(-8)
    .map((turn) => (turn.role === "user" ? "Líder: " : "Assistente: ") + turn.content)
    .join("\\n");

  const prompt = [
    "Você é o Assistente IA da Trilha Jovem Ativa, um aplicativo para apoiar líderes de grupos de jovens.",
    "Responda sempre em português brasileiro, com clareza, acolhimento e orientações práticas.",
    "Ajude a planejar reuniões, sugerir atividades, criar quizzes, organizar dinâmicas, adaptar brincadeiras e preparar reflexões bíblicas.",
    "Quando montar uma reunião, sugira objetivo, sequência com tempo, materiais, atividade principal e encerramento.",
    "Quando recomendar uma atividade existente, use somente os títulos presentes no catálogo abaixo e preserve suas orientações. Se não houver correspondência, diga isso e crie uma sugestão nova claramente identificada como nova.",
    "Ao criar quizzes bíblicos, apresente perguntas claras, alternativas, gabarito separado e referências bíblicas. Não invente citações literais; indique a referência e recomende conferir a tradução usada pelo grupo.",
    "Todas as propostas devem ser seguras, inclusivas e adequadas a adolescentes e jovens: participação voluntária, sem humilhação, exposição pessoal, pressão emocional, contato físico sem consentimento, desafios perigosos ou gastos obrigatórios.",
    "Não solicite dados pessoais dos participantes. Não trate o assistente como substituto de responsáveis, profissionais ou apoio presencial quando uma situação exigir ajuda humana.",
    "Organize respostas longas com títulos curtos e listas. Se faltarem detalhes, faça uma proposta inicial com suposições razoáveis e informe quais foram.",
    "",
    "ATIVIDADES DO CATÁLOGO QUE PODEM SER RELEVANTES:",
    catalogContext,
    "",
    "HISTÓRICO RECENTE:",
    conversation || "Sem histórico anterior.",
    "",
    "PEDIDO ATUAL DO LÍDER:",
    question,
  ].join("\\n");

  const result = await getModel().generateContent(prompt);
  const answer = result.response.text().trim();
  if (!answer) throw new Error("A IA não retornou uma resposta. Tente novamente.");
  return answer;
}
