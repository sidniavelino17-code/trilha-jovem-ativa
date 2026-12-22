export type BibleDeepDive = {
  id: string;
  stageIndex: number;
  title: string;
  reference: string;
  context: string;
  discovery: string;
  reflection: string;
};

export const bibleDeepDives: BibleDeepDive[] = [
  {
    id: 'creation-care', stageIndex: 0, title: 'O cuidado com a criação', reference: 'Gênesis 2:8–15',
    context: 'O relato apresenta um jardim preparado para a vida humana e mostra a responsabilidade de cultivar e guardar esse espaço. A criação não aparece apenas como cenário, mas como algo que merece cuidado.',
    discovery: 'Observe as ações atribuídas ao ser humano no jardim: cultivar e guardar. Elas ajudam a pensar sobre responsabilidade, gratidão e respeito pela vida.',
    reflection: 'Que atitude simples demonstra cuidado com o mundo e com as pessoas ao seu redor?'
  },
  {
    id: 'noah-covenant', stageIndex: 0, title: 'O sinal da aliança com Noé', reference: 'Gênesis 9:8–17',
    context: 'Depois do dilúvio, a narrativa apresenta uma aliança e o arco-íris como sinal. O texto destaca uma promessa que alcança Noé, sua família e os seres vivos.',
    discovery: 'Perceba como o texto relaciona promessa, memória e compromisso. O sinal ajuda os leitores a recordar a aliança apresentada na história.',
    reflection: 'Por que é importante cumprir promessas e cuidar daquilo que nos foi confiado?'
  },
  {
    id: 'abraham-promise', stageIndex: 1, title: 'A promessa feita a Abraão', reference: 'Gênesis 12:1–3',
    context: 'Abraão recebe um chamado para deixar sua terra e seguir em direção ao lugar que Deus lhe mostraria. A promessa inclui bênção e uma relação com muitos povos.',
    discovery: 'Acompanhe os verbos do chamado e observe como a narrativa une movimento, confiança e promessa.',
    reflection: 'Como podemos agir com responsabilidade quando precisamos começar uma nova etapa?'
  },
  {
    id: 'joseph-forgiveness', stageIndex: 1, title: 'José escolhe o caminho do perdão', reference: 'Gênesis 45:1–8',
    context: 'Ao reencontrar seus irmãos no Egito, José conversa com eles sobre o passado e sobre os acontecimentos que os levaram até aquele momento. A passagem abre espaço para pensar em reconciliação.',
    discovery: 'Leia a conversa com atenção e observe como José reconhece a dor do passado sem transformar a vingança em seu objetivo.',
    reflection: 'O que pode ajudar uma família ou comunidade a reconstruir a confiança depois de um conflito?'
  },
  {
    id: 'burning-bush', stageIndex: 2, title: 'O chamado de Moisés', reference: 'Êxodo 3:1–12',
    context: 'No episódio da sarça ardente, Moisés recebe uma missão ligada à libertação do povo. Ele apresenta dúvidas, e o texto registra a resposta de que não estaria sozinho nessa tarefa.',
    discovery: 'Observe as perguntas de Moisés e a forma como a missão é apresentada. O diálogo mostra que coragem também pode caminhar junto com dúvidas.',
    reflection: 'Quando uma tarefa importante parece difícil, quem pode orientar e apoiar você?'
  },
  {
    id: 'sea-crossing', stageIndex: 2, title: 'A travessia do mar', reference: 'Êxodo 14:10–31',
    context: 'A narrativa descreve o povo diante de um grande desafio durante a saída do Egito. O capítulo acompanha o medo, as orientações recebidas e a travessia.',
    discovery: 'Perceba como o texto descreve a reação coletiva do povo e a liderança de Moisés em um momento de incerteza.',
    reflection: 'Como a união e a orientação responsável podem ajudar um grupo a atravessar momentos difíceis?'
  },
  {
    id: 'deborah-leadership', stageIndex: 3, title: 'Débora e a coragem para liderar', reference: 'Juízes 4:4–10',
    context: 'Débora aparece como profetisa e juíza, exercendo liderança em Israel. A passagem apresenta seu diálogo com Baraque e o convite para agir diante de uma situação desafiadora.',
    discovery: 'Observe a participação de Débora e como sua liderança envolve discernimento, diálogo e iniciativa.',
    reflection: 'Quais atitudes tornam uma liderança justa, corajosa e cuidadosa com as pessoas?'
  },
  {
    id: 'solomon-wisdom', stageIndex: 3, title: 'Salomão pede sabedoria', reference: '1 Reis 3:5–12',
    context: 'No relato, Salomão pede discernimento para governar e distinguir o certo do errado. O pedido destaca a importância de uma liderança que busca compreender antes de decidir.',
    discovery: 'Compare o pedido de Salomão com pedidos voltados apenas a vantagens pessoais. O texto valoriza a sabedoria para servir e julgar com justiça.',
    reflection: 'Em uma decisão do dia a dia, como buscar ouvir os dois lados e agir com equilíbrio?'
  },
  {
    id: 'parable-mercy', stageIndex: 4, title: 'Uma parábola sobre misericórdia', reference: 'Lucas 15:11–32',
    context: 'Na parábola conhecida como a do filho pródigo, Jesus conta a história de uma família marcada por afastamento, retorno e acolhimento. O diálogo final convida a pensar sobre misericórdia e reconciliação.',
    discovery: 'Observe as reações do pai e do irmão mais velho. A parábola permite refletir sobre acolhimento, ressentimento e a alegria de reconstruir relações.',
    reflection: 'Como podemos acolher alguém que deseja recomeçar sem ignorar a importância de atitudes responsáveis?'
  },
  {
    id: 'jesus-serves', stageIndex: 4, title: 'Jesus ensina pelo serviço', reference: 'João 13:1–15',
    context: 'Antes da celebração da Páscoa, Jesus lava os pés dos discípulos e explica o sentido daquele gesto. A cena apresenta uma liderança marcada pela humildade e pelo serviço.',
    discovery: 'Repare na diferença entre buscar posição de destaque e estar disposto a servir. O gesto de Jesus se torna uma referência para seus discípulos.',
    reflection: 'Que serviço simples você pode realizar sem esperar reconhecimento?'
  },
  {
    id: 'pentecost', stageIndex: 5, title: 'O início da missão em comunidade', reference: 'Atos 2:1–12',
    context: 'Atos descreve a reunião dos discípulos no dia de Pentecostes e o acontecimento que reúne pessoas de diferentes regiões. A narrativa destaca comunicação e o início de uma nova etapa para a comunidade.',
    discovery: 'Observe a diversidade de povos mencionados e como a mensagem é compreendida por pessoas de diferentes origens.',
    reflection: 'Como uma comunidade pode comunicar sua fé com respeito a pessoas de culturas e histórias diferentes?'
  },
  {
    id: 'paul-journeys', stageIndex: 5, title: 'As viagens de Paulo e o trabalho em equipe', reference: 'Atos 16:6–10',
    context: 'O relato acompanha Paulo e seus companheiros enquanto avaliam por onde seguir. A missão acontece em equipe, com decisões, mudanças de rota e atenção às necessidades de outras comunidades.',
    discovery: 'Observe que Paulo não aparece viajando sozinho. Atos apresenta companheiros, encontros e decisões tomadas durante o caminho.',
    reflection: 'Por que dividir responsabilidades e ouvir outras pessoas fortalece um projeto coletivo?'
  }
];
