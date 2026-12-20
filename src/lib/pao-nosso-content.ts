// Reflexões originais da jornada FJU — sem transcrição do livro.
// Cada dia combina um tema bíblico com uma aplicação prática original.
export type DailyMeditation = {
  day: number;
  date: string;
  title: string;
  scripture: string;
  message: string;
  reflection: string;
};

const themes = [
  ["Começar com Deus","Salmos 5:3","Um novo começo ganha direção quando colocamos Deus no centro das escolhas. A fé não elimina os desafios, mas nos ajuda a atravessá-los com propósito."],
  ["Cuidar dos pensamentos","Filipenses 4:8","Aquilo que alimentamos na mente influencia nossas palavras e atitudes. A Palavra nos convida a cultivar pensamentos verdadeiros, justos e que edifiquem."],
  ["Confiar no tempo de Deus","Salmos 40:1","Esperar também faz parte da caminhada de fé. Enquanto a resposta não chega, podemos continuar fazendo o bem e confiando no cuidado de Deus."],
  ["Palavras que edificam","Efésios 4:29","Nossas palavras podem fortalecer ou desanimar alguém. Escolher falar com verdade, respeito e bondade é uma maneira diária de demonstrar a fé."],
  ["Buscar primeiro o Reino","Mateus 6:33","As preocupações tentam ocupar todo o nosso espaço. Jesus nos ensina a priorizar a vida com Deus e a confiar que Ele conhece nossas necessidades."],
  ["Recomeçar com arrependimento","1 João 1:9","Reconhecer um erro com sinceridade abre caminho para mudança. O arrependimento verdadeiro não fica apenas nas palavras: ele aparece em novas atitudes."],
  ["Coragem para seguir","Josué 1:9","A coragem bíblica não significa nunca sentir insegurança. Significa avançar com responsabilidade, lembrando que Deus fortalece quem busca Sua direção."],
  ["Deus é refúgio","Salmos 46:1","Em dias tranquilos ou difíceis, podemos buscar em Deus orientação e consolo. A oração nos ajuda a encontrar serenidade para agir com sabedoria."],
  ["Pedir sabedoria","Tiago 1:5","Nem sempre sabemos qual decisão tomar. Em vez de agir por impulso, podemos pedir sabedoria a Deus, refletir nos princípios bíblicos e procurar bons conselhos."],
  ["Força renovada","Isaías 40:31","Há momentos em que precisamos diminuir o ritmo e recuperar o ânimo. A esperança em Deus nos ajuda a continuar, um passo de cada vez."],
  ["Servir com amor","Gálatas 5:13","Servir não é buscar reconhecimento, mas perceber oportunidades de fazer o bem. Pequenas atitudes de cuidado também expressam o amor de Cristo."],
  ["Vencer a comparação","Gálatas 6:4","Cada pessoa tem uma caminhada e responsabilidades próprias. Em vez de medir seu valor pela vida dos outros, concentre-se em crescer com sinceridade."],
  ["Praticar a gratidão","1 Tessalonicenses 5:18","A gratidão nos ensina a reconhecer o bem mesmo em dias comuns. Ela não ignora as dificuldades; ajuda a enxergar motivos para continuar."],
  ["Perdoar e seguir em paz","Colossenses 3:13","O perdão é uma escolha que interrompe o ciclo da mágoa. Isso não significa aceitar injustiças ou abandonar limites saudáveis, mas buscar um coração livre para seguir."],
  ["Amizades que aproximam de Deus","Provérbios 13:20","As companhias influenciam escolhas e atitudes. Procure amizades que respeitem seus valores, incentivem o bem e ajudem você a crescer."],
  ["Fidelidade nas pequenas coisas","Lucas 16:10","A integridade aparece nas decisões que ninguém vê. Ser fiel nas pequenas responsabilidades prepara o caráter para desafios maiores."],
  ["Ouvir antes de responder","Tiago 1:19","Escutar com atenção evita muitos conflitos. Antes de responder, procure compreender, controlar a pressa e falar de maneira respeitosa."],
  ["Esperança em dias difíceis","Romanos 15:13","A esperança não depende de tudo acontecer como planejamos. Ela cresce quando confiamos em Deus e encontramos forças para dar o próximo passo."],
  ["Viver com propósito","Efésios 2:10","A vida ganha sentido quando colocamos nossos dons a serviço do bem. Pergunte como suas atitudes podem ajudar alguém hoje."],
  ["Disciplina espiritual","1 Timóteo 4:8","A fé amadurece com constância. Separar um tempo para ler a Bíblia, orar e praticar o que aprendemos fortalece nossa caminhada."],
  ["Escolher a verdade","João 8:32","A verdade nos chama a abandonar desculpas e encarar a realidade com honestidade. Viver com transparência constrói confiança e liberdade."],
  ["Paz nas decisões","Colossenses 3:15","Quando uma escolha parece confusa, vale parar, orar e avaliar seus frutos. A paz deve caminhar junto com a verdade, a responsabilidade e o amor."],
  ["Ser luz onde estiver","Mateus 5:16","Nossa fé também é percebida pelo modo como tratamos as pessoas. Atitudes justas, generosas e humildes podem inspirar quem está ao nosso redor."],
  ["Humildade para aprender","Provérbios 11:2","Ninguém cresce quando acredita que já sabe tudo. A humildade permite reconhecer limites, receber orientação e corrigir o caminho."],
  ["Resistir às tentações","1 Coríntios 10:13","Diante de uma escolha errada, procure identificar o que pode afastar você dos seus valores. Peça ajuda, estabeleça limites e escolha o que é correto."],
  ["Amor em atitudes","1 João 3:18","O amor se torna visível quando sai do discurso e chega às ações. Demonstrar atenção, respeito e generosidade pode transformar o dia de alguém."],
  ["Cuidar da família","Efésios 6:2","A convivência familiar pede respeito, diálogo e paciência. Mesmo quando existem diferenças, podemos buscar atitudes que construam um ambiente mais acolhedor."],
  ["Fazer o bem sem aplausos","Mateus 6:3-4","Nem toda boa atitude precisa ser anunciada. Fazer o bem com sinceridade nos ensina a servir pelo motivo certo, não pela aprovação dos outros."],
  ["Esperar sem desistir","Gálatas 6:9","Resultados importantes nem sempre aparecem rapidamente. Continue semeando boas escolhas e respeite o tempo necessário para cada processo."],
  ["A força da oração","Filipenses 4:6-7","A oração é um espaço para apresentar a Deus nossas preocupações e buscar direção. Depois de orar, também precisamos agir com responsabilidade."],
  ["Viver em unidade","Efésios 4:3","A unidade cresce quando cada pessoa coopera, respeita diferenças e evita alimentar discussões desnecessárias. Construir juntos exige humildade."],
  ["Ser responsável","Colossenses 3:23","Dedicar-se ao que está sob nossa responsabilidade honra a Deus e respeita as pessoas. Faça com cuidado o que estiver ao seu alcance hoje."],
  ["Guardar o coração","Provérbios 4:23","É importante observar o que influencia nossos desejos, conversas e decisões. Escolha conteúdos e ambientes que favoreçam uma vida saudável e íntegra."],
  ["Alegria que permanece","Neemias 8:10","A alegria em Deus não depende de um dia perfeito. Ela pode sustentar a esperança e nos lembrar de que não precisamos enfrentar tudo sem apoio."],
  ["Ser paciente","Romanos 12:12","A paciência nos ajuda a responder com equilíbrio quando algo demora ou sai diferente do esperado. Perseverar também é uma forma de maturidade."],
  ["Falar com bondade","Provérbios 15:1","Uma resposta calma pode evitar que um desentendimento aumente. Firmeza e respeito podem caminhar juntos em conversas difíceis."],
  ["Reconhecer os próprios limites","Marcos 6:31","Descansar e pedir ajuda também são atitudes responsáveis. Não precisamos resolver tudo sozinhos nem ultrapassar nossos limites para provar nosso valor."],
  ["Generosidade no cotidiano","2 Coríntios 9:7","Generosidade envolve tempo, atenção e disposição para compartilhar. Uma ajuda simples, oferecida de coração, pode fazer diferença."],
  ["Aprender com os erros","Provérbios 24:16","Um erro não precisa definir toda a nossa história. Podemos reconhecer o que aconteceu, reparar o que for possível e escolher uma atitude melhor."],
  ["Justiça e misericórdia","Miquéias 6:8","Deus nos chama a agir com justiça, amar a misericórdia e caminhar com humildade. Esses princípios devem orientar nossas decisões dentro e fora da igreja."],
  ["Manter a esperança","Hebreus 10:23","A esperança se fortalece quando lembramos da fidelidade de Deus. Mesmo sem conhecer todos os próximos passos, podemos permanecer firmes no que é bom."],
  ["Ser exemplo","1 Timóteo 4:12","A idade não impede ninguém de demonstrar caráter. Seja exemplo no modo de falar, agir, amar, crer e tratar as pessoas."],
  ["Buscar reconciliação","Romanos 12:18","Quando depender de nós, devemos procurar a paz. Conversar com respeito, reconhecer responsabilidades e estabelecer limites pode abrir espaço para a reconciliação."],
  ["A Palavra como direção","Salmos 119:105","A Bíblia oferece princípios para iluminar nossas escolhas. Leia com atenção, procure compreender o contexto e transforme o aprendizado em prática."],
  ["Fazer escolhas sábias","Provérbios 3:5-6","Decisões importantes merecem oração, reflexão e orientação confiável. Não entregue seu futuro ao impulso de um momento."],
  ["Crescer em conhecimento","Provérbios 1:5","Uma pessoa sábia continua aprendendo. Faça perguntas, estude as Escrituras e esteja disposto a rever ideias quando encontrar uma orientação melhor."],
  ["Ter um coração ensinável","Salmos 25:4-5","Pedir que Deus ensine Seus caminhos exige disposição para mudar. A fé amadurece quando ouvimos e colocamos em prática o que aprendemos."],
  ["Cuidar de quem precisa","Provérbios 19:17","A compaixão nos leva a perceber pessoas que precisam de atenção. Ajude de forma respeitosa, sem expor ou diminuir quem recebe apoio."],
  ["Viver com integridade","Provérbios 10:9","A integridade é escolher o que é correto mesmo quando seria mais fácil esconder a verdade. Ela constrói confiança e fortalece o caráter."],
  ["Agradecer pelo caminho","Salmos 103:2","Recordar o cuidado de Deus ajuda a atravessar as mudanças com fé. Reserve um momento para reconhecer aprendizados e agradecer pelas oportunidades."],
  ["Preparar um novo ciclo","Filipenses 3:13-14","Olhar para frente não significa ignorar o passado. Aprenda com ele, deixe para trás o que não pode ser mudado e prossiga com propósito."],
  ["Perseverar na fé","Hebreus 12:1-2","A caminhada cristã é construída com constância. Mantenha os olhos em Jesus, procure apoio quando necessário e avance com perseverança."],
  ["Renovar o compromisso","Josué 24:15","A fé se expressa nas escolhas de cada dia. Reafirme seus valores e procure alinhar suas atitudes com aquilo que você crê."]
] as const;

