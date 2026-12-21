import { useMemo, useState } from 'react';
import { BookOpen, Brain, Copy, Lightbulb, MessageCircle, Mic, Puzzle, Search, Shuffle, Sparkles, Theater } from 'lucide-react';

type ActivityInput = {
  id: string;
  category: string;
  title: string;
  summary: string;
  objective: string;
  materials: string;
  free: string;
  steps: string[];
};

type PackKey = 'tongueTwisters' | 'questions' | 'actions' | 'storyStarts' | 'faithPrompts' | 'riddles' | 'wordGames' | 'memoryChallenges';

const packs: Record<PackKey, { title: string; description: string; items: string[] }> = {
  tongueTwisters: {
    title: 'Trava-línguas',
    description: 'Leia devagar primeiro. Depois aumente o ritmo sem perder a clareza.',
    items: [
      'O rato roeu a roupa roxa do rei Roberto.',
      'Três pratos de trigo para três tigres tristes.',
      'A aranha arranha a jarra e a jarra arranha a aranha.',
      'O peito do pé de Pedro é preto.',
      'Farofa feita com muita farinha fofa faz uma fofoca.',
      'O sabiá não sabia que o sábio sabia assobiar.',
      'Num ninho de mafagafos há sete mafagafinhos.',
      'A chave do chefe Chaves está no chaveiro do chaveiro.',
      'O doce perguntou ao doce qual era o doce mais doce.',
      'Bagre branco, branco bagre; brava brisa sopra breve.',
      'Pinga a pipa, pia o pinto; quanto mais a pipa pinga, mais o pinto pia.',
      'A vaca malhada foi molhada por outra vaca molhada e malhada.',
      'O padre pouca capa tem, porque pouca capa compra.',
      'Casa suja, chão sujo; chão sujo, casa suja.',
      'Teto sujo, chão sujo; chão sujo, teto sujo.',
      'A fita foi feita por Fátima com fita fina e firme.',
      'Pedro pregou um prego preto na porta principal.',
      'O vento veloz virou vinte velas verdes.',
      'Luzia lustrava lustres lustrosos no lustreiro.',
      'O pinguim pingou pinguinhos no pinguinho do pingue-pongue.',
      'Se a liga me ligasse, eu também ligaria a liga.',
      'O doce de batata-doce é doce e bem docinho.',
      'Quatro quadros quadrados, quatro cantos bem cortados.',
      'A blusa azul da Bruna balança na brisa.',
      'O grilo gritou grosso quando o grupo gargalhou.',
      'O cachorro de Chico chacoalha a chocalheira.',
      'A zebra ziguezagueia sem sair da zona azul.',
      'Tanta tinta tinge tanto tecido torto.',
      'O mestre mandou misturar muitas massas macias.',
      'Breno brinca com blocos brancos bem brilhantes.'
    ]
  },
  questions: {
    title: 'Perguntas rápidas',
    description: 'Use para iniciar conversas, formar duplas ou preencher uma roda.',
    items: [
      'Qual talento você gostaria de aprender?',
      'Que música combina com um dia feliz?',
      'Se pudesse conhecer uma cidade, qual escolheria?',
      'Qual pequena gentileza melhora seu dia?',
      'Que comida você sabe preparar ou gostaria de aprender?',
      'Qual foi uma descoberta interessante da sua semana?',
      'Você prefere planejar tudo ou improvisar? Por quê?',
      'Qual livro, filme ou história você recomendaria para a família?',
      'Que habilidade ajuda muito em um trabalho em equipe?',
      'Qual brincadeira marcou sua infância?',
      'Se pudesse criar uma nova tradição para o grupo, qual seria?',
      'Qual lugar da natureza você gostaria de visitar?',
      'O que faz alguém ser um bom amigo?',
      'Qual assunto você consegue conversar por muito tempo?',
      'Que conselho simples você daria ao seu eu de um ano atrás?',
      'Qual atividade você gostaria de fazer em grupo?',
      'O que significa acolher bem alguém que está chegando?',
      'Qual personagem de uma história você gostaria de conhecer?',
      'Qual foi uma coisa nova que você tentou recentemente?',
      'O que ajuda você a manter a calma em um dia corrido?',
      'Que qualidade você admira em alguém?',
      'Qual objeto cotidiano seria útil numa ilha imaginária?',
      'Se o grupo tivesse um lema, qual poderia ser?',
      'Qual pequeno objetivo você quer cumprir nesta semana?',
      'O que você gostaria que as pessoas soubessem sobre seu hobby?',
      'Qual é uma forma simples de ajudar alguém hoje?',
      'Que tema você gostaria de aprender em um próximo encontro?',
      'Qual foi uma situação engraçada e leve que você viveu?',
      'O que faz uma equipe funcionar bem?',
      'Que palavra positiva você oferece ao grupo hoje?'
    ]
  },
  actions: {
    title: 'Mímicas e ações',
    description: 'Recorte ou leia uma ação em segredo para quem vai representar.',
    items: [
      'Tentar abrir um guarda-chuva com vento forte.',
      'Procurar uma chave que está no próprio bolso.',
      'Preparar um bolo imaginário.',
      'Caminhar como se estivesse na areia fofa.',
      'Tentar montar uma barraca de acampamento.',
      'Regar uma planta muito pequena.',
      'Ser um maestro conduzindo uma orquestra.',
      'Pescar um peixe muito grande.',
      'Andar como um robô sem bateria.',
      'Tentar equilibrar três livros.',
      'Ser um jogador comemorando um gol.',
      'Procurar os óculos que estão na cabeça.',
      'Fazer uma mala para uma viagem surpresa.',
      'Tentar espantar uma borboleta sem assustá-la.',
      'Dançar como se o chão fosse feito de nuvens.',
      'Ser um cozinheiro provando uma sopa quente.',
      'Subir uma montanha imaginária.',
      'Tentar falar ao telefone com sinal fraco.',
      'Ser um fotógrafo registrando um passarinho.',
      'Remar em um barco imaginário.',
      'Fazer uma estátua que representa alegria.',
      'Tentar alcançar uma estrela bem distante.',
      'Lavar uma janela muito alta.',
      'Ser um locutor anunciando uma grande novidade.',
      'Andar como um pinguim atravessando o gelo.',
      'Montar um quebra-cabeça invisível.',
      'Tentar carregar uma caixa muito leve como se fosse pesada.',
      'Ser um jardineiro plantando uma semente.',
      'Comemorar quando encontra algo perdido.',
      'Imitar uma máquina que está começando a funcionar.'
    ]
  },
  storyStarts: {
    title: 'Começos de histórias',
    description: 'Cada pessoa acrescenta uma frase ou continua a narrativa.',
    items: [
      'Na entrada do salão havia uma caixa com um bilhete: “Abra somente quando todos chegarem”…',
      'O grupo recebeu um mapa que mostrava um lugar que não existia na cidade…',
      'Durante o encontro, uma mensagem anônima apareceu no quadro…',
      'Uma pessoa encontrou uma chave dourada embaixo de uma cadeira…',
      'O ônibus parou e o motorista anunciou uma surpresa…',
      'Naquela manhã, todas as pessoas acordaram com a mesma pergunta…',
      'Um envelope chegou com uma lista de pequenas missões para a equipe…',
      'A biblioteca estava fechada, mas uma luz continuava acesa lá dentro…',
      'O relógio parou exatamente quando alguém teve uma grande ideia…',
      'Uma árvore no caminho tinha fitas coloridas e uma frase escrita…',
      'A equipe precisava organizar um evento usando apenas objetos reutilizados…',
      'Um visitante chegou com uma história que ninguém esperava ouvir…',
      'O grupo encontrou uma fotografia antiga sem data nem legenda…',
      'Uma chuva inesperada mudou todos os planos daquele dia…',
      'A cidade organizou um desafio para descobrir o melhor gesto de gentileza…',
      'Uma pequena semente foi entregue com a missão de cuidar dela por um mês…',
      'O elevador abriu em um andar que não aparecia no painel…',
      'No mural surgiu uma pergunta: “O que podemos construir juntos?”…',
      'Uma equipe recebeu três pistas e precisava descobrir uma palavra…',
      'Quando a música parou, todos perceberam que faltava uma peça do jogo…'
    ]
  },
  faithPrompts: {
    title: 'Reflexão e fé',
    description: 'Perguntas abertas para conversar com respeito e sem pressionar ninguém.',
    items: [
      'Que atitude de Jesus mais inspira você a cuidar das pessoas?',
      'Como podemos praticar a gentileza durante a semana?',
      'O que significa ouvir alguém com atenção?',
      'Qual ensinamento bíblico pode orientar uma decisão cotidiana?',
      'Como o grupo pode acolher melhor quem participa pela primeira vez?',
      'Que diferença existe entre ajudar e fazer algo no lugar da outra pessoa?',
      'Como demonstrar esperança sem ignorar as dificuldades?',
      'Que pequena atitude de serviço podemos realizar juntos?',
      'O que uma passagem bíblica ensina sobre amizade e cuidado?',
      'Como podemos discordar com respeito?',
      'Que hábito simples pode ajudar a reservar um tempo para a fé?',
      'Como transformar uma boa intenção em uma ação possível?',
      'O que significa encorajar sem comparar pessoas?',
      'Que personagem bíblico você gostaria de conhecer melhor e por quê?',
      'Como podemos lembrar de pessoas que precisam de apoio sem expor suas histórias?',
      'Que valor queremos que esteja presente em nossos encontros?',
      'Como a gratidão pode aparecer em atitudes práticas?',
      'O que podemos aprender com o trabalho em equipe nas histórias bíblicas?',
      'Como receber alguém novo sem pressionar sua participação?',
      'Qual versículo você gostaria de estudar com mais calma?'
    ]
  }

  riddles: {
    title: 'Charadas e adivinhas',
    description: 'Leia a pista, dê tempo para pensar e revele a resposta depois.',
    items: [
      'O que é, o que é: quanto mais se tira, maior fica? Resposta: um buraco.',
      'O que é, o que é: tem dentes, mas não morde? Resposta: o pente.',
      'O que é, o que é: cai em pé e corre deitado? Resposta: a chuva.',
      'O que é, o que é: tem cidades, mas não casas; rios, mas não água? Resposta: o mapa.',
      'O que é, o que é: tem folhas, mas não é árvore? Resposta: o livro.',
      'O que é, o que é: está sempre a caminho, mas nunca chega? Resposta: o amanhã.',
      'O que é, o que é: quanto mais seca, mais molhada fica? Resposta: a toalha.',
      'O que é, o que é: tem pescoço, mas não tem cabeça? Resposta: a garrafa.',
      'O que é, o que é: pode ser quebrado sem ser tocado? Resposta: uma promessa.',
      'O que é, o que é: tem mãos, mas não pode bater palmas? Resposta: o relógio.',
      'O que é, o que é: sobe quando a chuva desce? Resposta: o guarda-chuva.',
      'O que é, o que é: tem olho, mas não enxerga? Resposta: a agulha.',
      'O que é, o que é: viaja o mundo sem sair do canto? Resposta: o selo.',
      'O que é, o que é: fica cheio durante o dia e vazio à noite? Resposta: o sapato.',
      'O que é, o que é: tem muitas teclas, mas não abre portas? Resposta: o teclado.',
      'O que é, o que é: é seu, mas outras pessoas usam mais que você? Resposta: seu nome.',
      'O que é, o que é: quanto mais cresce, menos se vê? Resposta: a escuridão.',
      'O que é, o que é: tem cabeça e tem dente, mas não é gente? Resposta: o alho.',
      'O que é, o que é: pode encher uma sala sem ocupar espaço? Resposta: a luz.',
      'O que é, o que é: tem anel, mas não tem dedo? Resposta: o telefone.',
      'O que é, o que é: nasce grande e morre pequeno? Resposta: o lápis.',
      'O que é, o que é: está no meio do ovo? Resposta: a letra V.',
      'O que é, o que é: anda com os pés na cabeça? Resposta: o piolho.',
      'O que é, o que é: tem quatro pernas, mas não caminha? Resposta: a mesa.',
      'O que é, o que é: pode ser contado, mas não é número? Resposta: uma história.'
    ]
  },
  wordGames: {
    title: 'Jogos com palavras',
    description: 'Desafios orais que funcionam sem papel, cartões ou objetos.',
    items: [
      'Categoria relâmpago: diga nomes de frutas em sequência, sem repetir.',
      'Letra inicial: cada pessoa fala um animal que comece com a letra M.',
      'Rima coletiva: encontre palavras que rimem com coração.',
      'Palavra proibida: conversem por um minuto sem dizer “sim” nem “não”.',
      'Alfabeto de profissões: cite uma profissão para cada letra possível.',
      'Uma palavra, três pistas: descreva “bicicleta” sem dizer bicicleta, roda ou pedal.',
      'Contrário rápido: alguém diz “alto” e o grupo responde com o antônimo.',
      'Última sílaba: a próxima palavra começa com a sílaba final da anterior.',
      'Soletrando em equipe: escolham uma palavra comum e soletram juntos, letra por letra.',
      'Palavra gigante: formem o maior número de palavras menores usando “amizade”.',
      'Sem repetir a letra: descreva um dia ensolarado sem usar a letra A.',
      'Roda das cores: cada pessoa fala uma coisa que tenha a cor escolhida.',
      'Associação: diga uma palavra ligada a “escola”; a próxima liga à palavra anterior.',
      'Três pistas: descreva um objeto da sala usando exatamente três pistas.',
      'Palavra escondida: encontre uma palavra menor dentro de “borboleta”.',
      'Começa e termina: fale uma palavra que comece com P e termine com O.',
      'Categoria impossível: citem coisas que cabem no bolso, sem repetir.',
      'Frase encadeada: cada pessoa acrescenta uma palavra para criar uma frase coletiva.',
      'Sem falar o nome: descreva um alimento sem mencionar sua cor ou sabor.',
      'Rima em duplas: encontrem cinco palavras que rimem com janela.',
      'Dicionário inventado: criem um significado divertido e respeitoso para uma palavra inventada.',
      'Palavra ao contrário: soletrem “SOL” de trás para frente.',
      'Batalha de sinônimos: encontrem formas diferentes de dizer “feliz”.',
      'História com restrição: contem uma história usando apenas frases de até cinco palavras.',
      'Detetive de letras: encontrem três palavras do ambiente que tenham a letra R.'
    ]
  },
  memoryChallenges: {
    title: 'Memória e observação',
    description: 'Pequenos desafios de atenção, com versões sem objetos.',
    items: [
      'Memória da roda: cada pessoa diz seu nome e uma fruta; a seguinte repete os anteriores e acrescenta a sua.',
      'Olhar atento: observem a sala por vinte segundos e depois citem cinco objetos que lembram.',
      'Sequência de palmas: o líder faz um ritmo curto e o grupo repete; acrescente uma batida a cada rodada.',
      'Lista crescente: digam itens necessários para um passeio, repetindo a lista inteira antes de acrescentar um.',
      'Detalhe escondido: o líder muda um detalhe simples na própria postura; o grupo tenta perceber.',
      'Memória de categorias: cada participante cita um animal já mencionado e acrescenta outro sem repetir.',
      'Ordem dos nomes: após uma rodada de apresentações, tentem repetir os nomes na ordem em que foram ditos.',
      'Eco de palavras: repitam uma sequência de quatro palavras e aumentem uma palavra por rodada.',
      'Observação silenciosa: olhem para a roda e depois digam quantas pessoas estão usando uma cor escolhida, sem apontar ninguém.',
      'Ritmo espelhado: uma pessoa cria três gestos simples e a dupla repete na mesma ordem.',
      'Objeto imaginário: passem um objeto invisível; cada pessoa lembra como ele foi transformado antes de passar.',
      'Memória de histórias: alguém conta três fatos fictícios e o grupo tenta recordar os detalhes.',
      'Sequência do alfabeto: citem palavras de uma categoria seguindo a ordem alfabética.',
      'O que mudou?: todos fecham os olhos enquanto o líder muda a posição de um objeto comum; descubram a alteração.',
      'Mapa mental: escolham um tema e tentem lembrar o maior número de palavras relacionadas.',
      'Contagem coletiva: contem até vinte sem combinar a ordem; se duas pessoas falarem juntas, recomeçam com calma.',
      'Memória musical: criem uma sequência curta de sons suaves e repitam na ordem correta.',
      'Três detalhes: observem um objeto por dez segundos e descrevam três características depois de escondê-lo.',
      'História em cadeia: cada pessoa repete a última frase e acrescenta uma nova.',
      'Sequência de gestos: o grupo cria quatro gestos e tenta executá-los sem esquecer a ordem.',
      'Palavra intrusa: falem quatro palavras de uma categoria e uma de outra; descubram qual não combina.',
      'Memória de cores: o líder fala três cores; o grupo repete e acrescenta uma nova.',
      'Atenção ao som: identifiquem sons comuns do ambiente sem sair do lugar.',
      'Recordação positiva: cada pessoa cita uma ideia ou aprendizado mencionado durante o encontro.',
      'Desafio dos detalhes: descrevam um caminho conhecido usando cinco pontos de referência, sem informar endereço.'
    ]
  },
};

