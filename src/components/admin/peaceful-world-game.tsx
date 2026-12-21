import { useEffect, useRef, useState } from 'react';

const WIDTH = 960, HEIGHT = 540, TILE = 32, MAP_W = 84, MAP_H = 58;
const SAVE_KEY = 'trilha-mundo-sereno-gba-v2';
type Region = 'vila' | 'caverna';
type Direction = 'down' | 'up' | 'left' | 'right';
type Player = { x: number; y: number; direction: Direction; moving: boolean };
const houses = [
  { x: 10, y: 27, w: 4, h: 3, roof: '#bd7657' },
  { x: 18, y: 34, w: 4, h: 3, roof: '#7189ad' },
  { x: 31, y: 14, w: 4, h: 3, roof: '#c18a58' },
  { x: 62, y: 39, w: 4, h: 3, roof: '#9b7bb4' },
];
const people = [
  { x: 77, y: 12, name: 'Cuidadora do Jardim', color: '#7cae78', words: 'Você encontrou o Jardim Escondido! As flores daqui são especiais. Leve algumas para sua coleção.' },
  { x: 76, y: 43, name: 'Observadora das Borboletas', color: '#c58bb8', words: 'Esta clareira é um refúgio para as borboletas. Caminhe devagar e aproveite a tranquilidade deste lugar.' },
  { x: 57, y: 25, name: 'Guardião do Lago', color: '#719bb5', words: 'Este é o Mirante do Lago. Faça uma pausa, observe a água e aproveite a calma da Vila Serena.' },
  { x: 65, y: 34, name: 'Guardiã da Cachoeira', color: '#78aeb0', words: 'A água segue seu caminho com tranquilidade. Atravesse a ponte de madeira, escute o som da cachoeira e aproveite este cantinho especial.' },
  { x: 31, y: 43, name: 'Cuidador da Praça', color: '#8b9d6b', words: 'Esta praça foi feita para descansar. Sente um pouquinho, observe as árvores e aproveite a tranquilidade.' },
  { x: 37, y: 28, name: 'Contadora de Histórias', color: '#b98a69', words: 'Gosto de contar histórias neste cantinho. Cada pessoa que passa por aqui leva uma lembrança boa para casa.' },
  { x: 16, y: 29, name: 'Morador', color: '#d58a65', words: 'Que bom encontrar você! Explore cada cantinho deste mundo.' },
  { x: 25, y: 34, name: 'Exploradora', color: '#8b79b8', words: 'Dizem que existe um lago tranquilo depois da floresta.' },
  { x: 55, y: 20, name: 'Viajante', color: '#d2a64e', words: 'A natureza guarda pequenas surpresas para quem observa.' },
  { x: 68, y: 43, name: 'Jardineira', color: '#6b9b72', words: 'As flores daqui deixam o caminho mais bonito!' },
];
function hash(x: number, y: number) { const n = Math.sin(x * 127.1 + y * 311.7 + 74.7) * 43758.5453; return n - Math.floor(n); }
function pathRow(x: number) { return 34 + Math.round(Math.sin(x / 7) * 2); }
function isHouseTile(x: number, y: number) { return houses.some(h => x >= h.x && x < h.x + h.w && y >= h.y && y < h.y + h.h + 1); }
type TileType = 'grass' | 'path' | 'soil' | 'fence' | 'plaza' | 'water' | 'waterfall' | 'bridge' | 'tree' | 'flower' | 'fruit' | 'rock' | 'cavefloor' | 'wall' | 'crystal';
function tileAt(x: number, y: number, region: Region = 'vila'): TileType {
  if (region === 'caverna') {
    if (x < 0 || y < 0 || x >= 34 || y >= 24) return 'wall';
    if (x <= 1 || y <= 1 || x >= 32 || y >= 22) return 'wall';
    if (x >= 3 && x <= 5 && y >= 4 && y <= 7) return 'cavefloor';
    if ((hash(x + 80, y + 90) > 0.965) && !(x >= 3 && x <= 5 && y >= 4 && y <= 7)) return 'wall';
    if (hash(x + 25, y + 60) > 0.976) return 'crystal';
    if (hash(x + 41, y + 12) > 0.988) return 'rock';
    return 'cavefloor';
  }
  if (x < 0 || y < 0 || x >= MAP_W || y >= MAP_H) return 'water';
  // Fazenda ao sul da vila, com trilha de acesso, horta e cercado.
  if (x === 8 && y >= 35 && y <= 41) return 'path';
  if (x >= 3 && x <= 8 && y >= 42 && y <= 48) return 'soil';
  if (x >= 10 && x <= 16 && y >= 42 && y <= 48 && (x === 10 || x === 16 || y === 42 || y === 48)) return 'fence';
  // Entrada da casa compartilhada: pequeno caminho livre diante da porta.
  if (x >= 19 && x <= 21 && y >= 38 && y <= 40) return 'path';
  // Caminho da Praça do Descanso: ligação suave com a trilha central.
  if (x >= 29 && x <= 31 && y >= 33 && y <= 39) return 'path';
  if ((x === 27 && y === 41) || (x === 33 && y === 41) || (x === 27 && y === 44) || (x === 33 && y === 44)) return 'tree';
  if (x >= 26 && x <= 34 && y >= 40 && y <= 45) return 'plaza';
  // Caminho da Cachoeira Serena: conecta a trilha do lago à ponte de madeira.
  if (x >= 58 && x <= 59 && y >= 27 && y <= 30) return 'path';
  if (x >= 59 && x <= 63 && y === 31) return 'bridge';
  if (x >= 60 && x <= 62 && y >= 27 && y <= 34) return 'waterfall';
  if (x >= 63 && x <= 66 && y >= 32 && y <= 35) return 'path';
  if (x >= 43 && x <= 45 && y >= 10 && y <= 12) return 'path';
  if (x === 48 && y >= 35 && y <= 43) return 'path';
  if (x >= 44 && x <= 52 && y >= 44 && y <= 50) {
    if ((x === 46 && y === 46) || (x === 50 && y === 45) || (x === 49 && y === 49) || (x === 44 && y === 48)) return 'fruit';
    return 'grass';
  }
  if (x >= 51 && x <= 54 && y === 29) return 'path';
  if (x >= 54 && x <= 58 && y >= 25 && y <= 27) return 'path';
  if (x === 36 && y >= 30 && y <= 33) return 'path';
  if ((x >= 66 && x <= 76 && y >= 10 && y <= 12) || (x === 70 && y >= 13 && y <= 42) || (x >= 70 && x <= 79 && y === 42)) return 'path';
  if (x >= 34 && x <= 39 && y >= 27 && y <= 30) return 'grass';
  if (x >= 77 && x <= 80 && y >= 9 && y <= 15) {
    if ((x === 78 && y === 11) || (x === 79 && y === 13) || (x === 77 && y === 14) || (x === 80 && y === 10)) return 'flower';
    return 'grass';
  }
  if (x >= 73 && x <= 80 && y >= 39 && y <= 46) {
    if ((x === 75 && y === 40) || (x === 78 && y === 41) || (x === 77 && y === 44) || (x === 80 && y === 45)) return 'flower';
    return 'grass';
  }
  if (((x - 56) / 8) ** 2 + ((y - 20) / 7) ** 2 < 1) return 'water';
  if (Math.abs(y - pathRow(x)) <= 1 || (x >= 51 && x <= 54 && y >= 20 && y <= 35)) return 'path';
  if (isHouseTile(x, y)) return 'path';
  const forest = x > 26 && x < 48 && y > 8 && y < 49;
  const grove = x > 68 && y > 7 && y < 49;
  if ((forest || grove || (hash(x, y) > 0.94 && x > 4 && x < 78)) && hash(x + 9, y + 4) > 0.58) return 'tree';
  if (hash(x + 30, y + 10) > 0.986 && x > 5 && x < 78) return 'rock';
  if (hash(x + 60, y + 20) > 0.955) return 'flower';
  return 'grass';
}
const keyOf = (x: number, y: number) => x + ',' + y;
const WEATHER_BY_DAY = ['Ensolarado', 'Nublado', 'Chuva suave', 'Ventania leve', 'Ensolarado', 'Nublado', 'Chuva suave'];