const dailyFocus = [
  ["Na prática","Transforme o aprendizado em uma atitude concreta e possível ainda hoje.","Escolha uma ação simples que demonstre esse princípio e coloque-a em prática."],
  ["No pensamento","Observe quais ideias têm influenciado suas decisões e aproxime seus pensamentos dos princípios da Palavra.","Separe alguns minutos para refletir sobre o que tem ocupado sua mente."],
  ["Nas palavras","Use sua comunicação para transmitir verdade, respeito e encorajamento.","Antes de uma conversa importante, pense em como falar com clareza e bondade."],
  ["Nos relacionamentos","Leve esse ensinamento para a maneira como você escuta, respeita e trata as pessoas.","Demonstre cuidado por alguém por meio de uma atitude sincera."],
  ["Nas escolhas","Aplique esse princípio ao avaliar caminhos, consequências e responsabilidades.","Faça uma escolha hoje que esteja de acordo com sua fé e seus valores."],
  ["Na oração","Apresente esse tema a Deus e peça sabedoria para viver o que aprendeu.","Ore com sinceridade e anote uma orientação que deseja praticar."],
  ["Ao longo da semana","Retome esse ensinamento e observe como ele pode amadurecer sua caminhada.","Escolha uma maneira de continuar praticando esse princípio nos próximos dias."]
] as const;

function makeDate(day: number) {
  const date = new Date(Date.UTC(2025, 0, day));
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short", timeZone: "UTC" });
}

export const dailyMeditations: DailyMeditation[] = Array.from({ length: 365 }, (_, index) => {
  const day = index + 1;
  const theme = themes[Math.floor(index / 7) % themes.length];
  const focus = dailyFocus[index % dailyFocus.length];
  return {
    day,
    date: makeDate(day),
    title: `${theme[0]} — ${focus[0]}`,
    scripture: theme[1],
    message: `${theme[2]} ${focus[1]}`,
    reflection: focus[2],
  };
});