const packLabels: { key: PackKey; label: string; icon: typeof Mic }[] = [
  { key: 'tongueTwisters', label: 'Trava-línguas', icon: Mic },
  { key: 'questions', label: 'Perguntas', icon: MessageCircle },
  { key: 'actions', label: 'Mímicas', icon: Theater },
  { key: 'storyStarts', label: 'Histórias', icon: BookOpen },
  { key: 'faithPrompts', label: 'Reflexão', icon: Lightbulb },
  { key: 'riddles', label: 'Charadas', icon: Puzzle },
  { key: 'wordGames', label: 'Palavras', icon: Search },
  { key: 'memoryChallenges', label: 'Memória', icon: Brain }
];

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
}

function suggestPack(item: ActivityInput): PackKey {
  const text = normalize([item.id, item.title, item.summary, item.objective, item.materials, ...item.steps].join(' '));
  if (/trava.?lingua|diccao|pronuncia|frase desafiadora/.test(text)) return 'tongueTwisters';
  if (/charada|adivinha|enigma/.test(text)) return 'riddles';
  if (/palavra proibida|palavras cruzadas|jogo de palavras|rima|soletrar|alfabeto/.test(text)) return 'wordGames';
  if (/memoria|observacao|atencao|sequencia|lembrar/.test(text)) return 'memoryChallenges';
  if (/mimica|gesto|acao|maestro|representar|adivinhar|desenho/.test(text)) return 'actions';
  if (/historia|narrativa|palavra por palavra|conto/.test(text)) return 'storyStarts';
  if (/biblia|versiculo|oracao|fe e proposito|avivamento|salmo/.test(text)) return 'faithPrompts';
  if (/pergunta|conversa|apresentacao|afinidade|conhecer|roda|sem material|nenhum./.test(text)) return 'questions';
  return 'questions';
}

