import { createFileRoute, Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ChevronDown, Compass, LockKeyhole, MapPin, Sparkles, Trophy } from 'lucide-react';
import { metadata } from '@/lib/catalog';
import { bibleDeepDives } from '@/lib/bible-journey-expansion';

type Question = { prompt: string; options: string[]; answer: number; explanation: string };
type Stage = { title: string; period: string; summary: string; reference: string; story: string; lesson: string; places: string[]; questions: Question[] };

const stages: Stage[] = [
 { title:'O princípio de tudo', period:'Gênesis 1–9', summary:'A criação, os primeiros seres humanos e o recomeço com Noé.', reference:'Gênesis 1:1; 6:9; 9:13', story:'Gênesis apresenta Deus como Criador. A narrativa acompanha o início da humanidade, as escolhas de Adão e Eva, a história de Noé e o sinal da aliança depois do dilúvio.', lesson:'A criação convida ao cuidado com a vida e com o mundo. A história de Noé destaca confiança, perseverança e a importância de recomeçar.', places:['Jardim do Éden','Terra dos primeiros povos','Região do Ararate'], questions:[
  {prompt:'Qual é o primeiro livro da Bíblia?',options:['Êxodo','Gênesis','Salmos','Mateus'],answer:1,explanation:'Gênesis abre a Bíblia e apresenta os relatos das origens.'},
  {prompt:'Quem construiu a arca?',options:['Abraão','Moisés','Noé','Davi'],answer:2,explanation:'Noé construiu a arca conforme as orientações recebidas.'},
  {prompt:'Qual sinal foi associado à aliança depois do dilúvio?',options:['Uma estrela','O arco-íris','Uma coluna','Uma oliveira'],answer:1,explanation:'Gênesis 9 apresenta o arco-íris como sinal da aliança.'}
 ]},
 {title:'Homens e mulheres de fé',period:'Gênesis 12–50',summary:'Abraão, Sara, Isaque, Jacó, José e a história de uma família.',reference:'Gênesis 12:1–3; Gênesis 39:2',story:'A narrativa acompanha o chamado de Abraão, a continuidade da família por Isaque e Jacó e a trajetória de José, que enfrentou mudanças difíceis e chegou a uma posição de responsabilidade no Egito.',lesson:'Fé, coragem, perdão e perseverança aparecem em diferentes momentos dessas histórias. José também mostra a importância de agir com integridade.',places:['Ur','Harã','Canaã','Egito'],questions:[
  {prompt:'Quem recebeu o chamado para sair de sua terra?',options:['Abraão','Salomão','Elias','Josué'],answer:0,explanation:'Gênesis 12 relata o chamado de Abraão.'},
  {prompt:'Qual era o nome do filho de Jacó que ganhou uma túnica especial?',options:['Benjamim','Judá','José','Levi'],answer:2,explanation:'José é lembrado pela túnica e por sua trajetória no Egito.'},
  {prompt:'Quem interpretou sonhos no Egito?',options:['José','Noé','Samuel','Jonas'],answer:0,explanation:'Gênesis 40–41 conta como José interpretou sonhos.'}
 ]},
 {title:'Libertação e caminho',period:'Êxodo–Deuteronômio',summary:'Moisés, a saída do Egito, a travessia e os anos no deserto.',reference:'Êxodo 3:10; 14:21–22',story:'Moisés conduz a narrativa da libertação dos israelitas da escravidão no Egito. O povo atravessa o mar, recebe orientações para sua vida comunitária e segue pelo deserto.',lesson:'A jornada ensina sobre coragem, responsabilidade, confiança e cuidado com a comunidade durante períodos de mudança.',places:['Egito','Mar Vermelho','Monte Sinai','Deserto'],questions:[
  {prompt:'Quem conduziu os israelitas para fora do Egito?',options:['Josué','Moisés','Samuel','Davi'],answer:1,explanation:'Moisés foi chamado para liderar a saída do Egito.'},
  {prompt:'Em qual monte Moisés recebeu os mandamentos?',options:['Carmelo','Sinai','Sião','Oliveiras'],answer:1,explanation:'O Monte Sinai é central na narrativa de Êxodo.'},
  {prompt:'Quem sucedeu Moisés na liderança do povo?',options:['Josué','Arão','Gideão','Elias'],answer:0,explanation:'Josué conduziu o povo na etapa seguinte da jornada.'}
 ]},
 {title:'Reis, coragem e profetas',period:'Josué–Malaquias',summary:'A liderança de Israel, os reis e as mensagens dos profetas.',reference:'1 Samuel 16:13; 1 Reis 3:9; Daniel 6:23',story:'Esta etapa reúne diferentes períodos: a entrada na terra, o tempo dos juízes, a monarquia com Saul, Davi e Salomão, a divisão do reino e a atuação de profetas como Elias, Isaías, Jeremias e Daniel.',lesson:'As histórias destacam responsabilidade, sabedoria, justiça, coragem e a importância de ouvir conselhos e agir com fidelidade.',places:['Jericó','Belém','Jerusalém','Babilônia'],questions:[
  {prompt:'Quem ficou conhecido por enfrentar Golias?',options:['Davi','Saul','Salomão','Ezequias'],answer:0,explanation:'A história de Davi e Golias está em 1 Samuel 17.'},
  {prompt:'Qual rei pediu sabedoria a Deus?',options:['Acabe','Salomão','Herodes','Ciro'],answer:1,explanation:'1 Reis 3 relata o pedido de sabedoria de Salomão.'},
  {prompt:'Quem foi lançado na cova dos leões?',options:['Ezequiel','Daniel','Jonas','Neemias'],answer:1,explanation:'Daniel 6 conta essa história.'}
 ]},
 {title:'A vida e os ensinamentos de Jesus',period:'Evangelhos',summary:'Nascimento, parábolas, encontros, milagres e ensinamentos de Jesus.',reference:'Lucas 2:10–11; Mateus 5–7; João 13:34',story:'Os quatro Evangelhos apresentam a vida e os ensinamentos de Jesus. Suas parábolas e encontros ensinam sobre amor ao próximo, perdão, humildade, serviço e confiança em Deus.',lesson:'O exemplo de Jesus convida a praticar compaixão, respeito, serviço e amor ao próximo no cotidiano.',places:['Belém','Nazaré','Galileia','Jerusalém'],questions:[
  {prompt:'Em qual cidade Jesus nasceu, segundo os Evangelhos?',options:['Nazaré','Belém','Jericó','Cafarnaum'],answer:1,explanation:'Mateus 2 e Lucas 2 situam o nascimento de Jesus em Belém.'},
  {prompt:'Qual oração Jesus ensinou aos discípulos?',options:['O Pai Nosso','O cântico de Moisés','O Salmo 23','A oração de Ana'],answer:0,explanation:'Mateus 6:9–13 apresenta o Pai Nosso.'},
  {prompt:'Qual ensinamento resume o cuidado com o próximo?',options:['Amar o próximo','Buscar prestígio','Evitar ajudar','Competir sempre'],answer:0,explanation:'Jesus ensinou a amar o próximo, como registrado em Mateus 22:39.'}
 ]},
 {title:'A igreja primitiva e as viagens',period:'Atos–Apocalipse',summary:'Os primeiros cristãos, os apóstolos e as cartas às comunidades.',reference:'Atos 1:8; 9:15; 2 Timóteo 3:16',story:'Atos acompanha a formação e a expansão das primeiras comunidades cristãs. As cartas orientam igrejas e pessoas em temas como fé, unidade, serviço, esperança e vida em comunidade.',lesson:'A etapa destaca cooperação, coragem, aprendizado, comunhão e responsabilidade para compartilhar boas notícias com respeito.',places:['Jerusalém','Antioquia','Éfeso','Roma'],questions:[
  {prompt:'Qual livro narra a expansão da igreja primitiva?',options:['Atos dos Apóstolos','Provérbios','Gênesis','Cântico dos Cânticos'],answer:0,explanation:'Atos dos Apóstolos acompanha os primeiros anos da igreja.'},
  {prompt:'Quem ficou conhecido por suas viagens missionárias?',options:['Paulo','Pilatos','Saul, rei','Faraó'],answer:0,explanation:'Atos registra várias viagens de Paulo.'},
  {prompt:'Qual tema aparece frequentemente nas cartas do Novo Testamento?',options:['Unidade e amor','Competição por fama','Riqueza como objetivo','Isolamento'],answer:0,explanation:'As cartas orientam as comunidades sobre unidade, amor, fé e serviço.'}
 ]}
];

