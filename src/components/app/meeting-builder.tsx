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
  const [preparationChecks, setPreparationChecks] = useState<string[]>([]);
  const preparationItems = [
    'Definir quem conduz cada parte do encontro.',
    'Conferir o espaço, a acessibilidade e os materiais.',
    'Ler as instruções e testar a atividade antes.',
    'Preparar uma alternativa simples caso algo não funcione.',
    'Combinar como acolher quem preferir apenas observar.'
  ];
  function togglePreparation(item: string) {
    setPreparationChecks(current => current.includes(item) ? current.filter(entry => entry !== item) : [...current, item]);
  }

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

  function updateBlock(index: number, changes: Partial<MeetingBlock>) {
    setGeneratedBlocks(current => current ? current.map((block, blockIndex) => blockIndex === index ? { ...block, ...changes } : block) : current);
    setFeedback('Roteiro atualizado. Confira a soma do tempo antes de copiar.');
  }

  const distributedMinutes = generatedBlocks?.reduce((sum, block) => sum + block.minutes, 0) ?? 0;
  const plannedMinutes = Number(duration);
  const minutesMatch = distributedMinutes === plannedMinutes;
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
              <div><p className="text-[10px] font-black tracking-wider text-sky-100">ROTEIRO EDITÁVEL</p><p className="mt-1 text-[9px] text-slate-400">{distributedMinutes} de {plannedMinutes} minutos · {generatedBlocks.length} etapas</p></div>
              <button type="button" onClick={copyPlan} disabled={!minutesMatch} className="inline-flex items-center gap-2 rounded-lg border border-sky-200/25 px-3 py-2 text-[10px] font-bold text-sky-100 disabled:cursor-not-allowed disabled:opacity-40"><Copy size={13}/>Copiar roteiro</button>
            </div>
            {!minutesMatch && <p role="alert" className="rounded-lg border border-amber-200/20 bg-amber-200/[0.06] p-2 text-[10px] leading-relaxed text-amber-100">A soma das etapas está em {distributedMinutes} minutos, mas o encontro foi planejado para {plannedMinutes}. Ajuste os tempos para liberar a cópia.</p>}
            <ol className="space-y-2">
              {generatedBlocks.map((block, index) => (
                <li key={`${generation}-${index}`} className="space-y-2 rounded-xl border border-white/10 bg-white/[0.035] p-3">
                  <div className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-200/15 text-[10px] font-black text-sky-100">{index + 1}</span>
                    <input aria-label={`Título da etapa ${index + 1}`} value={block.title} maxLength={80} onChange={event => updateBlock(index, { title: event.target.value })} className="min-w-0 flex-1 rounded-md border border-white/10 bg-slate-900 px-2 py-2 text-[11px] font-bold text-white"/>
                    <label className="flex shrink-0 items-center gap-1 text-[9px] text-sky-100"><input aria-label={`Minutos da etapa ${index + 1}`} type="number" min="0" max={plannedMinutes} step="1" value={block.minutes} onChange={event => updateBlock(index, { minutes: Math.min(plannedMinutes, Math.max(0, Number.parseInt(event.target.value, 10) || 0)) })} className="w-14 rounded-md border border-white/10 bg-slate-900 px-1.5 py-2 text-center text-[10px] text-white"/> min</label>
                  </div>
                  <label className="block text-[9px] font-bold text-slate-400">Orientação
                    <textarea aria-label={`Orientação da etapa ${index + 1}`} value={block.guidance} maxLength={1200} rows={3} onChange={event => updateBlock(index, { guidance: event.target.value })} className="mt-1 w-full rounded-md border border-white/10 bg-slate-900 px-2 py-2 text-[10px] leading-relaxed text-slate-200"/>
                  </label>
                  <label className="block text-[9px] font-bold text-sky-100">Sugestão ou material
                    <textarea aria-label={`Sugestão da etapa ${index + 1}`} value={block.activity ?? ''} maxLength={1500} rows={2} onChange={event => updateBlock(index, { activity: event.target.value })} className="mt-1 w-full rounded-md border border-sky-200/10 bg-slate-900 px-2 py-2 text-[10px] leading-relaxed text-slate-200" placeholder="Adicione uma sugestão ou deixe em branco."/>
                  </label>
                </li>
              ))}
            </ol>
            <div className="rounded-lg border border-white/10 bg-white/[0.025] p-3">
              <div className="flex items-center gap-2 text-sky-100"><Lightbulb size={14}/><p className="text-[10px] font-bold">Antes de começar</p></div>
              <p className="mt-1 text-[9px] leading-relaxed text-slate-400">Confira o espaço e os materiais disponíveis. Explique as regras com clareza, ofereça formas diferentes de participar e não obrigue ninguém a compartilhar experiências pessoais.</p>
            </div>
          </div>
        )}
        <div className="rounded-xl border border-sky-200/20 bg-sky-950/25 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-[10px] font-black tracking-widest text-sky-100">CHECKLIST DO RESPONSÁVEL</p>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Uma conferência rápida para chegar preparado e conduzir com tranquilidade.</p>
            </div>
            <span className="rounded-full bg-sky-200/10 px-3 py-1 text-[9px] font-bold text-sky-100">{preparationChecks.length}/{preparationItems.length} concluídos</span>
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Checklist de preparação" aria-valuemin={0} aria-valuemax={preparationItems.length} aria-valuenow={preparationChecks.length}>
            <div className="h-full rounded-full bg-sky-200 transition-all" style={{ width: `${(preparationChecks.length / preparationItems.length) * 100}%` }}/>
          </div>
          <ul className="mt-3 space-y-2">
            {preparationItems.map(item => <li key={item}>
              <label className="flex cursor-pointer items-start gap-2 rounded-lg border border-white/10 bg-white/[0.035] p-2.5 text-[10px] leading-relaxed text-slate-200">
                <input type="checkbox" checked={preparationChecks.includes(item)} onChange={() => togglePreparation(item)} className="mt-0.5 h-4 w-4 shrink-0 accent-sky-200"/>
                <span className={preparationChecks.includes(item) ? 'text-slate-400 line-through' : ''}>{item}</span>
              </label>
            </li>)}
          </ul>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-3">
              <p className="text-[9px] font-black tracking-wide text-sky-100">FRASE PARA ABRIR</p>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-300">“Que bom ter vocês aqui! Hoje vamos conversar e participar no nosso ritmo. Ninguém precisa falar se não se sentir à vontade.”</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/[0.035] p-3">
              <p className="text-[9px] font-black tracking-wide text-sky-100">FRASE PARA ENCERRAR</p>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-300">“Obrigado pela participação. Vamos levar uma ideia prática deste encontro e continuar aprendendo juntos.”</p>
            </div>
          </div>
          <button type="button" onClick={() => setPreparationChecks([])} className="mt-3 rounded-md border border-white/15 px-3 py-2 text-[9px] font-bold text-slate-300">Reiniciar checklist</button>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
          <p className="text-[10px] font-black tracking-widest text-sky-100">GUIA DE CONDUÇÃO</p>
          <h4 className="mt-1 text-sm font-black text-white">O que fazer em cada momento</h4>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">Abra cada orientação quando precisar. São sugestões práticas para adaptar ao ritmo do grupo.</p>
          <div className="mt-3 space-y-2">
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">1. Recepção e acolhimento</summary>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-300">Cumprimente as pessoas, apresente quem está conduzindo e explique brevemente o objetivo. Ajude quem chegou pela primeira vez a entender como será o encontro.</p>
              <p className="mt-2 text-[9px] text-slate-400"><strong className="text-slate-200">Se o grupo estiver tímido:</strong> comece com uma pergunta leve que possa ser respondida em uma palavra ou apenas observada.</p>
            </details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">2. Explicação da atividade</summary>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-300">Diga o objetivo, explique as regras em pequenas partes e faça uma demonstração. Confirme se todos entenderam antes de iniciar.</p>
              <p className="mt-2 text-[9px] text-slate-400"><strong className="text-slate-200">Se houver dúvida:</strong> repita com um exemplo simples e convide alguém a explicar a regra com as próprias palavras.</p>
            </details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">3. Durante a participação</summary>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-300">Observe se as instruções estão claras, distribua oportunidades de participação e mantenha o tempo combinado. Valorize colaboração e respeito, não apenas quem termina primeiro.</p>
              <p className="mt-2 text-[9px] text-slate-400"><strong className="text-slate-200">Se a atividade perder o ritmo:</strong> faça uma pausa, retome o objetivo e simplifique uma etapa sem constranger ninguém.</p>
            </details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">4. Conversa e reflexão</summary>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-300">Faça uma pergunta de cada vez, escute sem interromper e aceite diferentes pontos de vista. Na reflexão bíblica, leia o texto no contexto e diferencie o que a passagem diz das aplicações sugeridas pelo grupo.</p>
              <p className="mt-2 text-[9px] text-slate-400"><strong className="text-slate-200">Se ninguém responder:</strong> ofereça alguns segundos de silêncio, reformule a pergunta ou compartilhe uma observação inicial sem exigir respostas pessoais.</p>
            </details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">5. Encerramento e avaliação</summary>
              <p className="mt-2 text-[10px] leading-relaxed text-slate-300">Retome o objetivo, agradeça a presença e apresente um próximo passo simples. Depois, converse com a equipe sobre o que funcionou e o que pode ser melhorado no próximo encontro.</p>
              <p className="mt-2 text-[9px] text-slate-400"><strong className="text-slate-200">Pergunta para a equipe:</strong> “O que devemos manter, adaptar ou deixar mais claro da próxima vez?”</p>
            </details>
          </div>
          <div className="mt-3 rounded-lg border border-sky-200/15 bg-sky-200/[0.05] p-3">
            <p className="text-[9px] font-black tracking-wide text-sky-100">LEMBRETE IMPORTANTE</p>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Ajuste a proposta à idade, ao espaço e às necessidades do grupo. Ninguém deve ser pressionado a falar, competir ou compartilhar algo pessoal. Se surgir uma situação que exija cuidado especial, pause a atividade e procure o responsável adequado.</p>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
          <div className="flex items-center gap-2 text-sky-100"><Lightbulb size={15}/><p className="text-[10px] font-black tracking-widest">SITUAÇÕES E SOLUÇÕES</p></div>
          <h4 className="mt-1 text-sm font-black text-white">Um apoio rápido para imprevistos</h4>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">Orientações curtas para adaptar o encontro sem perder o acolhimento, a organização e o respeito.</p>
          <div className="mt-3 space-y-2">
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Alguém chegou depois do início</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Receba a pessoa com naturalidade e indique discretamente em que parte o grupo está. Evite interromper o encontro ou chamar atenção para o atraso.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">O grupo está muito quieto</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Dê alguns segundos para pensar, faça uma pergunta mais simples ou permita conversar em duplas antes da partilha geral. Observar em silêncio também pode ser uma forma válida de participação.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">O grupo está agitado</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Pare por um instante, aproxime o grupo e relembre uma única regra de cada vez. Reduza estímulos e retome com uma etapa curta e clara, sem gritos ou constrangimentos.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">As instruções não foram compreendidas</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Explique novamente em frases menores, demonstre uma rodada e pergunte se ficou alguma dúvida. Se necessário, retire uma regra e simplifique a proposta.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Faltou algum material</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Procure uma alternativa segura e acessível que cumpra o mesmo objetivo. Se não houver substituto adequado, escolha outra atividade do acervo em vez de improvisar com objetos inadequados.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">A atividade está demorando mais que o previsto</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Avise que o tempo será ajustado, escolha uma etapa essencial e encurte a parte complementar. Preserve alguns minutos para explicar o encerramento e ouvir uma avaliação breve.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Alguém prefere não participar</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Respeite a escolha, ofereça a possibilidade de observar ou ajudar em uma tarefa simples e não peça justificativas diante do grupo. Combine uma alternativa sem pressão.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Uma pessoa nova parece perdida</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Apresente o funcionamento do encontro, explique palavras ou regras que talvez sejam desconhecidas e convide alguém da equipe a acompanhar. Não coloque a pessoa no centro das atenções sem perguntar.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">A conversa saiu do tema</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Reconheça brevemente a contribuição e conecte-a ao objetivo com uma pergunta de transição. Se o assunto for importante, anote para conversar depois com a equipe.</p></details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Surgiu um desentendimento</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300">Interrompa a dinâmica com calma, relembre o combinado de respeito e dê espaço para todos se acalmarem. Não exponha nem tente resolver publicamente uma situação delicada; procure o responsável adequado quando necessário.</p></details>
          </div>
          <div className="mt-3 rounded-lg border border-sky-200/15 bg-sky-200/[0.05] p-3"><p className="text-[9px] font-black tracking-wide text-sky-100">REGRA PRÁTICA</p><p className="mt-1 text-[10px] leading-relaxed text-slate-300">Se algo não funcionar, pause, explique com clareza, simplifique e escolha uma alternativa. O objetivo é cuidar das pessoas e do propósito do encontro — não cumprir o roteiro a qualquer custo.</p></div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
          <div className="flex items-center gap-2 text-sky-100"><Users size={15}/><p className="text-[10px] font-black tracking-widest">ORGANIZAÇÃO DA EQUIPE</p></div>
          <h4 className="mt-1 text-sm font-black text-white">Cada pessoa sabe como contribuir</h4>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">Distribua responsabilidades antes do encontro. Os papéis podem ser alternados para que todos aprendam e ninguém fique sobrecarregado.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <p className="text-[10px] font-bold text-sky-100">Responsável pela condução</p>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Apresenta o objetivo, explica as etapas, acompanha o tempo e faz as transições entre os momentos.</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <p className="text-[10px] font-bold text-sky-100">Apoio e acolhimento</p>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Recebe quem chega, ajuda participantes novos a entender a dinâmica e observa se alguém precisa de orientação.</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <p className="text-[10px] font-bold text-sky-100">Materiais e espaço</p>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Confere os recursos, organiza o ambiente e verifica se a proposta pode ser realizada com segurança e acessibilidade.</p>
            </div>
            <div className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <p className="text-[10px] font-bold text-sky-100">Registro e avaliação</p>
              <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Anota decisões e sugestões gerais da equipe, sem registrar ou divulgar relatos pessoais sem autorização.</p>
            </div>
          </div>
          <div className="mt-3 space-y-2">
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">Antes do encontro: alinhar o essencial</summary>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[10px] leading-relaxed text-slate-300">
                <li>Confirmem o objetivo, a duração e a ordem das etapas.</li>
                <li>Definam quem conduz cada parte e quem será o apoio.</li>
                <li>Confiram materiais, espaço, acessibilidade e alternativa caso a atividade não funcione.</li>
                <li>Combinem como pedir ajuda ao responsável se surgir uma situação delicada.</li>
              </ul>
            </details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">Durante: comunicação simples</summary>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[10px] leading-relaxed text-slate-300">
                <li>Usem sinais ou combinações discretas para avisar sobre tempo e transições.</li>
                <li>Evitem dar instruções diferentes ao mesmo tempo; uma pessoa explica e a outra apoia.</li>
                <li>Se houver mudança no plano, avisem a equipe antes de orientar o grupo.</li>
                <li>Façam ajustes sem expor ou constranger participantes.</li>
              </ul>
            </details>
            <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3">
              <summary className="cursor-pointer text-[10px] font-bold text-sky-100">Depois: aprender para o próximo</summary>
              <ul className="mt-2 list-disc space-y-1 pl-4 text-[10px] leading-relaxed text-slate-300">
                <li>Conversem sobre o que funcionou e o que precisa ser adaptado.</li>
                <li>Registrem apenas informações gerais necessárias para organizar o próximo encontro.</li>
                <li>Agradeçam a contribuição de cada pessoa da equipe.</li>
                <li>Definam um pequeno ajuste e quem ficará responsável por ele.</li>
              </ul>
            </details>
          </div>
          <div className="mt-3 rounded-lg border border-sky-200/15 bg-sky-200/[0.05] p-3">
            <p className="text-[9px] font-black tracking-wide text-sky-100">EQUIPE PEQUENA?</p>
            <p className="mt-1 text-[10px] leading-relaxed text-slate-300">Uma pessoa pode acumular mais de uma função, desde que as tarefas sejam realistas. Em encontros maiores, distribua o apoio por pequenos grupos e mantenha um responsável de referência.</p>
          </div>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
          <div className="flex items-center gap-2 text-sky-100"><BookOpen size={15}/><p className="text-[10px] font-black tracking-widest">BANCO DE TEMAS PARA REUNIÕES</p></div>
          <h4 className="mt-1 text-sm font-black text-white">Inspiração pronta para o próximo encontro</h4>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">Escolha um tema para preencher o campo do roteiro. As referências são sugestões de leitura: confira o contexto na Bíblia e adapte as perguntas à realidade do grupo.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={() => { setTopic('Amizade que fortalece'); setFocus('teamwork'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Amizade que fortalece</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: Eclesiastes 4:9–10. Pergunta: como podemos apoiar uns aos outros de forma prática?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: desafio cooperativo em duplas.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Coragem para fazer o que é certo'); setFocus('bible'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Coragem para fazer o que é certo</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: Josué 1:9. Pergunta: o que ajuda alguém a agir com coragem e responsabilidade?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: situações hipotéticas e escolhas responsáveis.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Servir com humildade'); setFocus('bible'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Servir com humildade</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: Marcos 10:45. Pergunta: que atitudes simples demonstram cuidado com as pessoas?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: mapa de pequenas ações de serviço.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Escolhas e responsabilidade'); setFocus('creative'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Escolhas e responsabilidade</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: Gálatas 6:7–10. Pergunta: como pequenas decisões influenciam o ambiente ao nosso redor?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: analisar cenários fictícios em grupo.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Gratidão no dia a dia'); setFocus('bible'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Gratidão no dia a dia</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: 1 Tessalonicenses 5:18. Pergunta: como reconhecer coisas boas sem ignorar os desafios?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: mural de aprendizados e agradecimentos.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Unidade na diversidade'); setFocus('teamwork'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Unidade na diversidade</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: 1 Coríntios 12:12–18. Pergunta: por que diferentes habilidades podem fortalecer uma equipe?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: construção coletiva com papéis variados.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Paciência e perseverança'); setFocus('bible'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Paciência e perseverança</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: Tiago 1:2–4. Pergunta: como continuar aprendendo quando algo exige tempo?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: desafio criativo por etapas.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Palavras que constroem'); setFocus('welcome'); }} className="rounded-lg border border-white/10 bg-slate-950/35 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Palavras que constroem</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Leitura sugerida: Efésios 4:29. Pergunta: como comunicar ideias com verdade, respeito e gentileza?</span><span className="mt-2 block text-[9px] text-slate-400">Atividade: transformar frases em mensagens construtivas.</span>
            </button>
          </div>
          <p className="mt-3 rounded-lg border border-sky-200/15 bg-sky-200/[0.05] p-3 text-[9px] leading-relaxed text-slate-300">Dica: toque em um tema para preencher o assunto e o foco do montador. Depois, ajuste a duração, escolha se deseja incluir reflexão bíblica e gere o roteiro editável.</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
          <div className="flex items-center gap-2 text-sky-100"><Sparkles size={15}/><p className="text-[10px] font-black tracking-widest">BIBLIOTECA DE DINÂMICAS</p></div>
          <h4 className="mt-1 text-sm font-black text-white">Ideias prontas para cada momento</h4>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">Propostas simples, adaptáveis e com participação voluntária. Abra uma opção para ver como conduzir.</p>
          <div className="mt-3 space-y-3">
            <div><p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">ABERTURA · QUEBRA-GELO</p><div className="space-y-2">
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Uma palavra para hoje · 3 a 5 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> nenhum. <strong>Como fazer:</strong> apresente uma palavra ligada ao tema, como união ou coragem. Convide quem quiser a dizer uma palavra que associe ao assunto. Também vale passar a vez. <strong>Fechamento:</strong> destaque a variedade de ideias sem avaliar respostas.</p></details>
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Pergunta-relâmpago · 5 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> perguntas preparadas ou leitura em voz alta. <strong>Como fazer:</strong> escolha perguntas leves relacionadas ao encontro, por exemplo: “Qual qualidade ajuda uma equipe?”. Dê alguns segundos para pensar e aceite respostas curtas, em dupla ou apenas observação.</p></details>
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Objeto que representa · 5 a 7 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> um objeto comum e seguro, escolhido pela equipe. <strong>Como fazer:</strong> mostre o objeto e pergunte que valor positivo ele pode representar no tema. Convide o grupo a sugerir associações. Não peça que alguém traga ou revele objetos pessoais.</p></details>
            </div></div>
            <div><p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">REFLEXÃO · APRENDIZADO</p><div className="space-y-2">
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Leitura em três perguntas · 8 a 10 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> Bíblia. <strong>Como fazer:</strong> leiam uma passagem no contexto e conversem: “O que o texto apresenta?”, “Que princípio podemos aprender?” e “Como aplicar isso com responsabilidade?”. Diferencie a mensagem do texto das opiniões do grupo.</p></details>
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Ponte para o cotidiano · 8 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> um cenário fictício lido pelo condutor. <strong>Como fazer:</strong> apresente uma situação cotidiana neutra de cooperação ou comunicação. Em pequenos grupos, conversem sobre duas respostas respeitosas e suas possíveis consequências. Não use histórias identificáveis de participantes.</p></details>
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Painel de aprendizados · 8 a 10 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> papel e canetas. <strong>Como fazer:</strong> escreva no centro o tema do encontro. Quem desejar acrescenta uma ideia, habilidade ou atitude prática relacionada. Organizem as contribuições por semelhança e leiam o painel sem identificar autores.</p></details>
            </div></div>
            <div><p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">ENCERRAMENTO · PRÓXIMO PASSO</p><div className="space-y-2">
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Uma ideia que levo · 3 a 5 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> nenhum. <strong>Como fazer:</strong> retome o tema e convide cada pessoa, se quiser, a mencionar uma ideia que achou útil. Pode responder em uma palavra, escrever ou passar a vez.</p></details>
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Próximo passo possível · 5 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> papel e caneta, opcionais. <strong>Como fazer:</strong> apresente exemplos gerais de pequenas atitudes ligadas ao tema. Cada participante pode escolher uma ideia pessoalmente; não é necessário compartilhar nem entregar o papel.</p></details>
              <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Agradecimento em roda · 3 a 5 min</summary><p className="mt-2 text-[10px] leading-relaxed text-slate-300"><strong>Materiais:</strong> nenhum. <strong>Como fazer:</strong> agradeça a presença e reconheça o esforço coletivo. Quem desejar pode agradecer uma contribuição geral do grupo. Evite comparações ou obrigatoriedade de falar.</p></details>
            </div></div>
          </div>
          <p className="mt-3 rounded-lg border border-sky-200/15 bg-sky-200/[0.05] p-3 text-[9px] leading-relaxed text-slate-300">Dica de condução: escolha uma dinâmica que caiba no tempo, confira os materiais antes e ofereça sempre uma forma tranquila de observar ou passar a vez.</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/[0.035] p-4">
          <div className="flex items-center gap-2 text-sky-100"><Sparkles size={15}/><p className="text-[10px] font-black tracking-widest">BIBLIOTECA POR OBJETIVO</p></div>
          <h4 className="mt-1 text-sm font-black text-white">Encontre uma dinâmica pelo resultado que deseja estimular</h4>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">Cada proposta inclui objetivo, tempo, materiais e um passo a passo. Escolha atividades adequadas à idade, ao espaço e ao ritmo do grupo.</p>
          <div className="mt-3 space-y-3">
            <div>
              <p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">INTEGRAÇÃO E ACOLHIMENTO</p>
              <div className="space-y-2">
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Mapa de afinidades · 8 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> encontrar interesses em comum sem expor informações pessoais.</p><p><strong>Materiais:</strong> quadro ou papel, opcional.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Apresente três temas leves, como música, leitura ou atividades em equipe.</li><li>Convide as pessoas a escolher um tema de que gostem, sem precisar explicar.</li><li>Observe afinidades gerais e convide o grupo a sugerir uma atividade coletiva.</li></ol></div></details>
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Boas-vindas em duplas · 5 a 7 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> facilitar a aproximação de quem se sentir confortável.</p><p><strong>Materiais:</strong> nenhum.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Forme duplas voluntárias ou permita que cada pessoa participe individualmente.</li><li>Proponha uma pergunta leve sobre uma atividade que gostam de fazer.</li><li>Convide quem quiser a apresentar uma ideia que ouviu, sem obrigação de falar pelo colega.</li></ol></div></details>
              </div>
            </div>
            <div>
              <p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">COMUNICAÇÃO E ESCUTA</p>
              <div className="space-y-2">
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Mensagem em construção · 8 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> praticar clareza e escuta.</p><p><strong>Materiais:</strong> uma frase curta preparada pelo condutor.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Leia uma instrução simples uma única vez.</li><li>Peça ao grupo que diga quais informações foram essenciais.</li><li>Reescrevam a mensagem com palavras mais claras e confirmem se todos entenderam.</li></ol></div></details>
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Escuta em três passos · 6 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> exercitar atenção sem interromper.</p><p><strong>Materiais:</strong> nenhum.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Apresente um assunto neutro, como organizar uma atividade de grupo.</li><li>Em duplas voluntárias, uma pessoa fala por um minuto e a outra escuta.</li><li>Quem escutou resume a ideia e pergunta se compreendeu corretamente; depois, troquem se desejarem.</li></ol></div></details>
              </div>
            </div>
            <div>
              <p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">COOPERAÇÃO E TRABALHO EM EQUIPE</p>
              <div className="space-y-2">
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Plano em conjunto · 10 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> distribuir ideias e responsabilidades.</p><p><strong>Materiais:</strong> papel e caneta.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Apresente um desafio fictício: organizar uma pequena ação comunitária.</li><li>Peça que o grupo liste tarefas, recursos e funções necessárias.</li><li>Revisem juntos se o plano é viável e se as responsabilidades estão equilibradas.</li></ol></div></details>
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Uma equipe, várias habilidades · 8 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> reconhecer diferentes formas de contribuir.</p><p><strong>Materiais:</strong> cartões de papel, opcionais.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Apresente funções fictícias: organizar, acolher, explicar, registrar e criar.</li><li>Conversem sobre como cada função ajuda um projeto a avançar.</li><li>Montem uma equipe equilibrada, lembrando que funções podem ser aprendidas e alternadas.</li></ol></div></details>
              </div>
            </div>
            <div>
              <p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">CRIATIVIDADE E PARTICIPAÇÃO</p>
              <div className="space-y-2">
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Dez ideias possíveis · 7 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> estimular ideias sem julgamento imediato.</p><p><strong>Materiais:</strong> quadro ou papel.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Escolha um desafio simples, como melhorar a recepção do grupo.</li><li>Durante dois minutos, recolha sugestões sem avaliar ou interromper.</li><li>Agrupe ideias parecidas e escolha uma opção realista para desenvolver.</li></ol></div></details>
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Título e desenho · 8 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> expressar uma ideia de modo visual.</p><p><strong>Materiais:</strong> papel e lápis ou canetas.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Apresente uma palavra-tema, como união ou esperança.</li><li>Convide cada pessoa a criar um símbolo ou título que represente o tema.</li><li>Quem desejar explica sua criação; também é possível apenas expor o trabalho.</li></ol></div></details>
              </div>
            </div>
            <div>
              <p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">REFLEXÃO BÍBLICA E VALORES</p>
              <div className="space-y-2">
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Observar, compreender, aplicar · 10 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> aproximar a leitura bíblica de uma aplicação responsável.</p><p><strong>Materiais:</strong> Bíblia.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Escolha uma passagem relacionada ao tema e leia também o contexto.</li><li>Identifique quem fala, a quem e qual é a ideia central do trecho.</li><li>Conversem sobre uma aplicação prática, sem transformar opiniões pessoais em regra bíblica.</li></ol></div></details>
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Valor em ação · 8 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> ligar um valor a atitudes concretas.</p><p><strong>Materiais:</strong> cartões com valores, opcionais.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Escolha um valor, como respeito, paciência, honestidade ou serviço.</li><li>Peça exemplos fictícios de como ele aparece no cotidiano.</li><li>Registrem uma atitude simples que qualquer pessoa possa praticar com responsabilidade.</li></ol></div></details>
              </div>
            </div>
            <div>
              <p className="mb-2 text-[9px] font-black tracking-widest text-sky-200">LIDERANÇA E RESPONSABILIDADE</p>
              <div className="space-y-2">
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Liderar é facilitar · 8 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> compreender liderança como serviço e organização.</p><p><strong>Materiais:</strong> cartões com situações fictícias.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Apresente uma situação em que uma equipe precisa decidir como organizar uma tarefa.</li><li>Peça sugestões de como ouvir todos, dividir responsabilidades e acompanhar o combinado.</li><li>Concluam que liderar inclui ouvir, orientar, pedir ajuda e assumir responsabilidade.</li></ol></div></details>
                <details className="rounded-lg border border-white/10 bg-slate-950/35 p-3"><summary className="cursor-pointer text-[10px] font-bold text-sky-100">Decisão com propósito · 8 a 10 min</summary><div className="mt-2 text-[10px] leading-relaxed text-slate-300"><p><strong>Objetivo:</strong> praticar decisões ponderadas.</p><p><strong>Materiais:</strong> cenários fictícios preparados.</p><ol className="mt-1 list-decimal space-y-1 pl-4"><li>Leia um cenário neutro que envolva prazo, equipe ou organização.</li><li>Identifiquem opções, consequências possíveis e quem pode orientar.</li><li>Escolham uma resposta respeitosa e expliquem quais critérios ajudaram na decisão.</li></ol></div></details>
              </div>
            </div>
          </div>
          <p className="mt-3 rounded-lg border border-sky-200/15 bg-sky-200/[0.05] p-3 text-[9px] leading-relaxed text-slate-300">Orientação: as atividades são sugestões educativas, não avaliações de personalidade. Não use dinâmicas para constranger, comparar ou exigir relatos pessoais. Ajuste a proposta e peça apoio de um responsável quando necessário.</p>
        </div>
        <div className="rounded-xl border border-sky-200/20 bg-sky-950/20 p-4">
          <div className="flex items-center gap-2 text-sky-100"><BookOpen size={15}/><p className="text-[10px] font-black tracking-widest">MODELOS DE REUNIÃO PRONTOS</p></div>
          <h4 className="mt-1 text-sm font-black text-white">Comece com uma programação completa</h4>
          <p className="mt-1 text-[10px] leading-relaxed text-slate-400">Escolha um modelo para preencher o montador. Depois, toque em “Montar minha reunião” para gerar um roteiro editável. Você pode alterar tema, tempo e foco antes de começar.</p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <button type="button" onClick={() => { setTopic('Integração e boas-vindas'); setDuration('20'); setFocus('welcome'); setIncludeBible(false); setUseCurrentActivity(false); setFeedback('Modelo de 20 minutos selecionado. Gere o roteiro para ver as etapas.'); }} className="rounded-lg border border-white/10 bg-slate-950/40 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Recepção e integração · 20 min</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Acolhida breve, quebra-gelo, atividade de aproximação e encerramento.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Cooperação e união'); setDuration('30'); setFocus('teamwork'); setIncludeBible(false); setUseCurrentActivity(false); setFeedback('Modelo de 30 minutos selecionado. Gere o roteiro para ver as etapas.'); }} className="rounded-lg border border-white/10 bg-slate-950/40 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Cooperação e união · 30 min</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Desafio em equipe, conversa sobre colaboração e compromisso coletivo.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Reflexão bíblica e prática'); setDuration('45'); setFocus('bible'); setIncludeBible(true); setUseCurrentActivity(false); setFeedback('Modelo de 45 minutos selecionado. Gere o roteiro para ver as etapas.'); }} className="rounded-lg border border-white/10 bg-slate-950/40 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Reflexão bíblica · 45 min</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Acolhida, atividade, leitura contextualizada, perguntas e aplicação prática.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Criatividade e participação'); setDuration('45'); setFocus('creative'); setIncludeBible(false); setUseCurrentActivity(false); setFeedback('Modelo de 45 minutos selecionado. Gere o roteiro para ver as etapas.'); }} className="rounded-lg border border-white/10 bg-slate-950/40 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Criatividade e participação · 45 min</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Ideias em grupo, produção criativa, apresentação voluntária e avaliação.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Liderança que serve'); setDuration('60'); setFocus('teamwork'); setIncludeBible(true); setUseCurrentActivity(false); setFeedback('Modelo de 60 minutos selecionado. Gere o roteiro para ver as etapas.'); }} className="rounded-lg border border-white/10 bg-slate-950/40 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Liderança que serve · 60 min</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Reflexão, estudo de situações fictícias, trabalho em equipe e próximos passos.</span>
            </button>
            <button type="button" onClick={() => { setTopic('Encontro especial de acolhimento'); setDuration('60'); setFocus('welcome'); setIncludeBible(true); setUseCurrentActivity(false); setFeedback('Modelo de 60 minutos selecionado. Gere o roteiro para ver as etapas.'); }} className="rounded-lg border border-white/10 bg-slate-950/40 p-3 text-left transition hover:border-sky-200/40">
              <span className="block text-[10px] font-bold text-sky-100">Encontro especial · 60 min</span><span className="mt-1 block text-[9px] leading-relaxed text-slate-300">Acolhimento ampliado, integração, reflexão, conversa e encerramento.</span>
            </button>
          </div>
          <p className="mt-3 rounded-lg border border-sky-200/15 bg-sky-200/[0.05] p-3 text-[9px] leading-relaxed text-slate-300">Os modelos são pontos de partida. Ajuste as etapas à realidade do grupo, confirme os materiais e reserve tempo para acolher dúvidas e necessidades de acessibilidade.</p>
        </div>
        {feedback && <p role="status" className="text-[10px] text-emerald-200">{feedback}</p>}
        <div className="flex flex-wrap gap-3 text-[9px] text-slate-400"><span className="inline-flex items-center gap-1"><Clock3 size={11}/>Tempo ajustável</span><span className="inline-flex items-center gap-1"><Users size={11}/>Adaptação ao grupo</span><span className="inline-flex items-center gap-1"><BookOpen size={11}/>Reflexão opcional</span><span className="inline-flex items-center gap-1"><CheckCircle2 size={11}/>Roteiro editável</span></div>
      </div>
    </section>
  );
}
