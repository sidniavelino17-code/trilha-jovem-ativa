export type DailyChallenge = {
  title: string;
  theme: string;
  verse: string;
  reflection: string;
  action: string;
  prayer: string;
};

export const dailyChallenges: DailyChallenge[] = [
  { title: "Pratique a gentileza", theme: "Amor em atitudes", verse: "Efésios 4:32", reflection: "A bondade aparece nas pequenas escolhas do dia a dia.", action: "Faça hoje uma gentileza sincera por alguém, sem esperar reconhecimento.", prayer: "Peça a Deus um coração atento às necessidades das pessoas ao seu redor." },
  { title: "Ouça com atenção", theme: "Cuidado com o próximo", verse: "Tiago 1:19", reflection: "Ouvir com calma também é uma forma de demonstrar respeito.", action: "Separe alguns minutos para ouvir alguém sem interromper ou mexer no celular.", prayer: "Peça sabedoria para ouvir antes de responder." },
  { title: "Agradeça de propósito", theme: "Gratidão", verse: "1 Tessalonicenses 5:18", reflection: "A gratidão nos ajuda a reconhecer o bem que muitas vezes passa despercebido.", action: "Agradeça diretamente a uma pessoa por algo específico que ela fez.", prayer: "Apresente a Deus três motivos de gratidão de hoje." },
  { title: "Seja uma ponte", theme: "União", verse: "Romanos 12:10", reflection: "Pequenas atitudes podem aproximar pessoas e fortalecer amizades.", action: "Apresente duas pessoas do grupo que ainda não conversaram muito.", prayer: "Peça a Deus que ajude seu grupo a crescer em respeito e união." },
  { title: "Escolha palavras que edificam", theme: "Palavras e atitudes", verse: "Efésios 4:29", reflection: "Nossas palavras podem encorajar e trazer esperança.", action: "Ofereça uma palavra verdadeira de incentivo a alguém.", prayer: "Peça cuidado para usar palavras que ajudem, em vez de ferir." },
  { title: "Faça algo sem ser lembrado", theme: "Serviço", verse: "Colossenses 3:23", reflection: "Servir com dedicação não depende de aplausos.", action: "Ajude a organizar um espaço ou uma tarefa comum sem esperar que peçam.", prayer: "Peça disposição para servir com alegria e responsabilidade." },
  { title: "Reserve um tempo para a Palavra", theme: "Vida com Deus", verse: "Salmos 119:105", reflection: "A Palavra oferece direção para escolhas e caminhos.", action: "Leia o versículo indicado e anote uma atitude prática que ele inspira.", prayer: "Peça entendimento para colocar em prática o que aprendeu." },
  { title: "Inclua alguém", theme: "Acolhimento", verse: "Romanos 15:7", reflection: "Acolher é ajudar cada pessoa a sentir que existe espaço para ela.", action: "Convide alguém que costuma ficar de fora para participar de uma conversa ou atividade, respeitando sua vontade.", prayer: "Peça sensibilidade para perceber quem precisa de acolhimento." },
  { title: "Cumpra uma pequena responsabilidade", theme: "Compromisso", verse: "Lucas 16:10", reflection: "Fidelidade também se revela nas tarefas simples.", action: "Escolha uma tarefa pendente e conclua com atenção hoje.", prayer: "Peça constância para cumprir seus compromissos." },
  { title: "Leve paz a uma conversa", theme: "Respeito", verse: "Mateus 5:9", reflection: "Promover a paz começa por tratar as diferenças com respeito.", action: "Em uma conversa difícil, procure compreender o outro antes de responder.", prayer: "Peça equilíbrio e respeito nas suas conversas." },
  { title: "Compartilhe conhecimento", theme: "Aprendizado", verse: "Provérbios 1:5", reflection: "Aprender e compartilhar com humildade fortalece toda a comunidade.", action: "Compartilhe com alguém uma ideia útil que você aprendeu recentemente.", prayer: "Peça humildade para continuar aprendendo." },
  { title: "Reconheça uma qualidade", theme: "Valorização", verse: "Filipenses 2:3", reflection: "Valorizar o bem que existe nas pessoas fortalece relacionamentos.", action: "Reconheça uma qualidade ou esforço de alguém de maneira sincera.", prayer: "Peça um olhar generoso e livre de comparações." },
  { title: "Cuide do que é coletivo", theme: "Responsabilidade", verse: "Gálatas 6:2", reflection: "Cuidar do espaço e das necessidades comuns é uma forma prática de servir.", action: "Deixe melhor um espaço que você utiliza com outras pessoas.", prayer: "Peça disposição para contribuir com o bem de todos." },
  { title: "Tenha coragem para fazer o bem", theme: "Coragem", verse: "Gálatas 6:9", reflection: "Fazer o bem exige perseverança, mesmo quando ninguém percebe.", action: "Dê um pequeno passo em uma atitude correta que você vem adiando.", prayer: "Peça força para continuar fazendo o que é bom." }
];

export function getDailyChallenge(date: Date): DailyChallenge {
  const start = new Date(date.getFullYear(), 0, 0);
  const day = Math.floor((date.getTime() - start.getTime()) / 86400000);
  return dailyChallenges[(day - 1) % dailyChallenges.length];
}

export function getLocalDayKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