const STORAGE_KEY = 'trilha-viagem-biblia-v1';
export const Route = createFileRoute('/viagem-pela-biblia')({ head: () => metadata('Viagem pela Bíblia','Uma jornada interativa de conhecimento pelas histórias e ensinamentos bíblicos.'), component: BibleJourney });

function BibleJourney() {
 const [finished,setFinished] = useState<number[]>([]);
 const [selected,setSelected] = useState<number|null>(null);
 const [stageIndex,setStageIndex] = useState(0);
 const [questionIndex,setQuestionIndex] = useState(0);
 const [answers,setAnswers] = useState<number[]>([]);
 const [complete,setComplete] = useState(false);
 const [resultScore,setResultScore] = useState(0);
 const [expandedStop,setExpandedStop] = useState<string|null>(null);
 const currentDeepDives = bibleDeepDives.filter((stop) => stop.stageIndex === stageIndex);
 useEffect(()=>{ try { const raw=localStorage.getItem(STORAGE_KEY); if(raw){const parsed=JSON.parse(raw); if(Array.isArray(parsed)) setFinished(parsed.filter((n):n is number=>Number.isInteger(n)&&n>=0&&n<stages.length));} } catch { /* progresso local indisponível */ } },[]);
 const save=(next:number[])=>{setFinished(next);try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}catch{/* armazenamento indisponível */}};
 const stage=stages[stageIndex];
 const question=stage.questions[questionIndex];
 const startQuiz=()=>{setAnswers([]);setQuestionIndex(0);setSelected(null);setComplete(false);setResultScore(0);};
 const choose=(index:number)=>{if(selected===null)setSelected(index);};
 const nextQuestion=()=>{if(selected===null)return;const next=[...answers,selected];if(questionIndex<stage.questions.length-1){setAnswers(next);setQuestionIndex(questionIndex+1);setSelected(null);}else{const finalScore=next.filter((answer,index)=>answer===stage.questions[index].answer).length;setAnswers(next);setResultScore(finalScore);setComplete(true);if(finalScore>=2)save([...new Set([...finished,stageIndex])]);}};
 return <div className="bible-journey">
  <Link to="/inicio" className="back-link"><ArrowLeft size={15}/> Voltar ao início</Link>
  <header className="bible-hero"><span className="eyebrow"><Compass size={14}/> UMA JORNADA DE DESCOBERTAS</span><h1>Viagem pela Bíblia</h1><p>Explore histórias, conheça personagens e descubra ensinamentos para a vida.</p><div className="bible-hero-stats"><span><strong>{finished.length}/{stages.length}</strong> etapas concluídas</span><span><strong>{Math.round(finished.length/stages.length*100)}%</strong> da jornada</span></div><div className="bible-progress"><span style={{width:`${finished.length/stages.length*100}%`}}/></div></header>
  <section className="bible-map"><div className="section-heading"><h2><MapPin size={17}/> MAPA DA JORNADA</h2><span>6 etapas</span></div><div className="bible-stage-list">{stages.map((item,index)=>{const open=index===0||finished.includes(index-1);const done=finished.includes(index);return <button type="button" key={item.title} disabled={!open} className={'bible-stage '+(stageIndex===index?'active ':'')+(done?'done ':'')+(!open?'locked':'')} onClick={()=>{setStageIndex(index);startQuiz();}}><span className="bible-stage-number">{done?<CheckCircle2 size={19}/>:open?String(index+1).padStart(2,'0'):<LockKeyhole size={17}/>}</span><span className="bible-stage-copy"><strong>{item.title}</strong><small>{item.period} · {item.summary}</small></span><ArrowRight size={17}/></button>})}</div></section>
  <section className="bible-content"><div className="bible-content-heading"><span className="bible-kicker">ETAPA {String(stageIndex+1).padStart(2,'0')}</span><span className="bible-reference">{stage.reference}</span></div><h2>{stage.title}</h2><p className="bible-summary">{stage.summary}</p><div className="bible-detail"><h3><BookOpen size={17}/> Conheça a história</h3><p>{stage.story}</p></div><div className="bible-detail"><h3><Sparkles size={17}/> O que podemos aprender?</h3><p>{stage.lesson}</p></div><div className="bible-places"><strong><MapPin size={15}/> Lugares desta etapa</strong><div>{stage.places.map(place=><span key={place}>{place}</span>)}</div></div>
   <section className="bible-deep-dive" aria-labelledby="bible-deep-title">
    <div className="bible-deep-heading"><div><span className="bible-kicker">EXPEDIÇÃO EXTRA</span><h3 id="bible-deep-title">Mais para descobrir nesta etapa</h3></div><span>2 paradas de leitura</span></div>
    <div className="bible-deep-list">{currentDeepDives.map((stop,index)=>{const expanded=expandedStop===stop.id;return <article className={'bible-deep-card '+(expanded?'expanded':'')} key={stop.id}><button type="button" className="bible-deep-toggle" aria-expanded={expanded} onClick={()=>setExpandedStop(expanded?null:stop.id)}><span className="bible-deep-number">{String(index+1).padStart(2,'0')}</span><span className="bible-deep-copy"><strong>{stop.title}</strong><small>{stop.reference}</small></span><ChevronDown size={18} aria-hidden="true"/></button>{expanded&&<div className="bible-deep-body"><p>{stop.context}</p><div><strong>Observe nesta leitura</strong><p>{stop.discovery}</p></div><div><strong>Para refletir</strong><p>{stop.reflection}</p></div></div>}</article>})}</div>
   </section>
   <div className="bible-quiz"><div className="bible-quiz-top"><span><Trophy size={17}/> DESAFIO DA ETAPA</span><small>3 perguntas · acerte pelo menos 2</small></div>{!complete?<><div className="bible-question-count">Pergunta {questionIndex+1} de {stage.questions.length}</div><h3>{question.prompt}</h3><div className="bible-options">{question.options.map((option,index)=><button type="button" key={option} disabled={selected!==null} onClick={()=>choose(index)} className={selected===index?'selected':''}>{String.fromCharCode(65+index)}. {option}</button>)}</div>{selected!==null&&<div className="bible-answer-feedback" role="status"><strong>{selected===question.answer?'Resposta correta!':'Vamos aprender juntos.'}</strong><p>{question.explanation}</p><button type="button" className="primary-button" onClick={nextQuestion}>{questionIndex===stage.questions.length-1?'Ver resultado':'Próxima pergunta'} <ArrowRight size={15}/></button></div>}</>:<div className="bible-result" role="status"><span className="bible-result-icon">{resultScore>=2?<Trophy size={26}/>:<BookOpen size={26}/>}</span><h3>{resultScore>=2?'Etapa concluída!':'Quase lá! Vamos revisar?'}</h3><p>Você acertou {resultScore} de {stage.questions.length} perguntas. {resultScore>=2?'A próxima etapa está liberada.':'Leia novamente o conteúdo e tente o desafio mais uma vez.'}</p>{resultScore>=2&&stageIndex<stages.length-1&&<button type="button" className="primary-button" onClick={()=>{setStageIndex(stageIndex+1);startQuiz();}}>Avançar para a próxima etapa <ArrowRight size={15}/></button>}{resultScore>=2&&stageIndex===stages.length-1&&<p className="bible-finish-note">Parabéns! Você concluiu a Viagem pela Bíblia.</p>}{resultScore<2&&<button type="button" className="secondary-button" onClick={startQuiz}>Refazer desafio</button>}</div>}</div>
  </section>
  <p className="bible-footnote">As referências indicam passagens para leitura na Bíblia. As explicações são resumos educativos; consulte o texto bíblico para conhecer o contexto completo. Seu progresso fica salvo neste dispositivo.</p>
 </div>;
}