export function PeacefulWorldGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keys = useRef(new Set<string>());
  const player = useRef<Player>({ x: 8 * TILE, y: 34 * TILE, direction: 'down', moving: false });
  const camera = useRef({ x: 0, y: 0 });
  const collected = useRef(new Set<string>());
  const crystals = useRef(new Set<string>());
  const fruitCollected = useRef(new Set<string>());
  const choppedTrees = useRef(new Set<string>());
  const minedRocks = useRef(new Set<string>());
  const interactPressed = useRef(false);
  const tapTarget = useRef<{ x: number; y: number } | null>(null);
  const activeCanvasPointer = useRef<number | null>(null);
  const npcPositions = useRef(people.map(person => ({ x: person.x * TILE, y: person.y * TILE, targetX: person.x * TILE, targetY: person.y * TILE, pauseUntil: 0, direction: 'down' as Direction, route: [] as { x: number; y: number }[], routeIndex: 0, stopIndex: 0 })));
  const region = useRef<Region>('vila');
  const [regionLabel, setRegionLabel] = useState('Vila Serena');
  const [flowers, setFlowers] = useState(0);
  const [crystalCount, setCrystalCount] = useState(0);
  const [fruitCount, setFruitCount] = useState(0);
  const [wood, setWood] = useState(0);
  const [stone, setStone] = useState(0);
  const [message, setMessage] = useState('Bem-vindo! Explore o mundo usando as setas ou os controles.');
  const [paused, setPaused] = useState(false);
  const [journalOpen, setJournalOpen] = useState(false);
  const [farmOpen, setFarmOpen] = useState(false);
  const [socialOpen, setSocialOpen] = useState(false);
  const [farmStage, setFarmStage] = useState<'empty' | 'planted' | 'watered' | 'ready'>('empty');
  const [animalCare, setAnimalCare] = useState(0);
  const [milk, setMilk] = useState(0);
  const [eggs, setEggs] = useState(0);
  const [relationships, setRelationships] = useState<Record<string, { points: number; stage: string; dating?: boolean; engaged?: boolean; married: boolean; affection?: number; notes?: number; outings?: number; homeStyle?: string; homeVisits?: number; celebrations?: number; plans?: number; sharedMeals?: number; homeTasks?: number; gardenCare?: number; memories?: number; listeningMoments?: number; homeDecor?: string[]; homeFurniture?: Record<string, string[]> }>>({ Lia: { points: 0, stage: 'Conhecidos', married: false }, Ravi: { points: 0, stage: 'Conhecidos', married: false } });
  const [selectedPerson, setSelectedPerson] = useState('Lia');
  const [homeRoom, setHomeRoom] = useState('Sala');
  const [homeInterior, setHomeInterior] = useState(false);
  const [furnitureEditMode, setFurnitureEditMode] = useState(false);
  const [selectedFurniture, setSelectedFurniture] = useState('Sofá confortável');
  const [missionsOpen, setMissionsOpen] = useState(false);
  const [claimedMissions, setClaimedMissions] = useState<string[]>([]);
  const [missionsLoaded, setMissionsLoaded] = useState(false);
  const worldElapsed = useRef(0);
  const worldLastTick = useRef(0);
  const worldUiKey = useRef('');
  const [worldDay, setWorldDay] = useState(1);
  const [worldPeriod, setWorldPeriod] = useState('Manhã');
  const [worldWeather, setWorldWeather] = useState('Ensolarado');
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [calendarMemories, setCalendarMemories] = useState<string[]>([]);
  const [calendarMemoriesLoaded, setCalendarMemoriesLoaded] = useState(false);
  const weekDays = ['Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado', 'Domingo'];
  const specialDays = ['Dia do Jardim', 'Feira da Vila', 'Dia da Amizade', 'Dia do Pomar', 'Feira de Artes', 'Festa das Luzes', 'Dia do Descanso'];
  const weatherDescriptions: Record<string, string> = {
    Ensolarado: 'O céu está claro e a vila recebe uma luz quentinha.',
    Nublado: 'Nuvens tranquilas passam pelo céu, deixando a luz mais suave.',
    'Chuva suave': 'Uma chuvinha tranquila refresca as plantas e os caminhos.',
    'Ventania leve': 'Uma brisa passa pelas árvores e movimenta as folhas.'
  };
  const dayIndex = (worldDay - 1) % 7;
  const todayMemory = 'Dia ' + worldDay + ' · ' + specialDays[dayIndex];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('trilha-mundo-sereno-memorias-v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setCalendarMemories(parsed.filter((item: unknown) => typeof item === 'string'));
      }
    } catch { /* Álbum opcional; o jogo continua normalmente. */ }
    finally { setCalendarMemoriesLoaded(true); }
  }, []);

  useEffect(() => {
    if (!calendarMemoriesLoaded) return;
    try { localStorage.setItem('trilha-mundo-sereno-memorias-v1', JSON.stringify(calendarMemories)); }
    catch { /* O álbum continua disponível durante esta sessão. */ }
  }, [calendarMemories, calendarMemoriesLoaded]);

  function saveTodayMemory() {
    setCalendarMemories(current => current.includes(todayMemory) ? current : [...current, todayMemory]);
    setMessage('Lembrança guardada no álbum da Vila Serena!');
  }

  const missions = [
    { id: 'flowers-3', title: 'Cores pelo caminho', description: 'Colete 3 flores durante suas caminhadas.', progress: flowers, goal: 3, reward: '2 madeiras', rewardType: 'wood' as const },
    { id: 'wood-3', title: 'Pequeno construtor', description: 'Reúna 3 madeiras explorando a vila.', progress: wood, goal: 3, reward: '2 pedras', rewardType: 'stone' as const },
    { id: 'fruit-1', title: 'Presente do pomar', description: 'Colha uma fruta no Pomar dos Encontros.', progress: fruitCount, goal: 1, reward: '2 madeiras', rewardType: 'wood' as const },
    { id: 'crystal-1', title: 'Brilho da caverna', description: 'Encontre um cristal na Caverna Cristalina.', progress: crystalCount, goal: 1, reward: '2 pedras', rewardType: 'stone' as const },
    { id: 'animals-1', title: 'Amigo dos animais', description: 'Cuide dos animais da Fazenda dos Amigos.', progress: animalCare, goal: 1, reward: '2 madeiras', rewardType: 'wood' as const },
  ];

  useEffect(() => {
    try {
      const saved = localStorage.getItem('trilha-mundo-sereno-missions-v1');
      if (saved) {
        const data = JSON.parse(saved);
        if (Array.isArray(data)) setClaimedMissions(data.filter((id: unknown) => typeof id === 'string'));
      }
    } catch { /* Histórico de missões opcional. */ }
    setMissionsLoaded(true);
  }, []);

  useEffect(() => {
    if (!missionsLoaded) return;
    try { localStorage.setItem('trilha-mundo-sereno-missions-v1', JSON.stringify(claimedMissions)); }
    catch { /* Salvamento local opcional. */ }
  }, [claimedMissions]);

  function claimMission(id: string) {
    const mission = missions.find(item => item.id === id);
    if (!mission || mission.progress < mission.goal || claimedMissions.includes(id)) return;
    setClaimedMissions(current => current.includes(id) ? current : [...current, id]);
    if (mission.rewardType === 'wood') setWood(value => value + 2);
    if (mission.rewardType === 'stone') setStone(value => value + 2);
    setMessage('Missão concluída: ' + mission.title + '! Recompensa recebida: ' + mission.reward + '.');
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem('trilha-mundo-sereno-social-v1');
      if (saved) {
        const data = JSON.parse(saved);
        if (['empty', 'planted', 'watered', 'ready'].includes(data.farmStage)) setFarmStage(data.farmStage);
        if (typeof data.animalCare === 'number') setAnimalCare(data.animalCare);
        if (typeof data.milk === 'number') setMilk(data.milk);
        if (typeof data.eggs === 'number') setEggs(data.eggs);
        if (data.relationships && typeof data.relationships === 'object') setRelationships(data.relationships);
      }
    } catch { /* Salvamento social opcional. */ }
  }, []);

  useEffect(() => {
    try { localStorage.setItem('trilha-mundo-sereno-social-v1', JSON.stringify({ farmStage, animalCare, milk, eggs, relationships })); }
    catch { /* Salvamento local opcional. */ }
  }, [farmStage, animalCare, milk, eggs, relationships]);

  const relationship = relationships[selectedPerson] ?? { points: 0, stage: 'Conhecidos', dating: false, engaged: false, married: false, affection: 0, notes: 0, outings: 0 };
  const personDetails = selectedPerson === 'Lia'
    ? { role: 'Artista da vila', story: 'Lia cresceu desenhando as paisagens da Vila Serena e sonha em organizar uma exposição.', favorite: 'Flores do Jardim Escondido', activity: 'visitar o mirante e desenhar a paisagem' }
    : { role: 'Cuidador do pomar', story: 'Ravi aprendeu a cuidar das árvores com os avós e quer recuperar o pomar antigo.', favorite: 'Frutas do pomar', activity: 'cuidar das árvores e observar a cachoeira' };
  function addRelationship(points: number, action: 'talk' | 'gift' | 'date' | 'compliment' | 'letter' | 'support' | 'dating' | 'engage' | 'wedding' | 'home' | 'celebrate' | 'plan' | 'meal' | 'homeTask' | 'garden' | 'memory' | 'listen') {
    if (action === 'dating' && (relationship.points < 50 || relationship.dating || relationship.married)) return;
    if (action === 'engage' && (relationship.points < 80 || !relationship.dating || relationship.engaged || relationship.married)) return;
    if (action === 'wedding' && (!relationship.engaged || relationship.married)) return;
    if (['home', 'meal', 'homeTask', 'garden', 'celebrate'].includes(action) && !relationship.married) return;
    if (action === 'celebrate' && !relationship.married) return;
    if (action === 'plan' && !relationship.engaged && !relationship.married) return;
    setRelationships(current => {
      const person = current[selectedPerson] ?? { points: 0, stage: 'Conhecidos', dating: false, engaged: false, married: false, affection: 0, notes: 0, outings: 0 };
      const nextPoints = Math.min(100, person.points + points);
      const dating = action === 'dating' ? true : Boolean(person.dating);
      const engaged = action === 'engage' ? true : Boolean(person.engaged);
      const married = action === 'wedding' ? true : person.married;
      const affection = (person.affection ?? 0) + (action === 'compliment' || action === 'support' ? 1 : 0);
      const notes = (person.notes ?? 0) + (action === 'letter' ? 1 : 0);
      const outings = (person.outings ?? 0) + (action === 'date' ? 1 : 0);
      const homeVisits = (person.homeVisits ?? 0) + (action === 'home' ? 1 : 0);
      const celebrations = (person.celebrations ?? 0) + (action === 'celebrate' ? 1 : 0);
      const plans = (person.plans ?? 0) + (action === 'plan' ? 1 : 0);
      const sharedMeals = (person.sharedMeals ?? 0) + (action === 'meal' ? 1 : 0);
      const homeTasks = (person.homeTasks ?? 0) + (action === 'homeTask' ? 1 : 0);
      const gardenCare = (person.gardenCare ?? 0) + (action === 'garden' ? 1 : 0);
      const memories = (person.memories ?? 0) + (action === 'memory' ? 1 : 0);
      const listeningMoments = (person.listeningMoments ?? 0) + (action === 'listen' ? 1 : 0);
      const stage = married ? 'Casados' : engaged ? 'Noivos' : dating ? 'Namorando' : nextPoints >= 20 ? 'Amigos próximos' : 'Conhecidos';
      return { ...current, [selectedPerson]: { ...person, points: nextPoints, stage, dating, engaged, married, affection, notes, outings, homeVisits, celebrations, plans, sharedMeals, homeTasks, gardenCare, memories, listeningMoments } };
    });
    const messages: Record<string, string> = {
      talk: 'A conversa ajudou vocês a se conhecerem melhor.',
      gift: 'O presente foi recebido com alegria. ' + personDetails.favorite + ' é uma das coisas favoritas de ' + selectedPerson + '!',
      date: 'O passeio para ' + personDetails.activity + ' virou uma boa lembrança compartilhada.',
      compliment: 'Um elogio gentil e respeitoso deixou o encontro mais alegre.',
      letter: 'Seu bilhete foi guardado como uma lembrança especial.',
      support: 'Você ouviu com atenção e ofereceu apoio. Confiança também se constrói nos dias difíceis.',
      dating: 'Vocês conversaram com sinceridade e decidiram começar a namorar.',
      engage: 'Vocês conversaram sobre o futuro e decidiram ficar noivos.',
      wedding: 'A vila celebrou com vocês. Agora são casados no Mundo Sereno!',
      home: 'Vocês passaram um tempo cuidando do lar e deixando a casa mais acolhedora.',
      celebrate: 'Vocês comemoraram uma data especial e guardaram mais uma lembrança feliz.',
      plan: 'Vocês conversaram sobre sonhos e combinaram um novo plano para o futuro.',
      meal: 'Vocês prepararam uma refeição juntos e dividiram uma conversa tranquila.',
      homeTask: 'Vocês organizaram um cantinho da casa e dividiram as tarefas com parceria.',
      garden: 'Vocês cuidaram das plantas do lar e deixaram o jardim mais bonito.',
      memory: 'Vocês registraram uma lembrança especial no álbum da jornada.',
      listen: 'Você reservou um tempo para ouvir com atenção os sonhos e sentimentos de ' + selectedPerson + '.'
    };
    setMessage(messages[action]);
  }
  function advanceCrop() {
    if (farmStage === 'empty') { setFarmStage('planted'); setMessage('Você preparou a terra e plantou sementes.'); }
    else if (farmStage === 'planted') { setFarmStage('watered'); setMessage('Plantação regada. Cuide dela com calma!'); }
    else if (farmStage === 'watered') { setFarmStage('ready'); setMessage('A plantação amadureceu e está pronta para colher!'); }
    else { setFarmStage('empty'); setFruitCount(value => value + 2); setMessage('Colheita feita! Você recebeu duas frutas.'); }
  }
  function careForAnimals() { setAnimalCare(value => Math.min(10, value + 1)); setMessage('Você alimentou e cuidou dos animais.'); }
  function collectFarmProducts() {
    if (animalCare < 1) { setMessage('Cuide dos animais primeiro para recolher os produtos.'); return; }
    setMilk(value => value + 1); setEggs(value => value + 2); setMessage('Você recolheu 1 leite e 2 ovos da fazenda.');
  }

  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        if (data.region === 'caverna' || data.region === 'vila') { region.current = data.region; setRegionLabel(data.region === 'caverna' ? 'Caverna Cristalina' : 'Vila Serena'); }
        if (typeof data.x === 'number') player.current.x = Math.max(TILE, Math.min((MAP_W - 2) * TILE, data.x));
        if (typeof data.y === 'number') player.current.y = Math.max(TILE, Math.min((MAP_H - 2) * TILE, data.y));
        if (Array.isArray(data.flowers)) { collected.current = new Set(data.flowers.filter((item: string) => !item.startsWith('crystal-'))); setFlowers(collected.current.size); }
        if (Array.isArray(data.crystals)) { crystals.current = new Set(data.crystals); setCrystalCount(crystals.current.size); }
        if (Array.isArray(data.fruits)) { fruitCollected.current = new Set(data.fruits); setFruitCount(fruitCollected.current.size); }
        if (Array.isArray(data.trees)) choppedTrees.current = new Set(data.trees);
        if (Array.isArray(data.rocks)) minedRocks.current = new Set(data.rocks);
        if (typeof data.wood === 'number') setWood(data.wood);
        if (typeof data.stone === 'number') setStone(data.stone);
        if (typeof data.worldElapsed === 'number') worldElapsed.current = Math.max(0, data.worldElapsed);
      }
    } catch { /* O jogo inicia normalmente sem gravação válida. */ }
  }, []);


  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(key)) event.preventDefault();
      keys.current.add(key === ' ' ? 'space' : key);
      if (key === 'e' && !event.repeat) interactPressed.current = true;
    };
    const up = (event: KeyboardEvent) => keys.current.delete(event.key.toLowerCase() === ' ' ? 'space' : event.key.toLowerCase());
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current, ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let frame = 0, last = 0, lastSave = 0, walkTick = 0;

    const drawTile = (x: number, y: number, sx: number, sy: number, type: TileType) => {
      const variation = hash(x, y);
      if (type === 'soil') {
        ctx.fillStyle = variation > 0.5 ? '#a47a52' : '#98704b'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#76543d'; ctx.fillRect(sx + 3, sy + 7, 26, 3); ctx.fillRect(sx + 3, sy + 21, 26, 3);
        ctx.fillStyle = '#c09161';
        if (variation > 0.25) ctx.fillRect(sx + 6, sy + 4, 5, 2);
        if (variation > 0.6) ctx.fillRect(sx + 20, sy + 16, 6, 2);
        ctx.fillStyle = '#6f503a'; ctx.fillRect(sx + 4, sy + 12, 2, 3); ctx.fillRect(sx + 25, sy + 26, 3, 2);
      } else if (type === 'fence') {
        ctx.fillStyle = '#72b365'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#9b704b'; ctx.fillRect(sx + 1, sy + 8, 30, 5); ctx.fillRect(sx + 1, sy + 22, 30, 5);
        ctx.fillStyle = '#d0a06b'; ctx.fillRect(sx + 5, sy + 3, 5, 27); ctx.fillRect(sx + 22, sy + 3, 5, 27);
        ctx.fillStyle = '#e2bd83'; ctx.fillRect(sx + 6, sy + 5, 2, 3); ctx.fillRect(sx + 23, sy + 5, 2, 3);
        ctx.fillStyle = '#76513a'; ctx.fillRect(sx + 2, sy + 12, 28, 2); ctx.fillRect(sx + 2, sy + 26, 28, 2);
      } else if (type === 'plaza') {
        ctx.fillStyle = variation > 0.5 ? '#c9c5a8' : '#c2bea1'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#b1ae94';
        if (variation > 0.35) ctx.fillRect(sx + 5, sy + 7, 5, 2);
        if (variation > 0.65) ctx.fillRect(sx + 20, sy + 22, 4, 3);
        ctx.fillStyle = '#d9d4b8'; ctx.fillRect(sx + 14, sy + 13, 3, 3);
      } else if (type === 'waterfall') {
        ctx.fillStyle = '#4c9fc5'; ctx.fillRect(sx, sy, TILE, TILE);
        const flow = Math.floor(walkTick / 3 + x * 2 + y) % 8;
        ctx.fillStyle = '#83d3e5';
        ctx.fillRect(sx + 4 + flow, sy, 5, TILE);
        ctx.fillRect(sx + 19 - flow / 2, sy + 3, 4, TILE - 5);
        ctx.fillStyle = '#d5f3ed';
        ctx.fillRect(sx + (flow * 3) % 25, sy + (flow * 5) % 27, 3, 4);
        ctx.fillStyle = '#367fa8'; ctx.fillRect(sx, sy + 28, TILE, 4);
      } else if (type === 'bridge') {
        ctx.fillStyle = '#5badd0'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#9a704b'; ctx.fillRect(sx, sy + 3, TILE, 26);
        ctx.fillStyle = '#d2a16a';
        ctx.fillRect(sx + 1, sy + 6, TILE - 2, 4);
        ctx.fillRect(sx + 1, sy + 15, TILE - 2, 4);
        ctx.fillRect(sx + 1, sy + 24, TILE - 2, 3);
        ctx.fillStyle = '#704b37'; ctx.fillRect(sx + 5, sy + 3, 3, 26); ctx.fillRect(sx + 24, sy + 3, 3, 26);
      } else if (type === 'wall') {
        ctx.fillStyle = '#343342'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#514e61'; ctx.fillRect(sx + 3, sy + 4, 12, 5); ctx.fillRect(sx + 19, sy + 20, 9, 6);
        ctx.fillStyle = '#292936'; ctx.fillRect(sx + 2, sy + 29, 28, 3);
      } else if (type === 'cavefloor') {
        ctx.fillStyle = variation > 0.5 ? '#625b70' : '#595368'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#777087';
        if (variation > 0.42) ctx.fillRect(sx + 6, sy + 8, 3, 2);
        if (variation > 0.7) ctx.fillRect(sx + 22, sy + 23, 4, 2);
      } else if (type === 'crystal') {
        ctx.fillStyle = '#625b70'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#a9a4ed'; ctx.fillRect(sx + 12, sy + 7, 8, 19);
        ctx.fillStyle = '#d9d5ff'; ctx.fillRect(sx + 14, sy + 5, 4, 17);
        ctx.fillStyle = '#817bd0'; ctx.fillRect(sx + 8, sy + 19, 5, 9); ctx.fillRect(sx + 20, sy + 17, 5, 11);
        ctx.fillStyle = 'rgba(190,184,255,0.22)'; ctx.fillRect(sx + 3, sy + 3, 26, 26);
      } else if (type === 'water') {
        const ripple = Math.floor(walkTick / 5 + x * 3 + y * 2) % 12;
        ctx.fillStyle = '#438fb9'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#5badd0'; ctx.fillRect(sx + 1, sy + 1, TILE - 2, TILE - 2);
        ctx.fillStyle = '#79c4dc';
        ctx.fillRect(sx + ripple, sy + 7 + (variation > 0.5 ? 8 : 0), 8, 2);
        ctx.fillRect(sx + ((ripple + 13) % 23), sy + 23, 6, 2);
        if (variation > 0.35) { ctx.fillRect(sx + 4, sy + 15, 4, 1); ctx.fillRect(sx + 23, sy + 4, 5, 1); }
        ctx.fillStyle = '#d0eff0';
        if (variation > 0.82) ctx.fillRect(sx + ((ripple + 8) % 26), sy + 17, 3, 2);
        ctx.fillStyle = 'rgba(224,249,239,0.28)';
        ctx.fillRect(sx + ((ripple * 2) % 29), sy + 2, 2, 1);
      } else if (type === 'path') {
        ctx.fillStyle = '#d7bd83'; ctx.fillRect(sx, sy, TILE, TILE); ctx.fillStyle = '#c6a66d';
        if (variation > 0.45) ctx.fillRect(sx + 7, sy + 8, 3, 3);
        if (variation > 0.7) ctx.fillRect(sx + 22, sy + 23, 3, 2);
        ctx.fillStyle = '#ead5a2';
        if (variation > 0.32) ctx.fillRect(sx + 17, sy + 5, 3, 2);
        if (variation > 0.82) ctx.fillRect(sx + 4, sy + 25, 2, 2);
        ctx.fillStyle = '#b89560'; ctx.fillRect(sx, sy + 31, TILE, 1);
      } else {
        ctx.fillStyle = variation > 0.5 ? '#78b96c' : '#72b365'; ctx.fillRect(sx, sy, TILE, TILE);
        ctx.fillStyle = '#9bce78';
        if (variation > 0.4) ctx.fillRect(sx + 5, sy + 7, 3, 3);
        if (variation > 0.68) ctx.fillRect(sx + 22, sy + 19, 2, 3);
        ctx.fillStyle = '#5c9f59';
        if (variation > 0.28) { ctx.fillRect(sx + 2, sy + 26, 2, 3); ctx.fillRect(sx + 27, sy + 5, 2, 3); }
        ctx.fillStyle = '#b1d985';
        if (variation > 0.76) { ctx.fillRect(sx + 15, sy + 4, 2, 2); ctx.fillRect(sx + 8, sy + 23, 2, 2); }
        if (type === 'grass') {
          // Pequenos tufos e manchas de luz variam por coordenada, sem piscar.
          const tuftX = 4 + Math.floor(variation * 19);
          const tuftY = 5 + Math.floor(hash(y, x) * 20);
          ctx.fillStyle = '#4e9655';
          if (variation > 0.18) { ctx.fillRect(sx + tuftX, sy + tuftY, 2, 4); ctx.fillRect(sx + tuftX + 3, sy + tuftY - 2, 2, 5); }
          ctx.fillStyle = '#a9d77b';
          if (variation > 0.52) ctx.fillRect(sx + ((tuftX + 13) % 27), sy + ((tuftY + 9) % 26), 2, 2);
          if (variation > 0.9) {
            ctx.fillStyle = '#e7d18a'; ctx.fillRect(sx + 23, sy + 11, 2, 2);
            ctx.fillStyle = '#f0e4bd'; ctx.fillRect(sx + 24, sy + 10, 1, 1);
          }
          // Identidade visual das regiões: detalhes estáticos e leves no chão.
          const inForest = x > 26 && x < 48 && y > 8 && y < 49;
          const nearLake = x > 47 && x < 67 && y > 12 && y < 31;
          const orchard = x >= 44 && x <= 52 && y >= 44 && y <= 50;
          const meadow = x >= 73 && x <= 80 && y >= 39 && y <= 46;
          if (inForest && variation > 0.38) {
            ctx.fillStyle = '#477f50';
            ctx.fillRect(sx + 5 + Math.floor(variation * 9), sy + 22, 5, 2);
            ctx.fillStyle = '#8bbd78';
            if (variation > 0.72) ctx.fillRect(sx + 20, sy + 7, 3, 2);
            if (variation > 0.91) {
              ctx.fillStyle = '#b77d91'; ctx.fillRect(sx + 8, sy + 25, 3, 3);
              ctx.fillStyle = '#e4b4c0'; ctx.fillRect(sx + 9, sy + 24, 1, 1);
            }
          }
          if (nearLake && variation > 0.56) {
            ctx.fillStyle = '#6aab70';
            ctx.fillRect(sx + 4, sy + 26, 2, 5);
            ctx.fillRect(sx + 7, sy + 24, 2, 7);
            ctx.fillStyle = '#b8d8a0';
            if (variation > 0.84) ctx.fillRect(sx + 8, sy + 23, 2, 2);
          }
          if ((orchard || meadow) && variation > 0.62) {
            ctx.fillStyle = '#a5cc76';
            ctx.fillRect(sx + 5, sy + 6, 3, 2);
            ctx.fillStyle = '#e8d58b';
            if (variation > 0.88) ctx.fillRect(sx + 23, sy + 19, 2, 2);
          }
        }
        if (type === 'flower') {
          const petal = ['#f3a5a7', '#f7d56c', '#d4b4e9'][Math.floor(variation * 3)];
          ctx.fillStyle = '#347447'; ctx.fillRect(sx + 15, sy + 16, 3, 11);
          ctx.fillRect(sx + 12, sy + 22, 4, 2); ctx.fillRect(sx + 17, sy + 19, 4, 2);
          ctx.fillStyle = '#65a85d'; ctx.fillRect(sx + 13, sy + 18, 3, 3);
          ctx.fillStyle = '#397d4a'; ctx.fillRect(sx + 9, sy + 25, 14, 2);
          // Pétalas em cruz, com luz no topo e miolo dourado.
          ctx.fillStyle = petal;
          ctx.fillRect(sx + 13, sy + 8, 5, 5); ctx.fillRect(sx + 18, sy + 12, 5, 5);
          ctx.fillRect(sx + 13, sy + 17, 5, 4); ctx.fillRect(sx + 8, sy + 12, 5, 5);
          ctx.fillStyle = 'rgba(255,255,255,0.48)'; ctx.fillRect(sx + 14, sy + 9, 3, 2); ctx.fillRect(sx + 9, sy + 13, 2, 2);
          ctx.fillStyle = '#f6d36b'; ctx.fillRect(sx + 14, sy + 12, 5, 5);
          ctx.fillStyle = '#fff0ad'; ctx.fillRect(sx + 15, sy + 13, 2, 2);
        }
        if (type === 'fruit') {
          ctx.fillStyle = '#80543d'; ctx.fillRect(sx + 15, sy + 7, 3, 8);
          ctx.fillStyle = '#4f8b55'; ctx.fillRect(sx + 17, sy + 7, 7, 3);
          ctx.fillStyle = '#d96d58'; ctx.fillRect(sx + 10, sy + 13, 12, 12);
          ctx.fillStyle = '#f4b17e'; ctx.fillRect(sx + 12, sy + 15, 3, 3);
        }
        if (type === 'rock') {
          ctx.fillStyle = 'rgba(43,61,59,0.2)'; ctx.fillRect(sx + 5, sy + 26, 23, 4);
          ctx.fillStyle = '#647b80'; ctx.fillRect(sx + 6, sy + 17, 21, 10);
          ctx.fillStyle = '#879da0'; ctx.fillRect(sx + 8, sy + 12, 17, 13);
          ctx.fillStyle = '#aebfba'; ctx.fillRect(sx + 11, sy + 10, 10, 8);
          ctx.fillStyle = '#d5e0d4'; ctx.fillRect(sx + 13, sy + 11, 5, 3);
          ctx.fillStyle = '#71898b'; ctx.fillRect(sx + 8, sy + 22, 5, 3); ctx.fillRect(sx + 20, sy + 19, 5, 4);
        }
        if (type === 'tree') {
          // Copa em camadas, com contorno, sombras e pequenos brilhos de pixel.
          ctx.fillStyle = 'rgba(38,75,43,0.22)'; ctx.fillRect(sx + 3, sy + 25, 27, 6);
          ctx.fillStyle = '#704631'; ctx.fillRect(sx + 13, sy + 17, 8, 15);
          ctx.fillStyle = '#4b8b4c'; ctx.fillRect(sx + 3, sy + 9, 26, 17); ctx.fillRect(sx + 7, sy + 4, 19, 19);
          ctx.fillStyle = '#286b43'; ctx.fillRect(sx + 5, sy + 12, 22, 13); ctx.fillRect(sx + 10, sy + 3, 14, 18);
          ctx.fillStyle = '#5aa45d'; ctx.fillRect(sx + 6, sy + 9, 7, 7); ctx.fillRect(sx + 17, sy + 6, 7, 7); ctx.fillRect(sx + 15, sy + 17, 8, 6);
          ctx.fillStyle = '#8bc66b'; ctx.fillRect(sx + 9, sy + 7, 4, 3); ctx.fillRect(sx + 19, sy + 10, 3, 3);
          ctx.fillStyle = '#b5dc83'; ctx.fillRect(sx + 10, sy + 8, 2, 2);
          ctx.fillStyle = '#347447'; ctx.fillRect(sx + 4, sy + 20, 5, 3); ctx.fillRect(sx + 23, sy + 19, 4, 3);
        }
      }
    };

    const drawPerson = (x: number, y: number, color: string, direction: Direction, moving: boolean, variant = 0) => {
      const sx = x - camera.current.x, sy = y - camera.current.y;
      const hairColors = ['#684632', '#302b35', '#a85f3e', '#d5a34e', '#51413a', '#8a5546', '#49372f', '#c0a078', '#333d48', '#79533b', '#283b58'];
      const skinTones = ['#f3cda5', '#d99f7b', '#e8b991', '#c98968', '#f0c49b'];
      const hairColor = hairColors[variant % hairColors.length];
      const skinColor = skinTones[variant % skinTones.length];
      const accentColor = ['#e7c36d', '#8cc4d2', '#d78e9e', '#a6c77b', '#b6a0df'][variant % 5];
      const step = moving && Math.floor(walkTick / 7) % 2 ? 2 : 0;
      // Sprite em camadas: contorno escuro, roupa com textura e acessórios.
      ctx.fillStyle = 'rgba(35,55,42,0.3)'; ctx.fillRect(sx + 3, sy + 28, 26, 5);
      ctx.fillStyle = '#342c2b'; ctx.fillRect(sx + 6, sy + 3, 20, 18);
      ctx.fillStyle = hairColor; ctx.fillRect(sx + 8, sy + 2, 16, 7);
      ctx.fillStyle = '#8b5a3e'; ctx.fillRect(sx + 9, sy + 4, 5, 3);
      ctx.fillStyle = skinColor; ctx.fillRect(sx + 9, sy + 8, 14, 11);
      ctx.fillStyle = '#d99f7b'; ctx.fillRect(sx + 7, sy + 12, 2, 4); ctx.fillRect(sx + 23, sy + 12, 2, 4);
      // Franja e brilho do cabelo variam com a direção do personagem.
      ctx.fillStyle = hairColor;
      if (direction === 'up') {
        ctx.fillRect(sx + 8, sy + 5, 16, 8);
        ctx.fillStyle = '#a8754d'; ctx.fillRect(sx + 10, sy + 6, 5, 3);
      } else {
        ctx.fillRect(sx + 9, sy + 6, 14, 4);
        ctx.fillStyle = '#b17b51'; ctx.fillRect(sx + 11, sy + 6, 5, 2);
      }
      if (direction === 'down') {
        ctx.fillStyle = '#fff3dd'; ctx.fillRect(sx + 10, sy + 10, 4, 3); ctx.fillRect(sx + 18, sy + 10, 4, 3);
        ctx.fillStyle = '#4b3b35'; ctx.fillRect(sx + 12, sy + 11, 2, 3); ctx.fillRect(sx + 19, sy + 11, 2, 3);
        ctx.fillStyle = '#d77f78'; ctx.fillRect(sx + 14, sy + 16, 4, 1);
      } else if (direction === 'left') {
        ctx.fillStyle = '#fff3dd'; ctx.fillRect(sx + 9, sy + 11, 5, 3);
        ctx.fillStyle = '#4b3b35'; ctx.fillRect(sx + 10, sy + 12, 2, 2);
      } else if (direction === 'right') {
        ctx.fillStyle = '#fff3dd'; ctx.fillRect(sx + 18, sy + 11, 5, 3);
        ctx.fillStyle = '#4b3b35'; ctx.fillRect(sx + 21, sy + 12, 2, 2);
      }
      // Acessórios identificam cada morador sem alterar sua paleta de roupa.
      if (variant % 4 === 0) {
        ctx.fillStyle = '#704a35'; ctx.fillRect(sx + 7, sy + 3, 18, 4);
        ctx.fillStyle = accentColor; ctx.fillRect(sx + 12, sy + 2, 8, 3);
      } else if (variant % 4 === 1) {
        ctx.fillStyle = accentColor; ctx.fillRect(sx + 21, sy + 8, 4, 4);
      } else if (variant % 4 === 2) {
        ctx.fillStyle = '#e6b9c4'; ctx.fillRect(sx + 7, sy + 5, 4, 4);
        ctx.fillRect(sx + 21, sy + 5, 4, 4);
      } else {
        ctx.fillStyle = accentColor; ctx.fillRect(sx + 13, sy + 17, 5, 3);
      }
      // Mochila lateral e roupa com gola, faixa e pequenos pontos de luz.
      ctx.fillStyle = '#4e654d'; ctx.fillRect(sx + (direction === 'left' ? 22 : 4), sy + 19, 5, 9);
      ctx.fillStyle = '#d6b477'; ctx.fillRect(sx + 5, sy + 18, 22, 12);
      ctx.fillStyle = color; ctx.fillRect(sx + 7, sy + 18, 18, 10);
      ctx.fillStyle = 'rgba(255,255,255,0.32)'; ctx.fillRect(sx + 9, sy + 19, 4, 7);
      ctx.fillStyle = '#f0d39a'; ctx.fillRect(sx + 14, sy + 18, 4, 3);
      ctx.fillStyle = '#6e5545'; ctx.fillRect(sx + 15, sy + 22, 2, 4);
      // Pernas alternam durante a caminhada; botas têm uma faixa clara.
      ctx.fillStyle = '#394c70';
      ctx.fillRect(sx + 8, sy + 28, 6, 5 + step); ctx.fillRect(sx + 19, sy + 28, 6, 5 - step);
      ctx.fillStyle = '#e9c99b';
      ctx.fillRect(sx + 7, sy + 27 + step, 7, 2); ctx.fillRect(sx + 19, sy + 27 - step, 7, 2);
    };

    const blocked = (px: number, py: number) => {
      const samples = [[px - 8, py + 5], [px + 8, py + 5], [px - 8, py + 25], [px + 8, py + 25]];
      return samples.some(([x, y]) => {
        const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE), type = tileAt(tx, ty, region.current), k = keyOf(tx, ty);
        return type === 'water' || type === 'waterfall' || type === 'wall' || type === 'fence' || (type === 'tree' && !choppedTrees.current.has(k)) || ((tx >= 29 && tx <= 30 && ty === 41) || (tx >= 31 && tx <= 32 && ty === 44)) || (type === 'rock' && !minedRocks.current.has(k)) || isHouseTile(tx, ty);
      });
    };

    const findNpcPath = (startX: number, startY: number, endX: number, endY: number) => {
      const start = { x: Math.floor(startX / TILE), y: Math.floor(startY / TILE) };
      const goal = { x: endX, y: endY };
      const queue = [start];
      const previous = new Map<string, string | null>([[keyOf(start.x, start.y), null]]);
      const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]];
      for (let head = 0; head < queue.length; head++) {
        const current = queue[head], currentKey = keyOf(current.x, current.y);
        if (current.x === goal.x && current.y === goal.y) break;
        for (const [dx, dy] of directions) {
          const x = current.x + dx, y = current.y + dy, key = keyOf(x, y);
          if (previous.has(key) || !['grass', 'path', 'plaza'].includes(tileAt(x, y, 'vila'))) continue;
          if (blocked(x * TILE, y * TILE)) continue;
          previous.set(key, currentKey);
          queue.push({ x, y });
        }
      }
      const goalKey = keyOf(goal.x, goal.y);
      if (!previous.has(goalKey)) return [];
      const path: { x: number; y: number }[] = [];
      let cursor: string | null = goalKey;
      while (cursor && cursor !== keyOf(start.x, start.y)) {
        const [x, y] = cursor.split(',').map(Number);
        path.unshift({ x: x * TILE, y: y * TILE });
        cursor = previous.get(cursor) ?? null;
      }
      return path;
    };

    const interact = () => {
      const p = player.current;
      const fx = p.x + 8 + (p.direction === 'left' ? -22 : p.direction === 'right' ? 22 : 0);
      const fy = p.y + 16 + (p.direction === 'up' ? -20 : p.direction === 'down' ? 20 : 0);
      const tx = Math.floor(fx / TILE), ty = Math.floor(fy / TILE), k = keyOf(tx, ty), type = tileAt(tx, ty, region.current);
      if (region.current === 'vila' && Math.hypot(tx - 44, ty - 11) < 3) {
        region.current = 'caverna'; p.x = 4 * TILE; p.y = 8 * TILE; p.direction = 'down';
        camera.current = { x: 0, y: 0 }; setRegionLabel('Caverna Cristalina'); setMessage('Você entrou na Caverna Cristalina. Explore com cuidado e procure cristais!'); return;
      }
      if (region.current === 'caverna' && tx >= 3 && tx <= 5 && ty >= 4 && ty <= 7) {
        region.current = 'vila'; p.x = 44 * TILE; p.y = 14 * TILE; p.direction = 'down';
        camera.current = { x: 0, y: 0 }; setRegionLabel('Vila Serena'); setMessage('Você voltou para a Vila Serena.'); return;
      }
      if (type === 'crystal' && !crystals.current.has(k)) {
        crystals.current.add(k); setCrystalCount(crystals.current.size); setStone(v => v + 1); setMessage('Você encontrou um cristal raro!'); return;
      }
      if (type === 'tree' && !choppedTrees.current.has(k)) { choppedTrees.current.add(k); setWood(v => v + 3); setMessage('Você coletou 3 madeiras!'); return; }
      if (type === 'rock' && !minedRocks.current.has((region.current === 'caverna' ? 'cave-' : '') + k)) { minedRocks.current.add((region.current === 'caverna' ? 'cave-' : '') + k); setStone(v => v + 2); setMessage('Você encontrou 2 pedras!'); return; }
      if (type === 'fruit' && !fruitCollected.current.has(k)) { fruitCollected.current.add(k); setFruitCount(fruitCollected.current.size); setMessage('Você colheu uma fruta fresquinha no Pomar dos Encontros!'); return; }
      if (type === 'flower' && !collected.current.has(k)) { collected.current.add(k); setFlowers(collected.current.size); setMessage('Uma flor bonita para sua coleção!'); return; }
      if (region.current === 'caverna') { setMessage('A caverna é silenciosa. Procure os cristais brilhantes!'); return; }
      const nearbyPersonIndex = npcPositions.current.findIndex(n => Math.hypot((n.x + 8) - p.x, (n.y + 16) - p.y) < 58);
      const person = nearbyPersonIndex >= 0 ? people[nearbyPersonIndex] : undefined;
      if (person) { setMessage(person.name + ': “' + person.words + '”'); return; }
      if (region.current === 'vila' && p.direction === 'up' && tx === 20 && ty === 37) {
        const selectedRelationship = relationships[selectedPerson];
        if (!selectedRelationship?.married) {
          setMessage('Esta é a casa compartilhada. Ela será aberta quando vocês celebrarem o casamento no painel Relacionamentos.');
          return;
        }
        setHomeInterior(true);
        setPaused(true);
        setMessage('Bem-vindo ao lar! Escolha um cômodo e personalize o espaço com calma.');
        return;
      }
      const house = houses.find(h => Math.hypot((h.x + h.w / 2) * TILE - p.x, (h.y + h.h) * TILE - p.y) < 75);
      if (house) { setMessage('Uma casinha aconchegante. Talvez alguém esteja em casa!'); return; }
      setMessage('Não há nada por aqui. Continue explorando!');
    };

    const draw = (time: number) => {
      const dt = Math.min((time - (last || time)) / 16.67, 2); last = time;
      const elapsedSinceFrame = worldLastTick.current ? Math.max(0, Math.min(1000, time - worldLastTick.current)) : 0;
      worldLastTick.current = time;
      if (!paused) worldElapsed.current += elapsedSinceFrame;
      const dayLength = 360000;
      const currentDay = Math.floor(worldElapsed.current / dayLength) + 1;
      const phaseIndex = Math.floor((worldElapsed.current % dayLength) / (dayLength / 4));
      const periods = ['Manhã', 'Tarde', 'Entardecer', 'Noite'];
      const currentPeriod = periods[phaseIndex] ?? 'Manhã';
      const currentWeather = WEATHER_BY_DAY[(currentDay - 1) % WEATHER_BY_DAY.length];
      const uiKey = currentDay + '-' + currentPeriod + '-' + currentWeather;
      if (uiKey !== worldUiKey.current) {
        worldUiKey.current = uiKey;
        setWorldDay(currentDay);
        setWorldPeriod(currentPeriod);
        setWorldWeather(currentWeather);
      }
      const p = player.current;
      const up = keys.current.has('arrowup') || keys.current.has('w'), down = keys.current.has('arrowdown') || keys.current.has('s');
      const left = keys.current.has('arrowleft') || keys.current.has('a'), right = keys.current.has('arrowright') || keys.current.has('d');
      if (!paused) {
        let dx = Number(right) - Number(left), dy = Number(down) - Number(up);
        if (dx || dy) tapTarget.current = null;
        if (!dx && !dy && tapTarget.current) {
          const target = tapTarget.current;
          const deltaX = target.x - p.x, deltaY = target.y - p.y;
          const distance = Math.hypot(deltaX, deltaY);
          if (distance < 7) tapTarget.current = null;
          else {
            dx = deltaX / distance;
            dy = deltaY / distance;
            if (Math.abs(dx) > Math.abs(dy)) dy = 0; else dx = 0;
          }
        }
        if (dx && dy) { dx *= 0.707; dy *= 0.707; }
        p.moving = Boolean(dx || dy);
        if (dx || dy) {
          if (Math.abs(dx) > Math.abs(dy)) p.direction = dx > 0 ? 'right' : 'left'; else p.direction = dy > 0 ? 'down' : 'up';
          const speed = 2.5 * dt;
          let moved = false;
          if (!blocked(p.x + dx * speed, p.y)) { p.x += dx * speed; moved = true; }
          if (!blocked(p.x, p.y + dy * speed)) { p.y += dy * speed; moved = true; }
          if (!moved && tapTarget.current) tapTarget.current = null;
          walkTick += dt;
        }
        p.x = Math.max(TILE, Math.min((MAP_W - 2) * TILE, p.x)); p.y = Math.max(TILE, Math.min((MAP_H - 2) * TILE, p.y));
        // Cada morador segue um pequeno roteiro entre pontos de interesse da vila.
        const routines = [
          [{ x: 8, y: 40 }, { x: 8, y: 36 }, { x: 16, y: 35 }, { x: 16, y: 29 }],
          [{ x: 30, y: 42 }, { x: 30, y: 36 }, { x: 25, y: 34 }],
          [{ x: 56, y: 27 }, { x: 55, y: 22 }, { x: 55, y: 20 }],
          [{ x: 76, y: 12 }, { x: 70, y: 20 }, { x: 70, y: 42 }, { x: 68, y: 43 }],
        ];
        for (let i = 6; i < npcPositions.current.length; i++) {
          const npc = npcPositions.current[i];
          if (time < npc.pauseUntil) continue;
          if (npc.routeIndex >= npc.route.length) {
            const stops = routines[i - 6];
            let path: { x: number; y: number }[] = [];
            for (let attempt = 0; attempt < stops.length; attempt++) {
              const stop = stops[npc.stopIndex % stops.length];
              npc.stopIndex = (npc.stopIndex + 1) % stops.length;
              path = findNpcPath(npc.x, npc.y, stop.x, stop.y);
              if (path.length) break;
            }
            npc.route = path;
            npc.routeIndex = 0;
            if (!path.length) { npc.pauseUntil = time + 2400; continue; }
          }
          const next = npc.route[npc.routeIndex];
          const ndx = next.x - npc.x, ndy = next.y - npc.y;
          const distance = Math.hypot(ndx, ndy);
          if (distance <= 1) {
            npc.x = next.x; npc.y = next.y; npc.routeIndex++;
            if (npc.routeIndex >= npc.route.length) npc.pauseUntil = time + 2600;
          } else {
            npc.direction = Math.abs(ndx) > Math.abs(ndy) ? (ndx > 0 ? 'right' : 'left') : (ndy > 0 ? 'down' : 'up');
            const step = Math.min(distance, 0.55 * dt);
            const nx = npc.x + ndx / distance * step, ny = npc.y + ndy / distance * step;
            if (!blocked(nx, ny)) { npc.x = nx; npc.y = ny; }
            else { npc.route = []; npc.routeIndex = 0; npc.pauseUntil = time + 1800; }
          }
        }
        if (interactPressed.current) { interactPressed.current = false; interact(); }
        const regionWidth = region.current === 'caverna' ? 34 * TILE : MAP_W * TILE;
        const regionHeight = region.current === 'caverna' ? 24 * TILE : MAP_H * TILE;
        camera.current.x += (Math.max(0, Math.min(Math.max(0, regionWidth - WIDTH), p.x - WIDTH / 2)) - camera.current.x) * 0.16;
        camera.current.y += (Math.max(0, Math.min(Math.max(0, regionHeight - HEIGHT), p.y - HEIGHT / 2)) - camera.current.y) * 0.16;
        if (time - lastSave > 2500) {
          lastSave = time;
          try { localStorage.setItem(SAVE_KEY, JSON.stringify({ x: p.x, y: p.y, flowers: [...collected.current], crystals: [...crystals.current], fruits: [...fruitCollected.current], trees: [...choppedTrees.current], rocks: [...minedRocks.current], wood, stone, region: region.current, worldElapsed: worldElapsed.current })); } catch { /* armazenamento opcional */ }
        }
      }

      ctx.fillStyle = '#72b365'; ctx.fillRect(0, 0, WIDTH, HEIGHT);
      const startX = Math.floor(camera.current.x / TILE), endX = Math.ceil((camera.current.x + WIDTH) / TILE);
      const startY = Math.floor(camera.current.y / TILE), endY = Math.ceil((camera.current.y + HEIGHT) / TILE);
      for (let ty = startY; ty <= endY; ty++) for (let tx = startX; tx <= endX; tx++) {
        const type = tileAt(tx, ty, region.current), k = keyOf(tx, ty), sx = tx * TILE - camera.current.x, sy = ty * TILE - camera.current.y;
        const removed = (type === 'tree' && choppedTrees.current.has(k)) || (type === 'rock' && minedRocks.current.has((region.current === 'caverna' ? 'cave-' : '') + k)) || (type === 'flower' && collected.current.has(k)) || (type === 'fruit' && fruitCollected.current.has(k)) || (type === 'crystal' && crystals.current.has(k)) || (type === 'fruit' && fruitCollected.current.has(k));
        drawTile(tx, ty, sx, sy, removed ? 'grass' : type);
      }

      if (region.current === 'vila') {
        const farmX = 3 * TILE - camera.current.x, farmY = 42 * TILE - camera.current.y;
        ctx.fillStyle = '#f3e4b8'; ctx.fillRect(farmX - 2, farmY - 18, 112, 13);
        ctx.fillStyle = '#6b7950'; ctx.font = '7px sans-serif'; ctx.fillText('HORTA SERENA', farmX + 2, farmY - 8);
        const penX = 10 * TILE - camera.current.x, penY = 42 * TILE - camera.current.y;
        ctx.fillStyle = '#f3e4b8'; ctx.fillRect(penX - 2, penY - 18, 116, 13);
        ctx.fillStyle = '#6b7950'; ctx.fillText('FAZENDA DOS AMIGOS', penX + 2, penY - 8);
        const animals = [[12, 44, '#eee5d2'], [14, 46, '#eee5d2'], [12, 47, '#f0d36b']] as [number, number, string][];
        for (const [ax, ay, color] of animals) {
          const px = ax * TILE - camera.current.x, py = ay * TILE - camera.current.y;
          const chicken = ay === 47;
          // Sombra e corpo arredondado em blocos de pixel.
          ctx.fillStyle = 'rgba(45,65,48,0.2)'; ctx.fillRect(px + 5, py + 25, 23, 4);
          ctx.fillStyle = color; ctx.fillRect(px + 7, py + 10, chicken ? 17 : 21, 14);
          ctx.fillRect(px + 10, py + 7, chicken ? 12 : 16, 17);
          if (!chicken) {
            ctx.fillStyle = '#d4c9b5'; ctx.fillRect(px + 9, py + 8, 5, 5); ctx.fillRect(px + 19, py + 8, 5, 5);
            ctx.fillStyle = '#8d7765'; ctx.fillRect(px + 13, py + 12, 4, 4);
            ctx.fillStyle = '#59443b'; ctx.fillRect(px + 9, py + 22, 4, 7); ctx.fillRect(px + 22, py + 22, 4, 7);
            ctx.fillStyle = '#f5ead8'; ctx.fillRect(px + 15, py + 15, 4, 3);
            ctx.fillStyle = '#33312d'; ctx.fillRect(px + 22, py + 14, 2, 2);
          } else {
            ctx.fillStyle = '#f5d45e'; ctx.fillRect(px + 18, py + 13, 7, 4);
            ctx.fillStyle = '#c85d4e'; ctx.fillRect(px + 12, py + 6, 7, 4);
            ctx.fillStyle = '#e5a34d'; ctx.fillRect(px + 22, py + 17, 5, 3);
            ctx.fillStyle = '#59443b'; ctx.fillRect(px + 11, py + 23, 3, 5); ctx.fillRect(px + 20, py + 23, 3, 5);
            ctx.fillStyle = '#33312d'; ctx.fillRect(px + 19, py + 12, 2, 2);
          }
        }
        const squareX = 26 * TILE - camera.current.x, squareY = 40 * TILE - camera.current.y;
        ctx.fillStyle = '#f0e5c4'; ctx.fillRect(squareX + 10, squareY - 18, 142, 13);
        ctx.fillStyle = '#687b56'; ctx.font = '8px sans-serif'; ctx.fillText('PRACA DO DESCANSO', squareX + 16, squareY - 8);
        // Dois bancos de madeira com encosto, voltados para o centro da praça.
        for (const [bx, by] of [[29, 41], [31, 44]] as [number, number][]) {
          const px = bx * TILE - camera.current.x, py = by * TILE - camera.current.y;
          ctx.fillStyle = '#765039'; ctx.fillRect(px + 4, py + 8, 24, 5);
          ctx.fillStyle = '#bd8a58'; ctx.fillRect(px + 4, py + 3, 24, 5);
          ctx.fillStyle = '#65452f'; ctx.fillRect(px + 7, py + 13, 3, 8); ctx.fillRect(px + 22, py + 13, 3, 8);
        }
        // Canteiro central com pequenas flores decorativas.
        const gardenPulse = Math.sin(walkTick / 12) * 1.5;
        ctx.fillStyle = '#8aaf70'; ctx.fillRect(squareX + 76, squareY + 48, 34, 22);
        for (const [fx, fy, color] of [[82, 53, '#f3a5a7'], [94, 59, '#f7d56c'], [104, 52, '#d4b4e9']] as [number, number, string][]) {
          ctx.fillStyle = '#43864e'; ctx.fillRect(squareX + fx - 76, squareY + fy - 48, 2, 10);
          ctx.fillStyle = color; ctx.fillRect(squareX + fx - 76 + gardenPulse, squareY + fy - 48, 5, 5);
        }
        const dockX = 54 * TILE - camera.current.x, dockY = 25 * TILE - camera.current.y;
        ctx.fillStyle = 'rgba(35,65,75,0.25)'; ctx.fillRect(dockX + 3, dockY + 5, 5 * TILE, 3 * TILE);
        ctx.fillStyle = '#704a34'; ctx.fillRect(dockX, dockY, 5 * TILE, 3 * TILE);
        ctx.fillStyle = '#b77e4d'; ctx.fillRect(dockX + 2, dockY + 2, 5 * TILE - 4, 3 * TILE - 4);
        for (let row = 0; row < 3; row++) {
          const plankY = dockY + row * TILE + 3;
          ctx.fillStyle = '#d5a36a'; ctx.fillRect(dockX + 3, plankY, 5 * TILE - 6, 4);
          ctx.fillStyle = '#986342'; ctx.fillRect(dockX + 3, plankY + 5, 5 * TILE - 6, 2);
          ctx.fillStyle = '#80583d';
          for (let col = 0; col < 5; col++) ctx.fillRect(dockX + col * TILE + 5, dockY + row * TILE + 9, 2, 17);
          ctx.fillStyle = '#f0c58b'; ctx.fillRect(dockX + 7, plankY + 1, 3, 2);
        }
        ctx.fillStyle = '#fff0c9';
        ctx.fillRect(dockX + 22, dockY - 12, 116, 12);
        ctx.fillStyle = '#557b50';
        ctx.font = '8px sans-serif';
        ctx.fillText('MIRANTE DO LAGO', dockX + 26, dockY - 3);
      }
      if (region.current === 'vila') for (let i = 0; i < 4; i++) {
        const bx = (51 + i) * TILE - camera.current.x, by = 29 * TILE - camera.current.y;
        ctx.fillStyle = '#a8794e'; ctx.fillRect(bx, by, TILE, TILE);
        ctx.fillStyle = '#d5aa70'; ctx.fillRect(bx + 2, by + 5, TILE - 4, 5); ctx.fillRect(bx + 2, by + 20, TILE - 4, 5);
      }
      if (region.current === 'vila') {
        const restX = 35 * TILE - camera.current.x, restY = 28 * TILE - camera.current.y;
        ctx.fillStyle = '#80583d';
        ctx.fillRect(restX + 5, restY + 17, 24, 5);
        ctx.fillRect(restX + 7, restY + 22, 3, 8);
        ctx.fillRect(restX + 24, restY + 22, 3, 8);
        ctx.fillStyle = '#c39462';
        ctx.fillRect(restX + 4, restY + 12, 26, 6);
        ctx.fillStyle = '#f3e4b8';
        ctx.fillRect(restX - 4, restY - 7, 104, 12);
        ctx.fillStyle = '#6b7950';
        ctx.font = '7px sans-serif';
        ctx.fillText('CANTINHO DAS HISTÓRIAS', restX, restY + 1);
      }
      if (region.current === 'vila') for (const h of houses) {
        const x = h.x * TILE - camera.current.x, y = h.y * TILE - camera.current.y;
        const houseW = h.w * TILE, houseH = h.h * TILE;
        // Paredes com sombra lateral, rodapé e detalhes de madeira.
        ctx.fillStyle = 'rgba(35,55,42,0.22)'; ctx.fillRect(x + 2, y + houseH - 1, houseW + 3, 7);
        ctx.fillStyle = '#b78b61'; ctx.fillRect(x + 3, y + 17, houseW - 6, houseH - 15);
        ctx.fillStyle = '#f0dfb8'; ctx.fillRect(x + 6, y + 19, houseW - 12, houseH - 20);
        ctx.fillStyle = '#d3b98e'; ctx.fillRect(x + 6, y + houseH - 9, houseW - 12, 4);
        // Telhado em duas camadas com beiral e textura de telhas.
        ctx.fillStyle = '#684735'; ctx.fillRect(x - 2, y + 8, houseW + 4, 19);
        ctx.fillStyle = h.roof; ctx.fillRect(x, y + 4, houseW, 18);
        ctx.fillStyle = 'rgba(255,235,190,0.28)'; ctx.fillRect(x + 3, y + 6, houseW - 6, 3);
        ctx.fillStyle = 'rgba(75,48,40,0.24)';
        for (let row = 0; row < 2; row++) for (let col = 0; col < h.w; col++) ctx.fillRect(x + col * TILE + (row % 2) * 7 + 5, y + 12 + row * 7, 12, 2);
        ctx.fillStyle = '#f4d99e'; ctx.fillRect(x + 8, y + 21, houseW - 16, 3);
        // Porta, maçaneta e janelas com moldura e reflexo.
        const doorX = x + houseW / 2 - 7, doorY = y + houseH - 26;
        ctx.fillStyle = '#5c3e31'; ctx.fillRect(doorX - 2, doorY - 2, 18, 28);
        ctx.fillStyle = '#986447'; ctx.fillRect(doorX, doorY, 14, 26);
        ctx.fillStyle = '#d5a36c'; ctx.fillRect(doorX + 2, doorY + 2, 2, 22);
        ctx.fillStyle = '#f4d27b'; ctx.fillRect(doorX + 10, doorY + 13, 2, 2);
        for (const wx of [x + 12, x + houseW - 24]) {
          ctx.fillStyle = '#75513e'; ctx.fillRect(wx - 2, y + 34, 16, 15);
          ctx.fillStyle = '#83c6d4'; ctx.fillRect(wx, y + 36, 12, 11);
          ctx.fillStyle = '#d8f2e9'; ctx.fillRect(wx + 2, y + 37, 4, 3);
          ctx.fillStyle = '#75513e'; ctx.fillRect(wx + 5, y + 35, 2, 13); ctx.fillRect(wx - 1, y + 41, 14, 2);
        }
        ctx.fillStyle = '#fff0c9'; ctx.fillRect(x + 4, y + houseH - 5, houseW - 8, 4);
        // Pequena chaminé de tijolos e fumaça suave para dar vida às casas.
        ctx.fillStyle = '#704b3c'; ctx.fillRect(x + houseW - 19, y - 3, 11, 12);
        ctx.fillStyle = '#bd8065'; ctx.fillRect(x + houseW - 17, y - 1, 7, 8);
        ctx.fillStyle = '#e8d7bd'; ctx.fillRect(x + houseW - 20, y - 4, 13, 3);
        const smoke = Math.floor(walkTick / 8) % 5;
        ctx.fillStyle = 'rgba(238,235,218,0.58)';
        ctx.fillRect(x + houseW - 16 + (smoke % 2) * 2, y - 10 - smoke, 3, 3);
        ctx.fillRect(x + houseW - 12 - (smoke % 2), y - 17 - smoke, 2, 2);
        // Jardineiras sob as janelas, com folhas e flores discretas.
        for (const wx of [x + 12, x + houseW - 24]) {
          ctx.fillStyle = '#79513b'; ctx.fillRect(wx - 1, y + 49, 14, 4);
          ctx.fillStyle = '#4d8750'; ctx.fillRect(wx + 1, y + 45, 3, 5); ctx.fillRect(wx + 7, y + 44, 3, 6);
          ctx.fillStyle = '#e8a5a8'; ctx.fillRect(wx + 2, y + 43, 3, 3);
          ctx.fillStyle = '#f0d27a'; ctx.fillRect(wx + 8, y + 42, 3, 3);
        }
        // Degrau frontal e luminária ao lado da porta.
        ctx.fillStyle = '#a9825e'; ctx.fillRect(doorX - 4, y + houseH - 2, 22, 4);
        ctx.fillStyle = '#594438'; ctx.fillRect(doorX + 18, doorY + 2, 5, 9);
        ctx.fillStyle = '#f5d58a'; ctx.fillRect(doorX + 19, doorY + 4, 3, 5);
        ctx.fillStyle = 'rgba(245,213,138,0.22)'; ctx.fillRect(doorX + 15, doorY + 1, 11, 12);
      }
      if (region.current === 'vila') {
        const homeX = 18 * TILE - camera.current.x, homeY = 34 * TILE - camera.current.y;
        ctx.fillStyle = '#fff0c9'; ctx.fillRect(homeX + 2, homeY - 15, 124, 12);
        ctx.fillStyle = '#557b50'; ctx.font = '7px sans-serif'; ctx.fillText('CASA COMPARTILHADA', homeX + 6, homeY - 6);
      }
      if (region.current === 'vila') for (let i = 0; i < people.length; i++) {
        const n = people[i], position = npcPositions.current[i];
        const near = Math.hypot(position.x - p.x, position.y - p.y) < 95;
        drawPerson(position.x, position.y, n.color, position.direction, Math.hypot(position.targetX - position.x, position.targetY - position.y) > 2, i);
        if (near) {
          const nx = position.x - camera.current.x, ny = position.y - camera.current.y;
          ctx.fillStyle = '#fff8df'; ctx.fillRect(nx + 8, ny - 13, 18, 10);
          ctx.fillStyle = '#5b7754'; ctx.fillRect(nx + 15, ny - 9, 3, 3);
        }
      }
      if (region.current === 'vila') {
        const orchardX = 48 * TILE - camera.current.x, orchardY = 44 * TILE - camera.current.y;
        ctx.fillStyle = '#f3e4b8'; ctx.fillRect(orchardX - 28, orchardY - 18, 116, 13);
        ctx.fillStyle = '#6b7950'; ctx.font = '7px sans-serif'; ctx.fillText('POMAR DOS ENCONTROS', orchardX - 24, orchardY - 8);
        const gladeX = 77 * TILE - camera.current.x, gladeY = 39 * TILE - camera.current.y;
        ctx.fillStyle = '#79553c'; ctx.fillRect(gladeX + 13, gladeY + 13, 5, 18);
        ctx.fillStyle = '#f3e4b8'; ctx.fillRect(gladeX - 2, gladeY + 3, 34, 14);
        ctx.fillStyle = '#6b7950'; ctx.font = '6px sans-serif'; ctx.fillText('BORBOLETAS', gladeX, gladeY + 13);
        const flutter = Math.sin(walkTick / 9) * 4;
        for (const [bx, by, color] of [[74, 40, '#e8a4d5'], [79, 43, '#f2d17b'], [75, 45, '#a9c9ee']] as [number, number, string][]) {
          const fx = bx * TILE - camera.current.x + flutter, fy = by * TILE - camera.current.y + Math.cos(walkTick / 11 + bx) * 3;
          ctx.fillStyle = color; ctx.fillRect(fx + 5, fy + 7, 5, 4); ctx.fillRect(fx + 13, fy + 7, 5, 4);
          ctx.fillStyle = '#59443b'; ctx.fillRect(fx + 10, fy + 6, 3, 8);
        }
        const gardenX = 78 * TILE - camera.current.x, gardenY = 9 * TILE - camera.current.y;
        ctx.fillStyle = '#79553c'; ctx.fillRect(gardenX + 13, gardenY + 13, 5, 18);
        ctx.fillStyle = '#e8d4a7'; ctx.fillRect(gardenX + 2, gardenY + 3, 28, 14);
        ctx.fillStyle = '#557b50'; ctx.font = '7px sans-serif'; ctx.fillText('JARDIM', gardenX + 4, gardenY + 13);
      }
      if (region.current === 'vila') {
      const caveX = 44 * TILE - camera.current.x, caveY = 11 * TILE - camera.current.y;
      ctx.fillStyle = '#514b5d'; ctx.fillRect(caveX - 10, caveY - 7, 52, 45);
      ctx.fillStyle = '#282633'; ctx.fillRect(caveX, caveY, 32, 32);
      ctx.fillStyle = '#a5a0f2'; ctx.fillRect(caveX + 12, caveY + 7, 5, 9);
      }
      if (region.current === 'vila') {
        const fallsX = 60 * TILE - camera.current.x, fallsY = 27 * TILE - camera.current.y;
        ctx.fillStyle = '#e7f5ec'; ctx.fillRect(fallsX - 8, fallsY - 18, 82, 12);
        ctx.fillStyle = '#477b69'; ctx.font = '7px sans-serif'; ctx.fillText('CACHOEIRA SERENA', fallsX - 4, fallsY - 9);
        const bridgeSignX = 64 * TILE - camera.current.x, bridgeSignY = 30 * TILE - camera.current.y;
        ctx.fillStyle = '#79553c'; ctx.fillRect(bridgeSignX + 13, bridgeSignY + 12, 5, 17);
        ctx.fillStyle = '#f1d58c'; ctx.fillRect(bridgeSignX - 1, bridgeSignY + 4, 34, 12);
        ctx.fillStyle = '#79553c'; ctx.font = '6px sans-serif'; ctx.fillText('PONTE', bridgeSignX + 5, bridgeSignY + 13);
      }
      const signX = 24 * TILE - camera.current.x, signY = 34 * TILE - camera.current.y;
      ctx.fillStyle = '#79553c'; ctx.fillRect(signX + 13, signY + 12, 5, 17);
      ctx.fillStyle = '#f1d58c'; ctx.fillRect(signX + 3, signY + 4, 25, 12);
      if (region.current === 'vila') { ctx.fillStyle = '#79553c'; ctx.font = '8px sans-serif'; ctx.fillText('VILA', signX + 7, signY + 13); }
      drawPerson(p.x, p.y, '#4f79ae', p.direction, p.moving, 10);
      if (region.current === 'vila') {
        const tint = currentPeriod === 'Manhã' ? 'rgba(255,225,155,0.07)' : currentPeriod === 'Entardecer' ? 'rgba(239,133,91,0.13)' : currentPeriod === 'Noite' ? 'rgba(25,35,78,0.34)' : 'rgba(255,255,255,0.015)';
        ctx.fillStyle = tint;
        ctx.fillRect(0, 0, WIDTH, HEIGHT);
        if (currentWeather === 'Nublado' || currentWeather === 'Chuva suave') {
          ctx.fillStyle = 'rgba(95,110,125,0.10)';
          for (let i = 0; i < 5; i++) {
            const cloudX = ((i * 217 + time * 0.012) % (WIDTH + 180)) - 90;
            const cloudY = 34 + (i % 3) * 48;
            ctx.beginPath(); ctx.ellipse(cloudX, cloudY, 62, 13, 0, 0, Math.PI * 2); ctx.fill();
          }
        }
        if (currentWeather === 'Chuva suave') {
          ctx.strokeStyle = 'rgba(205,225,242,0.48)'; ctx.lineWidth = 1;
          for (let i = 0; i < 48; i++) {
            const rainX = (i * 83 + time * 0.16) % WIDTH;
            const rainY = (i * 47 + time * 0.28) % HEIGHT;
            ctx.beginPath(); ctx.moveTo(rainX, rainY); ctx.lineTo(rainX - 4, rainY + 10); ctx.stroke();
          }
        }
        if (currentWeather === 'Ventania leve') {
          ctx.strokeStyle = 'rgba(230,245,220,0.55)'; ctx.lineWidth = 2;
          for (let i = 0; i < 8; i++) {
            const breezeX = (i * 137 + time * 0.07) % WIDTH;
            const breezeY = 70 + (i * 53) % (HEIGHT - 100);
            ctx.beginPath(); ctx.moveTo(breezeX, breezeY); ctx.lineTo(breezeX + 13, breezeY - 2); ctx.stroke();
          }
          // Pequenas folhas acompanham a brisa, sem atrapalhar a leitura do mapa.
          ctx.fillStyle = 'rgba(190,215,145,0.72)';
          for (let i = 0; i < 9; i++) {
            const leafX = (i * 121 + time * 0.045) % (WIDTH + 24) - 12;
            const leafY = 92 + (i * 61) % (HEIGHT - 130) + Math.sin(time / 420 + i) * 5;
            ctx.save(); ctx.translate(leafX, leafY); ctx.rotate(Math.sin(time / 350 + i) * 0.45);
            ctx.fillRect(-3, -1, 7, 3); ctx.restore();
          }
        }
        // Sol e lua deixam a passagem do tempo mais fácil de perceber.
        if (currentPeriod !== 'Noite') {
          const sunX = currentPeriod === 'Manhã' ? 125 : currentPeriod === 'Tarde' ? 485 : 820;
          const sunY = currentPeriod === 'Entardecer' ? 142 : 76;
          const sunColor = currentPeriod === 'Entardecer' ? 'rgba(255,177,112,0.88)' : 'rgba(255,226,137,0.88)';
          ctx.fillStyle = currentPeriod === 'Entardecer' ? 'rgba(255,170,105,0.12)' : 'rgba(255,225,135,0.12)';
          ctx.beginPath(); ctx.arc(sunX, sunY, 34, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = sunColor; ctx.beginPath(); ctx.arc(sunX, sunY, 15, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.fillStyle = 'rgba(245,242,210,0.82)';
          ctx.beginPath(); ctx.arc(820, 76, 16, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(25,35,78,0.92)';
          ctx.beginPath(); ctx.arc(828, 69, 15, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = 'rgba(255,250,220,0.78)';
          for (let i = 0; i < 24; i++) {
            const starX = (i * 149 + 37) % WIDTH;
            const starY = 24 + (i * 67) % 190;
            const twinkle = 0.35 + (Math.sin(time / 380 + i * 1.7) + 1) * 0.28;
            ctx.globalAlpha = twinkle;
            ctx.fillRect(starX, starY, i % 4 === 0 ? 3 : 2, i % 4 === 0 ? 3 : 2);
          }
          ctx.globalAlpha = 1;
        }
      }
      if (paused) {
        ctx.fillStyle = 'rgba(25,40,35,0.58)'; ctx.fillRect(0, 0, WIDTH, HEIGHT);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('Jogo pausado', WIDTH / 2, HEIGHT / 2); ctx.textAlign = 'left';
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [paused, wood, stone, relationships, selectedPerson]);

  function press(key: string) { keys.current.add(key); }
  function release(key: string) { keys.current.delete(key); }
  function resetPosition() {
    player.current = { x: 8 * TILE, y: 34 * TILE, direction: 'down', moving: false };
    region.current = 'vila'; setRegionLabel('Vila Serena');
    camera.current = { x: 0, y: 0 };
    try { localStorage.setItem(SAVE_KEY, JSON.stringify({ x: player.current.x, y: player.current.y, flowers: [...collected.current], crystals: [...crystals.current], fruits: [...fruitCollected.current], trees: [...choppedTrees.current], rocks: [...minedRocks.current], wood, stone, region: region.current, worldElapsed: worldElapsed.current })); } catch { /* armazenamento opcional */ }
    setMessage('Você voltou para a Vila Serena. Seus itens continuam guardados.');
  }

  const roomScenes: Record<string, string[]> = {
    Sala: ['🪴', '', '🖼️', '', '🛋️', '', '', '📚', '', '🧺', '', '💡'],
    Cozinha: ['🪟', '', '🌿', '', '🧊', '🍲', '🥣', '', '', '🪑', '🪑', '🧺'],
    Quarto: ['🪟', '', '🪴', '', '🛏️', '🛏️', '', '🗄️', '', '🧸', '', '💡'],
    Jardim: ['🌳', '', '🌷', '', '🪑', '', '🌼', '', '', '🪴', '', '🌻'],
  };
  const roomBase = roomScenes[homeRoom] ?? roomScenes.Sala;
  const decorIcons: Record<string, string> = {
    'Sofá confortável': '🛋️', 'Estante de livros': '📚', 'Mesa de refeições': '🍽️',
    'Vasos de flores': '🪴', Luminária: '💡', 'Quadro da vila': '🖼️',
    'Cadeira de madeira': '🪑', 'Tapete colorido': '🟫', 'Baú de lembranças': '🧰',
    'Cama aconchegante': '🛏️', 'Fogão a lenha': '🔥', 'Banco de jardim': '🪵',
  };
  const furnitureOptions = Object.keys(decorIcons);
  const selectedDecor = relationship.homeDecor ?? [];
  const roomDecor = selectedDecor.map(item => decorIcons[item]).filter(Boolean);
  const furnitureLayout = relationship.homeFurniture?.[homeRoom] ?? [];
  const roomTiles = roomBase.map((item, index) => {
    const placed = furnitureLayout[index];
    if (placed && decorIcons[placed]) return decorIcons[placed];
    return item || (roomDecor[index % Math.max(1, roomDecor.length)] ?? '');
  });
  const placeFurniture = (index: number) => {
    if (roomBase[index]) return;
    setRelationships(current => {
      const person = current[selectedPerson] ?? relationship;
      const currentLayout = person.homeFurniture?.[homeRoom] ?? [];
      const nextLayout = Array.from({ length: 12 }, (_, slot) => currentLayout[slot] ?? '');
      nextLayout[index] = nextLayout[index] ? '' : selectedFurniture;
      return {
        ...current,
        [selectedPerson]: {
          ...person,
          homeFurniture: { ...(person.homeFurniture ?? {}), [homeRoom]: nextLayout },
        },
      };
    });
  };

  return (
    <section className="space-y-4" aria-label="Jogo Mundo Sereno">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Estúdio de jogos • ADM</p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Mundo Sereno</h2>
          <p className="mt-1 text-sm text-muted-foreground">Uma aventura tranquila em um mundo aberto de pixel art.</p>
          <p className="mt-1 text-xs font-semibold text-primary">Região atual: {regionLabel}</p>
          <p className="mt-1 text-xs text-muted-foreground">📅 Dia {worldDay} · {weekDays[dayIndex]} · {worldPeriod} · {worldWeather}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-full border border-border bg-card px-3 py-2">🌼 {flowers}</span>
          <span className="rounded-full border border-border bg-card px-3 py-2">🪵 {wood}</span>
          <span className="rounded-full border border-border bg-card px-3 py-2">🪨 {stone}</span>
          <span className="rounded-full border border-border bg-card px-3 py-2">💎 {crystalCount}</span>
          <span className="rounded-full border border-border bg-card px-3 py-2">🍎 {fruitCount}</span>
        </div>
      </div>
      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <canvas
          ref={canvasRef}
          width={WIDTH}
          height={HEIGHT}
          className="block w-full touch-none"
          style={{ aspectRatio: '16 / 9', imageRendering: 'pixelated' }}
          aria-label="Mundo aberto 2D. Toque no local para onde deseja caminhar; arraste o dedo para mudar o destino."
          onPointerDown={event => {
            if (paused || homeInterior) return;
            event.preventDefault();
            activeCanvasPointer.current = event.pointerId;
            event.currentTarget.setPointerCapture(event.pointerId);
            const rect = event.currentTarget.getBoundingClientRect();
            const scaleX = WIDTH / rect.width, scaleY = HEIGHT / rect.height;
            tapTarget.current = {
              x: event.nativeEvent.offsetX * scaleX + camera.current.x,
              y: event.nativeEvent.offsetY * scaleY + camera.current.y,
            };
            keys.current.clear();
          }}
          onPointerMove={event => {
            if (activeCanvasPointer.current !== event.pointerId || paused || homeInterior) return;
            event.preventDefault();
            const rect = event.currentTarget.getBoundingClientRect();
            const scaleX = WIDTH / rect.width, scaleY = HEIGHT / rect.height;
            tapTarget.current = {
              x: event.nativeEvent.offsetX * scaleX + camera.current.x,
              y: event.nativeEvent.offsetY * scaleY + camera.current.y,
            };
          }}
          onPointerUp={event => {
            if (activeCanvasPointer.current === event.pointerId) activeCanvasPointer.current = null;
          }}
          onPointerCancel={event => {
            if (activeCanvasPointer.current === event.pointerId) activeCanvasPointer.current = null;
          }}
        />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-3 py-3">
          <p className="text-xs text-muted-foreground">Toque no mapa para caminhar · Arraste para mudar a direção · Interagir para conversar e coletar</p>
          <div className="flex gap-2">
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setPaused(value => !value)}>{paused ? 'Continuar' : 'Pausar'}</button>
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted" onClick={resetPosition}>Voltar à vila</button>
          </div>
        </div>
      </div>
      {homeInterior && (
        <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm" role="dialog" aria-modal="true" aria-label="Interior da casa compartilhada">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div><p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Mundo Sereno · Casa compartilhada</p><h3 className="text-xl font-bold">🏡 Lar de {selectedPerson}</h3><p className="text-sm text-muted-foreground">Você entrou pela porta da casa na Vila Serena.</p></div>
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm font-semibold hover:bg-muted" onClick={() => { setHomeInterior(false); setPaused(false); setMessage('Você saiu de casa e voltou à Vila Serena.'); }}>🚪 Sair da casa</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Sala', 'Cozinha', 'Quarto', 'Jardim'].map(room => (
              <button key={room} type="button" aria-pressed={homeRoom === room} className={`rounded-lg border px-3 py-2 text-sm ${homeRoom === room ? 'border-primary bg-primary/10 font-semibold' : 'border-border hover:bg-muted'}`} onClick={() => setHomeRoom(room)}>
                {room === 'Sala' ? '🛋️' : room === 'Cozinha' ? '🍲' : room === 'Quarto' ? '🛏️' : '🌿'} {room}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" aria-pressed={furnitureEditMode} className={`rounded-lg border px-3 py-2 text-sm font-semibold ${furnitureEditMode ? 'border-primary bg-primary/10' : 'border-border hover:bg-muted'}`} onClick={() => setFurnitureEditMode(value => !value)}>
              {furnitureEditMode ? '✓ Concluir organização' : '🪑 Organizar móveis'}
            </button>
            {furnitureEditMode && (
              <select aria-label="Móvel para colocar" className="min-w-0 flex-1 rounded-lg border border-border bg-background px-3 py-2 text-sm" value={selectedFurniture} onChange={event => setSelectedFurniture(event.target.value)}>
                {furnitureOptions.map(item => <option key={item} value={item}>{decorIcons[item]} {item}</option>)}
              </select>
            )}
          </div>
          {furnitureEditMode && <p className="text-xs text-muted-foreground">Toque em um espaço vazio para colocar o móvel escolhido. Toque em um móvel que você colocou para removê-lo; depois escolha outro espaço para reposicionar. Os móveis fixos do cômodo não podem ser removidos.</p>}
          <div className={`relative mx-auto grid max-w-xs grid-cols-4 gap-1 overflow-hidden rounded-lg border-[6px] p-2 shadow-inner ${homeRoom === 'Jardim' ? 'border-emerald-950/70 bg-emerald-800' : 'border-amber-950/70 bg-amber-900'}`}>
            {roomTiles.map((item, index) => {
              const isCustom = Boolean(furnitureLayout[index]);
              const canEdit = !roomBase[index] || isCustom;
              return (
                <button key={index} type="button" disabled={!furnitureEditMode || !canEdit} aria-label={isCustom ? `Remover ${furnitureLayout[index]}` : `Colocar ${selectedFurniture} no espaço ${index + 1}`} title={furnitureEditMode && canEdit ? (isCustom ? 'Toque para remover' : 'Toque para colocar') : undefined} onClick={() => placeFurniture(index)} className={`relative flex aspect-square items-center justify-center border text-2xl ${homeRoom === 'Jardim' ? 'border-emerald-700/30 bg-emerald-200' : 'border-amber-900/20 bg-amber-100'} ${index % 4 === 0 ? 'shadow-[inset_3px_0_0_rgba(120,82,48,0.12)]' : ''} ${furnitureEditMode && canEdit ? 'cursor-pointer ring-1 ring-inset ring-primary/30 hover:bg-primary/10' : 'cursor-default'} ${furnitureEditMode && !canEdit ? 'opacity-90' : ''}`}>
                  {index < 4 && homeRoom !== 'Jardim' && <span className="absolute inset-x-1 top-1 h-1 rounded-sm bg-sky-200/90" />}
                  {item && <span className="relative z-10 drop-shadow-[2px_2px_0_rgba(70,48,32,0.25)]">{item}</span>}
                  {!item && index % 5 === 0 && <span className="absolute bottom-1 right-1 h-1 w-1 bg-amber-700/20" />}
                  {furnitureEditMode && canEdit && <span className="absolute bottom-0.5 right-1 text-[9px] font-bold text-primary">{isCustom ? '×' : '+'}</span>}
                </button>
              );
            })}
          </div>
          <p className="text-center text-sm text-muted-foreground">{homeRoom === 'Sala' ? 'Um espaço para conversar, ler e receber visitas.' : homeRoom === 'Cozinha' ? 'Um cantinho para preparar refeições e compartilhar receitas.' : homeRoom === 'Quarto' ? 'Um ambiente tranquilo para descansar.' : 'Um espaço ao ar livre para cuidar das plantas.'}</p>
          <p className="text-xs text-muted-foreground">A decoração escolhida no painel Relacionamentos aparece nesta casa. O jogo fica pausado enquanto você está dentro.</p>
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-sm hover:bg-muted" aria-expanded={farmOpen} onClick={() => setFarmOpen(value => !value)}>🐄 {farmOpen ? 'Fechar fazenda' : 'Fazenda'}</button>
        <button type="button" className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-sm hover:bg-muted" aria-expanded={socialOpen} onClick={() => setSocialOpen(value => !value)}>💛 {socialOpen ? 'Fechar relações' : 'Relacionamentos'}</button>
        <button type="button" className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-sm hover:bg-muted" aria-expanded={missionsOpen} onClick={() => setMissionsOpen(value => !value)}>🧭 {missionsOpen ? 'Fechar missões' : 'Missões'}</button>
        <button type="button" className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-sm hover:bg-muted" aria-expanded={journalOpen} onClick={() => setJournalOpen(value => !value)}>📖 {journalOpen ? 'Fechar diário' : 'Diário de exploração'}</button>
        <button type="button" className="min-h-12 rounded-xl border border-primary bg-primary/10 px-5 py-3 text-sm font-bold shadow-sm active:scale-95" onClick={() => { tapTarget.current = null; interactPressed.current = true; }}>✋ Interagir / Conversar / Coletar</button>
        <button type="button" className="rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold shadow-sm hover:bg-muted" aria-expanded={calendarOpen} onClick={() => setCalendarOpen(value => !value)}>📅 {calendarOpen ? 'Fechar calendário' : 'Calendário'}</button>
      </div>
      {calendarOpen && (
        <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm" aria-label="Calendário e clima da Vila Serena">
          <div>
            <h3 className="font-bold text-foreground">📅 Calendário da Vila Serena</h3>
            <p className="text-sm text-muted-foreground">Dia {worldDay} · {weekDays[dayIndex]} · {specialDays[dayIndex]}</p>
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">⛅ Tempo de hoje</p>
              <p className="mt-1 font-semibold">{worldWeather}</p>
              <p className="mt-1 text-sm text-muted-foreground">{weatherDescriptions[worldWeather]}</p>
            </div>
            <div className="rounded-xl bg-muted/60 p-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">🕰️ Momento do dia</p>
              <p className="mt-1 font-semibold">{worldPeriod}</p>
              <p className="mt-1 text-sm text-muted-foreground">O céu muda suavemente ao longo do dia. O ciclo acontece enquanto você joga.</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {weekDays.map((day, index) => (
              <div key={day} className={`rounded-lg border p-2 ${index === dayIndex ? 'border-primary bg-primary/10' : 'border-border bg-background'}`}>
                <p className="text-xs font-semibold">{day.replace('-feira', '')}</p>
                <p className="mt-1 text-xs text-muted-foreground">{specialDays[index]}</p>
                <p className="mt-1 text-xs">{WEATHER_BY_DAY[index] === 'Chuva suave' ? '🌧️' : WEATHER_BY_DAY[index] === 'Nublado' ? '☁️' : WEATHER_BY_DAY[index] === 'Ventania leve' ? '🍃' : '☀️'} {WEATHER_BY_DAY[index]}</p>
              </div>
            ))}
          </div>
          <div className="space-y-2 rounded-xl border border-border bg-background p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-sm">📔 Álbum de lembranças</p>
                <p className="text-xs text-muted-foreground">Guarde os dias especiais que você viveu na vila.</p>
              </div>
              <button type="button" disabled={calendarMemories.includes(todayMemory)} className="rounded-lg border border-border px-3 py-2 text-xs font-semibold disabled:opacity-50" onClick={saveTodayMemory}>
                {calendarMemories.includes(todayMemory) ? '✓ Dia guardado' : 'Guardar lembrança de hoje'}
              </button>
            </div>
            {calendarMemories.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {calendarMemories.map(memory => <span key={memory} className="rounded-full bg-muted px-3 py-1 text-xs">{memory}</span>)}
              </div>
            ) : <p className="text-xs text-muted-foreground">Seu álbum está vazio. Quando quiser, guarde uma lembrança do dia atual.</p>}
          </div>
          <p className="text-xs text-muted-foreground">O calendário é fictício e não usa a data real do aparelho. Não há eventos obrigatórios, prazos ou tarefas que se perdem.</p>
        </div>
      )}
      {missionsOpen && (
        <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm" aria-label="Missões da Vila Serena">
          <div>
            <h3 className="font-bold text-foreground">🧭 Missões da Vila Serena</h3>
            <p className="text-sm text-muted-foreground">Pequenas tarefas de exploração, cuidado e descoberta. Faça no seu ritmo, sem prazo ou punição.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {missions.map(mission => {
              const completed = mission.progress >= mission.goal;
              const claimed = claimedMissions.includes(mission.id);
              return (
                <div key={mission.id} className="rounded-xl border border-border bg-muted/30 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-sm">{mission.title}</p>
                    <span className="text-xs text-muted-foreground">{claimed ? '✓ Recebida' : completed ? 'Concluída' : 'Em andamento'}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{mission.description}</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-background">
                    <div className="h-full rounded-full bg-primary transition-all" style={{ width: Math.min(100, mission.progress / mission.goal * 100) + '%' }} />
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <span className="text-xs text-muted-foreground">{Math.min(mission.progress, mission.goal)}/{mission.goal} · Recompensa: {mission.reward}</span>
                    <button type="button" disabled={!completed || claimed} className="rounded-lg border border-border px-3 py-2 text-xs font-semibold disabled:opacity-40" onClick={() => claimMission(mission.id)}>{claimed ? 'Recebida' : 'Resgatar'}</button>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-muted-foreground">As missões e recompensas resgatadas ficam salvas neste navegador.</p>
        </div>
      )}
      <div className="flex flex-col items-center gap-1 rounded-2xl border border-border bg-card p-3 sm:hidden" aria-label="Controles de movimento por toque">
        <p className="mb-1 text-xs font-medium text-muted-foreground">Controles para celular</p>
        <button type="button" aria-label="Caminhar para cima" className="h-12 w-14 touch-none rounded-xl border border-border bg-muted text-xl active:bg-primary/20" onPointerDown={() => press('arrowup')} onPointerUp={() => release('arrowup')} onPointerLeave={() => release('arrowup')} onPointerCancel={() => release('arrowup')}>▲</button>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Caminhar para esquerda" className="h-12 w-14 touch-none rounded-xl border border-border bg-muted text-xl active:bg-primary/20" onPointerDown={() => press('arrowleft')} onPointerUp={() => release('arrowleft')} onPointerLeave={() => release('arrowleft')} onPointerCancel={() => release('arrowleft')}>◀</button>
          <button type="button" aria-label="Caminhar para baixo" className="h-12 w-14 touch-none rounded-xl border border-border bg-muted text-xl active:bg-primary/20" onPointerDown={() => press('arrowdown')} onPointerUp={() => release('arrowdown')} onPointerLeave={() => release('arrowdown')} onPointerCancel={() => release('arrowdown')}>▼</button>
          <button type="button" aria-label="Caminhar para direita" className="h-12 w-14 touch-none rounded-xl border border-border bg-muted text-xl active:bg-primary/20" onPointerDown={() => press('arrowright')} onPointerUp={() => release('arrowright')} onPointerLeave={() => release('arrowright')} onPointerCancel={() => release('arrowright')}>▶</button>
        </div>
        <p className="mt-1 text-center text-xs text-muted-foreground">Toque no mapa para ir até o local desejado ou segure uma seta. Todos os botões também funcionam por toque.</p>
      </div>
      {farmOpen && (
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm space-y-3" aria-label="Fazenda e animais">
          <div><h3 className="font-bold text-foreground">Fazenda dos Amigos</h3><p className="text-sm text-muted-foreground">Uma horta e um pequeno sítio para cuidar sem pressa.</p></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">🌱 Plantação</p><p className="font-semibold">{farmStage === 'empty' ? 'Terra livre' : farmStage === 'planted' ? 'Sementes plantadas' : farmStage === 'watered' ? 'Crescendo' : 'Pronta para colher'}</p></div>
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">🐄 Cuidado</p><p className="font-semibold">{animalCare}/10</p></div>
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">🥛 Leite</p><p className="font-semibold">{milk}</p></div>
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">🥚 Ovos</p><p className="font-semibold">{eggs}</p></div>
          </div>
          <div className="rounded-xl bg-muted/40 p-3 text-sm"><p className="font-semibold">🐄 Vacas · 🐑 Ovelhas · 🐔 Galinhas</p><p className="text-muted-foreground">Alimente os animais e recolha os produtos quando estiverem bem cuidados.</p></div>
          <div className="flex flex-wrap gap-2">
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={advanceCrop}>{farmStage === 'empty' ? '🌱 Plantar' : farmStage === 'planted' ? '💧 Regar' : farmStage === 'watered' ? '🌾 Verificar colheita' : '🧺 Colher'}</button>
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={careForAnimals}>🌿 Alimentar e cuidar</button>
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={collectFarmProducts}>🥛 Recolher leite e ovos</button>
          </div>
          <p className="text-xs text-muted-foreground">O cuidado não tem prazo nem punições. O progresso fica salvo neste navegador.</p>
        </div>
      )}
      {socialOpen && (
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm space-y-3" aria-label="Relacionamentos">
          <div><h3 className="font-bold text-foreground">Laços da Vila Serena</h3><p className="text-sm text-muted-foreground">Relacionamentos crescem com tempo, respeito, escolhas e reciprocidade. Cada morador tem sua própria história.</p></div>
          <label className="block text-sm font-medium">Personagem</label>
          <select className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm" value={selectedPerson} onChange={event => setSelectedPerson(event.target.value)}>
            <option value="Lia">Lia — artista da vila</option><option value="Ravi">Ravi — cuidador do pomar</option>
          </select>
          <div className="rounded-xl bg-muted/60 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2"><span className="font-semibold">{selectedPerson} · {personDetails.role}</span><span className="text-sm text-muted-foreground">{relationship.stage}</span></div>
            <p className="text-sm text-muted-foreground">{personDetails.story}</p>
            <p className="text-xs text-muted-foreground">Gosta especialmente de: {personDetails.favorite}.</p>
            <div className="h-2 overflow-hidden rounded-full bg-background"><div className="h-full rounded-full bg-primary transition-all" style={{ width: relationship.points + '%' }} /></div>
            <p className="text-xs text-muted-foreground">Confiança: {relationship.points}/100 · Bilhetes: {relationship.notes ?? 0} · Passeios: {relationship.outings ?? 0} · Gestos gentis: {relationship.affection ?? 0}</p>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">Conhecer e demonstrar carinho</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(5, 'talk')}>💬 Conversar</button>
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(8, 'compliment')}>🌷 Fazer um elogio gentil</button>
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(10, 'gift')}>🎁 Dar um presente</button>
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(8, 'letter')}>✉️ Escrever um bilhete</button>
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(8, 'support')}>🤝 Oferecer apoio</button>
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(6, 'listen')}>👂 Ouvir com atenção</button>
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(0, 'memory')}>📸 Registrar uma lembrança</button>
              <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm hover:bg-muted" onClick={() => addRelationship(12, 'date')}>🌅 Marcar um passeio</button>
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-sm font-semibold">Etapas do relacionamento</p>
            <p className="text-xs text-muted-foreground">Conhecidos → amizade → namoro → noivado → casamento. Cada etapa é uma decisão conversada entre os personagens.</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={relationship.points < 50 || relationship.dating || relationship.engaged || relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'dating')}>💛 Conversar sobre namoro</button>
              <button type="button" disabled={relationship.points < 80 || !relationship.dating || relationship.engaged || relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'engage')}>💍 Conversar sobre noivado</button>
              <button type="button" disabled={!relationship.engaged || relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'wedding')}>🎉 Celebrar casamento</button>
            </div>
          </div>
          {(relationship.engaged || relationship.married) && (
            <div className="space-y-3 rounded-xl border border-border bg-muted/30 p-3">
              <div>
                <p className="font-semibold text-sm">🏡 Nosso lar e planos para o futuro</p>
                <p className="text-xs text-muted-foreground">Uma vida compartilhada também é feita de escolhas, cuidado e pequenas tarefas em conjunto.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={!relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'home')}>🪴 Cuidar da casa juntos</button>
                <button type="button" disabled={!relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'celebrate')}>🎂 Comemorar uma data especial</button>
                <button type="button" disabled={!relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'meal')}>🍲 Preparar uma refeição juntos</button>
                <button type="button" disabled={!relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'homeTask')}>🧹 Dividir tarefas do lar</button>
                <button type="button" disabled={!relationship.married} className="rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-40" onClick={() => addRelationship(0, 'garden')}>🌿 Cuidar do jardim juntos</button>
                <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm" onClick={() => addRelationship(0, 'plan')}>🌟 Conversar sobre sonhos</button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.homeVisits ?? 0}</strong><span className="text-muted-foreground">Momentos no lar</span></div>
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.celebrations ?? 0}</strong><span className="text-muted-foreground">Comemorações</span></div>
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.plans ?? 0}</strong><span className="text-muted-foreground">Planos feitos</span></div>
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.sharedMeals ?? 0}</strong><span className="text-muted-foreground">Refeições juntos</span></div>
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.homeTasks ?? 0}</strong><span className="text-muted-foreground">Tarefas divididas</span></div>
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.gardenCare ?? 0}</strong><span className="text-muted-foreground">Cuidados no jardim</span></div>
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.memories ?? 0}</strong><span className="text-muted-foreground">Lembranças registradas</span></div>
                <div className="rounded-lg bg-background p-2"><strong className="block text-base">{relationship.listeningMoments ?? 0}</strong><span className="text-muted-foreground">Conversas com atenção</span></div>
              </div>
              {relationship.married && (
                <div className="space-y-2">
                  <p className="text-sm font-semibold">🎨 Escolher o estilo do lar</p>
                  <select
                    className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm"
                    value={relationship.homeStyle ?? 'Aconchegante'}
                    onChange={event => {
                      const homeStyle = event.target.value;
                      setRelationships(current => ({
                        ...current,
                        [selectedPerson]: { ...(current[selectedPerson] ?? relationship), homeStyle }
                      }));
                      setMessage('O lar agora tem o estilo ' + homeStyle + '. Essa escolha ficou salva!');
                    }}
                  >
                    <option value="Aconchegante">🪴 Aconchegante — plantas e tons suaves</option>
                    <option value="Jardim">🌻 Jardim — flores e natureza</option>
                    <option value="Clássica">🪵 Clássica — madeira e decoração simples</option>
                  </select>
                  <div className="rounded-lg bg-background p-3">
                    <p className="font-semibold text-sm">🏡 Casa {relationship.homeStyle ?? 'Aconchegante'}</p>
                    <p className="text-xs text-muted-foreground">Estilo escolhido para representar o lar de vocês. Vocês podem mudar a decoração quando quiserem.</p>
                  </div>
                  <div className="space-y-3 rounded-xl border border-border bg-background p-3">
                    <div>
                      <p className="font-semibold text-sm">🚪 Explorar o interior da casa</p>
                      <p className="text-xs text-muted-foreground">Escolha um cômodo para conhecer e personalize os detalhes do lar.</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {['Sala', 'Cozinha', 'Quarto', 'Jardim'].map(room => (
                        <button key={room} type="button" aria-pressed={homeRoom === room} className={`rounded-lg border px-3 py-2 text-sm ${homeRoom === room ? 'border-primary bg-primary/10 font-semibold' : 'border-border hover:bg-muted'}`} onClick={() => setHomeRoom(room)}>
                          {room === 'Sala' ? '🛋️' : room === 'Cozinha' ? '🍲' : room === 'Quarto' ? '🛏️' : '🌿'} {room}
                        </button>
                      ))}
                    </div>
                    <div className="rounded-lg bg-muted/50 p-3">
                      <p className="font-semibold text-sm">{homeRoom === 'Sala' ? '🛋️ Sala de estar' : homeRoom === 'Cozinha' ? '🍲 Cozinha' : homeRoom === 'Quarto' ? '🛏️ Quarto do casal' : '🌷 Jardim da casa'}</p>
                      <p className="text-xs text-muted-foreground">{homeRoom === 'Sala' ? 'Um espaço para conversar, ler e receber visitas.' : homeRoom === 'Cozinha' ? 'Um cantinho para preparar refeições e compartilhar receitas.' : homeRoom === 'Quarto' ? 'Um ambiente tranquilo para descansar e organizar os planos do dia seguinte.' : 'Um espaço ao ar livre para cuidar das plantas e apreciar as flores.'}</p>
                    </div>
                    <div className="rounded-xl border border-border bg-muted/30 p-3">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Visão do cômodo</p>
                        <span className="text-xs text-muted-foreground">Vista de cima · estilo pixel</span>
                      </div>
                      <div className={`mx-auto grid max-w-sm grid-cols-4 gap-1 overflow-hidden rounded-lg border-[6px] p-2 shadow-inner ${homeRoom === 'Jardim' ? 'border-emerald-950/70 bg-emerald-800' : 'border-amber-950/70 bg-amber-900'}`}>
                        {roomTiles.map((item, index) => (
                          <div key={index} className={`relative flex aspect-square items-center justify-center border text-2xl ${homeRoom === 'Jardim' ? 'border-emerald-700/30 bg-emerald-200' : 'border-amber-900/20 bg-amber-100'}`} aria-label={item ? 'Móvel ou decoração' : 'Espaço livre'}>
                            {index < 4 && homeRoom !== 'Jardim' && <span className="absolute inset-x-1 top-1 h-1 rounded-sm bg-sky-200/90" />}
                            {item && <span className="relative z-10 drop-shadow-[2px_2px_0_rgba(70,48,32,0.25)]">{item}</span>}
                            {!item && index % 5 === 0 && <span className="absolute bottom-1 right-1 h-1 w-1 bg-amber-700/20" />}
                          </div>
                        ))}
                      </div>
                      <p className="mt-2 text-center text-xs text-muted-foreground">Os móveis e detalhes escolhidos aparecem nesta prévia do ambiente.</p>
                    </div>
                    <div>
                      <p className="mb-2 text-sm font-semibold">🪴 Decoração que vocês escolheram</p>
                      <div className="flex flex-wrap gap-2">
                        {['Sofá confortável', 'Estante de livros', 'Mesa de refeições', 'Vasos de flores', 'Luminária', 'Quadro da vila'].map(item => {
                          const selected = (relationship.homeDecor ?? []).includes(item);
                          return <button key={item} type="button" aria-pressed={selected} className={`rounded-lg border px-3 py-2 text-xs ${selected ? 'border-primary bg-primary/10' : 'border-border hover:bg-muted'}`} onClick={() => setRelationships(current => {
                            const person = current[selectedPerson] ?? relationship;
                            const decor = person.homeDecor ?? [];
                            return { ...current, [selectedPerson]: { ...person, homeDecor: selected ? decor.filter(value => value !== item) : [...decor, item] } };
                          })}>{selected ? '✓ ' : '+ '}{item}</button>;
                        })}
                      </div>
                      <p className="mt-2 text-xs text-muted-foreground">{(relationship.homeDecor ?? []).length} item(ns) escolhido(s). A decoração fica salva para {selectedPerson}.</p>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">A casa de vocês é um espaço de parceria: dividir tarefas, organizar os ambientes, conversar sobre decisões e celebrar as conquistas.</p>
                </div>
              )}
            </div>
          )}
          <p className="text-xs text-muted-foreground">Romance leve e respeitoso: carinho por palavras, presentes, apoio e momentos compartilhados. O relacionamento avança por decisões conversadas e respeita os limites de cada personagem.</p>
        </div>
      )}
      {journalOpen && (
        <div className="rounded-2xl border border-border bg-card p-4 shadow-sm space-y-3" aria-label="Diário de exploração">
          <div>
            <h3 className="font-bold text-foreground">Diário de exploração</h3>
            <p className="text-sm text-muted-foreground">Suas descobertas e pequenas metas para aproveitar a Vila Serena.</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">Flores</p><p className="text-xl font-bold">🌼 {flowers}</p></div>
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">Madeira</p><p className="text-xl font-bold">🪵 {wood}</p></div>
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">Pedras</p><p className="text-xl font-bold">🪨 {stone}</p></div>
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">Cristais</p><p className="text-xl font-bold">💎 {crystalCount}</p></div>
            <div className="rounded-xl bg-muted/60 p-3"><p className="text-xs text-muted-foreground">Frutas</p><p className="text-xl font-bold">🍎 {fruitCount}</p></div>
          </div>
          <div className="space-y-2 text-sm">
            <p className="font-semibold text-foreground">Ideias para sua próxima caminhada</p>
            <p className="text-muted-foreground">• Converse com os moradores da vila e descubra suas histórias.</p>
            <p className="text-muted-foreground">• Visite o Jardim Escondido, a Clareira das Borboletas, o Cantinho das Histórias e o Pomar dos Encontros.</p>
            <p className="text-muted-foreground">• Explore a Caverna Cristalina e procure cristais brilhantes.</p>
            <p className="text-muted-foreground">• Atravesse a ponte de madeira e conheça a Cachoeira Serena.</p>
          <p className="text-muted-foreground">• Passe pelo Pomar dos Encontros e colha frutas para sua coleção.</p>
            <p className="text-xs text-muted-foreground">Não existe cronômetro nem obrigação de concluir metas. Explore no seu próprio ritmo.</p>
          </div>
        </div>
      )}
      <div className="grid max-w-xs grid-cols-3 gap-2">
        <span />
        <button type="button" aria-label="Caminhar para cima" className="rounded-xl border border-border bg-card py-3 text-2xl shadow-sm active:scale-95" onPointerDown={() => press('arrowup')} onPointerUp={() => release('arrowup')} onPointerLeave={() => release('arrowup')} onPointerCancel={() => release('arrowup')}>↑</button>
        <span />
        <button type="button" aria-label="Caminhar para a esquerda" className="rounded-xl border border-border bg-card py-3 text-2xl shadow-sm active:scale-95" onPointerDown={() => press('arrowleft')} onPointerUp={() => release('arrowleft')} onPointerLeave={() => release('arrowleft')} onPointerCancel={() => release('arrowleft')}>←</button>
        <button type="button" aria-label="Caminhar para baixo" className="rounded-xl border border-border bg-card py-3 text-2xl shadow-sm active:scale-95" onPointerDown={() => press('arrowdown')} onPointerUp={() => release('arrowdown')} onPointerLeave={() => release('arrowdown')} onPointerCancel={() => release('arrowdown')}>↓</button>
        <button type="button" aria-label="Caminhar para a direita" className="rounded-xl border border-border bg-card py-3 text-2xl shadow-sm active:scale-95" onPointerDown={() => press('arrowright')} onPointerUp={() => release('arrowright')} onPointerLeave={() => release('arrowright')} onPointerCancel={() => release('arrowright')}>→</button>
      </div>
      <p className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground" role="status">{message}</p>
      <p className="text-xs leading-relaxed text-muted-foreground">Explore a vila, atravesse a floresta, visite o lago, descubra a Caverna Cristalina, converse com moradores e encontre recursos. O progresso é salvo neste aparelho ou navegador. O jogo continua exclusivo do ADM.</p>
    </section>
  );
}
