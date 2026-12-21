import { useMemo, useState } from 'react';
import { BookOpen, Copy, Lightbulb, MessageCircle, Mic, Shuffle, Sparkles, Theater } from 'lucide-react';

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

type PackKey = 'tongueTwisters' | 'questions' | 'actions' | 'storyStarts' | 'faithPrompts';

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
};

const packLabels: { key: PackKey; label: string; icon: typeof Mic }[] = [
  { key: 'tongueTwisters', label: 'Trava-línguas', icon: Mic },
  { key: 'questions', label: 'Perguntas', icon: MessageCircle },
  { key: 'actions', label: 'Mímicas', icon: Theater },
  { key: 'storyStarts', label: 'Histórias', icon: BookOpen },
  { key: 'faithPrompts', label: 'Reflexão', icon: Lightbulb }
];

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('pt-BR');
}

function suggestPack(item: ActivityInput): PackKey {
  const text = normalize([item.id, item.title, item.summary, item.objective, item.materials, ...item.steps].join(' '));
  if (/trava.?lingua|diccao|pronuncia|frase desafiadora/.test(text)) return 'tongueTwisters';
  if (/mimica|gesto|acao|maestro|representar|adivinhar/.test(text)) return 'actions';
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