export function ActivityMaterialsAssistant({ item }: { item: ActivityInput }) {
  const suggested = useMemo(() => suggestPack(item), [item]);
  const [chosen, setChosen] = useState<PackKey | 'auto'>('auto');
  const [position, setPosition] = useState(0);
  const [feedback, setFeedback] = useState('');
  const activeKey = chosen === 'auto' ? suggested : chosen;
  const pack = packs[activeKey];
  const current = pack.items[position % pack.items.length];

  function changePack(key: PackKey | 'auto') {
    setChosen(key);
    setPosition(0);
    setFeedback('');
  }

  function nextMaterial() {
    setPosition(currentPosition => (currentPosition + 1) % pack.items.length);
    setFeedback('');
  }

  async function copyMaterial() {
    try {
      await navigator.clipboard.writeText(current);
      setFeedback('Material copiado. Você já pode compartilhar com o grupo.');
    } catch {
      setFeedback('Não foi possível copiar automaticamente. Selecione o texto para copiar.');
    }
  }

  async function copyPack() {
    try {
      await navigator.clipboard.writeText(pack.items.map((entry, index) => `${index + 1}. ${entry}`).join('\n'));
      setFeedback(`Os ${pack.items.length} materiais de ${pack.title.toLocaleLowerCase('pt-BR')} foram copiados.`);
    } catch {
      setFeedback('Não foi possível copiar automaticamente. Você pode copiar os itens individualmente.');
    }
  }

  return (
    <section className="my-6 overflow-hidden rounded-2xl border border-sky-200/20 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-slate-100 shadow-lg">
      <div className="border-b border-white/10 bg-white/[0.04] p-4 sm:p-5">
        <div className="flex items-center gap-2 text-sky-200"><Sparkles size={18}/><span className="text-[10px] font-black tracking-[.18em]">ASSISTENTE DE MATERIAIS</span></div>
        <h2 className="mt-2 text-lg font-black text-white">Prepare esta brincadeira sem improvisar tudo</h2>
        <p className="mt-1 text-xs leading-relaxed text-slate-300">Materiais prontos para o líder usar, adaptar e compartilhar. A sugestão inicial considera o tipo de atividade: <strong className="text-sky-100">{packs[suggested].title}</strong>.</p>
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => changePack('auto')} className={`rounded-full border px-3 py-2 text-[10px] font-bold ${chosen === 'auto' ? 'border-sky-200 bg-sky-200 text-slate-950' : 'border-white/15 bg-white/5 text-slate-200'}`}>Sugestão automática</button>
          {packLabels.map(({key,label,icon:Icon}) => <button key={key} type="button" onClick={() => changePack(key)} className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-bold ${activeKey === key && chosen !== 'auto' ? 'border-sky-200 bg-sky-200 text-slate-950' : 'border-white/15 bg-white/5 text-slate-200'}`}><Icon size={13}/>{label}</button>)}
        </div>
        <div className="rounded-xl border border-sky-200/20 bg-slate-950/65 p-4">
          <div className="flex items-center justify-between gap-3"><div><p className="text-[9px] font-black tracking-widest text-sky-200">{pack.title.toLocaleUpperCase('pt-BR')}</p><p className="mt-1 text-[10px] text-slate-400">{pack.description}</p></div><span className="shrink-0 rounded-full bg-white/10 px-2 py-1 text-[9px] font-bold text-slate-300">{position + 1}/{pack.items.length}</span></div>
          <p className="my-5 text-base font-semibold leading-relaxed text-white sm:text-lg" aria-live="polite">{current}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={nextMaterial} className="inline-flex items-center gap-2 rounded-lg bg-sky-200 px-3 py-2.5 text-[10px] font-black text-slate-950"><Shuffle size={14}/>Próximo material</button>
            <button type="button" onClick={copyMaterial} className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-[10px] font-bold text-white"><Copy size={14}/>Copiar este</button>
            <button type="button" onClick={copyPack} className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-3 py-2.5 text-[10px] font-bold text-white"><Copy size={14}/>Copiar todos ({pack.items.length})</button>
          </div>
          {feedback && <p className="mt-3 text-[10px] text-emerald-200" role="status">{feedback}</p>}
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <p className="text-[10px] font-black text-amber-200">DICA PARA O LÍDER</p>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Leia as instruções da brincadeira antes de começar. Escolha materiais adequados à idade e ao tamanho do grupo, explique que qualquer pessoa pode passar a vez e adapte o ritmo para que todos participem com tranquilidade.</p>
        </div>
        <p className="text-[9px] leading-relaxed text-slate-500">Biblioteca inicial pronta para uso, sem chamada a serviços externos. A geração por IA conectada poderá ser adicionada em uma etapa futura.</p>
      </div>
    </section>
  );
}
