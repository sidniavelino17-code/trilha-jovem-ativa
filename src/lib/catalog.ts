export type Activity = { id: string; category: string; title: string; summary: string; objective: string; people: string; duration: string; materials: string; free: string; steps: string[]; tip: string };
export type ActivitySummary = Pick<Activity, "id" | "category" | "title" | "summary" | "people" | "duration">;
export const categories = [
  { id: 'quebra-gelo', name: 'Quebra-gelo', emoji: '🧊', description: 'O primeiro passo para se sentir em casa.' },
  { id: 'integracao', name: 'Integração', emoji: '🤝', description: 'De desconhecidos a um só grupo.' },
  { id: 'descontracao', name: 'Descontração', emoji: '😄', description: 'Leveza, risadas e boas memórias.' },
  { id: 'reflexao', name: 'Reflexão', emoji: '💭', description: 'Uma pausa para olhar para dentro.' },
  { id: 'jogos-e-desafios', name: 'Jogos e desafios', emoji: '🏆', description: 'Cooperação que entra em jogo.' },
  { id: 'comunhao', name: 'Comunhão', emoji: '❤️', description: 'Cuidar uns dos outros na prática.' },
  { id: 'fe-e-proposito', name: 'Fé e propósito', emoji: '🙏', description: 'Pequenos passos, um propósito maior.' },
  { id: 'com-a-biblia', name: 'Com a Bíblia', emoji: '📖', description: 'A Palavra vivida e compartilhada.' },
  { id: 'conversas-e-conexoes', name: 'Conversas e conexões', emoji: '💬', description: 'Escutar com atenção, conhecer de verdade.' },
  { id: 'momentos-de-avivamento', name: 'Momentos de avivamento', emoji: '🔥', description: 'Tempo de oração, entrega e renovação.' },
  { id: 'pequenos-grupos-e-celulas', name: 'Pequenos grupos e células', emoji: '👥', description: 'Encontros pequenos, vínculos profundos.' },
  { id: 'eventos-especiais', name: 'Eventos especiais', emoji: '🎉', description: 'Encontros que ficam na memória.' },
];
export const activities: ActivitySummary[] = [
  {
    "id": "teia-de-conexao",
    "category": "quebra-gelo",
    "title": "A Teia de Conexão",
    "summary": "Um novelo transforma apresentações em uma teia coletiva.",
    "people": "6 ou mais pessoas",
    "duration": "15–20 min"
  },
  {
    "id": "tres-coisas-sobre-mim",
    "category": "quebra-gelo",
    "title": "Três Coisas Sobre Mim",
    "summary": "Duas verdades e uma invenção iniciam boas conversas.",
    "people": "5 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "no-humano",
    "category": "quebra-gelo",
    "title": "O Nó Humano",
    "summary": "Um desafio cooperativo para encontrar uma saída em equipe.",
    "people": "8–15 por grupo",
    "duration": "10–15 min"
  },
  {
    "id": "bingo-de-rostos",
    "category": "quebra-gelo",
    "title": "Bingo de Rostos",
    "summary": "Encontre pessoas que combinam com pistas divertidas.",
    "people": "10 ou mais pessoas",
    "duration": "15–20 min"
  },
  {
    "id": "tempestade-do-conhecer",
    "category": "quebra-gelo",
    "title": "A Tempestade do Conhecer",
    "summary": "Uma troca de lugares ajuda a memorizar nomes e preferências.",
    "people": "10 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "objeto-misterioso",
    "category": "quebra-gelo",
    "title": "O Objeto Misterioso",
    "summary": "Um objeto comum ganha usos inesperados numa rodada criativa.",
    "people": "6 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "escolhas-impossiveis",
    "category": "quebra-gelo",
    "title": "Escolhas Impossíveis",
    "summary": "Dilemas engraçados revelam gostos e preferências.",
    "people": "5 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "correio-humano",
    "category": "quebra-gelo",
    "title": "Correio Eletrônico Humano",
    "summary": "Uma sequência de gestos mostra como mensagens mudam.",
    "people": "10–20 pessoas",
    "duration": "10 min"
  },
  {
    "id": "espelho-do-vizinho",
    "category": "quebra-gelo",
    "title": "O Espelho do Vizinho",
    "summary": "Em duplas, um movimento inspira o outro.",
    "people": "4 ou mais pessoas, em duplas",
    "duration": "10 min"
  },
  {
    "id": "apresentacao-em-duplas",
    "category": "quebra-gelo",
    "title": "Apresentação em Duplas",
    "summary": "Conheça alguém e apresente essa pessoa ao grupo.",
    "people": "6 ou mais pessoas",
    "duration": "15 min"
  },
  {
    "id": "desenho-cego",
    "category": "quebra-gelo",
    "title": "O Desenho Cego",
    "summary": "Uma pessoa descreve e a outra desenha sem ver o modelo.",
    "people": "4 ou mais pessoas, em duplas",
    "duration": "10–15 min"
  },
  {
    "id": "palavras-cruzadas-humanas",
    "category": "quebra-gelo",
    "title": "Palavras Cruzadas Humanas",
    "summary": "O grupo se organiza para formar palavras em equipe.",
    "people": "10 ou mais pessoas",
    "duration": "15 min"
  },
  {
    "id": "bola-de-perguntas",
    "category": "quebra-gelo",
    "title": "Bola de Perguntas",
    "summary": "Uma bola sorteia perguntas leves para a roda.",
    "people": "6 ou mais pessoas",
    "duration": "15 min"
  },
  {
    "id": "cadeiras-musical-cooperativa",
    "category": "quebra-gelo",
    "title": "Dança das Cadeiras Musical Cooperativa",
    "summary": "O desafio é encontrar espaço para todos, sem eliminar ninguém.",
    "people": "8 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "mimica-emocoes",
    "category": "quebra-gelo",
    "title": "Mímica de Emoções",
    "summary": "Gestos e expressões representam emoções cotidianas.",
    "people": "6 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "sinal-secreto",
    "category": "quebra-gelo",
    "title": "O Sinal Secreto",
    "summary": "Descubra quem está iniciando os movimentos da roda.",
    "people": "8 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "fato-ou-ficcao",
    "category": "quebra-gelo",
    "title": "Fato ou Ficção Histórica",
    "summary": "Histórias curiosas desafiam o grupo a adivinhar.",
    "people": "5 ou mais pessoas",
    "duration": "15 min"
  },
  {
    "id": "palavra-proibida",
    "category": "quebra-gelo",
    "title": "A Palavra Proibida",
    "summary": "Uma palavra combinada deixa a conversa mais divertida.",
    "people": "8 ou mais pessoas",
    "duration": "Durante 15–20 min"
  },
  {
    "id": "circuito-acolhimento",
    "category": "quebra-gelo",
    "title": "O Circuito dos Abraços",
    "summary": "Forme pequenos grupos com gestos de acolhimento escolhidos por cada pessoa.",
    "people": "10 ou mais pessoas",
    "duration": "5–10 min"
  },
  {
    "id": "quebra-gelo-emoji",
    "category": "quebra-gelo",
    "title": "Quebra-Gelo do Emoji",
    "summary": "Um emoji ajuda a contar como foi a semana.",
    "people": "4 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "nome-gesto",
    "category": "quebra-gelo",
    "title": "Nome + Gesto",
    "summary": "Cada nome ganha um gesto fácil de lembrar.",
    "people": "6 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "tres-palavras-sobre-mim",
    "category": "quebra-gelo",
    "title": "Três Palavras Sobre Mim",
    "summary": "Três palavras resumem um interesse ou característica escolhida.",
    "people": "5 ou mais pessoas",
    "duration": "8–10 min"
  },
  {
    "id": "escolha-rapida",
    "category": "quebra-gelo",
    "title": "Escolha Rápida",
    "summary": "Respostas rápidas mostram preferências em comum.",
    "people": "8 ou mais pessoas",
    "duration": "10–12 min"
  },
  {
    "id": "objeto-misterioso-historia",
    "category": "quebra-gelo",
    "title": "Objeto Misterioso: História Relâmpago",
    "summary": "Um objeto passa de mão em mão e inspira uma pequena história.",
    "people": "6 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "meu-superpoder",
    "category": "quebra-gelo",
    "title": "Meu Superpoder",
    "summary": "Imagine uma habilidade útil para ajudar outras pessoas.",
    "people": "6 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "mapa-de-afinidades-quebra-gelo",
    "category": "quebra-gelo",
    "title": "Mapa de Afinidades",
    "summary": "Descubra quem compartilha um gosto ou interesse.",
    "people": "8 ou mais pessoas",
    "duration": "12 min"
  },
  {
    "id": "quem-ja",
    "category": "quebra-gelo",
    "title": "Quem Já...?",
    "summary": "Afirmações leves ajudam a encontrar experiências em comum.",
    "people": "8 ou mais pessoas",
    "duration": "12–15 min"
  },
  {
    "id": "emoji-humano",
    "category": "quebra-gelo",
    "title": "Emoji Humano",
    "summary": "Uma pose ou expressão representa um emoji escolhido.",
    "people": "6 ou mais pessoas",
    "duration": "8 min"
  },
  {
    "id": "adivinhe-o-hobby",
    "category": "quebra-gelo",
    "title": "Adivinhe o Hobby",
    "summary": "Mímicas revelam atividades favoritas.",
    "people": "6 ou mais pessoas",
    "duration": "10–12 min"
  },
  {
    "id": "linha-do-tempo-relampago",
    "category": "quebra-gelo",
    "title": "Linha do Tempo Relâmpago",
    "summary": "Organize uma linha de meses e descubra aniversários próximos.",
    "people": "8 ou mais pessoas",
    "duration": "8–10 min"
  },
  {
    "id": "batalha-do-som",
    "category": "quebra-gelo",
    "title": "Batalha do Som",
    "summary": "Duplas inventam uma assinatura sonora para se apresentar.",
    "people": "6 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "preferencias-em-movimento",
    "category": "quebra-gelo",
    "title": "Preferências em Movimento",
    "summary": "Quatro cantos representam escolhas do grupo.",
    "people": "8 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "historia-20-segundos",
    "category": "quebra-gelo",
    "title": "História de 20 Segundos",
    "summary": "Uma lembrança leve cabe em uma fala curta.",
    "people": "5 ou mais pessoas",
    "duration": "12 min"
  },
  {
    "id": "objeto-que-me-representa",
    "category": "quebra-gelo",
    "title": "Objeto que Me Representa",
    "summary": "Um objeto do ambiente ajuda a contar algo sobre você.",
    "people": "5 ou mais pessoas",
    "duration": "10–15 min"
  },
  {
    "id": "dupla-espelho",
    "category": "quebra-gelo",
    "title": "Dupla Espelho",
    "summary": "Movimentos em dupla ajudam a criar sintonia.",
    "people": "6 ou mais pessoas",
    "duration": "8–10 min"
  },
  {
    "id": "pergunta-na-testa",
    "category": "quebra-gelo",
    "title": "Pergunta na Testa",
    "summary": "Uma pergunta visível inicia conversas entre colegas.",
    "people": "8 ou mais pessoas",
    "duration": "12 min"
  },
  {
    "id": "nome-em-ritmo",
    "category": "quebra-gelo",
    "title": "Nome em Ritmo",
    "summary": "Palmas suaves ajudam a lembrar nomes.",
    "people": "6 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "ranking-impossivel",
    "category": "quebra-gelo",
    "title": "Ranking Impossível",
    "summary": "O grupo tenta ordenar preferências sem uma resposta única.",
    "people": "8 ou mais pessoas",
    "duration": "12 min"
  },
  {
    "id": "historia-uma-palavra",
    "category": "quebra-gelo",
    "title": "História com Uma Palavra",
    "summary": "Uma história coletiva nasce palavra por palavra.",
    "people": "6 ou mais pessoas",
    "duration": "8–10 min"
  },
  {
    "id": "troca-de-lugares",
    "category": "quebra-gelo",
    "title": "Troca de Lugares",
    "summary": "Uma frase simples faz o grupo descobrir afinidades.",
    "people": "8 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "cartao-apresentacao",
    "category": "quebra-gelo",
    "title": "Cartão de Apresentação",
    "summary": "Uma ficha curta ajuda a iniciar novas conversas.",
    "people": "6 ou mais pessoas",
    "duration": "12 min"
  },
  {
    "id": "siga-o-lider",
    "category": "quebra-gelo",
    "title": "Siga o Líder",
    "summary": "Um líder muda movimentos e o grupo acompanha.",
    "people": "8 ou mais pessoas",
    "duration": "10–12 min"
  },
  {
    "id": "memoria-dos-nomes",
    "category": "quebra-gelo",
    "title": "Memória dos Nomes",
    "summary": "Cada pessoa repete nomes e acrescenta uma informação leve.",
    "people": "6 a 15 pessoas",
    "duration": "12 min"
  },
  {
    "id": "dupla-60-segundos",
    "category": "quebra-gelo",
    "title": "Dupla de 60 Segundos",
    "summary": "Um minuto para encontrar três coisas em comum.",
    "people": "6 ou mais pessoas",
    "duration": "8 min"
  },
  {
    "id": "pergunta-inusitada",
    "category": "quebra-gelo",
    "title": "A Pergunta Inusitada",
    "summary": "Perguntas criativas abrem espaço para respostas espontâneas.",
    "people": "5 ou mais pessoas",
    "duration": "10 min"
  },
  {
    "id": "pdf-integracao-01",
    "category": "integracao",
    "title": "A Ponte da Amizade",
    "summary": "Aproximar quem já participa do grupo e quem está chegando, fazendo todos cooperarem numa construção conjunta.",
    "people": "Mínimo de 8 pessoas, em equipes de 4 a 6",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-integracao-02",
    "category": "integracao",
    "title": "O Escudo da Família",
    "summary": "Permitir que cada jovem se apresente e conheça melhor os demais por meio de um brasão pessoal.",
    "people": "Mínimo de 5 pessoas",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-integracao-03",
    "category": "integracao",
    "title": "O Desafio dos Pés Atados",
    "summary": "Fortalecer a confiança e a sincronia entre os participantes por meio de um deslocamento feito em conjunto.",
    "people": "Mínimo de 6 pessoas, em duplas ou trios",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-04",
    "category": "integracao",
    "title": "Teia de Elogios",
    "summary": "Criar um clima de acolhimento e valorização mútua entre os jovens.",
    "people": "Mínimo de 8 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-05",
    "category": "integracao",
    "title": "A Arca de Noé dos Sons",
    "summary": "Quebrar o gelo e fazer os participantes se encontrarem por meio de sons de animais.",
    "people": "Mínimo de 10 pessoas, sempre em número par",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-integracao-06",
    "category": "integracao",
    "title": "Quebra-Cabeça da Equipe",
    "summary": "Mostrar que cada pessoa é uma peça necessária para o grupo ficar completo.",
    "people": "Mínimo de 8 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-07",
    "category": "integracao",
    "title": "O Navio Afundando",
    "summary": "Estimular o acolhimento e a inclusão rápida de todos no grupo.",
    "people": "Mínimo de 10 pessoas",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-integracao-08",
    "category": "integracao",
    "title": "O Mural de Sonhos Compartilhados",
    "summary": "Criar vínculos a partir dos sonhos e projetos de cada jovem.",
    "people": "Mínimo de 5 pessoas",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-integracao-09",
    "category": "integracao",
    "title": "A Batalha dos Balões de Tornozelo",
    "summary": "Promover descontração e contato entre todos por meio de uma brincadeira movimentada.",
    "people": "Mínimo de 8 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-10",
    "category": "integracao",
    "title": "A Cadeira Quente da Gratidão",
    "summary": "Fazer cada jovem se sentir reconhecido e valorizado pelo grupo.",
    "people": "Mínimo de 6 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-11",
    "category": "integracao",
    "title": "Ilha do Tesouro Humana",
    "summary": "Desenvolver cooperação e cuidado mútuo numa travessia feita em equipe.",
    "people": "Mínimo de 8 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-12",
    "category": "integracao",
    "title": "A Corrente Humana Ilimitada",
    "summary": "Mostrar, de forma prática, a força que surge quando o grupo age unido.",
    "people": "Mínimo de 10 pessoas",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-integracao-13",
    "category": "integracao",
    "title": "O Presente Oculto",
    "summary": "Incentivar a generosidade e a atenção ao próximo dentro do grupo.",
    "people": "Mínimo de 6 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-14",
    "category": "integracao",
    "title": "Conversa de Calçada em Duplas",
    "summary": "Aprofundar amizades por meio de conversas rápidas e descontraídas.",
    "people": "Número par de participantes, mínimo de 4",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-15",
    "category": "integracao",
    "title": "O Círculo de Afinidades",
    "summary": "Fazer o grupo perceber, visualmente, quantas coisas os participantes têm em comum.",
    "people": "Mínimo de 8 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-16",
    "category": "integracao",
    "title": "Mímica em Corrente de Equipe",
    "summary": "Fazer as equipes cooperarem enquanto se divertem transmitindo uma ação só por gestos.",
    "people": "Mínimo de 8 pessoas, em duas equipes de 4",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-17",
    "category": "integracao",
    "title": "O Guia do Cego",
    "summary": "Vivenciar, na prática, o valor de confiar em alguém e de receber uma boa orientação.",
    "people": "Em duplas, mínimo de 4 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-18",
    "category": "integracao",
    "title": "A Torre de Copos Cooperativa",
    "summary": "Mostrar que uma meta grande só se alcança com sintonia e paciência de todo o grupo.",
    "people": "Mínimo de 6 pessoas, em equipes de 3 a 5",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-integracao-19",
    "category": "integracao",
    "title": "A Mão Amiga na Pintura",
    "summary": "Criar, de forma colaborativa e artística, um símbolo visual da união do grupo.",
    "people": "Mínimo de 6 pessoas",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-integracao-20",
    "category": "integracao",
    "title": "A Foto de Família Criativa",
    "summary": "Fechar o momento de integração registrando a comunhão do grupo de um jeito marcante.",
    "people": "Todo o grupo de jovens reunido",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-integracao-21",
    "category": "integracao",
    "title": "Missão em Duplas",
    "summary": "Aproximar os jovens por meio de pequenas tarefas de conversa e cooperação feitas em dupla.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-22",
    "category": "integracao",
    "title": "Bingo de Conexões",
    "summary": "Fazer os jovens circularem procurando colegas que combinem com as características escritas na cartela.",
    "people": "8 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-integracao-23",
    "category": "integracao",
    "title": "Ponte de Afinidades",
    "summary": "Formar pares a partir de interesses em comum e preparar uma breve apresentação feita em conjunto.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-24",
    "category": "integracao",
    "title": "Entrevista Cruzada",
    "summary": "Cada participante entrevista um colega e depois o apresenta ao restante do grupo.",
    "people": "6 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-integracao-25",
    "category": "integracao",
    "title": "Dupla Invertida",
    "summary": "Em dupla, descobrir algo que o outro faria de um jeito diferente do seu.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-integracao-26",
    "category": "integracao",
    "title": "Desafio dos Pontos em Comum",
    "summary": "As equipes precisam encontrar dez características que todos compartilham, evitando as mais óbvias.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-27",
    "category": "integracao",
    "title": "Rede de Gratidão",
    "summary": "Cada pessoa agradece publicamente a alguém por uma qualidade percebida na convivência.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-integracao-28",
    "category": "integracao",
    "title": "Construção Coletiva",
    "summary": "Grupos pequenos criam uma frase ou um símbolo que represente o grupo.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-29",
    "category": "integracao",
    "title": "Troca de Histórias",
    "summary": "Em dupla, cada um compartilha uma experiência marcante e depois conta a história do parceiro.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-integracao-30",
    "category": "integracao",
    "title": "Parceiro Secreto de Qualidades",
    "summary": "Cada jovem observa uma qualidade de um colega e a revela somente no final.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-31",
    "category": "integracao",
    "title": "Mapa do Grupo",
    "summary": "Montar um painel coletivo que revele gostos, talentos, sonhos, origens, habilidades e pontos de ligação entre os jovens.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-integracao-32",
    "category": "integracao",
    "title": "Desafio sem Falar",
    "summary": "Fazer a equipe se organizar e concluir uma tarefa usando apenas gestos e sinais, sem falar.",
    "people": "8 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-integracao-33",
    "category": "integracao",
    "title": "Círculo de Perguntas",
    "summary": "Cada jovem escolhe uma pergunta e conversa sobre ela com duas pessoas diferentes.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-34",
    "category": "integracao",
    "title": "Equipe de Um Minuto",
    "summary": "Pequenas equipes precisam resolver, juntas, uma tarefa cooperativa em apenas um minuto.",
    "people": "8 ou mais",
    "duration": "15 minutos no total"
  },
  {
    "id": "pdf-integracao-35",
    "category": "integracao",
    "title": "História Compartilhada",
    "summary": "Quartetos criam uma história incorporando fatos pessoais de todos os integrantes.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-36",
    "category": "integracao",
    "title": "Quem Combina Comigo?",
    "summary": "Diante de situações lidas pelo líder, cada um procura quem faria a mesma escolha que ele.",
    "people": "8 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-integracao-37",
    "category": "integracao",
    "title": "Duplas por Sorteio",
    "summary": "Números sorteados formam duplas que recebem uma missão de conversa.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-38",
    "category": "integracao",
    "title": "Caminho das Escolhas",
    "summary": "Perguntas com duas alternativas fazem os participantes se posicionar e conversar sobre suas escolhas.",
    "people": "8 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-integracao-39",
    "category": "integracao",
    "title": "Talento Escondido",
    "summary": "Cada um escreve um talento seu sem se identificar, e o grupo tenta descobrir quem é o autor.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-40",
    "category": "integracao",
    "title": "Desafio da Torre",
    "summary": "Equipes constroem, com copos de papel, a torre mais alta que conseguirem.",
    "people": "8 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-integracao-41",
    "category": "integracao",
    "title": "História em Três Objetos",
    "summary": "Duplas escolhem três objetos e contam uma história relacionando-os à própria vida.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-42",
    "category": "integracao",
    "title": "Conexão por Música",
    "summary": "Cada um apresenta uma música marcante para si e conversa sobre as lembranças e valores ligados a ela.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-integracao-43",
    "category": "integracao",
    "title": "Pergunta que Aproxima",
    "summary": "Duplas trocam perguntas escolhidas por elas e aprofundam a conversa a partir das respostas.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-44",
    "category": "integracao",
    "title": "Dupla Fotográfica",
    "summary": "Duplas tiram uma foto criativa que represente algo que elas têm em comum.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-integracao-45",
    "category": "integracao",
    "title": "Equipe Relâmpago",
    "summary": "Os grupos são remontados várias vezes e, a cada formação, cumprem uma microtarefa diferente.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-descontracao-01",
    "category": "descontracao",
    "title": "O Mestre Mandou Invertido",
    "summary": "Descontrair o grupo com uma brincadeira rápida de atenção e reação.",
    "people": "10 a 50 pessoas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-02",
    "category": "descontracao",
    "title": "Telefone Sem Fio de Mímicas",
    "summary": "Provocar risadas mostrando como um gesto muda ao passar de pessoa para pessoa.",
    "people": "8 a 15 pessoas por fila",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-descontracao-03",
    "category": "descontracao",
    "title": "Cenas Impossíveis",
    "summary": "Estimular improvisação e criatividade por meio de encenações curtas e inusitadas.",
    "people": "Mínimo de 6 pessoas, em duplas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-descontracao-04",
    "category": "descontracao",
    "title": "Trava-Línguas Velocidade",
    "summary": "Divertir o grupo com desafios de pronúncia feitos em ritmo acelerado.",
    "people": "Qualquer quantidade",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-05",
    "category": "descontracao",
    "title": "Corrida dos Sapatos",
    "summary": "Movimentar o grupo em uma competição leve, rápida e engraçada.",
    "people": "Mínimo de 10 pessoas, divididas em 2 equipes",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-descontracao-06",
    "category": "descontracao",
    "title": "Pobre Gatinho",
    "summary": "Criar um momento de riso coletivo ao tentar manter a seriedade diante de uma encenação engraçada.",
    "people": "Mínimo de 10 pessoas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-07",
    "category": "descontracao",
    "title": "Desenho nas Costas",
    "summary": "Trabalhar percepção pelo tato e comunicação sem palavras de forma divertida.",
    "people": "Qualquer quantidade, em duplas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-08",
    "category": "descontracao",
    "title": "A Grande Escultura",
    "summary": "Promover cooperação e expressão corporal ao montar uma imagem coletiva com os próprios corpos.",
    "people": "Mínimo de 12 pessoas, em grupos de 4 a 6",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-descontracao-09",
    "category": "descontracao",
    "title": "Dança das Cadeiras Sem Eliminação",
    "summary": "Adaptar a brincadeira clássica para que ninguém fique de fora e a cooperação aumente a cada rodada.",
    "people": "Mínimo de 10 pessoas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-10",
    "category": "descontracao",
    "title": "Troca de Roupas",
    "summary": "Gerar risadas com uma corrida de revezamento em que os participantes vestem peças engraçadas.",
    "people": "Mínimo de 8 pessoas, em 2 equipes",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-11",
    "category": "descontracao",
    "title": "História de Uma Palavra",
    "summary": "Construir uma narrativa coletiva e imprevisível, palavra por palavra.",
    "people": "8 a 20 pessoas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-12",
    "category": "descontracao",
    "title": "Estátua Engraçada",
    "summary": "Soltar o corpo e provocar risadas com poses congeladas ao parar a música.",
    "people": "Qualquer quantidade",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-descontracao-13",
    "category": "descontracao",
    "title": "Siga o Líder Invisível",
    "summary": "Exercitar observação e atenção ao tentar descobrir quem comanda os movimentos do círculo.",
    "people": "Mínimo de 10 pessoas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-14",
    "category": "descontracao",
    "title": "Alfabeto Temático Rápido",
    "summary": "Agilizar o raciocínio com respostas rápidas dentro de um tema, seguindo a ordem do alfabeto.",
    "people": "Mínimo de 6 pessoas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-15",
    "category": "descontracao",
    "title": "Troca de Lugares",
    "summary": "Movimentar o grupo enquanto os participantes descobrem características que têm em comum.",
    "people": "Mínimo de 10 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-descontracao-16",
    "category": "descontracao",
    "title": "Mímica de Objetos",
    "summary": "Fazer a turma identificar itens do dia a dia apenas pela encenação silenciosa de quem os utiliza.",
    "people": "Mínimo de 8 pessoas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-descontracao-17",
    "category": "descontracao",
    "title": "Palavra Proibida",
    "summary": "Treinar atenção e autocontrole respondendo a perguntas sem deixar escapar um termo previamente vetado.",
    "people": "Mínimo de 6 pessoas",
    "duration": "cerca de 10 minutos"
  },
  {
    "id": "pdf-descontracao-18",
    "category": "descontracao",
    "title": "Dueto Desafinado",
    "summary": "Divertir o grupo com apresentações musicais em dupla interpretadas de maneiras inusitadas.",
    "people": "Mínimo de 6 pessoas, em duplas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-descontracao-19",
    "category": "descontracao",
    "title": "Aperto de Mão Maluco",
    "summary": "Estimular a criatividade e a aproximação entre os jovens por meio de saudações inventadas em dupla.",
    "people": "Mínimo de 8 pessoas",
    "duration": "cerca de 10 minutos"
  },
  {
    "id": "pdf-descontracao-20",
    "category": "descontracao",
    "title": "Sopro na Bolinha",
    "summary": "Disputar, em duplas, quem consegue conduzir uma bolinha leve apenas soprando.",
    "people": "Mínimo de 8 pessoas, em duplas",
    "duration": "cerca de 10 minutos"
  },
  {
    "id": "pdf-descontracao-21",
    "category": "descontracao",
    "title": "Dublagem Maluca",
    "summary": "Gerar humor separando atuação e voz, de modo que uma dupla encena enquanto outra inventa as falas.",
    "people": "6 ou mais",
    "duration": "10 a 12 minutos"
  },
  {
    "id": "pdf-descontracao-22",
    "category": "descontracao",
    "title": "Estátua Bíblica",
    "summary": "Representar uma cena das Escrituras em posição imóvel para que os demais descubram qual é.",
    "people": "6 ou mais",
    "duration": "10 a 12 minutos"
  },
  {
    "id": "pdf-descontracao-23",
    "category": "descontracao",
    "title": "Desenho de Olhos Fechados",
    "summary": "Produzir desenhos sem enxergar o papel e se divertir com o resultado inesperado.",
    "people": "6 ou mais",
    "duration": "8 a 10 minutos"
  },
  {
    "id": "pdf-descontracao-24",
    "category": "descontracao",
    "title": "Mímica em Cadeia",
    "summary": "Transmitir uma frase apenas por gestos, de pessoa em pessoa, e observar como ela se transforma no caminho.",
    "people": "8 ou mais",
    "duration": "10 a 12 minutos"
  },
  {
    "id": "pdf-descontracao-25",
    "category": "descontracao",
    "title": "Narrador Improvisado",
    "summary": "Contar uma história inventada na hora a partir de um tema sorteado.",
    "people": "6 ou mais",
    "duration": "10 a 12 minutos"
  },
  {
    "id": "pdf-descontracao-26",
    "category": "descontracao",
    "title": "Riso Contagiante",
    "summary": "Provocar gargalhadas em cadeia a partir de uma risada forçada que se espalha pelo grupo.",
    "people": "8 ou mais",
    "duration": "6 a 8 minutos"
  },
  {
    "id": "pdf-descontracao-27",
    "category": "descontracao",
    "title": "Objeto com Nova Função",
    "summary": "Exercitar a imaginação atribuindo usos diferentes e engraçados a um item comum.",
    "people": "6 ou mais",
    "duration": "8 a 10 minutos"
  },
  {
    "id": "pdf-descontracao-28",
    "category": "descontracao",
    "title": "Comercial de 30 Segundos",
    "summary": "Criar, em equipe, uma propaganda bem-humorada e curtíssima para um objeto qualquer.",
    "people": "6 ou mais",
    "duration": "12 a 15 minutos"
  },
  {
    "id": "pdf-descontracao-29",
    "category": "descontracao",
    "title": "A Palavra Proibida",
    "summary": "Conversar sobre um assunto sem pronunciar determinados termos previamente vetados.",
    "people": "6 ou mais",
    "duration": "8 a 10 minutos"
  },
  {
    "id": "pdf-descontracao-30",
    "category": "descontracao",
    "title": "Dança Congelante",
    "summary": "Movimentar-se livremente e parar de repente ao sinal, seguindo comandos variados.",
    "people": "6 ou mais",
    "duration": "8 a 10 minutos"
  },
  {
    "id": "pdf-descontracao-31",
    "category": "descontracao",
    "title": "Entrevista Absurda",
    "summary": "Descontrair o grupo com uma entrevista improvisada feita só de perguntas bem fora do comum.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-descontracao-32",
    "category": "descontracao",
    "title": "Tradução Inventada",
    "summary": "Gerar risadas com uma conversa encenada que outra dupla “traduz” de forma totalmente inventada.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-descontracao-33",
    "category": "descontracao",
    "title": "Desafio do Sotaque",
    "summary": "Divertir o grupo lendo frases comuns com jeitos de falar bem diferentes do habitual.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-descontracao-34",
    "category": "descontracao",
    "title": "Objeto na Testa",
    "summary": "Fazer cada participante descobrir, por meio de perguntas ao grupo, qual objeto ou personagem está no papel colado em sua testa.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-descontracao-35",
    "category": "descontracao",
    "title": "História com Emoções",
    "summary": "Contar a mesma historinha várias vezes, mudando a emoção indicada a cada repetição.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-descontracao-36",
    "category": "descontracao",
    "title": "Jornal do Culto",
    "summary": "As equipes criam e apresentam notícias fictícias e engraçadas sobre o próprio encontro.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-descontracao-37",
    "category": "descontracao",
    "title": "Pose de Equipe",
    "summary": "Cada equipe monta, em poucos segundos, uma pose coletiva que represente a palavra anunciada.",
    "people": "6 ou mais",
    "duration": "8 minutos"
  },
  {
    "id": "pdf-descontracao-38",
    "category": "descontracao",
    "title": "Adivinhe pelo Som",
    "summary": "Identificar objetos apenas ouvindo o som que eles produzem.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-descontracao-39",
    "category": "descontracao",
    "title": "Frase Impossível",
    "summary": "Montar uma frase que faça sentido usando três palavras bem diferentes entre si.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-descontracao-40",
    "category": "descontracao",
    "title": "Repórter Relâmpago",
    "summary": "Responder de improviso a perguntas rápidas e inesperadas, como numa entrevista-relâmpago.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-descontracao-41",
    "category": "descontracao",
    "title": "Cadeira do Personagem",
    "summary": "Um participante senta na “cadeira” e responde às perguntas do grupo como se fosse o personagem sorteado.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-descontracao-42",
    "category": "descontracao",
    "title": "Desenho Coletivo",
    "summary": "Construir um desenho em sequência, com cada pessoa acrescentando uma parte sem saber a intenção de quem desenhou antes.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-descontracao-43",
    "category": "descontracao",
    "title": "Aplauso Criativo",
    "summary": "Cada equipe inventa um jeito próprio e original de aplaudir e o apresenta ao grupo.",
    "people": "6 ou mais",
    "duration": "8 minutos"
  },
  {
    "id": "pdf-descontracao-44",
    "category": "descontracao",
    "title": "Estátua em Dupla",
    "summary": "As duplas representam situações sorteadas ficando imóveis como estátuas por cinco segundos.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-descontracao-45",
    "category": "descontracao",
    "title": "História ao Contrário",
    "summary": "A partir do final já dado de uma história, a equipe improvisa o caminho que levou até aquele desfecho.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-reflexao-01",
    "category": "reflexao",
    "title": "A Linha do Tempo",
    "summary": "Aproximar os jovens ao compartilhar experiências importantes e lições que a história de cada um trouxe.",
    "people": "Pelo menos 4 pessoas",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-reflexao-02",
    "category": "reflexao",
    "title": "A Mala da Vida",
    "summary": "Ajudar cada jovem a perceber o que realmente importa guardar na própria caminhada e o que já pode deixar para trás.",
    "people": "Pelo menos 4 pessoas",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-reflexao-03",
    "category": "reflexao",
    "title": "Cadeira do Agradecimento",
    "summary": "Estimular reconhecimento e gratidão por pessoas que tiveram papel importante na vida dos participantes.",
    "people": "Pelo menos 5 pessoas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-04",
    "category": "reflexao",
    "title": "A Teia de Aprendizados",
    "summary": "Mostrar visualmente como as experiências e lições de cada um se conectam e sustentam o grupo.",
    "people": "Pelo menos 8 pessoas",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-reflexao-05",
    "category": "reflexao",
    "title": "O Valor do Espelho",
    "summary": "Fortalecer a autoestima ao ajudar cada jovem a reconhecer qualidades próprias e o valor que tem.",
    "people": "Pelo menos 4 pessoas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-06",
    "category": "reflexao",
    "title": "Pegadas no Caminho",
    "summary": "Levar o grupo a pensar sobre o legado e as marcas que cada um deseja deixar na vida das pessoas.",
    "people": "Pelo menos 5 pessoas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-reflexao-07",
    "category": "reflexao",
    "title": "O Nó da Questão",
    "summary": "Trabalhar cooperação e paciência diante de problemas que parecem complicados demais para resolver sozinho.",
    "people": "Grupos de 6 a 10 pessoas",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-reflexao-08",
    "category": "reflexao",
    "title": "A Vela e a Luz",
    "summary": "Refletir sobre como cada pessoa pode influenciar positivamente quem está ao redor.",
    "people": "Pelo menos 4 pessoas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-09",
    "category": "reflexao",
    "title": "Carta para o Futuro",
    "summary": "Incentivar metas e compromisso pessoal por meio de uma mensagem escrita para si mesmo no futuro.",
    "people": "Qualquer quantidade",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-reflexao-10",
    "category": "reflexao",
    "title": "A Pedra no Caminho",
    "summary": "Ajudar os jovens a identificar obstáculos atuais e pensar em atitudes concretas para enfrentá-los.",
    "people": "Pelo menos 5 pessoas",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-reflexao-11",
    "category": "reflexao",
    "title": "Círculo do Silêncio Guiado",
    "summary": "Criar uma pausa de calma e introspecção em meio à rotina agitada dos jovens.",
    "people": "Qualquer quantidade",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-reflexao-12",
    "category": "reflexao",
    "title": "O Livro Aberto",
    "summary": "Estimular autoconhecimento ao imaginar a própria vida como uma história em capítulos.",
    "people": "Pelo menos 4 pessoas",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-reflexao-13",
    "category": "reflexao",
    "title": "O Girassol das Fontes",
    "summary": "Identificar de onde cada jovem tira energia, ânimo e inspiração no dia a dia.",
    "people": "Pelo menos 5 pessoas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-14",
    "category": "reflexao",
    "title": "A Ponte da Mudança",
    "summary": "Ajudar cada participante a enxergar o passo necessário para sair da situação atual rumo ao que deseja viver.",
    "people": "Pelo menos 4 pessoas",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-reflexao-15",
    "category": "reflexao",
    "title": "Balão do Desapego",
    "summary": "Simbolizar a entrega de pesos emocionais e a decisão de seguir mais leve.",
    "people": "Pelo menos 5 pessoas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-16",
    "category": "reflexao",
    "title": "Painel dos Sonhos e Propósitos",
    "summary": "Montar, em grupo, um painel visual que ajude cada jovem a enxergar e declarar o que espera para o futuro.",
    "people": "6 ou mais",
    "duration": "25 a 30 minutos"
  },
  {
    "id": "pdf-reflexao-17",
    "category": "reflexao",
    "title": "A Semente e o Fruto",
    "summary": "Usar o plantio como imagem do crescimento pessoal, mostrando que resultados levam tempo e cuidado.",
    "people": "4 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-reflexao-18",
    "category": "reflexao",
    "title": "O Vaso Restaurado",
    "summary": "Refletir sobre recomeços, mostrando que uma vida marcada por quebras pode ser refeita e voltar a ter valor.",
    "people": "4 ou mais",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-reflexao-19",
    "category": "reflexao",
    "title": "Mural da Gratidão",
    "summary": "Criar um registro coletivo e visível de motivos de gratidão, fortalecendo o olhar positivo do grupo.",
    "people": "6 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-20",
    "category": "reflexao",
    "title": "A Troca de Olhares",
    "summary": "Exercitar atenção plena ao outro e perceber o desconforto e a conexão que surgem ao sustentar o olhar.",
    "people": "6 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-21",
    "category": "reflexao",
    "title": "A Mochila Invisível",
    "summary": "Ajudar cada jovem a reconhecer os pesos emocionais que carrega sem perceber e o que pode ser deixado para trás.",
    "people": "6 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-reflexao-22",
    "category": "reflexao",
    "title": "Duas Estradas",
    "summary": "Pensar sobre escolhas e consequências, comparando dois caminhos possíveis diante de uma decisão.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-reflexao-23",
    "category": "reflexao",
    "title": "O Espelho da Identidade",
    "summary": "Fortalecer a percepção de quem cada jovem é, para além de rótulos e da opinião dos outros.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-reflexao-24",
    "category": "reflexao",
    "title": "Semáforo das Escolhas",
    "summary": "Avaliar o momento atual de cada um, identificando o que deve parar, o que pede cautela e o que pode avançar.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-reflexao-25",
    "category": "reflexao",
    "title": "A Semente",
    "summary": "Refletir sobre potencial e crescimento, lembrando que algo pequeno pode gerar frutos grandes com o tempo.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-reflexao-26",
    "category": "reflexao",
    "title": "Peso e Leveza",
    "summary": "Contrastar o que pesa na vida de cada um com o que traz leveza, buscando equilíbrio.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-reflexao-27",
    "category": "reflexao",
    "title": "Carta para o Futuro",
    "summary": "Registrar expectativas e compromissos de hoje para serem relidos mais adiante, percebendo o próprio caminho.",
    "people": "4 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-reflexao-28",
    "category": "reflexao",
    "title": "O Banco das Decisões",
    "summary": "Treinar a tomada de decisão, ouvindo diferentes pontos de vista antes de escolher.",
    "people": "6 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-reflexao-29",
    "category": "reflexao",
    "title": "Janela e Espelho",
    "summary": "Perceber a diferença entre olhar para os outros e olhar para si, equilibrando empatia e autoconhecimento.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-reflexao-30",
    "category": "reflexao",
    "title": "Um Minuto de Silêncio",
    "summary": "Usar um breve silêncio guiado para cada jovem identificar uma área da vida que precisa de atenção.",
    "people": "6 ou mais",
    "duration": "8 a 10 minutos"
  },
  {
    "id": "pdf-reflexao-31",
    "category": "reflexao",
    "title": "Antes e Depois",
    "summary": "Ajudar cada jovem a perceber o quanto já amadureceu e a olhar para o futuro com esperança.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-32",
    "category": "reflexao",
    "title": "O Que Realmente Importa?",
    "summary": "Levar o grupo a rever suas prioridades ao imaginar que o tempo disponível é limitado.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-33",
    "category": "reflexao",
    "title": "A Ponte",
    "summary": "Identificar qual passo concreto é necessário para sair da situação atual em direção a uma mudança desejada.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-34",
    "category": "reflexao",
    "title": "Círculo da Influência",
    "summary": "Separar o que está ao alcance de cada um daquilo que precisa ser entregue a Deus.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-35",
    "category": "reflexao",
    "title": "Escolhas Invisíveis",
    "summary": "Mostrar que decisões tomadas longe dos olhares dos outros também moldam o caráter.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-reflexao-36",
    "category": "reflexao",
    "title": "A Pergunta Difícil",
    "summary": "Criar espaço seguro para perguntas profundas serem conversadas em pequenos grupos.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-reflexao-37",
    "category": "reflexao",
    "title": "Retrato do Meu Caráter",
    "summary": "Fazer cada jovem escolher três valores pelos quais gostaria de ser lembrado.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-38",
    "category": "reflexao",
    "title": "O Copo Cheio",
    "summary": "Refletir sobre excesso, limites e o que precisa sair para as prioridades caberem.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-reflexao-39",
    "category": "reflexao",
    "title": "Pegadas",
    "summary": "Pensar nas marcas positivas que cada um quer deixar nas pessoas ao redor.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-40",
    "category": "reflexao",
    "title": "O Último Conselho",
    "summary": "Valorizar as decisões de hoje ao imaginar o conselho que dariam a alguém mais novo.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-41",
    "category": "reflexao",
    "title": "A Página em Branco",
    "summary": "Abrir espaço para pensar em recomeços e em novas possibilidades.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-42",
    "category": "reflexao",
    "title": "O Que Eu Evito?",
    "summary": "Trazer à tona, com segurança e anonimato, temas que o grupo costuma evitar.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-reflexao-43",
    "category": "reflexao",
    "title": "Três Vozes",
    "summary": "Discernir entre a voz da pressão, a da consciência e a de Deus diante de uma decisão.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-reflexao-44",
    "category": "reflexao",
    "title": "Pequena Mudança",
    "summary": "Transformar a reflexão num compromisso simples e cumprível durante a semana.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-reflexao-45",
    "category": "reflexao",
    "title": "Gratidão em Perspectiva",
    "summary": "Revisitar uma dificuldade procurando o que foi aprendido e motivos para agradecer.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-01",
    "category": "jogos-e-desafios",
    "title": "Torre de Copos em Dupla",
    "summary": "Cooperar com paciência e precisão para montar estrutura sem usar as mãos diretamente nos copos.",
    "people": "Mínimo de 4, em duplas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-02",
    "category": "jogos-e-desafios",
    "title": "Corrida do Pano",
    "summary": "Criar estratégia coletiva para avançar ocupando espaço bem limitado.",
    "people": "Mínimo de 8, em duas equipes",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-03",
    "category": "jogos-e-desafios",
    "title": "Nó Humano",
    "summary": "Desatar emaranhado de braços com diálogo, paciência e persistência coletiva.",
    "people": "8 a 16 pessoas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-04",
    "category": "jogos-e-desafios",
    "title": "Caça ao Tesouro Invertido",
    "summary": "Inverter a lógica da caça ao tesouro, exercitando criação de pistas e raciocínio dedutivo.",
    "people": "Mínimo de 6, em duas equipes",
    "duration": "25 a 30 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-05",
    "category": "jogos-e-desafios",
    "title": "Circuito dos Cegos",
    "summary": "Praticar confiança, escuta e orientações verbais claras guiando colega sem visão do percurso.",
    "people": "Mínimo de 6, em duplas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-06",
    "category": "jogos-e-desafios",
    "title": "Desafio da Ponte de Papel",
    "summary": "Testar ideias de construção e trabalho coletivo criando ponte resistente só com papel e fita.",
    "people": "Mínimo de 8, em equipes de cerca de 4",
    "duration": "25 a 30 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-07",
    "category": "jogos-e-desafios",
    "title": "Bomba Relógio",
    "summary": "Rodada rápida que exige agilidade e respostas imediatas sob pressão do tempo.",
    "people": "Mínimo de 8",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-08",
    "category": "jogos-e-desafios",
    "title": "A Teia de Barbante",
    "summary": "Planejar a passagem por aberturas de uma teia, ajudando uns aos outros com cuidado.",
    "people": "Mínimo de 10",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-09",
    "category": "jogos-e-desafios",
    "title": "Passa a Esfera",
    "summary": "Manter bolinha em movimento contínuo por calhas, com concentração e sincronia.",
    "people": "Mínimo de 8",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-10",
    "category": "jogos-e-desafios",
    "title": "Quiz da Memória Flash",
    "summary": "Exercitar observação rápida, memória e foco ao recordar objetos vistos por poucos segundos.",
    "people": "Mínimo de 6, em equipes",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-11",
    "category": "jogos-e-desafios",
    "title": "Desenho Às Cegas em Cadeia",
    "summary": "Transmitir desenho apenas pelo tato, com bom humor diante das distorções.",
    "people": "Mínimo de 8, em fileiras",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-12",
    "category": "jogos-e-desafios",
    "title": "O Resgate do Ovo",
    "summary": "Projetar proteção que amortecer a queda de um ovo, com criatividade e aceitação de falhas.",
    "people": "Mínimo de 8, em equipes de 4 a 5",
    "duration": "30 a 40 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-13",
    "category": "jogos-e-desafios",
    "title": "Batata Quente Temática",
    "summary": "Responder com rapidez dentro de um tema, exercitando vocabulário sob pressão.",
    "people": "Mínimo de 8 em roda",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-14",
    "category": "jogos-e-desafios",
    "title": "Estátua em Ação",
    "summary": "Expressar ações e cenas só com o corpo, estimulando imaginação e sincronia sem fala.",
    "people": "Mínimo de 6",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-15",
    "category": "jogos-e-desafios",
    "title": "Corrida dos Bastões",
    "summary": "Reagir rápido ao sinal e pegar o bastão do vizinho antes que caia.",
    "people": "Mínimo de 10 em roda",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-16",
    "category": "jogos-e-desafios",
    "title": "Jogo do Silêncio Coletivo",
    "summary": "Treinar escuta, autocontrole e comunicação por gestos, sem usar a voz.",
    "people": "10 ou mais",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-17",
    "category": "jogos-e-desafios",
    "title": "Torta na Cara de Conhecimentos",
    "summary": "Revisar conteúdos de forma rápida e divertida, com competição saudável entre equipes.",
    "people": "Mínimo de 6, em 2 equipes",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-18",
    "category": "jogos-e-desafios",
    "title": "Quem Sou Eu? (Gourmet)",
    "summary": "Despertar atenção aos sentidos e cuidado com o outro por meio da degustação às cegas.",
    "people": "6 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-19",
    "category": "jogos-e-desafios",
    "title": "Desafio do Povoamento",
    "summary": "Exercitar planejamento, negociação e visão de futuro simulando a ocupação de um território.",
    "people": "10 ou mais",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-20",
    "category": "jogos-e-desafios",
    "title": "Mímicas de Expressões",
    "summary": "Desenvolver expressão corporal, observação e sintonia entre os participantes.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-21",
    "category": "jogos-e-desafios",
    "title": "Código dos Versículos",
    "summary": "Estimular a busca na Bíblia e a memorização por pistas que levam a referências bíblicas.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-22",
    "category": "jogos-e-desafios",
    "title": "Corrida do Copo",
    "summary": "Trabalhar equilíbrio, precisão e cooperação em revezamento com água.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-23",
    "category": "jogos-e-desafios",
    "title": "Torre Impossível",
    "summary": "Desenvolver criatividade, planejamento e trabalho em equipe construindo a torre mais alta ou resistente.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-24",
    "category": "jogos-e-desafios",
    "title": "Caça às Pistas",
    "summary": "Exercitar atenção, leitura de pistas e colaboração em busca pelo espaço do encontro.",
    "people": "8 ou mais",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-25",
    "category": "jogos-e-desafios",
    "title": "Memória em Equipe",
    "summary": "Fortalecer atenção, memória visual e cooperação ao lembrar objetos observados em conjunto.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-26",
    "category": "jogos-e-desafios",
    "title": "Desafio do Barbante",
    "summary": "Desenvolver coordenação, comunicação e confiança com as mãos ligadas por barbante.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-27",
    "category": "jogos-e-desafios",
    "title": "Palavra Proibida",
    "summary": "Estimular criatividade e vocabulário ao explicar palavras sem usar os termos mais óbvios.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-28",
    "category": "jogos-e-desafios",
    "title": "Batalha de Perguntas",
    "summary": "Revisar conhecimentos e incentivar respostas rápidas em disputa entre equipes.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-29",
    "category": "jogos-e-desafios",
    "title": "Missão 60 Segundos",
    "summary": "Desenvolver agilidade, improviso e trabalho em equipe em desafios curtos contra o relógio.",
    "people": "6 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-30",
    "category": "jogos-e-desafios",
    "title": "Transporte Impossível",
    "summary": "Exercitar criatividade e cooperação ao transportar objetos com restrições.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-31",
    "category": "jogos-e-desafios",
    "title": "Desenho por Coordenadas",
    "summary": "Reproduzir uma figura em grade seguindo apenas orientações faladas, exercitando escuta e precisão.",
    "people": "6 ou mais",
    "duration": "cerca de 12 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-32",
    "category": "jogos-e-desafios",
    "title": "Quiz em Movimento",
    "summary": "Responder a perguntas deslocando-se fisicamente até a alternativa considerada correta.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-33",
    "category": "jogos-e-desafios",
    "title": "Equilíbrio em Equipe",
    "summary": "Cumprir pequenas tarefas mantendo copos e bolas equilibrados, com coordenação entre os integrantes.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-34",
    "category": "jogos-e-desafios",
    "title": "Desafio do Nó",
    "summary": "Desfazer um emaranhado de mãos sem soltar os colegas, até recuperar a formação de círculo.",
    "people": "8 ou mais",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-35",
    "category": "jogos-e-desafios",
    "title": "Senha Secreta",
    "summary": "Resolver pistas em sequência para reunir as informações que revelam uma senha final.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-36",
    "category": "jogos-e-desafios",
    "title": "Batalha de Construção",
    "summary": "Montar estruturas a partir de modelos ou regras diferentes, comparando estratégias entre equipes.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-37",
    "category": "jogos-e-desafios",
    "title": "Corrida de Papel",
    "summary": "Atravessar um percurso pisando somente nas folhas, avançando com planejamento em equipe.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-38",
    "category": "jogos-e-desafios",
    "title": "Desafio do Silêncio",
    "summary": "Organizar cartões na ordem correta usando apenas gestos e comunicação não verbal.",
    "people": "8 ou mais",
    "duration": "cerca de 12 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-39",
    "category": "jogos-e-desafios",
    "title": "Caixa Misteriosa",
    "summary": "Identificar objetos escondidos usando somente o tato.",
    "people": "6 ou mais",
    "duration": "cerca de 12 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-40",
    "category": "jogos-e-desafios",
    "title": "Ponte de Papel",
    "summary": "Construir uma ponte de papel capaz de sustentar o maior peso possível.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-41",
    "category": "jogos-e-desafios",
    "title": "Sequência Relâmpago",
    "summary": "Memorizar a ordem de objetos pequenos e reproduzi-la depois que forem escondidos.",
    "people": "6 ou mais",
    "duration": "cerca de 12 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-42",
    "category": "jogos-e-desafios",
    "title": "Desafio do Labirinto",
    "summary": "Atravessar um percurso com obstáculos seguindo a orientação de um colega.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-43",
    "category": "jogos-e-desafios",
    "title": "Palavra em Pedaços",
    "summary": "Reorganizar palavras embaralhadas até formar frases com sentido.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-44",
    "category": "jogos-e-desafios",
    "title": "Revezamento Criativo",
    "summary": "Construir algo em conjunto, com cada participante acrescentando uma parte à criação do grupo.",
    "people": "8 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-jogos-e-desafios-45",
    "category": "jogos-e-desafios",
    "title": "O Desafio Final",
    "summary": "Completar uma sequência de cinco pequenas provas para desbloquear a pista final.",
    "people": "8 ou mais",
    "duration": "cerca de 25 minutos"
  },
  {
    "id": "pdf-comunhao-01",
    "category": "comunhao",
    "title": "Teia da Gratidão",
    "summary": "Reforçar os laços do grupo por meio do reconhecimento mútuo.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-02",
    "category": "comunhao",
    "title": "Correio Elegante de Encorajamento",
    "summary": "Animar os participantes com mensagens escritas de apoio.",
    "people": "6 ou mais",
    "duration": "25 minutos"
  },
  {
    "id": "pdf-comunhao-03",
    "category": "comunhao",
    "title": "O Pote da Bênção",
    "summary": "Celebrar juntos as conquistas e alegrias uns dos outros.",
    "people": "5 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-04",
    "category": "comunhao",
    "title": "Lava-Mãos / Serviço Mútuo",
    "summary": "Exercitar a humildade servindo concretamente ao próximo.",
    "people": "Duplas ou trios",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-05",
    "category": "comunhao",
    "title": "A Cadeira do Elogio",
    "summary": "Fortalecer a autoestima e a valorização de cada jovem.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-06",
    "category": "comunhao",
    "title": "Abraço Coletivo Progressivo",
    "summary": "Demonstrar carinho e acolhimento de forma crescente e divertida.",
    "people": "Qualquer quantidade",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-comunhao-07",
    "category": "comunhao",
    "title": "Árvore de Oração",
    "summary": "Interceder uns pelos outros de maneira visual e coletiva.",
    "people": "Qualquer quantidade",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-08",
    "category": "comunhao",
    "title": "A Caixa dos Segredos do Bem",
    "summary": "Surpreender positivamente os colegas e estreitar a apreciação entre eles.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-09",
    "category": "comunhao",
    "title": "Compartilhando o Pão",
    "summary": "Vivenciar a partilha e a generosidade em grupo.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-10",
    "category": "comunhao",
    "title": "Mãos de Apoio",
    "summary": "Deixar registro visual de bênçãos e incentivos personalizados para cada um.",
    "people": "Qualquer quantidade",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-11",
    "category": "comunhao",
    "title": "Verdade ou Elogio",
    "summary": "Conhecer melhor os colegas e valorizá-los ao mesmo tempo.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-12",
    "category": "comunhao",
    "title": "Fotos de Recordação",
    "summary": "Criar memória afetiva do grupo para guardar e rever.",
    "people": "Qualquer quantidade",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-13",
    "category": "comunhao",
    "title": "O Espelho Humano",
    "summary": "Desenvolver atenção e empatia pelo outro por meio da imitação.",
    "people": "Em duplas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-14",
    "category": "comunhao",
    "title": "Círculo de Proteção",
    "summary": "Cercar cada participante de oração, cuidado e intercessão do grupo.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-15",
    "category": "comunhao",
    "title": "Histórias Cruzadas",
    "summary": "Descobrir afinidades e experiências parecidas entre os membros do grupo.",
    "people": "6 ou mais, em duplas ou trios",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-16",
    "category": "comunhao",
    "title": "Presente Amigo",
    "summary": "Aproximar os jovens por meio de surpresa simples feita para colega sorteado.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-17",
    "category": "comunhao",
    "title": "A Nuvem de Palavras",
    "summary": "Mostrar, de forma visual, o que o grupo representa para cada participante.",
    "people": "5 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-18",
    "category": "comunhao",
    "title": "Aperto de Mão Especial",
    "summary": "Quebrar o gelo e fazer cada jovem cumprimentar e conhecer melhor os colegas.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-comunhao-19",
    "category": "comunhao",
    "title": "Caminhada em Duplas",
    "summary": "Criar conversas mais profundas caminhando lado a lado, em vez de frente a frente.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-20",
    "category": "comunhao",
    "title": "Mural da Unidade",
    "summary": "Registrar compromissos práticos de cuidado e unidade assumidos pelo grupo.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-21",
    "category": "comunhao",
    "title": "Círculo da Gratidão",
    "summary": "Cada jovem reconhece um motivo de gratidão e o direciona a alguém.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-22",
    "category": "comunhao",
    "title": "Palavras que Edificam",
    "summary": "Trocar palavras de encorajamento que fortaleçam uns aos outros.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-23",
    "category": "comunhao",
    "title": "Oração em Uma Frase",
    "summary": "Orar de forma breve e participativa, com uma frase de cada jovem.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-comunhao-24",
    "category": "comunhao",
    "title": "Banco de Memórias",
    "summary": "Revisitar lembranças boas vividas pelo grupo e fortalecer sua história comum.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-25",
    "category": "comunhao",
    "title": "Círculo de Apoio",
    "summary": "Compartilhar dificuldades e receber apoio e oração do grupo.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-26",
    "category": "comunhao",
    "title": "Mural da Gratidão",
    "summary": "Deixar registrados, num mural, motivos de gratidão do grupo.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-27",
    "category": "comunhao",
    "title": "Dupla de Oração",
    "summary": "Orar em pares, um pelo outro, fortalecendo cuidado e confiança.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-28",
    "category": "comunhao",
    "title": "Carta de Encorajamento",
    "summary": "Escrever cartas que animem e fortaleçam um colega.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-29",
    "category": "comunhao",
    "title": "Roda das Conquistas",
    "summary": "Celebrar conquistas pessoais e do grupo, reconhecendo o progresso de cada um.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-30",
    "category": "comunhao",
    "title": "Escuta Atenta",
    "summary": "Praticar ouvir o outro com atenção plena, sem interromper.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-31",
    "category": "comunhao",
    "title": "Círculo dos Sonhos",
    "summary": "Cada jovem apresenta um sonho que cultiva e recebe palavras de incentivo dos colegas.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-32",
    "category": "comunhao",
    "title": "Mãos que Servem",
    "summary": "Perceber necessidades próximas e decidir uma maneira concreta de ajudar.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-33",
    "category": "comunhao",
    "title": "Uma Coisa que Aprendi",
    "summary": "Contar algo que aprendeu a partir da convivência com outra pessoa do grupo.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-34",
    "category": "comunhao",
    "title": "Ponte de Reconciliação",
    "summary": "A partir de casos inventados, exercitar pedir perdão e restaurar a confiança.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-35",
    "category": "comunhao",
    "title": "Círculo de Intercessão",
    "summary": "Quem quiser compartilha um pedido e o grupo ora uns pelos outros.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-36",
    "category": "comunhao",
    "title": "O Presente das Palavras",
    "summary": "Escolher palavras que gostaria de ouvir e oferecê-las a outra pessoa.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-37",
    "category": "comunhao",
    "title": "Histórias de Superação",
    "summary": "Voluntários relatam uma dificuldade que venceram e o que aprenderam com ela.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-38",
    "category": "comunhao",
    "title": "Rede de Apoio",
    "summary": "Identificar pessoas e recursos a quem recorrer quando precisar de ajuda.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-39",
    "category": "comunhao",
    "title": "Compromisso em Dupla",
    "summary": "Em pares, escolher um hábito saudável e incentivar um ao outro durante a semana.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-40",
    "category": "comunhao",
    "title": "Café de Perguntas",
    "summary": "Em grupos pequenos e clima descontraído, responder a perguntas pessoais.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-41",
    "category": "comunhao",
    "title": "Círculo de Perdão",
    "summary": "Refletir sobre perdoar a partir de situações imaginadas.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-comunhao-42",
    "category": "comunhao",
    "title": "Benção Coletiva",
    "summary": "Cada participante recebe do grupo uma palavra de afirmação e encorajamento.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-comunhao-43",
    "category": "comunhao",
    "title": "Um pelo Outro",
    "summary": "Escolher alguém do grupo para manter em oração durante a semana.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-comunhao-44",
    "category": "comunhao",
    "title": "Mesa Compartilhada",
    "summary": "Durante uma refeição simples, conversar de forma intencional para se conhecer melhor.",
    "people": "6 ou mais",
    "duration": "25 minutos"
  },
  {
    "id": "pdf-comunhao-45",
    "category": "comunhao",
    "title": "Legado do Grupo",
    "summary": "Registrar as atitudes que o grupo quer que caracterizem sua convivência ao longo do ano.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-01",
    "category": "fe-e-proposito",
    "title": "A Rocha e a Areia",
    "summary": "Pensar sobre quais valores sustentam a vida quando surgem dificuldades.",
    "people": "6 ou mais, em equipes",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-02",
    "category": "fe-e-proposito",
    "title": "A Luz da Vela",
    "summary": "Mostrar que convicção compartilhada alcança mais pessoas do que guardada só para si.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-03",
    "category": "fe-e-proposito",
    "title": "Teste do Pano Limpo",
    "summary": "Perceber como ambiente e companhias influenciam o caráter.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-04",
    "category": "fe-e-proposito",
    "title": "O Puzzle da Vida",
    "summary": "Reconhecer que cada pessoa tem lugar importante no conjunto.",
    "people": "8 ou mais, em equipes",
    "duration": "25 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-05",
    "category": "fe-e-proposito",
    "title": "Carta para o Meu Futuro",
    "summary": "Registrar metas de fé e de vida para revisitar depois de um tempo.",
    "people": "Individual ou em grupo",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-06",
    "category": "fe-e-proposito",
    "title": "Barcos de Papel no Desafio",
    "summary": "Trabalhar perseverança diante de obstáculos no caminho dos sonhos.",
    "people": "6 ou mais, em equipes",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-07",
    "category": "fe-e-proposito",
    "title": "O Peso que Carregamos",
    "summary": "Identificar cargas emocionais e refletir sobre entregá-las e confiar.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-08",
    "category": "fe-e-proposito",
    "title": "Pescadores de Homens",
    "summary": "Despertar o grupo para servir e alcançar outras pessoas.",
    "people": "8 ou mais, em equipes",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-09",
    "category": "fe-e-proposito",
    "title": "A Bíblia Humana / Quiz de Princípios",
    "summary": "Revisar princípios e pensar em como aplicá-los nas decisões.",
    "people": "8 ou mais, em equipes",
    "duration": "25 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-10",
    "category": "fe-e-proposito",
    "title": "O Escudo da Fé",
    "summary": "Visualizar a fé como proteção diante de dúvidas e medos.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-11",
    "category": "fe-e-proposito",
    "title": "Mapa do Propósito Pessoal",
    "summary": "Organizar talentos, história e metas num caminho visual de propósito.",
    "people": "Individual ou em grupo",
    "duration": "30 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-12",
    "category": "fe-e-proposito",
    "title": "Passo a Passo no Escuro",
    "summary": "Experimentar confiança e orientação mesmo sem enxergar o caminho inteiro.",
    "people": "6 ou mais, em duplas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-13",
    "category": "fe-e-proposito",
    "title": "O Espelho da Identidade",
    "summary": "Fortalecer a percepção de valor pessoal além da aparência e da opinião alheia.",
    "people": "5 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-14",
    "category": "fe-e-proposito",
    "title": "A Cadeia de Oração / Intenções",
    "summary": "Fortalecer o apoio mútuo por meio da intercessão uns pelos outros.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-15",
    "category": "fe-e-proposito",
    "title": "O Sal da Terra",
    "summary": "Pensar na responsabilidade de influenciar positivamente os ambientes.",
    "people": "5 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-16",
    "category": "fe-e-proposito",
    "title": "O Labirinto de Decisões",
    "summary": "Pensar em como escolhas do dia a dia podem ser guiadas pela fé e por princípios sólidos.",
    "people": "Mínimo de 6",
    "duration": "cerca de 25 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-17",
    "category": "fe-e-proposito",
    "title": "O Vaso do Oleiro",
    "summary": "Trabalhar a ideia de que o caráter é formado aos poucos e recomeços fazem parte do amadurecimento.",
    "people": "Mínimo de 4",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-18",
    "category": "fe-e-proposito",
    "title": "O Testemunho em 1 Minuto",
    "summary": "Exercitar contar, de forma breve e grata, uma experiência marcante da caminhada de fé.",
    "people": "Mínimo de 5",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-19",
    "category": "fe-e-proposito",
    "title": "Árvore de Frutos e Raízes",
    "summary": "Enxergar o que sustenta a fé por dentro e quais resultados ela produz por fora.",
    "people": "Mínimo de 5",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-20",
    "category": "fe-e-proposito",
    "title": "A Semente de Mostarda",
    "summary": "Mostrar que inícios bem pequenos podem gerar crescimento grande e contínuo.",
    "people": "Qualquer quantidade",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-21",
    "category": "fe-e-proposito",
    "title": "Meu Porquê",
    "summary": "Identificar a razão mais profunda que dá sentido às escolhas e à caminhada.",
    "people": "Mínimo de 6",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-22",
    "category": "fe-e-proposito",
    "title": "Talentos a Serviço",
    "summary": "Reconhecer habilidades pessoais e pensar em como colocá-las a serviço dos outros.",
    "people": "Mínimo de 6",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-23",
    "category": "fe-e-proposito",
    "title": "Chamado em Construção",
    "summary": "Refletir sobre o chamado pessoal como algo que se descobre e se constrói passo a passo.",
    "people": "Mínimo de 6",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-24",
    "category": "fe-e-proposito",
    "title": "Mapa de Propósito",
    "summary": "Organizar, de forma visual, elementos da vida para enxergar melhor o propósito.",
    "people": "Mínimo de 6",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-25",
    "category": "fe-e-proposito",
    "title": "Pequenos Atos, Grande Impacto",
    "summary": "Perceber como atitudes simples e cotidianas podem transformar a vida de outras pessoas.",
    "people": "Mínimo de 6",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-26",
    "category": "fe-e-proposito",
    "title": "Minha Marca",
    "summary": "Pensar sobre a influência e o legado que cada jovem deixa nas pessoas ao redor.",
    "people": "Mínimo de 6",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-27",
    "category": "fe-e-proposito",
    "title": "O Dom Esquecido",
    "summary": "Redescobrir capacidades que ficaram de lado e voltar a usá-las com propósito.",
    "people": "Mínimo de 6",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-28",
    "category": "fe-e-proposito",
    "title": "Fé em Movimento",
    "summary": "Transformar crenças em atitudes práticas, tirando a fé apenas do discurso.",
    "people": "Mínimo de 8",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-29",
    "category": "fe-e-proposito",
    "title": "Decisão com Propósito",
    "summary": "Aprender a tomar decisões alinhadas com valores e com o propósito de vida.",
    "people": "Mínimo de 8",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-30",
    "category": "fe-e-proposito",
    "title": "Bússola de Valores",
    "summary": "Identificar os valores que servem de orientação para as escolhas.",
    "people": "Mínimo de 6",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-31",
    "category": "fe-e-proposito",
    "title": "O Projeto de Uma Semana",
    "summary": "Escolher uma atitude prática, ligada ao propósito, para cumprir ao longo da semana.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-32",
    "category": "fe-e-proposito",
    "title": "Influência Positiva",
    "summary": "Criar maneiras de influenciar bem os ambientes que os jovens frequentam.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-33",
    "category": "fe-e-proposito",
    "title": "Sonho Compartilhado",
    "summary": "Imaginar a comunidade de jovens que o grupo gostaria de construir no futuro.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-34",
    "category": "fe-e-proposito",
    "title": "Coragem para Começar",
    "summary": "Identificar algo que vem adiando e definir o primeiro passo concreto para começar.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-35",
    "category": "fe-e-proposito",
    "title": "Servir sem Aparecer",
    "summary": "Planejar um gesto de serviço feito sem buscar reconhecimento.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-36",
    "category": "fe-e-proposito",
    "title": "Minha História Tem Propósito",
    "summary": "Revisitar experiências passadas e perceber como os aprendizados podem ajudar a servir outras pessoas.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-37",
    "category": "fe-e-proposito",
    "title": "Próximo Passo",
    "summary": "Transformar um sonho em três ações que possam ser acompanhadas e medidas.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-38",
    "category": "fe-e-proposito",
    "title": "Oportunidades ao Redor",
    "summary": "Mapear necessidades reais presentes na escola, na igreja e na comunidade.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-39",
    "category": "fe-e-proposito",
    "title": "Fé e Trabalho",
    "summary": "Discutir, a partir de situações do dia a dia, como os valores aparecem nas tarefas comuns.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-40",
    "category": "fe-e-proposito",
    "title": "Quem Posso Ajudar?",
    "summary": "Escolher uma pessoa ou grupo que possa ser beneficiado por uma ação simples.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-41",
    "category": "fe-e-proposito",
    "title": "Propósito em Equipe",
    "summary": "Elaborar uma frase de missão para o grupo de jovens.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-42",
    "category": "fe-e-proposito",
    "title": "Coragem e Consequência",
    "summary": "Avaliar riscos, valores envolvidos e possíveis resultados antes de uma decisão difícil.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-43",
    "category": "fe-e-proposito",
    "title": "Talento + Necessidade",
    "summary": "Combinar talentos com necessidades reais para criar uma solução.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-44",
    "category": "fe-e-proposito",
    "title": "O Que Quero Construir?",
    "summary": "Descrever o ambiente que cada jovem deseja ajudar a construir.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-fe-e-proposito-45",
    "category": "fe-e-proposito",
    "title": "Compromisso de Propósito",
    "summary": "Escrever uma frase de compromisso e escolher alguém para acompanhar nesse propósito.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-01",
    "category": "com-a-biblia",
    "title": "Desafio dos Livros em Ordem",
    "summary": "Ajudar o grupo a guardar a sequência dos livros bíblicos.",
    "people": "6 ou mais, em equipes de 3 a 5",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-02",
    "category": "com-a-biblia",
    "title": "Caça ao Versículo Escondido",
    "summary": "Treinar rapidez para encontrar e ler passagens na Bíblia impressa.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-03",
    "category": "com-a-biblia",
    "title": "Mímica dos Personagens Bíblicos",
    "summary": "Fixar histórias bíblicas usando o corpo, sem falar.",
    "people": "6 ou mais, em 2 equipes",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-04",
    "category": "com-a-biblia",
    "title": "A Palavra-Chave",
    "summary": "Ampliar o repertório de textos ligados a um mesmo tema.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-05",
    "category": "com-a-biblia",
    "title": "Quem Sou Eu? Bíblico",
    "summary": "Testar o quanto o grupo conhece os personagens bíblicos, por dedução.",
    "people": "8 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-06",
    "category": "com-a-biblia",
    "title": "Quebra-Cabeça de Versículos",
    "summary": "Memorizar passagens trabalhando em cooperação.",
    "people": "6 ou mais, em equipes pequenas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-07",
    "category": "com-a-biblia",
    "title": "Telefone Sem Fio Bíblico",
    "summary": "Refletir sobre como uma mensagem pode se alterar ao ser repassada.",
    "people": "10 ou mais, em uma ou duas filas",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-08",
    "category": "com-a-biblia",
    "title": "Mapa Bíblico Interativo",
    "summary": "Aprender onde ficavam cidades e regiões citadas na Bíblia.",
    "people": "6 ou mais, em 2 equipes",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-com-a-biblia-09",
    "category": "com-a-biblia",
    "title": "Citações Cruzadas",
    "summary": "Perceber as ligações entre o Antigo e o Novo Testamento.",
    "people": "6 ou mais, em 2 equipes",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-10",
    "category": "com-a-biblia",
    "title": "Batata Quente Bíblica",
    "summary": "Revisar conteúdos bíblicos de um jeito leve e movimentado.",
    "people": "8 ou mais, em círculo",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-11",
    "category": "com-a-biblia",
    "title": "Linha do Tempo Viva",
    "summary": "Entender a ordem cronológica dos grandes acontecimentos bíblicos.",
    "people": "10 ou mais",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-com-a-biblia-12",
    "category": "com-a-biblia",
    "title": "ABC Bíblico",
    "summary": "Exercitar raciocínio rápido e criatividade a partir do vocabulário bíblico.",
    "people": "6 ou mais, em 2 equipes",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-13",
    "category": "com-a-biblia",
    "title": "A História Ilustrada",
    "summary": "Expressar narrativas bíblicas por meio de desenhos.",
    "people": "6 ou mais, em grupos pequenos",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-com-a-biblia-14",
    "category": "com-a-biblia",
    "title": "Complete o Versículo",
    "summary": "Fortalecer a memorização direta de trechos das Escrituras.",
    "people": "6 ou mais, em 2 equipes",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-15",
    "category": "com-a-biblia",
    "title": "Teatro-Relâmpago das Parábolas",
    "summary": "Encenar parábolas de forma criativa e rápida.",
    "people": "8 ou mais, em grupos de 4 a 6",
    "duration": "25 a 30 minutos"
  },
  {
    "id": "pdf-com-a-biblia-16",
    "category": "com-a-biblia",
    "title": "Objeto Misterioso Bíblico",
    "summary": "Ligar itens concretos a episódios e ensinamentos das Escrituras.",
    "people": "5 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-17",
    "category": "com-a-biblia",
    "title": "O Quiz dos Números Bíblicos",
    "summary": "Aprender curiosidades numéricas das Escrituras de forma divertida e memorizável.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-com-a-biblia-18",
    "category": "com-a-biblia",
    "title": "Caça ao Tesouro da Sabedoria",
    "summary": "Aplicar ensinamentos de Provérbios a situações reais por meio de pistas.",
    "people": "8 ou mais",
    "duration": "25 minutos"
  },
  {
    "id": "pdf-com-a-biblia-19",
    "category": "com-a-biblia",
    "title": "Entrevista com o Personagem",
    "summary": "Exercitar empatia e leitura atenta ao conhecer melhor figuras bíblicas.",
    "people": "5 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-20",
    "category": "com-a-biblia",
    "title": "Mural de Promessas Bíblicas",
    "summary": "Fortalecer a fé ao relacionar promessas bíblicas com a vida pessoal e encorajar uns aos outros.",
    "people": "5 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-21",
    "category": "com-a-biblia",
    "title": "Versículo em Pedaços",
    "summary": "Reconstruir um texto bíblico a partir de fragmentos, exercitando memória e trabalho em equipe.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-com-a-biblia-22",
    "category": "com-a-biblia",
    "title": "Personagem Misterioso",
    "summary": "Descobrir uma figura bíblica a partir de dicas reveladas aos poucos.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-23",
    "category": "com-a-biblia",
    "title": "Objeto da História",
    "summary": "Usar item simples como ponto de partida para lembrar e explicar episódio bíblico.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-com-a-biblia-24",
    "category": "com-a-biblia",
    "title": "Linha do Tempo Bíblica",
    "summary": "Organizar acontecimentos das Escrituras em ordem cronológica.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-25",
    "category": "com-a-biblia",
    "title": "Quem Disse Isso?",
    "summary": "Identificar quem pronunciou falas marcantes das Escrituras.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-26",
    "category": "com-a-biblia",
    "title": "Complete o Versículo",
    "summary": "Completar textos bíblicos conhecidos, reforçando a memorização.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-com-a-biblia-27",
    "category": "com-a-biblia",
    "title": "Contexto em 60 Segundos",
    "summary": "Resumir rapidamente o contexto de uma passagem bíblica em um minuto.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-28",
    "category": "com-a-biblia",
    "title": "Parábola em Cena",
    "summary": "Encenar uma parábola para compreender sua mensagem de forma viva.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-29",
    "category": "com-a-biblia",
    "title": "Caça à Referência",
    "summary": "Localizar passagens bíblicas com rapidez a partir de suas referências.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-com-a-biblia-30",
    "category": "com-a-biblia",
    "title": "Bíblia em Emojis",
    "summary": "Decifrar histórias ou versículos representados por sequências de emojis.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-com-a-biblia-31",
    "category": "com-a-biblia",
    "title": "Versículo e Aplicação",
    "summary": "Transformar um versículo em atitude concreta para viver durante a semana.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-32",
    "category": "com-a-biblia",
    "title": "Contraste de Escolhas",
    "summary": "Comparar decisões de personagens bíblicos e refletir sobre os resultados de cada caminho.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-33",
    "category": "com-a-biblia",
    "title": "Pergunta ao Texto",
    "summary": "Formular perguntas que possam ser respondidas a partir da própria passagem.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-34",
    "category": "com-a-biblia",
    "title": "Palavra-Chave",
    "summary": "Identificar o termo mais importante de uma passagem e explicar por que ele é central.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-35",
    "category": "com-a-biblia",
    "title": "Mapa da História",
    "summary": "Representar visualmente os lugares e personagens de uma narrativa bíblica.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-36",
    "category": "com-a-biblia",
    "title": "Verdade ou Confusão",
    "summary": "Avaliar afirmações sobre a Bíblia, separando o correto do equivocado e justificando.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-37",
    "category": "com-a-biblia",
    "title": "Versículo Musical",
    "summary": "Usar ritmo ou melodia para ajudar na memorização de um versículo.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-38",
    "category": "com-a-biblia",
    "title": "Diálogo Imaginado",
    "summary": "Criar conversa respeitosa entre dois personagens bíblicos, com base no que se conhece deles.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-39",
    "category": "com-a-biblia",
    "title": "Cena Congelada",
    "summary": "Representar uma história bíblica por imagem corporal silenciosa, como fotografia viva.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-40",
    "category": "com-a-biblia",
    "title": "Uma Lição da História",
    "summary": "Extrair um ensinamento prático de uma narrativa bíblica.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-41",
    "category": "com-a-biblia",
    "title": "Referência Relâmpago",
    "summary": "Treinar a localização rápida de livro, capítulo e versículo na Bíblia.",
    "people": "8 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-com-a-biblia-42",
    "category": "com-a-biblia",
    "title": "Perguntas dos Discípulos",
    "summary": "Examinar situações dos Evangelhos para pensar nas atitudes de Jesus e de seus seguidores.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-43",
    "category": "com-a-biblia",
    "title": "Batalha de Contexto",
    "summary": "Duas equipes disputam a melhor explicação sobre contexto, público e propósito de um texto bíblico.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-44",
    "category": "com-a-biblia",
    "title": "A Palavra na Vida Real",
    "summary": "Relacionar uma passagem bíblica a uma situação comum da rotina dos jovens.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-com-a-biblia-45",
    "category": "com-a-biblia",
    "title": "Devocional em Cinco Minutos",
    "summary": "Montar, em equipe, um pequeno devocional reunindo leitura, reflexão e aplicação.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-01-o-no-humano",
    "category": "pequenos-grupos-e-celulas",
    "title": "O Nó Humano",
    "summary": "Mostrar que problemas difíceis podem ser enfrentados melhor quando o grupo coopera.",
    "people": "6 a 12 pessoas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-02-a-teia-do-encorajamento",
    "category": "pequenos-grupos-e-celulas",
    "title": "A Teia do Encorajamento",
    "summary": "Fortalecer o apoio mútuo e evidenciar a importância de cada integrante para o grupo.",
    "people": "5 a 15 pessoas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-03-o-guarda-chuva-do-apoio",
    "category": "pequenos-grupos-e-celulas",
    "title": "O Guarda-Chuva do Apoio",
    "summary": "Reconhecer formas concretas de amparar uns aos outros em momentos difíceis.",
    "people": "5 a 15 pessoas",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-celulas-04-a-cadeira-vazia",
    "category": "pequenos-grupos-e-celulas",
    "title": "A Cadeira Vazia",
    "summary": "Despertar preocupação em acolher e convidar pessoas que ainda não participam da célula.",
    "people": "4 a 15 pessoas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-05-construcao-em-duplas-de-olhos-vendados",
    "category": "pequenos-grupos-e-celulas",
    "title": "Construção em Duplas de Olhos Vendados",
    "summary": "Desenvolver confiança e atenção às orientações de outra pessoa.",
    "people": "6 a 20 pessoas, em duplas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-06-quebra-cabeca-interdependente",
    "category": "pequenos-grupos-e-celulas",
    "title": "Quebra-Cabeça Interdependente",
    "summary": "Demonstrar que os dons e recursos de cada pessoa se completam dentro do grupo.",
    "people": "8 a 20 pessoas",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-celulas-07-pote-das-oracoes-respondidas",
    "category": "pequenos-grupos-e-celulas",
    "title": "Pote das Orações Respondidas",
    "summary": "Cultivar gratidão e preservar a memória de experiências de fé do grupo.",
    "people": "4 a 15 pessoas",
    "duration": "cerca de 10 minutos na apresentação, com continuidade"
  },
  {
    "id": "pdf-celulas-08-rotacao-de-duplas-pergunta-foco",
    "category": "pequenos-grupos-e-celulas",
    "title": "Rotação de Duplas (Pergunta-Foco)",
    "summary": "Aprofundar os relacionamentos e permitir que todos conheçam melhor uns aos outros.",
    "people": "6 a 20 pessoas, preferencialmente em número par",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-celulas-09-torre-de-copos-da-comunhao",
    "category": "pequenos-grupos-e-celulas",
    "title": "Torre de Copos da Comunhão",
    "summary": "Exercitar paciência, coordenação e responsabilidade coletiva.",
    "people": "Grupos de 4 a 6 pessoas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-10-bazar-de-talentos",
    "category": "pequenos-grupos-e-celulas",
    "title": "Bazar de Talentos",
    "summary": "Identificar habilidades presentes no grupo que possam ser colocadas a serviço dos outros.",
    "people": "5 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-celulas-11-corrente-do-elo-forte",
    "category": "pequenos-grupos-e-celulas",
    "title": "Corrente do Elo Forte",
    "summary": "Reforçar o compromisso com a unidade e com a recepção acolhedora de novas pessoas.",
    "people": "Mínimo de 6",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-12-troca-de-papeis-espelho",
    "category": "pequenos-grupos-e-celulas",
    "title": "Troca de Papéis (Espelho)",
    "summary": "Estimular empatia e autoconhecimento de maneira leve e divertida.",
    "people": "6 a 10 pessoas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-celulas-13-tempestade-de-ideias-impacto-social",
    "category": "pequenos-grupos-e-celulas",
    "title": "Tempestade de Ideias: Impacto Social",
    "summary": "Transformar a disposição de servir em ação prática voltada à comunidade.",
    "people": "5 ou mais",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-celulas-14-linha-do-tempo-da-nossa-celula",
    "category": "pequenos-grupos-e-celulas",
    "title": "Linha do Tempo da Nossa Célula",
    "summary": "Recordar a trajetória do grupo e fortalecer o sentimento de pertencimento.",
    "people": "5 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-celulas-15-o-escudo-da-familia-da-celula",
    "category": "pequenos-grupos-e-celulas",
    "title": "O Escudo da Família da Célula",
    "summary": "Definir valores compartilhados e criar identidade visual para o pequeno grupo.",
    "people": "Mínimo de 6, em trios",
    "duration": "20 a 25 minutos"
  },
  {
    "id": "pdf-celulas-16-o-teste-da-carga-compartilhada",
    "category": "pequenos-grupos-e-celulas",
    "title": "O Teste da Carga Compartilhada",
    "summary": "Mostrar, de forma prática, que dividir responsabilidades e dificuldades torna o peso bem mais leve.",
    "people": "5 ou mais",
    "duration": "cerca de 10 a 15 minutos"
  },
  {
    "id": "pdf-celulas-17-o-semaforo-do-encontro",
    "category": "pequenos-grupos-e-celulas",
    "title": "O Semáforo do Encontro",
    "summary": "Avaliar o funcionamento do grupo, separando o que deve parar, melhorar ou continuar.",
    "people": "Qualquer quantidade",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-18-o-espelho-da-gentileza",
    "category": "pequenos-grupos-e-celulas",
    "title": "O Espelho da Gentileza",
    "summary": "Fortalecer a escuta e o encorajamento, ajudando cada um a enxergar qualidades que os outros veem nele.",
    "people": "Em duplas, pelo menos 4 pessoas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-19-a-caca-ao-tesouro-das-conexoes",
    "category": "pequenos-grupos-e-celulas",
    "title": "A Caça ao Tesouro das Conexões",
    "summary": "Ajudar os participantes a descobrir pontos em comum e criar vínculos novos dentro do grupo.",
    "people": "6 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-celulas-20-a-foto-sem-foco-visao-de-crescimento",
    "category": "pequenos-grupos-e-celulas",
    "title": "A Foto Sem Foco (Visão de Crescimento)",
    "summary": "Inspirar o grupo a enxergar seu potencial de amadurecimento e crescimento ao longo do tempo.",
    "people": "5 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-21-roda-de-check-in",
    "category": "pequenos-grupos-e-celulas",
    "title": "Roda de Check-in",
    "summary": "Permitir que cada pessoa indique, numa escala simples, como está emocional e espiritualmente naquela semana.",
    "people": "4 ou mais",
    "duration": "cerca de 10 minutos"
  },
  {
    "id": "pdf-celulas-22-a-pergunta-da-semana",
    "category": "pequenos-grupos-e-celulas",
    "title": "A Pergunta da Semana",
    "summary": "Usar uma pergunta profunda para provocar reflexão e partilha sincera.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-23-dupla-de-acompanhamento",
    "category": "pequenos-grupos-e-celulas",
    "title": "Dupla de Acompanhamento",
    "summary": "Criar pares de apoio mútuo, prestação de contas e oração entre os encontros.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-24-circulo-de-aplicacao",
    "category": "pequenos-grupos-e-celulas",
    "title": "Círculo de Aplicação",
    "summary": "Transformar o ensino ouvido em decisões concretas para a vida diária.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-25-rodada-de-gratidao",
    "category": "pequenos-grupos-e-celulas",
    "title": "Rodada de Gratidão",
    "summary": "Exercitar o reconhecimento pelas bênçãos recebidas e fortalecer a fé do grupo.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-26-estudo-com-perguntas",
    "category": "pequenos-grupos-e-celulas",
    "title": "Estudo com Perguntas",
    "summary": "Estudar um texto bíblico observando, interpretando e aplicando o que ele ensina.",
    "people": "4 ou mais",
    "duration": "cerca de 25 minutos"
  },
  {
    "id": "pdf-celulas-27-o-caso-da-semana",
    "category": "pequenos-grupos-e-celulas",
    "title": "O Caso da Semana",
    "summary": "Discutir situação real ou simulada buscando sabedoria e princípios bíblicos para lidar com ela.",
    "people": "4 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-celulas-28-desafio-entre-encontros",
    "category": "pequenos-grupos-e-celulas",
    "title": "Desafio entre Encontros",
    "summary": "Propor tarefa prática para a semana, estimulando obediência e constância fora do encontro.",
    "people": "4 ou mais",
    "duration": "cerca de 10 minutos"
  },
  {
    "id": "pdf-celulas-29-parceiro-de-oracao",
    "category": "pequenos-grupos-e-celulas",
    "title": "Parceiro de Oração",
    "summary": "Formar pares que intercedem um pelo outro ao longo da semana.",
    "people": "4 ou mais",
    "duration": "cerca de 10 minutos"
  },
  {
    "id": "pdf-celulas-30-perguntas-sem-pressa",
    "category": "pequenos-grupos-e-celulas",
    "title": "Perguntas sem Pressa",
    "summary": "Criar espaço de escuta calma e reflexão, sem respostas apressadas.",
    "people": "4 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-celulas-31-mapa-de-necessidades",
    "category": "pequenos-grupos-e-celulas",
    "title": "Mapa de Necessidades",
    "summary": "Levantar o que cada integrante precisa e organizar formas concretas de ajuda dentro do grupo.",
    "people": "5 a 15 pessoas",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-celulas-32-licao-em-uma-frase",
    "category": "pequenos-grupos-e-celulas",
    "title": "Lição em Uma Frase",
    "summary": "Condensar o ensinamento do encontro em uma única frase.",
    "people": "4 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-celulas-33-aplicacao-em-tres-passos",
    "category": "pequenos-grupos-e-celulas",
    "title": "Aplicação em Três Passos",
    "summary": "Converter o aprendizado em ação definida, com prazo e alguém para apoiar.",
    "people": "4 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-celulas-34-circulo-de-perguntas",
    "category": "pequenos-grupos-e-celulas",
    "title": "Círculo de Perguntas",
    "summary": "Fazer perguntas escritas circularem pelo grupo para receberem respostas coletivas.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-35-escuta-e-oracao",
    "category": "pequenos-grupos-e-celulas",
    "title": "Escuta e Oração",
    "summary": "Dar dois minutos de fala sem interrupções a cada pessoa, enquanto outra escuta e depois ora por ela.",
    "people": "4 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-celulas-36-plano-de-apoio",
    "category": "pequenos-grupos-e-celulas",
    "title": "Plano de Apoio",
    "summary": "Partir de uma necessidade real para definir ação de ajuda do grupo.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-37-versiculo-da-semana",
    "category": "pequenos-grupos-e-celulas",
    "title": "Versículo da Semana",
    "summary": "Escolher um versículo para memorizar e explicar por que ele foi selecionado.",
    "people": "4 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-celulas-38-conexao-entre-geracoes",
    "category": "pequenos-grupos-e-celulas",
    "title": "Conexão entre Gerações",
    "summary": "Comparar o que pessoas de idades diferentes aprenderam sobre o mesmo tema.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-39-rodada-de-conselhos",
    "category": "pequenos-grupos-e-celulas",
    "title": "Rodada de Conselhos",
    "summary": "Usar situações fictícias para oferecer orientações relacionadas ao tema estudado.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-40-compromisso-compartilhado",
    "category": "pequenos-grupos-e-celulas",
    "title": "Compromisso Compartilhado",
    "summary": "Definir prática que todo o grupo tentará viver durante a semana.",
    "people": "4 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-celulas-41-celebracao-de-progresso",
    "category": "pequenos-grupos-e-celulas",
    "title": "Celebração de Progresso",
    "summary": "Reconhecer uma pequena mudança positiva percebida em cada participante.",
    "people": "4 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-celulas-42-pergunta-anonima",
    "category": "pequenos-grupos-e-celulas",
    "title": "Pergunta Anônima",
    "summary": "Receber perguntas sem identificação em uma caixa e discuti-las com respeito.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-43-devocional-em-duplas",
    "category": "pequenos-grupos-e-celulas",
    "title": "Devocional em Duplas",
    "summary": "Em duplas, ler um trecho, responder a três perguntas e orar um pelo outro.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-44-servico-em-pequena-escala",
    "category": "pequenos-grupos-e-celulas",
    "title": "Serviço em Pequena Escala",
    "summary": "Planejar ação de serviço simples que possa ser realizada em poucos dias.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-celulas-45-fechamento-em-uma-palavra",
    "category": "pequenos-grupos-e-celulas",
    "title": "Fechamento em Uma Palavra",
    "summary": "Resumir em uma palavra como está saindo do encontro, explicando apenas se quiser.",
    "people": "4 ou mais",
    "duration": "8 minutos"
  },
  {
    "id": "pdf-avivamento-01-o-clamor-pelo-fogo",
    "category": "momentos-de-avivamento",
    "title": "O Clamor pelo Fogo",
    "summary": "Buscar renovação espiritual juntos, por meio de oração compartilhada.",
    "people": "5 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-avivamento-02-a-cadeira-da-intercessao",
    "category": "momentos-de-avivamento",
    "title": "A Cadeira da Intercessão",
    "summary": "Fortalecer o cuidado mútuo ao orar individualmente por quem precisa de apoio.",
    "people": "Qualquer quantidade",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-avivamento-03-coracoes-quebrantados-quebrando-o-vaso",
    "category": "momentos-de-avivamento",
    "title": "Corações Quebrantados (Quebrando o Vaso)",
    "summary": "Favorecer arrependimento e renovação interior de forma simbólica e reservada.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-04-a-cadeia-de-oracao-em-cadeia",
    "category": "momentos-de-avivamento",
    "title": "A Cadeia de Oração em Cadeia",
    "summary": "Manter oração contínua em que cada participante passa a vez ao seguinte.",
    "people": "6 ou mais, em roda",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-05-painel-das-grandes-obras",
    "category": "momentos-de-avivamento",
    "title": "Painel das Grandes Obras",
    "summary": "Recordar feitos marcantes e respostas recebidas, despertando gratidão no grupo.",
    "people": "4 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-06-marcando-as-nacoes",
    "category": "momentos-de-avivamento",
    "title": "Marcando as Nações",
    "summary": "Despertar interesse por missões e pela intercessão por outros povos.",
    "people": "5 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-avivamento-07-o-cantico-novo-spontaneous-worship",
    "category": "momentos-de-avivamento",
    "title": "O Cântico Novo (Spontaneous Worship)",
    "summary": "Incentivar a expressão musical livre e espontânea durante a adoração.",
    "people": "5 ou mais",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-avivamento-08-o-banquete-da-palavra-leitura-declarativa",
    "category": "momentos-de-avivamento",
    "title": "O Banquete da Palavra (Leitura Declarativa)",
    "summary": "Fortalecer a fé por meio da leitura da Bíblia declarada em voz alta pelo grupo.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-09-vento-de-avivamento-dinamica-do-sopro",
    "category": "momentos-de-avivamento",
    "title": "Vento de Avivamento (Dinâmica do Sopro)",
    "summary": "Ilustrar, de forma lúdica, uma ação renovadora que movimenta e sustenta o grupo.",
    "people": "6 ou mais",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-avivamento-10-altar-de-pedras-memoraveis",
    "category": "momentos-de-avivamento",
    "title": "Altar de Pedras Memoráveis",
    "summary": "Registrar simbolicamente decisões espirituais importantes tomadas pelos jovens.",
    "people": "5 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-11-clamor-em-uma-palavra",
    "category": "momentos-de-avivamento",
    "title": "Clamor em Uma Palavra",
    "summary": "Sintetizar pedidos e sentimentos do grupo em uma única palavra de cada participante.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-avivamento-12-minuto-de-adoracao",
    "category": "momentos-de-avivamento",
    "title": "Minuto de Adoração",
    "summary": "Usar breve silêncio para preparar o grupo para orar ou cantar em conjunto.",
    "people": "6 ou mais",
    "duration": "8 minutos"
  },
  {
    "id": "pdf-avivamento-13-memorias-da-fidelidade",
    "category": "momentos-de-avivamento",
    "title": "Memórias da Fidelidade",
    "summary": "Recordar, por relatos pessoais, situações em que o grupo percebeu o cuidado fiel de Deus.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-14-oracao-em-duplas",
    "category": "momentos-de-avivamento",
    "title": "Oração em Duplas",
    "summary": "Formar pares para que cada jovem interceda pelos pedidos do outro.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-15-versiculo-de-entrega",
    "category": "momentos-de-avivamento",
    "title": "Versículo de Entrega",
    "summary": "Ler passagem bíblica sobre entrega a Deus e responder a ela em oração.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-avivamento-16-circulo-de-gratidao",
    "category": "momentos-de-avivamento",
    "title": "Círculo de Gratidão",
    "summary": "Reunir o grupo em roda para expressar agradecimentos concretos.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-avivamento-17-intercessao-por-nomes",
    "category": "momentos-de-avivamento",
    "title": "Intercessão por Nomes",
    "summary": "Registrar nomes de pessoas e orar por cada uma delas.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-18-silencio-e-escuta",
    "category": "momentos-de-avivamento",
    "title": "Silêncio e Escuta",
    "summary": "Criar pausa guiada de quietude para reflexão e atenção a Deus.",
    "people": "6 ou mais",
    "duration": "10 minutos"
  },
  {
    "id": "pdf-avivamento-19-louvor-com-versiculos",
    "category": "momentos-de-avivamento",
    "title": "Louvor com Versículos",
    "summary": "Proclamar em voz alta salmos e outros textos bíblicos de louvor.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-20-altar-de-compromissos",
    "category": "momentos-de-avivamento",
    "title": "Altar de Compromissos",
    "summary": "Anotar um compromisso espiritual pessoal e depositá-lo simbolicamente no altar.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-21-oracao-de-uma-frase",
    "category": "momentos-de-avivamento",
    "title": "Oração de Uma Frase",
    "summary": "Permitir que cada participante faça uma oração curta, de apenas uma frase.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-avivamento-22-testemunho-de-cinco-minutos",
    "category": "momentos-de-avivamento",
    "title": "Testemunho de Cinco Minutos",
    "summary": "Compartilhar, em falas curtas e cronometradas, algo que Deus fez na vida de cada um.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-23-circulo-de-intercessao",
    "category": "momentos-de-avivamento",
    "title": "Círculo de Intercessão",
    "summary": "Reunir o grupo em roda para apresentar pedidos e orar uns pelos outros.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-24-palavras-de-esperanca",
    "category": "momentos-de-avivamento",
    "title": "Palavras de Esperança",
    "summary": "Escrever um versículo ou frase bíblica encorajadora destinada a outra pessoa.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-25-momento-de-rendicao",
    "category": "momentos-de-avivamento",
    "title": "Momento de Rendição",
    "summary": "Identificar a maior preocupação e entregá-la a Deus em oração.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-26-adoracao-criativa",
    "category": "momentos-de-avivamento",
    "title": "Adoração Criativa",
    "summary": "Expressar adoração usando diferentes linguagens artísticas e criativas.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-27-corrente-de-oracao",
    "category": "momentos-de-avivamento",
    "title": "Corrente de Oração",
    "summary": "Manter a intercessão acontecendo em turnos ao longo da semana.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-28-promessas-e-pratica",
    "category": "momentos-de-avivamento",
    "title": "Promessas e Prática",
    "summary": "Ligar uma promessa bíblica a uma atitude concreta no dia a dia.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-29-noite-de-gratidao",
    "category": "momentos-de-avivamento",
    "title": "Noite de Gratidão",
    "summary": "Celebrar e agradecer pelas bênçãos recebidas.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-30-caminho-de-oracao",
    "category": "momentos-de-avivamento",
    "title": "Caminho de Oração",
    "summary": "Orar por temas diferentes passando por estações montadas no espaço.",
    "people": "6 ou mais",
    "duration": "25 minutos"
  },
  {
    "id": "pdf-avivamento-31-intercessao-pelo-ministerio",
    "category": "momentos-de-avivamento",
    "title": "Intercessão pelo Ministério",
    "summary": "Orar pelas diferentes áreas do ministério de jovens.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-avivamento-32-declaracoes-de-fe",
    "category": "momentos-de-avivamento",
    "title": "Declarações de Fé",
    "summary": "Declarar verdades da fé em voz alta, em conjunto.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-33-tempo-de-reflexao",
    "category": "momentos-de-avivamento",
    "title": "Tempo de Reflexão",
    "summary": "Refletir espiritualmente a partir de perguntas escritas, com música calma ou silêncio.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-34-oracao-pelos-sonhos",
    "category": "momentos-de-avivamento",
    "title": "Oração pelos Sonhos",
    "summary": "Apresentar a Deus, de forma voluntária, sonhos e projetos pessoais.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-avivamento-35-encerramento-em-bencao",
    "category": "momentos-de-avivamento",
    "title": "Encerramento em Bênção",
    "summary": "Fechar o encontro com uma bênção bíblica declarada sobre o grupo.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-conversas-01-o-jogo-da-verdade-neutra",
    "category": "conversas-e-conexoes",
    "title": "O Jogo da Verdade Neutra",
    "summary": "Estimular conversa respeitosa em que diferentes pontos de vista sejam ouvidos sem virar disputa.",
    "people": "8 a 30 pessoas",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-conversas-02-duas-verdades-e-uma-mentira",
    "category": "conversas-e-conexoes",
    "title": "Duas Verdades e Uma Mentira",
    "summary": "Revelar curiosidades pessoais de forma divertida e aproximar o grupo.",
    "people": "6 a 30 pessoas",
    "duration": "15 a 25 minutos"
  },
  {
    "id": "pdf-conversas-03-o-mapa-da-minha-vida",
    "category": "conversas-e-conexoes",
    "title": "O Mapa da Minha Vida",
    "summary": "Contar a trajetória por meio de desenho que represente fases, desafios e sonhos.",
    "people": "6 a 20 pessoas",
    "duration": "30 a 40 minutos"
  },
  {
    "id": "pdf-conversas-04-velocidade-das-conexoes-speed-networking",
    "category": "conversas-e-conexoes",
    "title": "Velocidade das Conexões (Speed Networking)",
    "summary": "Criar vários encontros curtos para que participantes que mal se conhecem conversem.",
    "people": "Mínimo de 8",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-conversas-05-entrevista-cruzada",
    "category": "conversas-e-conexoes",
    "title": "Entrevista Cruzada",
    "summary": "Ajudar duplas a se conhecerem melhor por meio de perguntas previamente organizadas.",
    "people": "Em pares",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-conversas-06-teia-das-afinidades",
    "category": "conversas-e-conexoes",
    "title": "Teia das Afinidades",
    "summary": "Tornar visível, com um fio entre os participantes, quantos gostos e características o grupo tem em comum.",
    "people": "Mínimo de 6",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-conversas-07-o-objeto-da-minha-historia",
    "category": "conversas-e-conexoes",
    "title": "O Objeto da Minha História",
    "summary": "Conhecer melhor cada participante a partir de objeto pessoal e do significado que ele carrega.",
    "people": "6 a 15 pessoas",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-conversas-08-pense-par-compartilhe",
    "category": "conversas-e-conexoes",
    "title": "Pense, Par, Compartilhe",
    "summary": "Dar estrutura e tempo de preparo para que pessoas mais tímidas consigam participar da conversa.",
    "people": "Qualquer quantidade",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-09-caixa-das-perguntas-profundas",
    "category": "conversas-e-conexoes",
    "title": "Caixa das Perguntas Profundas",
    "summary": "Promover conversa reflexiva, porém leve, a partir de perguntas sorteadas.",
    "people": "6 a 20 pessoas",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-conversas-10-o-que-temos-na-bagagem",
    "category": "conversas-e-conexoes",
    "title": "O Que Temos na Bagagem?",
    "summary": "Mostrar que desafios e aprendizados são compartilhados e estimular apoio mútuo.",
    "people": "Mínimo de 6",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-11-conversa-em-circulos-concentricos",
    "category": "conversas-e-conexoes",
    "title": "Conversa em Círculos Concêntricos",
    "summary": "Multiplicar conversas curtas entre diferentes pessoas por meio de dois círculos que giram.",
    "people": "Mínimo de 8",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-12-termometro-emocional",
    "category": "conversas-e-conexoes",
    "title": "Termômetro Emocional",
    "summary": "Verificar rapidamente como o grupo está se sentindo no início do encontro.",
    "people": "Qualquer quantidade",
    "duration": "10 a 15 minutos"
  },
  {
    "id": "pdf-conversas-13-linha-do-tempo-de-interesses",
    "category": "conversas-e-conexoes",
    "title": "Linha do Tempo de Interesses",
    "summary": "Refletir sobre como gostos e interesses mudam ao longo das fases da vida.",
    "people": "Mínimo de 4",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-14-a-ilha-deserta-da-convivencia",
    "category": "conversas-e-conexoes",
    "title": "A Ilha Deserta da Convivência",
    "summary": "Exercitar definição de prioridades, cooperação e liderança em situação hipotética de sobrevivência.",
    "people": "Mínimo de 6, em pequenas equipes",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-15-verdadeiro-ou-falso-social",
    "category": "conversas-e-conexoes",
    "title": "Verdadeiro Ou Falso Social",
    "summary": "Desfazer impressões precipitadas e descobrir curiosidades sobre os integrantes do grupo.",
    "people": "Mínimo de 6",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-16-correio-mudo-das-emocoes",
    "category": "conversas-e-conexoes",
    "title": "Correio Mudo das Emoções",
    "summary": "Treinar a percepção dos sinais do rosto e do corpo, fortalecendo a empatia sem usar a voz.",
    "people": "6 ou mais, em duplas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-17-o-jogo-dos-5-porques",
    "category": "conversas-e-conexoes",
    "title": "O Jogo dos 5 Porquês",
    "summary": "Chegar às motivações mais profundas por trás das metas de cada jovem.",
    "people": "4 ou mais, em duplas",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-conversas-18-o-escultor-e-a-argila-humana",
    "category": "conversas-e-conexoes",
    "title": "O Escultor e a Argila Humana",
    "summary": "Praticar cooperação, confiança e concentração sem falar.",
    "people": "4 ou mais, em duplas",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-19-roda-de-elogios-diretos",
    "category": "conversas-e-conexoes",
    "title": "Roda de Elogios Diretos",
    "summary": "Aproximar o grupo por meio de reconhecimentos positivos ditos pessoalmente.",
    "people": "6 a 10 pessoas, em roda",
    "duration": "15 a 20 minutos"
  },
  {
    "id": "pdf-conversas-20-o-que-eu-aprendi-com-voce",
    "category": "conversas-e-conexoes",
    "title": "O Que Eu Aprendi Com Você",
    "summary": "Reconhecer como os participantes influenciam uns aos outros e encerrar ciclos com gratidão.",
    "people": "5 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-21-pergunta-que-abre-portas",
    "category": "conversas-e-conexoes",
    "title": "Pergunta que Abre Portas",
    "summary": "Usar perguntas abertas para conhecer melhor as vivências e os valores dos jovens.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-22-historia-por-tras-da-resposta",
    "category": "conversas-e-conexoes",
    "title": "História por Trás da Resposta",
    "summary": "Descobrir o contexto que existe por trás do que cada pessoa responde.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-23-concordo-discordo-depende",
    "category": "conversas-e-conexoes",
    "title": "Concordo, Discordo, Depende",
    "summary": "Fazer cada jovem se posicionar diante de afirmações e explicar seus motivos.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-24-conversa-sem-conselhos",
    "category": "conversas-e-conexoes",
    "title": "Conversa sem Conselhos",
    "summary": "Treinar, em duplas, uma escuta que acolhe sem tentar resolver o problema do outro.",
    "people": "6 ou mais",
    "duration": "cerca de 12 minutos"
  },
  {
    "id": "pdf-conversas-25-cinco-perguntas",
    "category": "conversas-e-conexoes",
    "title": "Cinco Perguntas",
    "summary": "Em duplas, usar cinco perguntas para conhecer uma experiência marcante do parceiro.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-26-o-que-voce-escolheria",
    "category": "conversas-e-conexoes",
    "title": "O Que Você Escolheria?",
    "summary": "Revelar prioridades e valores por meio de escolhas entre dilemas.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-27-memoria-favorita",
    "category": "conversas-e-conexoes",
    "title": "Memória Favorita",
    "summary": "Compartilhar uma lembrança positiva e explicar por que ela é importante.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-28-sonho-e-medo",
    "category": "conversas-e-conexoes",
    "title": "Sonho e Medo",
    "summary": "Dar espaço para quem quiser falar de um sonho e do desafio ligado a ele.",
    "people": "6 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-29-pergunta-anonima",
    "category": "conversas-e-conexoes",
    "title": "Pergunta Anônima",
    "summary": "Recolher perguntas escritas sem identificação para o grupo responder em conjunto.",
    "people": "8 ou mais",
    "duration": "cerca de 20 minutos"
  },
  {
    "id": "pdf-conversas-30-duas-verdades-e-um-aprendizado",
    "category": "conversas-e-conexoes",
    "title": "Duas Verdades e um Aprendizado",
    "summary": "Cada participante relata duas experiências e a lição que tirou delas.",
    "people": "6 ou mais",
    "duration": "cerca de 15 minutos"
  },
  {
    "id": "pdf-conversas-31-a-conversa-que-faltou",
    "category": "conversas-e-conexoes",
    "title": "A Conversa que Faltou",
    "summary": "Usar cenários inventados para ensaiar, em segurança, como lidar com conversas difíceis.",
    "people": "8 a 30 pessoas",
    "duration": "20 a 30 minutos"
  },
  {
    "id": "pdf-conversas-32-mesa-de-perspectivas",
    "category": "conversas-e-conexoes",
    "title": "Mesa de Perspectivas",
    "summary": "Examinar um mesmo caso sob o olhar de personagens diferentes.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-conversas-33-o-conselho-que-eu-daria",
    "category": "conversas-e-conexoes",
    "title": "O Conselho que Eu Daria",
    "summary": "Colocar-se no lugar de alguém diante de um dilema e pensar que orientação oferecer.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-34-historia-em-duas-versoes",
    "category": "conversas-e-conexoes",
    "title": "História em Duas Versões",
    "summary": "Ouvir duas pessoas contando o mesmo episódio de maneiras distintas.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-35-perguntas-profundas",
    "category": "conversas-e-conexoes",
    "title": "Perguntas Profundas",
    "summary": "Avançar por perguntas cada vez mais profundas, sempre com a possibilidade de não responder.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-conversas-36-escuta-em-tres-etapas",
    "category": "conversas-e-conexoes",
    "title": "Escuta em Três Etapas",
    "summary": "Treinar a escuta em três movimentos: ouvir, resumir o que foi dito e só então perguntar.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-37-o-que-ninguem-ve",
    "category": "conversas-e-conexoes",
    "title": "O Que Ninguém Vê",
    "summary": "Falar de lados da própria vida que normalmente ficam escondidos dos outros.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-38-minha-maior-influencia",
    "category": "conversas-e-conexoes",
    "title": "Minha Maior Influência",
    "summary": "Identificar a pessoa ou experiência que mais moldou a forma de pensar de cada um.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-39-se-eu-pudesse-voltar",
    "category": "conversas-e-conexoes",
    "title": "Se Eu Pudesse Voltar",
    "summary": "Revisitar decisões do passado e extrair lições delas, sem forçar ninguém a se expor.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-40-valores-em-conflito",
    "category": "conversas-e-conexoes",
    "title": "Valores em Conflito",
    "summary": "Debater com respeito situações em que dois valores legítimos entram em tensão.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-conversas-41-pergunta-de-uma-palavra",
    "category": "conversas-e-conexoes",
    "title": "Pergunta de Uma Palavra",
    "summary": "Resumir o momento atual de cada um em uma única palavra e depois explicar a escolha.",
    "people": "6 ou mais",
    "duration": "12 minutos"
  },
  {
    "id": "pdf-conversas-42-carta-que-eu-gostaria-de-receber",
    "category": "conversas-e-conexoes",
    "title": "Carta que Eu Gostaria de Receber",
    "summary": "Imaginar as palavras de encorajamento que cada um gostaria de ouvir de alguém.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-43-conversa-por-rodadas",
    "category": "conversas-e-conexoes",
    "title": "Conversa por Rodadas",
    "summary": "Conversar em grupos pequenos que se reorganizam a cada nova pergunta.",
    "people": "8 ou mais",
    "duration": "20 minutos"
  },
  {
    "id": "pdf-conversas-44-o-que-mudou-em-mim",
    "category": "conversas-e-conexoes",
    "title": "O Que Mudou em Mim?",
    "summary": "Perceber mudanças recentes no próprio jeito de pensar ou de agir.",
    "people": "6 ou mais",
    "duration": "15 minutos"
  },
  {
    "id": "pdf-conversas-45-uma-pergunta-para-jesus",
    "category": "conversas-e-conexoes",
    "title": "Uma Pergunta para Jesus",
    "summary": "Escrever uma pergunta e conversar sobre ensinamentos bíblicos ligados a ela.",
    "people": "6 ou mais",
    "duration": "20 minutos"
  },
  {
      "id": "pdf-eventos-01",
      "category": "eventos-especiais",
      "title": "A Cápsula do Tempo",
      "summary": "Guardar lembranças do momento atual para, no futuro, o grupo perceber quanto amadureceu.",
      "people": "Qualquer quantidade",
      "duration": "cerca de 20 minutos"
  },
  {
      "id": "pdf-eventos-02",
      "category": "eventos-especiais",
      "title": "A Galeria dos Momentos Marcantes",
      "summary": "Valorizar a trajetória do grupo e ajudar quem chegou há pouco tempo a conhecer essa história por meio de imagens.",
      "people": "10 ou mais",
      "duration": "20 a 30 minutos"
  },
  {
      "id": "pdf-eventos-03",
      "category": "eventos-especiais",
      "title": "O Tapete Vermelho das Boas-Vindas",
      "summary": "Fazer com que cada convidado se sinta esperado e valorizado logo ao chegar.",
      "people": "Qualquer quantidade",
      "duration": "cerca de 15 minutos durante a recepção"
  },
  {
      "id": "pdf-eventos-04",
      "category": "eventos-especiais",
      "title": "A Tocha do Bastão (Passagem de Bastão)",
      "summary": "Reconhecer quem encerra um ciclo e, ao mesmo tempo, enviar quem assumirá a próxima etapa.",
      "people": "Mínimo de 6 na parte da frente",
      "duration": "cerca de 15 minutos"
  },
  {
      "id": "pdf-eventos-05",
      "category": "eventos-especiais",
      "title": "A Árvore dos Sonhos Coletivos",
      "summary": "Reunir as expectativas dos participantes e construir visão de futuro compartilhada.",
      "people": "Qualquer quantidade",
      "duration": "cerca de 20 minutos"
  },
  {
      "id": "pdf-eventos-06",
      "category": "eventos-especiais",
      "title": "O Flash Mob de Integração",
      "summary": "Surpreender o público com ação animada que quebre a rotina e celebre a vida em conjunto.",
      "people": "Pelo menos 10 preparadas, além do público",
      "duration": "5 a 10 minutos"
  },
  {
      "id": "pdf-eventos-07",
      "category": "eventos-especiais",
      "title": "A Mosaico da Unidade",
      "summary": "Mostrar como a contribuição de cada pessoa é necessária para formar resultado coletivo bonito.",
      "people": "15 ou mais",
      "duration": "cerca de 20 minutos"
  },
  {
      "id": "pdf-eventos-08",
      "category": "eventos-especiais",
      "title": "O Correio Elegante da Gratidão",
      "summary": "Estimular demonstrações de carinho e reconhecimento entre os participantes.",
      "people": "Qualquer quantidade",
      "duration": "durante todo o evento, com cerca de 15 minutos para a\n  entrega final"
  },
  {
      "id": "pdf-eventos-09",
      "category": "eventos-especiais",
      "title": "Desafio das Nações / Tribos (Dinâmica de Equipes)",
      "summary": "Fortalecer a colaboração e o sentimento de pertencimento, especialmente em eventos maiores.",
      "people": "Mínimo de 20, em 3 ou 4 equipes",
      "duration": "cerca de 30 minutos"
  },
  {
      "id": "pdf-eventos-10",
      "category": "eventos-especiais",
      "title": "A Ceia da Fraternidade (ou Partilha do Pão)",
      "summary": "Encerrar o evento com momento de comunhão, igualdade e serviço mútuo.",
      "people": "Qualquer quantidade, em roda ou ao redor de mesas",
      "duration": "cerca de 20 minutos"
  },
  {
      "id": "pdf-eventos-11",
      "category": "eventos-especiais",
      "title": "O Quiz Show do Evento",
      "summary": "Revisar o conteúdo apresentado de forma divertida, estimulando a interação do público.",
      "people": "10 ou mais",
      "duration": "cerca de 20 minutos"
  },
  {
      "id": "pdf-eventos-12",
      "category": "eventos-especiais",
      "title": "A Cápsula dos Testemunhos Relâmpago",
      "summary": "Abrir espaço para que participantes contem, de forma breve, como o evento os impactou.",
      "people": "10 ou mais",
      "duration": "15 a 20 minutos"
  },
  {
      "id": "pdf-eventos-13",
      "category": "eventos-especiais",
      "title": "A Dança das Cadeiras da Integração",
      "summary": "Diminuir a formalidade e aproximar pessoas de grupos diferentes.",
      "people": "Mínimo de 15",
      "duration": "cerca de 15 minutos"
  },
  {
      "id": "pdf-eventos-14",
      "category": "eventos-especiais",
      "title": "A Oração das Mãos Estendidas (Bênção Coletiva)",
      "summary": "Encerrar de maneira solene, reforçando a unidade e o compromisso do grupo.",
      "people": "Qualquer quantidade",
      "duration": "10 a 15 minutos"
  },
  {
      "id": "pdf-eventos-15",
      "category": "eventos-especiais",
      "title": "O Painel de Recados e Memes",
      "summary": "Oferecer espaço leve de expressão e humor durante os intervalos.",
      "people": "Qualquer quantidade",
      "duration": "ao longo dos intervalos do evento"
  },
  {
      "id": "pdf-eventos-16",
      "category": "eventos-especiais",
      "title": "O Amigo Secreto Relâmpago",
      "summary": "Promover, em clima de surpresa e acolhimento, troca rápida de lembranças adequada a encerramentos e retiros.",
      "people": "10 ou mais",
      "duration": "cerca de 20 minutos"
  },
  {
      "id": "pdf-eventos-17",
      "category": "eventos-especiais",
      "title": "O Desafio da Foto Temática em Grupo",
      "summary": "Envolver as equipes na produção de fotos criativas que virem lembrança do evento.",
      "people": "Mínimo de 6 por equipe",
      "duration": "15 minutos, aproveitando o intervalo"
  },
  {
      "id": "pdf-eventos-18",
      "category": "eventos-especiais",
      "title": "O Cordão da Aliança",
      "summary": "Simbolizar a união entre redes, células ou subgrupos num grande encontro.",
      "people": "Representantes de cada subgrupo",
      "duration": "cerca de 15 minutos"
  },
  {
      "id": "pdf-eventos-19",
      "category": "eventos-especiais",
      "title": "A Ciranda das Nações / Comunidades",
      "summary": "Celebrar a diversidade cultural presente em grandes encontros.",
      "people": "20 ou mais",
      "duration": "15 a 20 minutos"
  },
  {
      "id": "pdf-eventos-20",
      "category": "eventos-especiais",
      "title": "O Lançamento dos Balões da Esperança",
      "summary": "Encerrar um encontro ao ar livre com gesto coletivo de propósito e envio.",
      "people": "Qualquer quantidade, em área aberta",
      "duration": "cerca de 15 minutos"
  },
  {
      "id": "pdf-eventos-21",
      "category": "eventos-especiais",
      "title": "Caça ao Tesouro Bíblica",
      "summary": "Fazer as equipes percorrerem pontos do local seguindo pistas ligadas à Bíblia.",
      "people": "8 ou mais",
      "duration": "cerca de 30 minutos"
  },
  {
      "id": "pdf-eventos-22",
      "category": "eventos-especiais",
      "title": "Noite Temática de Cores",
      "summary": "Organizar as equipes por cores para cumprir tarefas temáticas.",
      "people": "8 ou mais",
      "duration": "cerca de 25 minutos"
  },
  {
      "id": "pdf-eventos-23",
      "category": "eventos-especiais",
      "title": "Desafio de Aniversário",
      "summary": "Marcar o aniversário do grupo com atividade comemorativa em equipe.",
      "people": "6 ou mais",
      "duration": "cerca de 15 minutos"
  },
  {
      "id": "pdf-eventos-24",
      "category": "eventos-especiais",
      "title": "Culto ao Ar Livre",
      "summary": "Realizar momento de culto externo voltado à comunidade.",
      "people": "6 ou mais",
      "duration": "cerca de 30 minutos"
  },
  {
      "id": "pdf-eventos-25",
      "category": "eventos-especiais",
      "title": "Gincana de Equipes",
      "summary": "Movimentar o encontro com provas variadas entre equipes.",
      "people": "8 ou mais",
      "duration": "cerca de 40 minutos"
  },
  {
      "id": "pdf-eventos-26",
      "category": "eventos-especiais",
      "title": "Noite de Talentos",
      "summary": "Abrir espaço para os participantes apresentarem seus talentos.",
      "people": "6 ou mais",
      "duration": "cerca de 40 minutos"
  },
  {
      "id": "pdf-eventos-27",
      "category": "eventos-especiais",
      "title": "Jantar de Perguntas",
      "summary": "Estimular conversa e aproximação durante refeição compartilhada, guiada por perguntas.",
      "people": "6 ou mais",
      "duration": "cerca de 30 minutos"
  },
  {
      "id": "pdf-eventos-28",
      "category": "eventos-especiais",
      "title": "Evento de Boas-vindas",
      "summary": "Acolher quem está chegando e facilitar sua integração ao grupo.",
      "people": "8 ou mais",
      "duration": "cerca de 30 minutos"
  },
  {
      "id": "pdf-eventos-29",
      "category": "eventos-especiais",
      "title": "Desafio das Estações",
      "summary": "Fazer as equipes circularem por estações com tarefas diferentes.",
      "people": "8 ou mais",
      "duration": "cerca de 35 minutos"
  },
  {
      "id": "pdf-eventos-30",
      "category": "eventos-especiais",
      "title": "Noite do Testemunho",
      "summary": "Criar momento para compartilhar testemunhos com tempo controlado.",
      "people": "6 ou mais",
      "duration": "cerca de 30 minutos"
  },
  {
      "id": "pdf-eventos-31",
      "category": "eventos-especiais",
      "title": "Festival de Jogos",
      "summary": "Promover sequência de brincadeiras breves valendo pontos.",
      "people": "8 ou mais",
      "duration": "40 minutos"
  },
  {
      "id": "pdf-eventos-32",
      "category": "eventos-especiais",
      "title": "Momento de Reconhecimento",
      "summary": "Valorizar publicamente gestos de ajuda, acolhida e envolvimento.",
      "people": "6 ou mais",
      "duration": "15 minutos"
  },
  {
      "id": "pdf-eventos-33",
      "category": "eventos-especiais",
      "title": "Acampamento em Miniatura",
      "summary": "Recriar, em estações no próprio local ou nas proximidades, vivências típicas de um acampamento.",
      "people": "8 ou mais",
      "duration": "45 minutos"
  },
  {
      "id": "pdf-eventos-34",
      "category": "eventos-especiais",
      "title": "Noite do Amigo",
      "summary": "Receber convidados com propostas que aproximem as pessoas e estimulem boas conversas.",
      "people": "8 ou mais",
      "duration": "30 minutos"
  },
  {
      "id": "pdf-eventos-35",
      "category": "eventos-especiais",
      "title": "Desafio Fotográfico",
      "summary": "Fazer os times produzirem imagens originais a partir de uma lista durante o evento.",
      "people": "8 ou mais",
      "duration": "25 minutos"
  },
  {
      "id": "pdf-eventos-36",
      "category": "eventos-especiais",
      "title": "Quiz do Ministério",
      "summary": "Gerar interação com perguntas sobre histórias e fatos do próprio grupo.",
      "people": "8 ou mais",
      "duration": "20 minutos"
  },
  {
      "id": "pdf-eventos-37",
      "category": "eventos-especiais",
      "title": "Celebração de Conquistas",
      "summary": "Revisitar progressos do semestre e registrar metas para a etapa seguinte.",
      "people": "6 ou mais",
      "duration": "25 minutos"
  },
  {
      "id": "pdf-eventos-38",
      "category": "eventos-especiais",
      "title": "Noite das Nações",
      "summary": "Cada equipe apresenta um país ou cultura pesquisando também sua comida típica.",
      "people": "8 ou mais",
      "duration": "40 minutos"
  },
  {
      "id": "pdf-eventos-39",
      "category": "eventos-especiais",
      "title": "Circuito de Serviço",
      "summary": "Passar por estações realizando pequenas tarefas de ajuda na igreja.",
      "people": "8 ou mais",
      "duration": "30 minutos"
  },
  {
      "id": "pdf-eventos-40",
      "category": "eventos-especiais",
      "title": "Festival de Versículos",
      "summary": "Memorizar trechos bíblicos e apresentá-los de maneiras criativas em equipe.",
      "people": "8 ou mais",
      "duration": "30 minutos"
  },
  {
      "id": "pdf-eventos-41",
      "category": "eventos-especiais",
      "title": "Encerramento do Semestre",
      "summary": "Marcar o fechamento do período com lembranças, gratidão e compromisso.",
      "people": "6 ou mais",
      "duration": "30 minutos"
  },
  {
      "id": "pdf-eventos-42",
      "category": "eventos-especiais",
      "title": "Noite de Perguntas",
      "summary": "Líderes respondem a dúvidas recolhidas previamente do grupo.",
      "people": "6 ou mais",
      "duration": "30 minutos"
  },
  {
      "id": "pdf-eventos-43",
      "category": "eventos-especiais",
      "title": "Recepção dos Novos",
      "summary": "Acolher quem está chegando conduzindo essas pessoas por atividades curtas.",
      "people": "8 ou mais",
      "duration": "25 minutos"
  },
  {
      "id": "pdf-eventos-44",
      "category": "eventos-especiais",
      "title": "Desafio de Equipe no Evento",
      "summary": "Cumprir uma missão ampla dividida em fases.",
      "people": "8 ou mais",
      "duration": "35 minutos"
  },
  {
      "id": "pdf-eventos-45",
      "category": "eventos-especiais",
      "title": "Grande Final Cooperativa",
      "summary": "Todo o grupo colabora para concluir uma sequência final de tarefas.",
      "people": "10 ou mais",
      "duration": "30 minutos"
  },
  {
    id: 'desafio-dos-trava-linguas',
    category: 'quebra-gelo',
    title: 'Desafio dos Trava-Línguas',
    summary: 'Frases divertidas testam a clareza e a concentração do grupo.',
    people: '4 a 30 pessoas',
    duration: '10–15 min'
  },
];
export const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR').trim();
export function searchActivities(query: string, category?: string) { const q = normalize(query); return activities.filter(item => (!category || item.category === category) && normalize(`${item.title} ${categories.find(c => c.id === item.category)?.name ?? ''}`).includes(q)); }
const legacyActivityIds: Record<string, string> = {
  'nome-e-gesto': 'nome-gesto',
  'encontre-alguem': 'bingo-de-rostos',
};
export function validCompleted(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const migrated = value
    .filter((id): id is string => typeof id === 'string')
    .map(id => legacyActivityIds[id] ?? id)
    .filter(id => activities.some(activity => activity.id === id));
  return [...new Set(migrated)];
}
export function toggleCompleted(current: string[], id: string) { return validCompleted(current.includes(id) ? current.filter(item => item !== id) : [...current, id]); }
export function completionLabel(count: number) { return `${count} ${count === 1 ? 'dinâmica concluída' : 'dinâmicas concluídas'}`; }
export function metadata(title: string, description: string) { return { meta: [{ title: `${title} | Dinâmicas para Cultos de Jovens` }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
