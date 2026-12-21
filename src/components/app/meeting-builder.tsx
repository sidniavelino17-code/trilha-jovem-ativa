import { useState } from 'react';
import { BookOpen, CheckCircle2, Clock3, Copy, Lightbulb, Sparkles, Users } from 'lucide-react';

type PackLibrary = Record<string, {
  title: string;
  description: string;
  items: string[];
}>;

type CurrentActivity = {
  title: string;
  summary: string;
  objective: string;
  materials: string;
  duration?: string;
  steps?: string[];
  free?: string;
};

type MeetingBlock = {
  title: string;
  minutes: number;
  guidance: string;
  activity?: string;
};

type MeetingBuilderProps = {
  packs: PackLibrary;
  currentActivity: CurrentActivity;
};

const focusOptions = [
  { value: 'welcome', label: 'Acolhimento e integração' },
  { value: 'teamwork', label: 'Cooperação e trabalho em equipe' },
  { value: 'bible', label: 'Estudo e reflexão bíblica' },
  { value: 'creative', label: 'Criatividade e participação' }
] as const;

export function MeetingBuilder({ packs, currentActivity }: MeetingBuilderProps) {
  const [topic, setTopic] = useState('');
  const [duration, setDuration] = useState('45');
  const [groupSize, setGroupSize] = useState('medium');
  const [focus, setFocus] = useState<(typeof focusOptions)[number]['value']>('welcome');
  const [includeBible, setIncludeBible] = useState(true);
  const [useCurrentActivity, setUseCurrentActivity] = useState(false);
  const [generatedBlocks, setGeneratedBlocks] = useState<MeetingBlock[] | null>(null);
  const [generation, setGeneration] = useState(0);
  const [feedback, setFeedback] = useState('');

  function generateMeeting() {
    const total = Number(duration);
    const theme = topic.trim() || focusOptions.find(option => option.value === focus)?.label || 'Encontro do grupo';
    const nextGeneration = generation + 1;
    const weights = includeBible ? [0.10, 0.15, 0.30, 0.20, 0.15, 0.10] : [0.12, 0.18, 0.42, 0.16, 0.12];
    const allocatedMinutes = weights.map(weight => Math.floor(total * weight));
    let remainingMinutes = total - allocatedMinutes.reduce((sum, value) => sum + value, 0);
    for (let index = 0; remainingMinutes > 0; index = (index + 1) % allocatedMinutes.length) {
      allocatedMinutes[index] += 1;
      remainingMinutes -= 1;
    }
    let timeIndex = 0;
    const nextMinutes = () => allocatedMinutes[timeIndex++];
    const choose = (keys: string[], offset: number) => {
      const candidates = keys.flatMap(key => packs[key]?.items ?? []);
      return candidates.length ? candidates[(nextGeneration * 3 + offset) % candidates.length] : 'Escolha uma proposta do acervo e adapte-a ao grupo.';
    };
    const groupGuidance = groupSize === 'small'
      ? 'Para um grupo pequeno, convide cada pessoa a contribuir individualmente ou em dupla.'
      : groupSize === 'large'
        ? 'Para um grupo grande, organize equipes menores e explique as instruções para todos antes de começar.'
        : 'Para um grupo médio, alterne momentos em conjunto e pequenas equipes.';
    const mainKeys = focus === 'teamwork'
      ? ['teamChallenges', 'cooperationChallenges']
      : focus === 'bible'
        ? ['bibleDiscovery', 'faithPrompts']
        : focus === 'creative'
          ? ['creativePrompts', 'drawingChallenges']
          : ['integrationPrompts', 'cooperationChallenges'];
    const icebreaker = choose(['questions', 'integrationPrompts'], 1);
    const currentActivityText = [
      currentActivity.title,
      currentActivity.objective ? `Objetivo: ${currentActivity.objective}` : '',
      currentActivity.summary ? `Orientação: ${currentActivity.summary}` : '',
      currentActivity.steps?.length ? `Etapas: ${currentActivity.steps.join(' | ')}` : '',
      currentActivity.materials ? `Materiais: ${currentActivity.materials}` : ''
    ].filter(Boolean).join(' — ');
    const mainActivity = useCurrentActivity && currentActivity.title
      ? currentActivityText
      : focus === 'bible'
        ? choose(['bibleDiscovery', 'faithPrompts'], 2)
        : choose(mainKeys, 2);
    const discussion = choose(['questions', 'reflectionPrompts'], 3);
    const biblePrompt = choose(['bibleDiscovery', 'faithPrompts'], 4);
    const closing = choose(['reflectionPrompts', 'faithPrompts'], 5);
    const blocks: MeetingBlock[] = [
      {
        title: 'Acolhida e apresentação do tema',
        minutes: nextMinutes(),
        guidance: `Receba as pessoas, apresente o tema “${theme}” e explique em poucas frases o propósito do encontro. ${groupGuidance}`
      },
      {
        title: 'Quebra-gelo',
        minutes: nextMinutes(),
        guidance: 'Apresente a proposta abaixo. Dê tempo para pensar e deixe claro que falar ou participar é voluntário.',
        activity: icebreaker
      },
      {
        title: 'Atividade principal',
        minutes: nextMinutes(),
        guidance: `Conecte a atividade ao tema “${theme}”. Explique as regras, faça uma demonstração curta e adapte a condução ao espaço e aos recursos disponíveis. ${groupGuidance}`,
        activity: mainActivity
      }
    ];
    if (includeBible) {
      blocks.push({
        title: 'Reflexão bíblica',
        minutes: nextMinutes(),
        guidance: 'Leia a passagem indicada na proposta usando uma Bíblia. Observe o contexto, identifique o que o texto realmente afirma e convide o grupo a conversar sem pressionar ninguém.',
        activity: biblePrompt
      });
    }
    blocks.push(
      {
        title: 'Perguntas e participação',
        minutes: nextMinutes(),
        guidance: 'Use a pergunta como ponto de partida. Aceite respostas diferentes, permita que alguém passe a vez e conecte as contribuições ao objetivo do encontro.',
        activity: discussion
      },
      {
        title: 'Encerramento e próximo passo',
        minutes: nextMinutes(),
        guidance: 'Retome uma ideia importante, agradeça a participação e proponha uma atitude simples e possível para a semana. A partilha final deve ser voluntária.',
        activity: closing
      }
    );
    setGeneratedBlocks(blocks);
    setGeneration(nextGeneration);
    setFeedback('Roteiro montado com materiais do acervo. Revise e adapte antes de conduzir.');
  }

  const planText = generatedBlocks
    ? [
        `ROTEIRO DE REUNIÃO: ${topic.trim() || focusOptions.find(option => option.value === focus)?.label || 'Encontro do grupo'}`,
        `DURAÇÃO PLANEJADA: ${duration} minutos`,
        `TAMANHO DO GRUPO: ${groupSize === 'small' ? 'Até 8 pessoas' : groupSize === 'large' ? 'Mais de 20 pessoas' : '9 a 20 pessoas'}`,
        `FOCO: ${focusOptions.find(option => option.value === focus)?.label}`,
        '',
        ...generatedBlocks.flatMap((block, index) => [
          `${index + 1}. ${block.title} — ${block.minutes} min`,
          block.guidance,
          ...(block.activity ? [`Proposta: ${block.activity}`] : []),
          ''
        ]),
        ...(useCurrentActivity ? ['Atividade escolhida do cartão aberto no assistente: incluída na etapa principal.'] : []),
        'Observação: os tempos são estimativas e podem ser ajustados. Confira materiais, espaço e instruções antes de iniciar.'
      ].join('\n')
    : '';

  async function copyPlan() {
    if (!planText) return;
    try {
      await navigator.clipboard.writeText(planText);
      setFeedback('Roteiro completo copiado.');
    } catch {
      setFeedback('A cópia automática não ficou disponível neste navegador. Você pode selecionar e copiar o roteiro exibido.');
    }
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-sky-200/20 bg-slate-950/65">
      <div className="border-b border-white/10 bg-sky-200/[0.07] p-4">
        <div className="flex items-center gap-2 text-sky-100"><Sparkles size={17}/><span className="text-[10px] font-black tracking-[.16em]">MONTAR MINHA REUNIÃO</span></div>
        <h3 className="mt-2 text-base font-black text-white">Crie um roteiro completo em poucos passos</h3>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">O montador combina sugestões já disponíveis no acervo. Ele não depende de uma IA externa nem envia suas informações para outro serviço.</p>
      </div>
      <div className="space-y-3 p-4">
        <label className="block text-[10px] font-bold text-slate-200">Tema do encontro
          <input value={topic} onChange={event => setTopic(event.target.value)} maxLength={100} placeholder="Ex.: amizade, propósito, união, serviço..." className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white placeholder:text-slate-500"/>
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-[10px] font-bold text-slate-200">Tempo disponível
            <select value={duration} onChange={event => setDuration(event.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white">
              <option value="20">20 minutos</option><option value="30">30 minutos</option><option value="45">45 minutos</option><option value="60">60 minutos</option>
            </select>
          </label>
          <label className="text-[10px] font-bold text-slate-200">Tamanho do grupo
            <select value={groupSize} onChange={event => setGroupSize(event.target.value)} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white">
              <option value="small">Até 8 pessoas</option><option value="medium">De 9 a 20 pessoas</option><option value="large">Mais de 20 pessoas</option>
            </select>
          </label>
        </div>
        <label className="block text-[10px] font-bold text-slate-200">Objetivo principal
          <select value={focus} onChange={event => setFocus(event.target.value as typeof focus)} className="mt-1 w-full rounded-lg border border-white/15 bg-slate-900 px-3 py-2.5 text-xs text-white">
            {focusOptions.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        {currentActivity.title && <label className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.035] p-3 text-[10px] text-slate-200">
          <input type="checkbox" checked={useCurrentActivity} onChange={event => setUseCurrentActivity(event.target.checked)} className="mt-0.5 h-4 w-4 accent-sky-200"/>
          <span><strong className="block text-sky-100">Usar a atividade que está aberta</strong>{currentActivity.title} será aproveitada como atividade principal do roteiro.</span>
        </label>}
        <label className="flex items-start gap-2 rounded-lg border border-white/10 bg-white/[0.035] p-3 text-[10px] text-slate-200">
          <input type="checkbox" checked={includeBible} onChange={event => setIncludeBible(event.target.checked)} className="mt-0.5 h-4 w-4 accent-sky-200"/>
          <span><strong className="block text-sky-100">Incluir reflexão bíblica</strong>Adiciona leitura, observação do texto e uma pergunta para conversar.</span>
        </label>
        <button type="button" onClick={generateMeeting} className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-200 px-4 py-3 text-xs font-black text-slate-950 transition hover:bg-sky-100">
          <Sparkles size={15}/> {generatedBlocks ? 'Gerar outra versão' : 'Montar minha reunião'}
        </button>
        {generatedBlocks && (
          <div className="space-y-3 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div><p className="text-[10px] font-black tracking-wider text-sky-100">ROTEIRO GERADO</p><p className="mt-1 text-[9px] text-slate-400">{generatedBlocks.reduce((sum, block) => sum + block.minutes, 0)} minutos distribuídos · {generatedBlocks.length} etapas</p></div>
              <button type="button" onClick={copyPlan} className="inline-flex items-center gap-2 rounded-lg border border-sky-200/25 px-3 py-2 text-[10px] font-bold text-sky-100"><Copy size={13}/>Copiar roteiro</button>
            </div>
            <ol className="space-y-2">
              {generatedBlocks.map((block, index) => (
                <li key={`${generation}-${block.title}`} className="rounded-xl border border-white/10 bg-white/[0.035] p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-200/15 text-[10px] font-black text-sky-100">{index + 1}</span><p className="text-[11px] font-bold text-white">{block.title}</p></div>
                    <span className="shrink-0 rounded-full bg-white/[0.07] px-2 py-1 text-[9px] text-sky-100">{block.minutes} min</span>
                  </div>
                  <p className="mt-2 text-[10px] leading-relaxed text-slate-300">{block.guidance}</p>
                  {block.activity && <div className="mt-2 rounded-lg border border-sky-200/10 bg-sky-200/[0.05] p-2"><p className="text-[9px] font-bold text-sky-100">SUGESTÃO DO ACERVO</p><p className="mt-1 text-[10px] leading-relaxed text-slate-200">{block.activity}</p></div>}
                </li>
              ))}
            </ol>
            <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3">
              <div className="flex items-center gap-2 text-sky-100"><Lightbulb size={14}/><p className="text-[10px] font-bold">Antes de começar</p></div>
              <p className="mt-1 text-[9px] leading-relaxed text-slate-400">Confira o espaço e os materiais disponíveis. Explique as regras com clareza, ofereça formas diferentes de participar e não obrigue ninguém a compartilhar experiências pessoais.</p>
            </div>
          </div>
        )}
        {feedback && <p role="status" className="text-[10px] text-emerald-200">{feedback}</p>}
        <div className="flex flex-wrap gap-3 text-[9px] text-slate-400"><span className="inline-flex items-center gap-1"><Clock3 size={11}/>Tempo ajustável</span><span className="inline-flex items-center gap-1"><Users size={11}/>Adaptação ao grupo</span><span className="inline-flex items-center gap-1"><BookOpen size={11}/>Reflexão opcional</span><span className="inline-flex items-center gap-1"><CheckCircle2 size={11}/>Roteiro editável</span></div>
      </div>
    </section>
  );
}
