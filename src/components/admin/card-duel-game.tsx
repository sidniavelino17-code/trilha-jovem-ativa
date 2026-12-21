import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight, BookOpen, Crown, Flame, Gem, Leaf,
  Orbit, Plus, RefreshCw, Shield, ShieldAlert, Sparkles, Swords, Target,
  Trophy, WandSparkles, Waves, Zap,
  type LucideIcon,
} from 'lucide-react';

type CardType = 'monster' | 'spell' | 'trap';
type Effect = 'heal' | 'burn' | 'draw' | 'boost' | 'snare';
type Card = {
  uid: string; id: string; name: string; type: CardType; element: string; stance?: 'attack' | 'defense';
  atk: number; def: number; cost: number; rarity: string; description: string;
  effect?: Effect; summonEffect?: 'restore' | 'eclipse'; art: string;
};
type CardMastery = Record<string, number>;
type GameState = {
  usedCardIds: string[];
  playerHp: number; enemyHp: number; energy: number; maxEnergy: number; hand: Card[]; deck: Card[];
  enemyDeck: Card[]; playerField: (Card | null)[]; enemyField: (Card | null)[];
  traps: (Card | null)[]; turn: 'player' | 'enemy' | 'ended'; round: number;
  summonUsed: boolean; attacked: number[]; boost: number; log: string[];
  result: 'victory' | 'defeat' | null;
};

const cardLibrary: Omit<Card, 'uid'>[] = [
  { id: 'ember-guardian', name: 'Guardião Ígneo', type: 'monster', element: 'Fogo', atk: 1800, def: 1200, cost: 4, rarity: 'Épica', description: 'Quando entra no campo, fortalece sua próxima investida.', art: 'fire' },
  { id: 'tide-oracle', name: 'Oráculo das Marés', type: 'monster', element: 'Água', atk: 1300, def: 1900, cost: 3, rarity: 'Rara', description: 'Uma sentinela resistente que protege a linha de frente.', art: 'water' },
  { id: 'wild-stag', name: 'Cervo Ancestral', type: 'monster', element: 'Natureza', atk: 1500, def: 1600, cost: 3, rarity: 'Rara', description: 'A força da floresta cresce quando tudo parece perdido.', art: 'nature' },
  { id: 'storm-hawk', name: 'Falcão da Tempestade', type: 'monster', element: 'Vento', atk: 2000, def: 900, cost: 5, rarity: 'Épica', description: 'Atacante veloz, ideal para abrir caminho.', art: 'wind' },
  { id: 'crystal-golem', name: 'Golem de Cristal', type: 'monster', element: 'Cristal', atk: 1100, def: 2200, cost: 4, rarity: 'Rara', description: 'Uma muralha viva que resiste a grandes impactos.', art: 'crystal' },
  { id: 'dawn-phoenix', name: 'Fênix do Alvorecer', type: 'monster', element: 'Luz', atk: 2300, def: 1500, cost: 6, rarity: 'Lendária', description: 'Ao ser invocada, restaura 400 pontos de vida.', summonEffect: 'restore', art: 'light' },
  { id: 'eclipse-dragon', name: 'Dragão do Eclipse', type: 'monster', element: 'Sombra', atk: 2100, def: 1600, cost: 6, rarity: 'Lendária', description: 'Ao ser invocado, causa 350 pontos de dano ao rival.', summonEffect: 'eclipse', art: 'shadow' },
  { id: 'shadow-wolf', name: 'Lobo do Crepúsculo', type: 'monster', element: 'Sombra', atk: 1700, def: 1300, cost: 4, rarity: 'Épica', description: 'Caçador silencioso que ronda as fronteiras do campo.', art: 'shadow' },
  { id: 'iron-turtle', name: 'Tartaruga de Ferro', type: 'monster', element: 'Metal', atk: 900, def: 2400, cost: 4, rarity: 'Rara', description: 'Defesa extraordinária para proteger seus pontos de vida.', art: 'metal' },
  { id: 'healing-spring', name: 'Fonte Restauradora', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Recupere 700 pontos de vida.', effect: 'heal', art: 'water' },
  { id: 'meteor-burst', name: 'Explosão Celeste', type: 'spell', element: 'Fogo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Cause 650 pontos de dano ao oponente.', effect: 'burn', art: 'fire' },
  { id: 'ancient-wisdom', name: 'Sabedoria Antiga', type: 'spell', element: 'Cristal', atk: 0, def: 0, cost: 2, rarity: 'Épica', description: 'Compre duas cartas do seu baralho.', effect: 'draw', art: 'crystal' },
  { id: 'warrior-blessing', name: 'Bênção do Guardião', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'nature' },
  { id: 'mirror-seal', name: 'Selo do Espelho', type: 'trap', element: 'Cristal', atk: 0, def: 0, cost: 2, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'thorn-prison', name: 'Prisão de Espinhos', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 2, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 700 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'boreal-sentinel', name: 'Sentinela Boreal', type: 'monster', element: 'Gelo', atk: 1600, def: 2100, cost: 4, rarity: 'Épica', description: 'Guardião das geleiras, firme na defesa e difícil de superar.', art: 'crystal' },
  { id: 'solar-lion', name: 'Leão Solar', type: 'monster', element: 'Luz', atk: 2200, def: 1300, cost: 5, rarity: 'Épica', description: 'Uma fera radiante que pressiona o campo adversário.', art: 'light' },
  { id: 'abyss-serpent', name: 'Serpente Abissal', type: 'monster', element: 'Água', atk: 1900, def: 1800, cost: 5, rarity: 'Rara', description: 'Surge das profundezas para dominar a batalha.', art: 'water' },
  { id: 'vital-pulse', name: 'Pulso Vital', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma onda de energia restaura 700 pontos de vida.', effect: 'heal', art: 'light' },
  { id: 'ancient-root-snare', name: 'Laço da Raiz Antiga', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'thunder-roc', name: 'Roc Trovejante', type: 'monster', element: 'Raio', atk: 2100, def: 1200, cost: 5, rarity: 'Épica', description: 'Uma ave colossal que rasga as nuvens em um clarão.', art: 'zap' },
  { id: 'moonlit-guardian', name: 'Guardião Lunar', type: 'monster', element: 'Lua', atk: 1500, def: 2200, cost: 4, rarity: 'Épica', description: 'Sua armadura prateada protege os aliados durante a noite.', art: 'moon' },
  { id: 'mountain-titan', name: 'Titã das Montanhas', type: 'monster', element: 'Terra', atk: 2000, def: 2000, cost: 6, rarity: 'Lendária', description: 'Uma força ancestral desperta sob as montanhas.', art: 'mountain' },
  { id: 'arcane-fox', name: 'Raposa Arcana', type: 'monster', element: 'Arcano', atk: 1400, def: 1500, cost: 3, rarity: 'Rara', description: 'Astuta guardiã dos caminhos mágicos esquecidos.', art: 'arcane' },
  { id: 'celestial-knight', name: 'Cavaleiro Celestial', type: 'monster', element: 'Luz', atk: 2200, def: 1900, cost: 6, rarity: 'Lendária', description: 'Um campeão luminoso que nunca abandona seu posto.', art: 'crown' },
  { id: 'crimson-mantis', name: 'Louva-a-Deus Carmesim', type: 'monster', element: 'Fogo', atk: 1900, def: 1400, cost: 4, rarity: 'Rara', description: 'Lâminas flamejantes avançam com precisão surpreendente.', art: 'target' },
  { id: 'starfall', name: 'Chuva de Estrelas', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Energia cósmica atinge o rival causando 650 de dano.', effect: 'burn', art: 'crown' },
  { id: 'arcane-insight', name: 'Visão Arcana', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Revele novos caminhos: compre duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'aegis-reflection', name: 'Égide Refletora', type: 'trap', element: 'Metal', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'ward' },
  { id: 'storm-prison', name: 'Prisão da Tempestade', type: 'trap', element: 'Raio', atk: 0, def: 0, cost: 3, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'zap' },

  { id: 'aurora-lynx', name: 'Lince da Aurora', type: 'monster', element: 'Luz', atk: 1700, def: 1500, cost: 4, rarity: 'Rara', description: 'Um guardião veloz que atravessa os primeiros raios do amanhecer.', art: 'light' },
  { id: 'obsidian-colossus', name: 'Colosso Obsidiano', type: 'monster', element: 'Terra', atk: 1200, def: 2500, cost: 5, rarity: 'Épica', description: 'Sua couraça vulcânica sustenta até os golpes mais intensos.', art: 'mountain' },
  { id: 'coral-siren', name: 'Sereia dos Corais', type: 'monster', element: 'Água', atk: 1600, def: 1800, cost: 4, rarity: 'Rara', description: 'Canta entre recifes antigos e protege as águas esquecidas.', art: 'water' },
  { id: 'ember-fox', name: 'Raposa das Brasas', type: 'monster', element: 'Fogo', atk: 1800, def: 1100, cost: 4, rarity: 'Rara', description: 'Deixa rastros luminosos por onde passa em alta velocidade.', art: 'fire' },
  { id: 'gale-rider', name: 'Cavaleiro dos Ventos', type: 'monster', element: 'Vento', atk: 1900, def: 1400, cost: 5, rarity: 'Épica', description: 'Percorre os céus em defesa dos antigos santuários.', art: 'wind' },
  { id: 'rune-owl', name: 'Coruja das Runas', type: 'monster', element: 'Arcano', atk: 1300, def: 1900, cost: 3, rarity: 'Rara', description: 'Decifra inscrições mágicas e antecipa os movimentos rivais.', art: 'arcane' },
  { id: 'glacier-bison', name: 'Bisão Glacial', type: 'monster', element: 'Gelo', atk: 1500, def: 2300, cost: 5, rarity: 'Épica', description: 'Avança firme pelas geleiras com uma defesa quase impenetrável.', art: 'crystal' },
  { id: 'dusk-panther', name: 'Pantera do Ocaso', type: 'monster', element: 'Sombra', atk: 2000, def: 1200, cost: 5, rarity: 'Épica', description: 'Move-se entre sombras sem perder de vista seu objetivo.', art: 'shadow' },
  { id: 'verdant-tortoise', name: 'Tartaruga Esmeralda', type: 'monster', element: 'Natureza', atk: 1000, def: 2400, cost: 4, rarity: 'Rara', description: 'Carrega um jardim ancestral protegido por energia natural.', art: 'nature' },
  { id: 'storm-kirin', name: 'Kirin da Tormenta', type: 'monster', element: 'Raio', atk: 2200, def: 1500, cost: 6, rarity: 'Lendária', description: 'Uma criatura mítica que anuncia a chegada das grandes tempestades.', art: 'zap' },
  { id: 'amethyst-drake', name: 'Draco de Ametista', type: 'monster', element: 'Cristal', atk: 1800, def: 1900, cost: 5, rarity: 'Épica', description: 'Suas escamas refratam a energia em milhares de reflexos.', art: 'crystal' },
  { id: 'sunforge-minotaur', name: 'Minotauro da Forja Solar', type: 'monster', element: 'Metal', atk: 2100, def: 1700, cost: 6, rarity: 'Lendária', description: 'Guardião de uma forja onde nascem relíquias radiantes.', art: 'metal' },
  { id: 'nightingale-mage', name: 'Maga Rouxinol', type: 'monster', element: 'Lua', atk: 1400, def: 1800, cost: 4, rarity: 'Rara', description: 'Sua melodia reúne energia lunar para proteger o campo.', art: 'moon' },
  { id: 'deep-sea-leviathan', name: 'Leviatã do Mar Profundo', type: 'monster', element: 'Água', atk: 2300, def: 2100, cost: 7, rarity: 'Lendária', description: 'Uma presença colossal desperta no coração do oceano.', art: 'water' },
  { id: 'bloom-dryad', name: 'Dríade das Mil Flores', type: 'monster', element: 'Natureza', atk: 1600, def: 2000, cost: 5, rarity: 'Épica', description: 'Floresce mesmo em terras esquecidas e fortalece a vida.', art: 'nature' },
  { id: 'comet-wyvern', name: 'Serpe Cometa', type: 'monster', element: 'Cosmo', atk: 2100, def: 1300, cost: 5, rarity: 'Épica', description: 'Cruza o firmamento deixando uma trilha de luz estelar.', art: 'crown' },
  { id: 'ironwood-warden', name: 'Protetor de Madeira-Ferro', type: 'monster', element: 'Natureza', atk: 1300, def: 2300, cost: 4, rarity: 'Rara', description: 'Raízes metálicas formam uma barreira viva ao redor dos aliados.', art: 'ward' },
  { id: 'astral-empress', name: 'Imperatriz Astral', type: 'monster', element: 'Cosmo', atk: 2400, def: 1800, cost: 7, rarity: 'Lendária', description: 'Rege constelações antigas com sabedoria e serenidade.', art: 'crown' },
  { id: 'tidal-renewal', name: 'Renovação das Marés', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'A energia das marés restaura 700 pontos de vida.', effect: 'heal', art: 'water' },
  { id: 'solar-lance', name: 'Lança Solar', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Um raio concentrado causa 650 pontos de dano ao rival.', effect: 'burn', art: 'light' },
  { id: 'library-of-stars', name: 'Biblioteca das Estrelas', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Consulte mapas celestes e compre duas cartas.', effect: 'draw', art: 'crown' },
  { id: 'barkskin-oath', name: 'Juramento da Casca Antiga', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'nature' },
  { id: 'frostfire-wave', name: 'Onda de Fogo Frio', type: 'spell', element: 'Gelo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Uma onda elemental causa 650 pontos de dano ao rival.', effect: 'burn', art: 'crystal' },
  { id: 'memory-crystal', name: 'Cristal da Memória', type: 'spell', element: 'Cristal', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Recupere o foco e compre duas cartas.', effect: 'draw', art: 'crystal' },
  { id: 'twilight-bloom', name: 'Florescer do Crepúsculo', type: 'spell', element: 'Sombra', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma energia serena restaura 700 pontos de vida.', effect: 'heal', art: 'shadow' },
  { id: 'prism-reflection', name: 'Reflexo Prismático', type: 'trap', element: 'Cristal', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'roots-of-silence', name: 'Raízes do Silêncio', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'thunder-seal', name: 'Selo do Trovão', type: 'trap', element: 'Raio', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'zap' },
  { id: 'moonlit-ward', name: 'Barreira do Luar', type: 'trap', element: 'Lua', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'moon' },
  { id: 'seal-of-the-abyss', name: 'Selo do Abismo Sereno', type: 'trap', element: 'Água', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'water' },

  { id: 'dawn-hart', name: 'Cervo do Primeiro Sol', type: 'monster', element: 'Luz', atk: 1600, def: 2100, cost: 4, rarity: 'Rara', description: 'Seus chifres irradiam uma luz que guia viajantes perdidos.', art: 'light' },
  { id: 'magma-salamander', name: 'Salamandra Magmática', type: 'monster', element: 'Fogo', atk: 1900, def: 1300, cost: 4, rarity: 'Rara', description: 'Habita rios de lava e transforma calor em energia.', art: 'fire' },
  { id: 'mist-heron', name: 'Garça da Névoa', type: 'monster', element: 'Água', atk: 1400, def: 2000, cost: 4, rarity: 'Rara', description: 'Surge entre brumas tranquilas para guardar os lagos antigos.', art: 'water' },
  { id: 'granite-bear', name: 'Urso de Granito', type: 'monster', element: 'Terra', atk: 1800, def: 2200, cost: 5, rarity: 'Épica', description: 'Seus passos firmes ecoam pelas montanhas de pedra.', art: 'mountain' },
  { id: 'sky-manta', name: 'Manta do Firmamento', type: 'monster', element: 'Vento', atk: 2000, def: 1600, cost: 5, rarity: 'Épica', description: 'Desliza pelas correntes de ar acima das nuvens.', art: 'wind' },
  { id: 'rune-stag', name: 'Alce das Runas', type: 'monster', element: 'Arcano', atk: 1500, def: 2100, cost: 4, rarity: 'Rara', description: 'Protege inscrições antigas gravadas nas árvores sagradas.', art: 'arcane' },
  { id: 'frost-hare', name: 'Lebre Boreal', type: 'monster', element: 'Gelo', atk: 1700, def: 1400, cost: 3, rarity: 'Comum', description: 'Pequena e veloz, atravessa a neve sem deixar rastros.', art: 'crystal' },
  { id: 'night-owl', name: 'Coruja do Véu Noturno', type: 'monster', element: 'Sombra', atk: 1600, def: 1900, cost: 4, rarity: 'Rara', description: 'Observa os caminhos ocultos sob o brilho das estrelas.', art: 'shadow' },
  { id: 'jade-beetle', name: 'Besouro de Jade', type: 'monster', element: 'Natureza', atk: 1200, def: 2300, cost: 3, rarity: 'Comum', description: 'Sua carapaça verde protege o coração da floresta.', art: 'nature' },
  { id: 'thunder-stallion', name: 'Corcel Trovejante', type: 'monster', element: 'Raio', atk: 2200, def: 1400, cost: 5, rarity: 'Épica', description: 'Galopa entre nuvens carregadas com energia elétrica.', art: 'zap' },
  { id: 'prism-seraph', name: 'Serafim Prismático', type: 'monster', element: 'Cristal', atk: 2100, def: 1900, cost: 6, rarity: 'Lendária', description: 'Asas de cristal refratam a luz em cores celestiais.', art: 'crystal' },
  { id: 'moonstone-golem', name: 'Golem de Pedra Lunar', type: 'monster', element: 'Lua', atk: 1300, def: 2500, cost: 5, rarity: 'Épica', description: 'Um guardião silencioso moldado sob a luz da lua.', art: 'moon' },
  { id: 'iron-phoenix', name: 'Fênix de Ferro', type: 'monster', element: 'Metal', atk: 2000, def: 1800, cost: 5, rarity: 'Épica', description: 'Renova suas penas metálicas nas chamas de uma forja antiga.', art: 'metal' },
  { id: 'nebula-whale', name: 'Baleia Nebular', type: 'monster', element: 'Cosmo', atk: 2300, def: 2200, cost: 7, rarity: 'Lendária', description: 'Nada lentamente por mares de estrelas e poeira cósmica.', art: 'crown' },
  { id: 'thorn-crowned-queen', name: 'Rainha Coroada de Espinhos', type: 'monster', element: 'Natureza', atk: 2100, def: 2000, cost: 6, rarity: 'Lendária', description: 'Comanda jardins antigos com firmeza e equilíbrio.', art: 'nature' },
  { id: 'cinder-dragonet', name: 'Draconete das Cinzas', type: 'monster', element: 'Fogo', atk: 1500, def: 1500, cost: 3, rarity: 'Comum', description: 'Uma jovem criatura que aprende a dominar brasas brilhantes.', art: 'fire' },
  { id: 'azure-sentinel', name: 'Sentinela Azul-Celeste', type: 'monster', element: 'Água', atk: 1900, def: 2100, cost: 5, rarity: 'Épica', description: 'Vigia portais submersos e mantém a paz dos oceanos.', art: 'water' },
  { id: 'eclipse-raven', name: 'Corvo do Eclipse', type: 'monster', element: 'Sombra', atk: 2200, def: 1300, cost: 5, rarity: 'Épica', description: 'Cruza o céu escuro levando mensagens entre reinos distantes.', art: 'shadow' },
  { id: 'harmony-of-dawn', name: 'Harmonia do Amanhecer', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma melodia serena restaura 700 pontos de vida.', effect: 'heal', art: 'light' },
  { id: 'volcanic-comet', name: 'Cometa Vulcânico', type: 'spell', element: 'Fogo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Uma estrela incandescente causa 650 pontos de dano ao rival.', effect: 'burn', art: 'fire' },
  { id: 'cartographers-map', name: 'Mapa dos Cartógrafos', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Encontre novas rotas e compre duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'wildwood-resolve', name: 'Determinação da Mata', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'nature' },
  { id: 'glacial-pulse', name: 'Pulso Glacial', type: 'spell', element: 'Gelo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Uma onda congelante causa 650 pontos de dano ao rival.', effect: 'burn', art: 'crystal' },
  { id: 'tidal-memory', name: 'Memória das Marés', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Recordações do oceano permitem comprar duas cartas.', effect: 'draw', art: 'water' },
  { id: 'astral-restoration', name: 'Restauração Astral', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Luz estelar recupera 700 pontos de vida.', effect: 'heal', art: 'crown' },
  { id: 'mirror-of-mist', name: 'Espelho da Névoa', type: 'trap', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'water' },
  { id: 'crystal-cage', name: 'Cárcere de Cristal', type: 'trap', element: 'Cristal', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'ember-seal', name: 'Selo das Brasas', type: 'trap', element: 'Fogo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'fire' },
  { id: 'gravity-well', name: 'Poço Gravitacional', type: 'trap', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crown' },
  { id: 'iron-vow', name: 'Juramento de Aço', type: 'trap', element: 'Metal', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'metal' },

  { id: 'opal-stag', name: 'Cervo de Opala', type: 'monster', element: 'Cristal', atk: 1700, def: 2100, cost: 4, rarity: 'Rara', description: 'Seus chifres translúcidos refletem a luz dos vales antigos.', art: 'crystal' },
  { id: 'sunrise-griffin', name: 'Grifo do Nascer do Sol', type: 'monster', element: 'Luz', atk: 2200, def: 1700, cost: 6, rarity: 'Lendária', description: 'Vigia os portões celestes ao primeiro sinal da manhã.', art: 'light' },
  { id: 'lava-tortoise', name: 'Tartaruga de Lava', type: 'monster', element: 'Fogo', atk: 1200, def: 2500, cost: 5, rarity: 'Épica', description: 'Uma carapaça vulcânica protege seu núcleo incandescente.', art: 'fire' },
  { id: 'river-fox', name: 'Raposa dos Rios', type: 'monster', element: 'Água', atk: 1600, def: 1600, cost: 3, rarity: 'Comum', description: 'Corre pelas margens e conhece cada curva dos rios.', art: 'water' },
  { id: 'cloud-ram', name: 'Carneiro das Nuvens', type: 'monster', element: 'Vento', atk: 1800, def: 1900, cost: 4, rarity: 'Rara', description: 'Salta entre nuvens e protege os caminhos do alto.', art: 'wind' },
  { id: 'deep-cavern-troll', name: 'Trol das Cavernas Azuis', type: 'monster', element: 'Terra', atk: 1900, def: 2200, cost: 5, rarity: 'Épica', description: 'Guarda cristais raros nas profundezas das montanhas.', art: 'mountain' },
  { id: 'starlit-fox', name: 'Raposa Estelar', type: 'monster', element: 'Cosmo', atk: 1900, def: 1500, cost: 4, rarity: 'Rara', description: 'Segue constelações que só aparecem em noites tranquilas.', art: 'crown' },
  { id: 'mossback-guardian', name: 'Guardião de Musgo', type: 'monster', element: 'Natureza', atk: 1300, def: 2400, cost: 4, rarity: 'Rara', description: 'Uma antiga criatura de floresta coberta por musgo vivo.', art: 'nature' },
  { id: 'silver-moth', name: 'Mariposa Prateada', type: 'monster', element: 'Lua', atk: 1500, def: 1800, cost: 3, rarity: 'Comum', description: 'Suas asas brilham como prata sob o luar.', art: 'moon' },
  { id: 'storm-basilisk', name: 'Basilisco da Tempestade', type: 'monster', element: 'Raio', atk: 2200, def: 1600, cost: 6, rarity: 'Lendária', description: 'Desperta quando trovões anunciam a mudança dos ventos.', art: 'zap' },
  { id: 'obsidian-raven', name: 'Corvo Obsidiano', type: 'monster', element: 'Sombra', atk: 1800, def: 1700, cost: 4, rarity: 'Rara', description: 'Suas penas negras guardam segredos de reinos distantes.', art: 'shadow' },
  { id: 'clockwork-fox', name: 'Raposa Mecânica', type: 'monster', element: 'Metal', atk: 2000, def: 1500, cost: 5, rarity: 'Épica', description: 'Engrenagens delicadas movem seus passos com precisão.', art: 'metal' },
  { id: 'icebound-whale', name: 'Baleia das Geleiras', type: 'monster', element: 'Gelo', atk: 2100, def: 2300, cost: 6, rarity: 'Lendária', description: 'Uma viajante colossal dos mares congelados do norte.', art: 'crystal' },
  { id: 'arcane-hummingbird', name: 'Beija-flor Arcano', type: 'monster', element: 'Arcano', atk: 1400, def: 1500, cost: 3, rarity: 'Comum', description: 'Reúne pequenas centelhas mágicas em suas asas velozes.', art: 'arcane' },
  { id: 'dune-sphinx', name: 'Esfinge das Dunas', type: 'monster', element: 'Terra', atk: 2100, def: 2100, cost: 6, rarity: 'Lendária', description: 'Protege templos esquecidos e seus enigmas milenares.', art: 'mountain' },
  { id: 'coral-knight', name: 'Cavaleiro dos Recifes', type: 'monster', element: 'Água', atk: 1900, def: 2000, cost: 5, rarity: 'Épica', description: 'Sua armadura de coral resguarda as cidades submersas.', art: 'water' },
  { id: 'ember-kitsune', name: 'Kitsune das Chamas', type: 'monster', element: 'Fogo', atk: 2100, def: 1400, cost: 5, rarity: 'Épica', description: 'Uma raposa mística que dança entre pequenas chamas.', art: 'fire' },
  { id: 'aurora-dragon', name: 'Dragão da Aurora Boreal', type: 'monster', element: 'Luz', atk: 2400, def: 2000, cost: 7, rarity: 'Lendária', description: 'Suas asas desenham rios de cor no céu polar.', art: 'light' },
  { id: 'gentle-rain', name: 'Chuva Serena', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Uma chuva tranquila restaura 700 pontos de vida.', effect: 'heal', art: 'water' },
  { id: 'flare-of-the-summit', name: 'Clarão do Cume', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Um clarão concentrado causa 650 pontos de dano ao rival.', effect: 'burn', art: 'light' },
  { id: 'forgotten-atlas', name: 'Atlas Esquecido', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Consulte páginas antigas e compre duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'heart-of-the-forest', name: 'Coração da Floresta', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'nature' },
  { id: 'shadowflare', name: 'Chama das Sombras', type: 'spell', element: 'Sombra', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Uma chama misteriosa causa 650 pontos de dano ao rival.', effect: 'burn', art: 'shadow' },
  { id: 'echoing-stars', name: 'Eco das Estrelas', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Ecos celestes ajudam a comprar duas cartas.', effect: 'draw', art: 'crown' },
  { id: 'moonwell', name: 'Fonte do Luar', type: 'spell', element: 'Lua', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'A luz da lua restaura 700 pontos de vida.', effect: 'heal', art: 'moon' },
  { id: 'thorned-mirror', name: 'Espelho Espinhoso', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'frozen-lock', name: 'Tranca Congelante', type: 'trap', element: 'Gelo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'sunward-barrier', name: 'Barreira Solar', type: 'trap', element: 'Luz', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'light' },
  { id: 'whirlpool-snare', name: 'Laço do Redemoinho', type: 'trap', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'water' },
  { id: 'eclipse-chain', name: 'Correntes do Eclipse', type: 'trap', element: 'Sombra', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'shadow' },

  { id: 'copper-fox', name: 'Raposa de Cobre', type: 'monster', element: 'Metal', atk: 1500, def: 1700, cost: 3, rarity: 'Comum', description: 'Explora ruínas antigas com passos leves e engrenagens silenciosas.', art: 'metal' },
  { id: 'sunken-warden', name: 'Guardião Submerso', type: 'monster', element: 'Água', atk: 1700, def: 2200, cost: 5, rarity: 'Épica', description: 'Protege os portais esquecidos no fundo do oceano.', art: 'water' },
  { id: 'petal-spirit', name: 'Espírito das Pétalas', type: 'monster', element: 'Natureza', atk: 1200, def: 1800, cost: 3, rarity: 'Comum', description: 'Uma presença gentil que floresce nos bosques antigos.', art: 'nature' },
  { id: 'volcanic-rhino', name: 'Rinoceronte Vulcânico', type: 'monster', element: 'Fogo', atk: 2100, def: 1900, cost: 6, rarity: 'Épica', description: 'Sua couraça incandescente resiste às maiores tempestades.', art: 'fire' },
  { id: 'twilight-kestrel', name: 'Francelho do Crepúsculo', type: 'monster', element: 'Vento', atk: 1800, def: 1200, cost: 4, rarity: 'Rara', description: 'Corta os céus ao entardecer em busca de antigos santuários.', art: 'wind' },
  { id: 'sapphire-dragon', name: 'Dragão Safira', type: 'monster', element: 'Cristal', atk: 2200, def: 1800, cost: 6, rarity: 'Lendária', description: 'Escamas azuis concentram a energia dos cristais celestes.', art: 'crystal' },
  { id: 'cavern-mole', name: 'Toupeira das Cavernas', type: 'monster', element: 'Terra', atk: 1100, def: 2100, cost: 3, rarity: 'Comum', description: 'Abre passagens secretas sob as montanhas.', art: 'mountain' },
  { id: 'lunar-stag', name: 'Cervo Lunar', type: 'monster', element: 'Lua', atk: 1900, def: 2000, cost: 5, rarity: 'Épica', description: 'Seus passos deixam rastros prateados nas clareiras noturnas.', art: 'moon' },
  { id: 'storm-herald', name: 'Arauto da Tempestade', type: 'monster', element: 'Raio', atk: 2300, def: 1400, cost: 6, rarity: 'Lendária', description: 'Anuncia mudanças no céu com o brilho de suas asas elétricas.', art: 'zap' },
  { id: 'velvet-raven', name: 'Corvo de Veludo', type: 'monster', element: 'Sombra', atk: 1600, def: 1900, cost: 4, rarity: 'Rara', description: 'Vigia os caminhos silenciosos entre os reinos.', art: 'shadow' },
  { id: 'astral-tortoise', name: 'Tartaruga Astral', type: 'monster', element: 'Cosmo', atk: 1300, def: 2500, cost: 5, rarity: 'Épica', description: 'Carrega constelações antigas sobre seu casco luminoso.', art: 'crown' },
  { id: 'golden-ibis', name: 'Íbis Dourado', type: 'monster', element: 'Luz', atk: 1700, def: 1600, cost: 4, rarity: 'Rara', description: 'Guia viajantes através de desertos banhados pelo sol.', art: 'light' },
  { id: 'moss-golem', name: 'Golem Musgoso', type: 'monster', element: 'Natureza', atk: 1400, def: 2400, cost: 4, rarity: 'Rara', description: 'Uma criatura de pedra que protege sementes ancestrais.', art: 'nature' },
  { id: 'frost-wyvern', name: 'Serpe da Geada', type: 'monster', element: 'Gelo', atk: 2100, def: 1700, cost: 5, rarity: 'Épica', description: 'Sobrevoa vales congelados deixando cristais no ar.', art: 'crystal' },
  { id: 'clocktower-knight', name: 'Cavaleiro do Relógio', type: 'monster', element: 'Metal', atk: 2000, def: 2100, cost: 6, rarity: 'Lendária', description: 'Guarda o mecanismo que mantém o tempo em equilíbrio.', art: 'metal' },
  { id: 'mirage-jackal', name: 'Chacal da Miragem', type: 'monster', element: 'Arcano', atk: 1800, def: 1500, cost: 4, rarity: 'Rara', description: 'Desaparece entre ilusões e reaparece onde menos se espera.', art: 'arcane' },
  { id: 'coral-colossus', name: 'Colosso de Coral', type: 'monster', element: 'Água', atk: 1500, def: 2500, cost: 5, rarity: 'Épica', description: 'Uma sentinela colossal formada nos recifes mais antigos.', art: 'water' },
  { id: 'comet-hound', name: 'Cão-Estrela Cometa', type: 'monster', element: 'Cosmo', atk: 2200, def: 1500, cost: 5, rarity: 'Épica', description: 'Corre por trilhas estelares protegendo viajantes do vazio.', art: 'crown' },
  { id: 'dew-of-life', name: 'Orvalho da Vida', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'O orvalho da manhã restaura 700 pontos de vida.', effect: 'heal', art: 'nature' },
  { id: 'comet-spear', name: 'Lança do Cometa', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Um fragmento celeste causa 650 pontos de dano ao rival.', effect: 'burn', art: 'crown' },
  { id: 'echoing-library', name: 'Biblioteca Ecoante', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Conhecimento antigo permite comprar duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'ember-covenant', name: 'Pacto das Brasas', type: 'spell', element: 'Fogo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'fire' },
  { id: 'moonlit-rest', name: 'Repouso do Luar', type: 'spell', element: 'Lua', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma luz tranquila restaura 700 pontos de vida.', effect: 'heal', art: 'moon' },
  { id: 'prismatic-flare', name: 'Clarão Prismático', type: 'spell', element: 'Cristal', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Um feixe de cristal causa 650 pontos de dano ao rival.', effect: 'burn', art: 'crystal' },
  { id: 'ancient-compass', name: 'Bússola Ancestral', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Encontre seu caminho e compre duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'mirror-vortex', name: 'Vórtice do Espelho', type: 'trap', element: 'Cristal', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'rootbound-seal', name: 'Selo das Raízes', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'thunderclap-ward', name: 'Proteção Trovejante', type: 'trap', element: 'Raio', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'zap' },
  { id: 'abyssal-current', name: 'Corrente Abissal', type: 'trap', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'water' },
  { id: 'eclipse-veil', name: 'Véu do Eclipse', type: 'trap', element: 'Sombra', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'shadow' },

  { id: 'jade-panther', name: 'Pantera de Jade', type: 'monster', element: 'Natureza', atk: 2000, def: 1800, cost: 5, rarity: 'Épica', description: 'Guardiã veloz dos jardins de pedra verde.', art: 'nature' },
  { id: 'ashen-phoenix', name: 'Fênix das Cinzas', type: 'monster', element: 'Fogo', atk: 2300, def: 1700, cost: 6, rarity: 'Lendária', description: 'Renasce em uma luz quente depois de longas eras.', art: 'fire' },
  { id: 'tidal-wolf', name: 'Lobo das Marés', type: 'monster', element: 'Água', atk: 1800, def: 1900, cost: 4, rarity: 'Rara', description: 'Percorre praias secretas seguindo o ritmo das ondas.', art: 'water' },
  { id: 'crystal-owl', name: 'Coruja de Cristal', type: 'monster', element: 'Cristal', atk: 1600, def: 2200, cost: 4, rarity: 'Rara', description: 'Enxerga caminhos ocultos através de suas lentes brilhantes.', art: 'crystal' },
  { id: 'thunder-boar', name: 'Javali Trovejante', type: 'monster', element: 'Raio', atk: 2100, def: 1600, cost: 5, rarity: 'Épica', description: 'Seus passos ecoam como trovões nas montanhas.', art: 'zap' },
  { id: 'dusk-mage', name: 'Mago do Poente', type: 'monster', element: 'Arcano', atk: 1900, def: 1800, cost: 5, rarity: 'Épica', description: 'Estuda os últimos raios de sol para moldar encantamentos.', art: 'arcane' },
  { id: 'iron-shell-turtle', name: 'Tartaruga de Ferro-Negro', type: 'monster', element: 'Metal', atk: 1200, def: 2600, cost: 5, rarity: 'Épica', description: 'Seu casco reforçado protege os portões da fortaleza.', art: 'metal' },
  { id: 'cloud-dancer', name: 'Dançarina das Nuvens', type: 'monster', element: 'Vento', atk: 1700, def: 1500, cost: 3, rarity: 'Comum', description: 'Desliza pelo céu em movimentos leves e precisos.', art: 'wind' },
  { id: 'abyss-ray', name: 'Raia do Abismo', type: 'monster', element: 'Água', atk: 2000, def: 2100, cost: 5, rarity: 'Épica', description: 'Ilumina as profundezas com sinais bioluminescentes.', art: 'water' },
  { id: 'sunstone-golem', name: 'Golem da Pedra Solar', type: 'monster', element: 'Luz', atk: 1900, def: 2400, cost: 6, rarity: 'Lendária', description: 'Uma sentinela antiga que guarda a luz do amanhecer.', art: 'light' },
  { id: 'nightingale-spirit', name: 'Espírito Rouxinol', type: 'monster', element: 'Lua', atk: 1400, def: 1700, cost: 3, rarity: 'Comum', description: 'Seu canto sereno fortalece os viajantes da noite.', art: 'moon' },
  { id: 'scarlet-mantis', name: 'Louva-a-Deus Escarlate', type: 'monster', element: 'Fogo', atk: 2000, def: 1300, cost: 4, rarity: 'Rara', description: 'Move-se com precisão entre as folhas aquecidas pelo sol.', art: 'fire' },
  { id: 'granite-ram', name: 'Carneiro de Granito', type: 'monster', element: 'Terra', atk: 1700, def: 2300, cost: 5, rarity: 'Épica', description: 'Defende os desfiladeiros com firmeza inabalável.', art: 'mountain' },
  { id: 'starforge-drake', name: 'Draco da Forja Estelar', type: 'monster', element: 'Cosmo', atk: 2400, def: 1800, cost: 7, rarity: 'Lendária', description: 'Foi moldado em uma forja escondida entre constelações.', art: 'crown' },
  { id: 'mist-deer', name: 'Cervo da Névoa', type: 'monster', element: 'Gelo', atk: 1500, def: 2100, cost: 4, rarity: 'Rara', description: 'Aparece nas florestas frias quando a manhã desperta.', art: 'crystal' },
  { id: 'obsidian-titan', name: 'Titã de Obsidiana', type: 'monster', element: 'Sombra', atk: 2300, def: 2500, cost: 7, rarity: 'Lendária', description: 'Uma antiga força de pedra protege o vale sombrio.', art: 'shadow' },
  { id: 'pearl-seahorse', name: 'Cavalo-Marinho de Pérola', type: 'monster', element: 'Água', atk: 1300, def: 1900, cost: 3, rarity: 'Comum', description: 'Guia pequenos cardumes por jardins de corais.', art: 'water' },
  { id: 'dawn-lynx', name: 'Lince do Amanhecer', type: 'monster', element: 'Luz', atk: 1900, def: 1600, cost: 4, rarity: 'Rara', description: 'Seus olhos anunciam a chegada de um novo dia.', art: 'light' },
  { id: 'spring-renewal', name: 'Renovo da Primavera', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'A energia da estação restaura 700 pontos de vida.', effect: 'heal', art: 'nature' },
  { id: 'meteor-rain', name: 'Chuva de Meteoros', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 5, rarity: 'Lendária', description: 'Fragmentos celestes causam 650 pontos de dano ao rival.', effect: 'burn', art: 'crown' },
  { id: 'wisdom-scroll', name: 'Pergaminho da Sabedoria', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Leia os símbolos antigos e compre duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'flame-oath', name: 'Juramento Flamejante', type: 'spell', element: 'Fogo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'fire' },
  { id: 'stillwater-blessing', name: 'Bênção das Águas Calmas', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Águas tranquilas restauram 700 pontos de vida.', effect: 'heal', art: 'water' },
  { id: 'starfall-bolt', name: 'Raio da Estrela Cadente', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Uma estrela veloz causa 650 pontos de dano ao rival.', effect: 'burn', art: 'light' },
  { id: 'crystal-of-recall', name: 'Cristal das Memórias', type: 'spell', element: 'Cristal', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Recordações antigas ajudam a comprar duas cartas.', effect: 'draw', art: 'crystal' },
  { id: 'mirror-of-tides', name: 'Espelho das Marés', type: 'trap', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'water' },
  { id: 'silent-thicket', name: 'Armadilha do Bosque Silencioso', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'starbound-prison', name: 'Prisão Estelar', type: 'trap', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crown' },
  { id: 'ironwall-seal', name: 'Selo da Muralha de Ferro', type: 'trap', element: 'Metal', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'metal' },
  { id: 'veil-of-dusk', name: 'Véu do Entardecer', type: 'trap', element: 'Sombra', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'shadow' },

  { id: 'aurora-stag', name: 'Cervo da Aurora', type: 'monster', element: 'Luz', atk: 1900, def: 2100, cost: 5, rarity: 'Épica', description: 'Seus chifres iluminam trilhas escondidas nas montanhas.', art: 'light' },
  { id: 'ember-lion', name: 'Leão das Brasas', type: 'monster', element: 'Fogo', atk: 2300, def: 1700, cost: 6, rarity: 'Lendária', description: 'O guardião das crateras protege seu reino com coragem.', art: 'fire' },
  { id: 'glacier-fox', name: 'Raposa Glacial', type: 'monster', element: 'Gelo', atk: 1700, def: 1900, cost: 4, rarity: 'Rara', description: 'Desliza entre cristais de gelo sem deixar pegadas.', art: 'crystal' },
  { id: 'tempest-eagle', name: 'Águia da Tormenta', type: 'monster', element: 'Vento', atk: 2200, def: 1500, cost: 5, rarity: 'Épica', description: 'Sobrevoa nuvens carregadas e guia os viajantes.', art: 'wind' },
  { id: 'deepsea-oracle', name: 'Oráculo do Mar Profundo', type: 'monster', element: 'Água', atk: 1600, def: 2300, cost: 5, rarity: 'Épica', description: 'Conhece os segredos guardados nas correntes oceânicas.', art: 'water' },
  { id: 'runestone-gargoyle', name: 'Gárgula das Runas', type: 'monster', element: 'Terra', atk: 1800, def: 2300, cost: 5, rarity: 'Rara', description: 'Vigia portais antigos gravados em pedra.', art: 'mountain' },
  { id: 'silver-comet-cat', name: 'Gato do Cometa Prateado', type: 'monster', element: 'Cosmo', atk: 1500, def: 1600, cost: 3, rarity: 'Comum', description: 'Acompanha estrelas cadentes pelos caminhos do céu.', art: 'crown' },
  { id: 'thornwood-ent', name: 'Guardião do Tronco Antigo', type: 'monster', element: 'Natureza', atk: 1700, def: 2500, cost: 5, rarity: 'Épica', description: 'Suas raízes mantêm protegida a floresta ancestral.', art: 'nature' },
  { id: 'violet-wisp', name: 'Fagulha Violeta', type: 'monster', element: 'Arcano', atk: 1300, def: 1500, cost: 3, rarity: 'Comum', description: 'Uma pequena luz arcana que dança entre ruínas.', art: 'arcane' },
  { id: 'brass-minotaur', name: 'Minotauro de Bronze', type: 'monster', element: 'Metal', atk: 2100, def: 2000, cost: 6, rarity: 'Épica', description: 'Protege o labirinto mecânico com força e disciplina.', art: 'metal' },
  { id: 'moonlit-koi', name: 'Carpa do Luar', type: 'monster', element: 'Lua', atk: 1400, def: 2000, cost: 3, rarity: 'Comum', description: 'Nada em lagos tranquilos sob a luz das estrelas.', art: 'moon' },
  { id: 'stormglass-dragon', name: 'Dragão de Vidro Tempestuoso', type: 'monster', element: 'Raio', atk: 2400, def: 1900, cost: 7, rarity: 'Lendária', description: 'Suas escamas refletem relâmpagos em milhares de cores.', art: 'zap' },
  { id: 'shadow-mandrake', name: 'Mandrágora Sombria', type: 'monster', element: 'Sombra', atk: 1600, def: 2100, cost: 4, rarity: 'Rara', description: 'Cresce em jardins secretos onde a luz quase não chega.', art: 'shadow' },
  { id: 'opal-unicorn', name: 'Unicórnio de Opala', type: 'monster', element: 'Cristal', atk: 2000, def: 2200, cost: 6, rarity: 'Lendária', description: 'Sua crina prismática restaura a esperança dos reinos.', art: 'crystal' },
  { id: 'dune-scorpion', name: 'Escorpião das Dunas', type: 'monster', element: 'Terra', atk: 1900, def: 1600, cost: 4, rarity: 'Rara', description: 'Move-se sob a areia protegendo os antigos oásis.', art: 'mountain' },
  { id: 'skywhale-calf', name: 'Filhote de Baleia Celeste', type: 'monster', element: 'Cosmo', atk: 1800, def: 2200, cost: 5, rarity: 'Épica', description: 'Flutua entre nuvens seguindo constelações distantes.', art: 'crown' },
  { id: 'crimson-butterfly', name: 'Borboleta Carmesim', type: 'monster', element: 'Fogo', atk: 1500, def: 1400, cost: 3, rarity: 'Comum', description: 'Suas asas deixam pequenos rastros luminosos no ar.', art: 'fire' },
  { id: 'granite-sentinel', name: 'Sentinela de Granito', type: 'monster', element: 'Terra', atk: 1500, def: 2600, cost: 5, rarity: 'Épica', description: 'Permanece imóvel diante dos portões que jurou guardar.', art: 'mountain' },
  { id: 'celestial-mending', name: 'Restauração Celestial', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma energia serena restaura 700 pontos de vida.', effect: 'heal', art: 'light' },
  { id: 'comet-impact', name: 'Impacto do Cometa', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'A energia de um cometa causa 650 pontos de dano ao rival.', effect: 'burn', art: 'crown' },
  { id: 'archive-of-ages', name: 'Arquivo das Eras', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Consulte registros antigos e compre duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'wildfire-crest', name: 'Brasão do Fogo Vivo', type: 'spell', element: 'Fogo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'fire' },
  { id: 'moonlit-sanctuary', name: 'Santuário do Luar', type: 'spell', element: 'Lua', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'A luz tranquila restaura 700 pontos de vida.', effect: 'heal', art: 'moon' },
  { id: 'prism-breaker', name: 'Ruptura Prismática', type: 'spell', element: 'Cristal', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Uma onda de luz concentrada causa 650 pontos de dano.', effect: 'burn', art: 'crystal' },
  { id: 'tome-of-whispers', name: 'Tomo dos Sussurros', type: 'spell', element: 'Sombra', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Segredos esquecidos permitem comprar duas cartas.', effect: 'draw', art: 'shadow' },
  { id: 'crystal-reflection', name: 'Reflexo de Cristal', type: 'trap', element: 'Cristal', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'roots-of-warding', name: 'Raízes Guardiãs', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'stormgate', name: 'Portão da Tempestade', type: 'trap', element: 'Raio', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'zap' },
  { id: 'tidal-prison', name: 'Prisão das Marés', type: 'trap', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'water' },
  { id: 'eclipse-ward', name: 'Proteção do Eclipse', type: 'trap', element: 'Sombra', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'shadow' },
  // ETAPA 7 · expansão para 240 cartas
  { id: 'opal-storm-dragon', name: 'Dragão da Tempestade Opalina', type: 'monster', element: 'Cristal', atk: 2300, def: 1700, cost: 6, rarity: 'Lendária', description: 'Suas asas prismáticas conduzem ventos carregados de energia.', art: 'crystal' },
  { id: 'cinder-moon-fox', name: 'Raposa da Lua de Cinzas', type: 'monster', element: 'Fogo', atk: 1700, def: 1600, cost: 4, rarity: 'Rara', description: 'Uma guardiã que ilumina trilhas esquecidas com chamas suaves.', art: 'fire' },
  { id: 'jade-antler-elk', name: 'Alce dos Chifres de Jade', type: 'monster', element: 'Natureza', atk: 1600, def: 2200, cost: 5, rarity: 'Épica', description: 'Sua presença renova os bosques e fortalece antigas raízes.', art: 'nature' },
  { id: 'abyssal-glass-ray', name: 'Raia do Vidro Abissal', type: 'monster', element: 'Água', atk: 1900, def: 2000, cost: 5, rarity: 'Épica', description: 'Desliza por águas profundas refletindo luzes desconhecidas.', art: 'water' },
  { id: 'suncrest-griffin', name: 'Grifo da Crista Solar', type: 'monster', element: 'Luz', atk: 2200, def: 1600, cost: 6, rarity: 'Lendária', description: 'Vigia os portões celestes com coragem e majestade.', art: 'light' },
  { id: 'whispering-mist-cat', name: 'Gato da Névoa Sussurrante', type: 'monster', element: 'Vento', atk: 1400, def: 1800, cost: 3, rarity: 'Comum', description: 'Atravessa vales silenciosos sem perturbar a brisa.', art: 'wind' },
  { id: 'basalt-shellback', name: 'Tatu de Carapaça Basáltica', type: 'monster', element: 'Terra', atk: 1100, def: 2500, cost: 4, rarity: 'Rara', description: 'Sua couraça mineral protege os caminhos subterrâneos.', art: 'mountain' },
  { id: 'thunder-ibis', name: 'Íbis do Trovão Azul', type: 'monster', element: 'Raio', atk: 2000, def: 1500, cost: 5, rarity: 'Épica', description: 'Desenha espirais elétricas sobre lagos e planícies.', art: 'zap' },
  { id: 'moonwell-sentinel', name: 'Sentinela do Poço Lunar', type: 'monster', element: 'Lua', atk: 1500, def: 2300, cost: 5, rarity: 'Épica', description: 'Protege uma fonte antiga sob a luz prateada da noite.', art: 'moon' },
  { id: 'emberhorn-ram', name: 'Carneiro Chifre-de-Brasa', type: 'monster', element: 'Fogo', atk: 1900, def: 1400, cost: 4, rarity: 'Rara', description: 'Seus chifres aquecem o campo com energia incandescente.', art: 'fire' },
  { id: 'starlit-manta', name: 'Manta das Sete Estrelas', type: 'monster', element: 'Cosmo', atk: 2100, def: 1900, cost: 6, rarity: 'Lendária', description: 'Navega pelo céu noturno como se fosse um oceano.', art: 'crown' },
  { id: 'rune-bark-guardian', name: 'Guardião da Casca Rúnica', type: 'monster', element: 'Arcano', atk: 1300, def: 2400, cost: 4, rarity: 'Rara', description: 'Runas antigas percorrem sua armadura de madeira viva.', art: 'arcane' },
  { id: 'silver-frost-lynx', name: 'Lince da Geada Prateada', type: 'monster', element: 'Gelo', atk: 1800, def: 1700, cost: 4, rarity: 'Rara', description: 'Rastreia movimentos através de florestas cobertas de neve.', art: 'crystal' },
  { id: 'obsidian-wing-bat', name: 'Morcego de Asas Obsidianas', type: 'monster', element: 'Sombra', atk: 1700, def: 1500, cost: 4, rarity: 'Rara', description: 'Percorre cavernas brilhantes guiado por ecos arcanos.', art: 'shadow' },
  { id: 'copperleaf-stag', name: 'Cervo das Folhas de Cobre', type: 'monster', element: 'Metal', atk: 1600, def: 2100, cost: 4, rarity: 'Rara', description: 'Carrega folhas metálicas que ressoam ao vento.', art: 'metal' },
  { id: 'aurora-tide-whale', name: 'Baleia da Maré Boreal', type: 'monster', element: 'Água', atk: 2400, def: 2100, cost: 7, rarity: 'Lendária', description: 'Sua passagem colore as correntes oceânicas com auroras.', art: 'water' },
  { id: 'crystal-petal-fairy', name: 'Fada das Pétalas de Cristal', type: 'monster', element: 'Cristal', atk: 1400, def: 1900, cost: 4, rarity: 'Épica', description: 'Espalha pequenos prismas que protegem jardins encantados.', art: 'crystal' },
  { id: 'dawnfire-kitsune', name: 'Kitsune do Fogo Matinal', type: 'monster', element: 'Luz', atk: 2100, def: 1500, cost: 5, rarity: 'Épica', description: 'Suas caudas luminosas anunciam um novo começo.', art: 'light' },
  { id: 'rain-of-comets', name: 'Chuva de Cometas', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Fragmentos celestes causam 650 pontos de dano ao rival.', effect: 'burn', art: 'crown' },
  { id: 'quietude-of-the-lake', name: 'Quietude do Lago', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Águas serenas restauram 700 pontos de vida.', effect: 'heal', art: 'water' },
  { id: 'atlas-of-hidden-paths', name: 'Atlas dos Caminhos Ocultos', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Consulte o atlas ancestral e compre duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'verdant-resonance', name: 'Ressonância Verdejante', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'nature' },
  { id: 'solar-glass-beam', name: 'Feixe de Vidro Solar', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Um feixe prismático causa 650 pontos de dano ao rival.', effect: 'burn', art: 'light' },
  { id: 'ember-tea-ceremony', name: 'Cerimônia das Brasas', type: 'spell', element: 'Fogo', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'Uma chama acolhedora restaura 700 pontos de vida.', effect: 'heal', art: 'fire' },
  { id: 'memory-of-the-stars', name: 'Memória das Estrelas', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Relembre constelações antigas e compre duas cartas.', effect: 'draw', art: 'crown' },
  { id: 'mirror-of-the-grove', name: 'Espelho do Bosque', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'frozen-hourglass', name: 'Ampulheta Congelada', type: 'trap', element: 'Gelo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'thundercloud-cage', name: 'Gaiola da Nuvem Trovejante', type: 'trap', element: 'Raio', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'zap' },
  { id: 'veil-of-silver-moon', name: 'Véu da Lua Prateada', type: 'trap', element: 'Lua', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'moon' },
  { id: 'tideglass-barrier', name: 'Barreira do Vidro das Marés', type: 'trap', element: 'Água', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'water' },
  // ETAPA 8 · expansão para 270 cartas
  { id: 'velvet-dusk-panther', name: 'Pantera do Crepúsculo Aveludado', type: 'monster', element: 'Sombra', atk: 1900, def: 1700, cost: 5, rarity: 'Épica', description: 'Guardiã silenciosa das passagens entre luz e noite.', art: 'shadow' },
  { id: 'coral-crown-turtle', name: 'Tartaruga da Coroa de Coral', type: 'monster', element: 'Água', atk: 1200, def: 2500, cost: 4, rarity: 'Rara', description: 'Seu casco abriga jardins de corais luminosos.', art: 'water' },
  { id: 'stormglass-heron', name: 'Garça do Vidro Tempestuoso', type: 'monster', element: 'Raio', atk: 2000, def: 1600, cost: 5, rarity: 'Épica', description: 'Rasga as nuvens com asas de energia azulada.', art: 'zap' },
  { id: 'amber-root-colossus', name: 'Colosso das Raízes de Âmbar', type: 'monster', element: 'Natureza', atk: 1800, def: 2400, cost: 6, rarity: 'Épica', description: 'Raízes ancestrais protegem o coração da floresta.', art: 'nature' },
  { id: 'frostbell-hare', name: 'Lebre do Sino de Geada', type: 'monster', element: 'Gelo', atk: 1500, def: 1700, cost: 3, rarity: 'Rara', description: 'Seu salto espalha pequenos cristais pelo campo.', art: 'crystal' },
  { id: 'dawnveil-peacock', name: 'Pavão do Véu da Aurora', type: 'monster', element: 'Luz', atk: 2100, def: 1800, cost: 6, rarity: 'Lendária', description: 'Sua plumagem reflete as primeiras cores do amanhecer.', art: 'light' },
  { id: 'ironbloom-beetle', name: 'Besouro da Flor de Ferro', type: 'monster', element: 'Metal', atk: 1300, def: 2300, cost: 4, rarity: 'Rara', description: 'Uma carapaça resistente guarda uma semente rara.', art: 'metal' },
  { id: 'cloudstep-fox', name: 'Raposa dos Passos nas Nuvens', type: 'monster', element: 'Vento', atk: 1600, def: 1500, cost: 4, rarity: 'Rara', description: 'Caminha sobre brisas e desaparece entre nuvens.', art: 'wind' },
  { id: 'deepstar-nautilus', name: 'Náutilo da Estrela Profunda', type: 'monster', element: 'Cosmo', atk: 1900, def: 2100, cost: 5, rarity: 'Épica', description: 'Seu casco guarda mapas de constelações oceânicas.', art: 'crown' },
  { id: 'ember-mane-lion', name: 'Leão da Juba Incandescente', type: 'monster', element: 'Fogo', atk: 2200, def: 1500, cost: 5, rarity: 'Épica', description: 'Sua juba aquece o campo com coragem flamejante.', art: 'fire' },
  { id: 'rune-hollow-owl', name: 'Coruja do Vale Rúnico', type: 'monster', element: 'Arcano', atk: 1400, def: 2200, cost: 4, rarity: 'Rara', description: 'Decifra sinais antigos gravados nas pedras.', art: 'arcane' },
  { id: 'moonstone-mole', name: 'Toupeira da Pedra Lunar', type: 'monster', element: 'Lua', atk: 1200, def: 2100, cost: 3, rarity: 'Comum', description: 'Abre túneis seguros sob a luz da lua.', art: 'moon' },
  { id: 'sunforge-bison', name: 'Bisão da Forja Solar', type: 'monster', element: 'Luz', atk: 2300, def: 1900, cost: 6, rarity: 'Lendária', description: 'Carrega a força serena de um sol nascente.', art: 'light' },
  { id: 'mistral-koi', name: 'Carpa do Vento Mistral', type: 'monster', element: 'Água', atk: 1700, def: 1800, cost: 4, rarity: 'Rara', description: 'Nada em correntes de ar como se fossem rios.', art: 'water' },
  { id: 'obsidian-moss-golem', name: 'Golem do Musgo Obsidiano', type: 'monster', element: 'Terra', atk: 1500, def: 2500, cost: 5, rarity: 'Épica', description: 'Pedra escura e musgo antigo formam sua defesa.', art: 'mountain' },
  { id: 'prism-tail-drake', name: 'Draco da Cauda Prismática', type: 'monster', element: 'Cristal', atk: 2100, def: 1600, cost: 5, rarity: 'Épica', description: 'Sua cauda refrata a energia em sete tons.', art: 'crystal' },
  { id: 'silverfern-deer', name: 'Cervo da Samambaia Prateada', type: 'monster', element: 'Natureza', atk: 1600, def: 2000, cost: 4, rarity: 'Rara', description: 'Seus passos fazem brotar folhas prateadas.', art: 'nature' },
  { id: 'twilight-comet-wolf', name: 'Lobo do Cometa Crepuscular', type: 'monster', element: 'Cosmo', atk: 2200, def: 1700, cost: 6, rarity: 'Lendária', description: 'Segue rastros luminosos entre mundos distantes.', art: 'crown' },
  { id: 'healing-rainfall', name: 'Chuva Restauradora', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma chuva tranquila restaura 700 pontos de vida.', effect: 'heal', art: 'water' },
  { id: 'flare-of-the-first-star', name: 'Clarão da Primeira Estrela', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Um clarão celeste causa 650 pontos de dano ao rival.', effect: 'burn', art: 'light' },
  { id: 'library-of-whispering-runes', name: 'Biblioteca das Runas Sussurrantes', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Conhecimento ancestral permite comprar duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'wildheart-awakening', name: 'Despertar do Coração Selvagem', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'nature' },
  { id: 'comet-of-cinders', name: 'Cometa das Cinzas', type: 'spell', element: 'Fogo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Uma estrela ardente causa 650 pontos de dano ao rival.', effect: 'burn', art: 'fire' },
  { id: 'moonlit-repose', name: 'Repouso ao Luar', type: 'spell', element: 'Lua', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'A luz suave restaura 700 pontos de vida.', effect: 'heal', art: 'moon' },
  { id: 'tide-of-memories', name: 'Maré das Memórias', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma corrente antiga permite comprar duas cartas.', effect: 'draw', art: 'water' },
  { id: 'crystal-thorn-snare', name: 'Laço dos Espinhos de Cristal', type: 'trap', element: 'Cristal', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'ironroot-lock', name: 'Trava das Raízes de Ferro', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'eclipse-mirror', name: 'Espelho do Eclipse', type: 'trap', element: 'Sombra', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'shadow' },
  { id: 'thunderseal-glyph', name: 'Glifo do Selo Trovejante', type: 'trap', element: 'Raio', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'zap' },
  { id: 'mistwoven-barrier', name: 'Barreira Tecida em Névoa', type: 'trap', element: 'Vento', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'wind' },
  // ETAPA 9 · expansão para 300 cartas
  { id: 'crystal-crown-serpent', name: 'Serpente da Coroa de Cristal', type: 'monster', element: 'Cristal', atk: 2200, def: 1800, cost: 6, rarity: 'Lendária', description: 'Uma guardiã prismática que protege os antigos santuários.', art: 'crystal' },
  { id: 'mosslight-bear', name: 'Urso da Luz de Musgo', type: 'monster', element: 'Natureza', atk: 1800, def: 2300, cost: 5, rarity: 'Épica', description: 'Seus passos fazem florescer clareiras escondidas.', art: 'nature' },
  { id: 'azure-tempest-hawk', name: 'Falcão da Tempestade Azul', type: 'monster', element: 'Raio', atk: 2100, def: 1600, cost: 5, rarity: 'Épica', description: 'Cruza nuvens distantes guiado por relâmpagos azuis.', art: 'zap' },
  { id: 'golden-hour-stag', name: 'Cervo da Hora Dourada', type: 'monster', element: 'Luz', atk: 1700, def: 2100, cost: 5, rarity: 'Épica', description: 'Sua presença anuncia um novo ciclo de esperança.', art: 'light' },
  { id: 'deepcurrent-otter', name: 'Lontra das Correntes Profundas', type: 'monster', element: 'Água', atk: 1500, def: 1900, cost: 4, rarity: 'Rara', description: 'Desliza por rios subterrâneos de águas cristalinas.', art: 'water' },
  { id: 'emberglass-salamander', name: 'Salamandra do Vidro Incandescente', type: 'monster', element: 'Fogo', atk: 1900, def: 1500, cost: 4, rarity: 'Rara', description: 'Uma chama viva dança através de suas escamas brilhantes.', art: 'fire' },
  { id: 'silvercloud-crane', name: 'Garça das Nuvens Prateadas', type: 'monster', element: 'Vento', atk: 1600, def: 2000, cost: 4, rarity: 'Rara', description: 'Suas asas conduzem brisas tranquilas pelos vales.', art: 'wind' },
  { id: 'nightbloom-moth', name: 'Mariposa da Flor Noturna', type: 'monster', element: 'Sombra', atk: 1400, def: 1800, cost: 3, rarity: 'Comum', description: 'Floresce sob a luz das estrelas e protege jardins adormecidos.', art: 'shadow' },
  { id: 'runestone-badger', name: 'Texugo da Pedra Rúnica', type: 'monster', element: 'Arcano', atk: 1300, def: 2400, cost: 4, rarity: 'Rara', description: 'Decifra inscrições antigas nas profundezas da montanha.', art: 'arcane' },
  { id: 'frostcrown-wolf', name: 'Lobo da Coroa de Geada', type: 'monster', element: 'Gelo', atk: 2100, def: 1700, cost: 5, rarity: 'Épica', description: 'Sua trilha cintila como prata sobre a neve.', art: 'crystal' },
  { id: 'sunmetal-phoenix', name: 'Fênix do Metal Solar', type: 'monster', element: 'Metal', atk: 2300, def: 1900, cost: 6, rarity: 'Lendária', description: 'Renova suas penas metálicas sob o primeiro raio do dia.', art: 'metal' },
  { id: 'moonriver-dolphin', name: 'Golfinho do Rio Lunar', type: 'monster', element: 'Lua', atk: 1600, def: 2100, cost: 4, rarity: 'Rara', description: 'Salta entre reflexos prateados em águas serenas.', art: 'moon' },
  { id: 'opal-dune-sphinx', name: 'Esfinge das Dunas de Opala', type: 'monster', element: 'Terra', atk: 2000, def: 2200, cost: 6, rarity: 'Lendária', description: 'Guarda enigmas e caminhos sob areias luminosas.', art: 'mountain' },
  { id: 'stardust-hummingbird', name: 'Beija-flor da Poeira Estelar', type: 'monster', element: 'Cosmo', atk: 1500, def: 1400, cost: 3, rarity: 'Rara', description: 'Suas asas deixam rastros de luz pelo céu noturno.', art: 'crown' },
  { id: 'ironbark-moose', name: 'Alce da Casca de Ferro', type: 'monster', element: 'Metal', atk: 1700, def: 2300, cost: 5, rarity: 'Épica', description: 'Uma armadura natural protege as florestas antigas.', art: 'metal' },
  { id: 'misty-cove-seal', name: 'Foca da Enseada Nebulosa', type: 'monster', element: 'Água', atk: 1400, def: 2200, cost: 4, rarity: 'Rara', description: 'Acolhe viajantes em enseadas escondidas pela névoa.', art: 'water' },
  { id: 'sunpetal-unicorn', name: 'Unicórnio das Pétalas Solares', type: 'monster', element: 'Luz', atk: 2200, def: 1700, cost: 6, rarity: 'Lendária', description: 'Sua crina espalha brilho e serenidade pelo campo.', art: 'light' },
  { id: 'twilight-rune-dragon', name: 'Dragão Rúnico do Entardecer', type: 'monster', element: 'Arcano', atk: 2400, def: 2000, cost: 7, rarity: 'Lendária', description: 'Símbolos ancestrais brilham em suas escamas ao anoitecer.', art: 'arcane' },
  { id: 'river-of-renewal', name: 'Rio da Renovação', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Uma corrente restauradora recupera 700 pontos de vida.', effect: 'heal', art: 'water' },
  { id: 'starforge-flash', name: 'Clarão da Forja Estelar', type: 'spell', element: 'Cosmo', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Energia cósmica causa 650 pontos de dano ao rival.', effect: 'burn', art: 'crown' },
  { id: 'ancient-study-scroll', name: 'Pergaminho do Estudo Antigo', type: 'spell', element: 'Arcano', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Conhecimento esquecido permite comprar duas cartas.', effect: 'draw', art: 'arcane' },
  { id: 'verdant-guardian-call', name: 'Chamado do Guardião Verde', type: 'spell', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Seu próximo monstro recebe +400 de ataque.', effect: 'boost', art: 'nature' },
  { id: 'sunrise-flare', name: 'Clarão do Nascer do Sol', type: 'spell', element: 'Luz', atk: 0, def: 0, cost: 4, rarity: 'Épica', description: 'Um raio dourado causa 650 pontos de dano ao rival.', effect: 'burn', art: 'light' },
  { id: 'calm-moon-waters', name: 'Águas Calmas da Lua', type: 'spell', element: 'Lua', atk: 0, def: 0, cost: 2, rarity: 'Comum', description: 'O reflexo lunar restaura 700 pontos de vida.', effect: 'heal', art: 'moon' },
  { id: 'echoes-of-the-deep', name: 'Ecos do Mar Profundo', type: 'spell', element: 'Água', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Ecos antigos permitem comprar duas cartas.', effect: 'draw', art: 'water' },
  { id: 'prism-vine-cage', name: 'Gaiola das Vinhas Prismáticas', type: 'trap', element: 'Natureza', atk: 0, def: 0, cost: 3, rarity: 'Épica', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'nature' },
  { id: 'frosted-sky-seal', name: 'Selo do Céu Congelado', type: 'trap', element: 'Gelo', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'crystal' },
  { id: 'obsidian-reflection', name: 'Reflexo de Obsidiana', type: 'trap', element: 'Sombra', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'shadow' },
  { id: 'storm-rune-prison', name: 'Prisão da Runa Tempestuosa', type: 'trap', element: 'Raio', atk: 0, def: 0, cost: 4, rarity: 'Lendária', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'zap' },
  { id: 'silvermist-ward', name: 'Proteção da Névoa Prateada', type: 'trap', element: 'Vento', atk: 0, def: 0, cost: 3, rarity: 'Rara', description: 'Interrompe o próximo ataque inimigo e causa 500 pontos de dano ao rival.', effect: 'snare', art: 'wind' },
];

const artIcons: Record<string, LucideIcon> = {
  fire: Flame, water: Waves, nature: Leaf, wind: Orbit, crystal: Gem,
  light: Sparkles, shadow: Orbit, metal: Shield, zap: Zap, moon: Orbit,
  mountain: Gem, arcane: WandSparkles, crown: Crown, target: Target, ward: ShieldAlert,
};
const artColors: Record<string, string> = {
  fire: 'from-orange-300 via-red-600 to-rose-950', water: 'from-cyan-200 via-blue-600 to-slate-950',
  nature: 'from-lime-200 via-emerald-600 to-green-950', wind: 'from-sky-100 via-teal-400 to-indigo-950',
  crystal: 'from-violet-200 via-indigo-500 to-slate-950', light: 'from-yellow-100 via-amber-400 to-orange-900',
  shadow: 'from-fuchsia-300 via-purple-800 to-slate-950', metal: 'from-slate-200 via-slate-500 to-slate-950',
  zap: 'from-yellow-100 via-amber-400 to-indigo-950', moon: 'from-indigo-100 via-blue-500 to-violet-950',
  mountain: 'from-stone-200 via-amber-700 to-slate-950', arcane: 'from-fuchsia-200 via-violet-600 to-indigo-950',
  crown: 'from-amber-100 via-yellow-500 to-purple-950', target: 'from-red-200 via-rose-600 to-slate-950',
  ward: 'from-teal-100 via-cyan-600 to-slate-950',
};
const typeLabels: Record<CardType, string> = { monster: 'MONSTRO', spell: 'MAGIA', trap: 'ARMADILHA' };
const typeColors: Record<CardType, string> = {
  monster: 'from-amber-300 via-orange-500 to-rose-800',
  spell: 'from-cyan-300 via-blue-600 to-indigo-950',
  trap: 'from-fuchsia-300 via-violet-600 to-slate-950',
};
const rarityStyles: Record<string, string> = {
  Comum: 'border-slate-400/40 shadow-slate-500/10',
  Rara: 'border-cyan-300/60 shadow-cyan-400/20',
  Épica: 'border-violet-300/70 shadow-violet-400/25',
  Lendária: 'border-amber-200 shadow-amber-300/40',
};

function shuffle<T,>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeDeck(prefix: string, selectedIds?: string[]): Card[] {
  const selected = selectedIds ? cardLibrary.filter(card => selectedIds.includes(card.id)) : cardLibrary;
  const copies = selected.flatMap(card => {
    const index = cardLibrary.findIndex(item => item.id === card.id);
    return Array.from({ length: card.type === 'monster' ? 2 : 1 }, (_, copy) => ({
      ...card, uid: prefix + '-' + index + '-' + copy,
    }));
  });
  return shuffle(copies);
}

function createGame(selectedIds?: string[]): GameState {
  const deck = makeDeck('player', selectedIds);
  const enemyDeck = makeDeck('rival');
  return {
    usedCardIds: [],
    playerHp: 4000, enemyHp: 4000, energy: 3, maxEnergy: 3, hand: deck.slice(0, 5), deck: deck.slice(5),
    enemyDeck, playerField: [null, null, null], enemyField: [null, null, null],
    traps: [null, null, null], turn: 'player', round: 1, summonUsed: false,
    attacked: [], boost: 0, log: ['O duelo começou. Sua vez: invoque uma criatura ou prepare uma estratégia.'],
    result: null,
  };
}

function CardFace({ card, compact = false, selected = false, onClick, disabled = false, affordable = true }: {
  card: Card; compact?: boolean; selected?: boolean; onClick?: () => void; disabled?: boolean; affordable?: boolean;
}) {
  const Art = artIcons[card.art] ?? Sparkles;
  return (
    <button type="button" onClick={onClick} disabled={disabled || !onClick}
      aria-label={`${card.name}, ${typeLabels[card.type]}, ${card.rarity}, custo ${card.cost}${card.type === 'monster' ? `, ataque ${card.atk}, defesa ${card.def}` : ''}. ${card.description}`}
      aria-pressed={selected}
      className={`card-forge group relative flex shrink-0 flex-col overflow-hidden rounded-xl border-2 text-left shadow-lg transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${rarityStyles[card.rarity] ?? 'border-white/20'} ${compact ? 'w-[112px] min-h-[164px]' : 'w-full min-h-[154px]'} ${selected ? 'z-10 -translate-y-2 ring-2 ring-amber-300/50 shadow-[0_0_28px_rgba(251,191,36,.55)]' : 'hover:-translate-y-1 hover:brightness-110'} ${disabled ? 'cursor-default' : 'cursor-pointer'} ${!affordable ? 'opacity-65 saturate-75' : ''}`}
      style={{ background: 'linear-gradient(155deg,#18243d 0%,#0a1022 55%,#111a31 100%)' }}>
      <div className={`card-art relative mx-1 mt-1 overflow-hidden rounded-lg bg-gradient-to-br ${artColors[card.art] ?? typeColors[card.type]} ${compact ? 'h-[86px]' : 'h-[112px]'}`}>
        <div className="pointer-events-none absolute inset-0 opacity-45" style={{ backgroundImage: 'radial-gradient(circle at 18% 22%,rgba(255,255,255,.95) 0 1px,transparent 2px),radial-gradient(circle at 78% 30%,rgba(255,255,255,.8) 0 1px,transparent 2px),radial-gradient(circle at 62% 78%,rgba(255,255,255,.75) 0 1px,transparent 2px),linear-gradient(125deg,transparent 18%,rgba(255,255,255,.3) 48%,transparent 72%)', backgroundSize: '19px 19px,27px 27px,23px 23px,220% 100%' }} />
        <div className="pointer-events-none absolute -left-8 -top-10 h-28 w-28 rounded-full border border-white/25" />
        <div className="pointer-events-none absolute -bottom-12 -right-8 h-36 w-36 rounded-full border border-white/20" />
        <div className="pointer-events-none absolute inset-x-3 top-3 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent" />
        <div className="pointer-events-none absolute inset-x-3 bottom-3 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="absolute h-[82%] w-[82%] rounded-full border border-white/20" style={{ transform: `rotate(${(card.id.length * 17) % 90}deg) scaleX(.72)` }} />
          <div className="absolute h-[68%] w-[68%] rotate-45 border border-white/20" />
          <div className="absolute h-[48%] w-[48%] rounded-full border border-white/25 shadow-[0_0_34px_rgba(255,255,255,.2)]" />
          <div className="absolute left-[16%] top-[24%] opacity-35" style={{ transform: `rotate(-${(card.id.length * 11) % 35}deg)` }}>
            <Art className={compact ? 'h-5 w-5 text-white' : 'h-7 w-7 text-white'} strokeWidth={1} />
          </div>
          <div className="absolute bottom-[22%] right-[15%] opacity-30" style={{ transform: `rotate(${(card.name.length * 7) % 45}deg)` }}>
            <Art className={compact ? 'h-4 w-4 text-white' : 'h-6 w-6 text-white'} strokeWidth={1} />
          </div>
          <div className="relative flex items-center justify-center">
            <div className="absolute h-[5.4rem] w-[5.4rem] rounded-full bg-white/10 blur-xl" />
            <div className="relative rounded-full border border-white/65 bg-slate-950/30 p-3 shadow-[0_0_28px_rgba(255,255,255,.32)] backdrop-blur-sm transition-transform duration-500 group-hover:scale-110"
              style={{ transform: `rotate(${(card.id.charCodeAt(0) || 0) % 13 - 6}deg)` }}>
              <Art className={`${compact ? 'h-9 w-9' : 'h-12 w-12'} text-white drop-shadow-[0_3px_10px_rgba(0,0,0,.8)]`} strokeWidth={1.25} />
            </div>
          </div>
          <div className="absolute inset-x-[12%] top-1/2 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <div className="absolute left-1/2 top-[12%] h-[76%] w-px bg-gradient-to-b from-transparent via-white/25 to-transparent" />
        </div>
        {!affordable && <span className="absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-rose-200/40 bg-slate-950/90 px-2 py-1 text-[7px] font-black tracking-wider text-rose-200 shadow-lg">ENERGIA INSUFICIENTE</span>}
        {card.rarity === 'Lendária' && <div className="pointer-events-none absolute inset-0 rounded-lg ring-2 ring-inset ring-amber-100/75 shadow-[inset_0_0_30px_rgba(253,230,138,.42)]" />}
        {card.rarity === 'Épica' && <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-violet-100/65 shadow-[inset_0_0_24px_rgba(196,181,253,.32)]" />}
        <span className="absolute left-2 top-2 rounded border border-white/35 bg-slate-950/45 px-1.5 py-0.5 text-[7px] font-black tracking-[.18em] text-white/90">{typeLabels[card.type]}</span>
        <span className="absolute bottom-1 right-1 rounded border border-white/25 bg-black/45 px-1.5 py-0.5 text-[8px] font-black tracking-widest text-white">{card.element.toUpperCase()}</span>
      </div>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-1.5">
        <div className="flex items-center justify-between gap-1">
          <span className="line-clamp-1 text-[10px] font-black leading-tight text-white">{card.name}</span>
          <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[7px] font-black uppercase tracking-wider ${card.rarity === 'Lendária' ? 'bg-amber-300/20 text-amber-200' : card.rarity === 'Épica' ? 'bg-violet-300/15 text-violet-200' : card.rarity === 'Rara' ? 'bg-cyan-300/15 text-cyan-200' : 'bg-slate-300/10 text-slate-300'}`}>{card.rarity}</span>
        </div>
        <span className="mt-1 text-[8px] font-bold tracking-[.16em] text-cyan-200/80">{typeLabels[card.type]}</span>
        <p className="mt-1 line-clamp-2 text-[9px] leading-snug text-slate-300/80">{card.description}</p>
        {card.type === 'monster' ? (
          <div className="mt-auto grid grid-cols-2 gap-1 border-t border-white/10 pt-1.5 text-[9px] font-black">
            <span className="rounded-md bg-rose-400/10 px-1 py-1 text-center text-rose-200">⚔ ATQ {card.atk.toLocaleString('pt-BR')}</span><span className="rounded-md bg-sky-400/10 px-1 py-1 text-center text-sky-100">◈ DEF {card.def.toLocaleString('pt-BR')}</span>
          </div>
        ) : <span className="mt-auto pt-1.5 text-[8px] font-bold text-amber-200">{card.rarity.toUpperCase()}</span>}
      </div>
      <span className="absolute right-2 top-2 rounded-full border border-white/40 bg-slate-950/70 px-1.5 py-0.5 text-[9px] font-black text-amber-200">{card.cost}</span>
    </button>
  );
}

function LifeBar({ label, hp, player }: { label: string; hp: number; player?: boolean }) {
  const percentage = Math.max(0, Math.min(100, hp / 4000 * 100));
  return <div className="min-w-0 flex-1">
    <div className="mb-1 flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-[.18em] text-slate-300">
      <span>{label}</span><span className={player ? 'text-sky-200' : 'text-rose-300'}>{hp.toLocaleString('pt-BR')} PV</span>
    </div>
    <div className={`h-3 overflow-hidden rounded-full border bg-black/50 p-[2px] ${player ? 'border-sky-200/40 shadow-[0_0_14px_rgba(56,189,248,.18)]' : 'border-rose-200/40 shadow-[0_0_14px_rgba(248,113,113,.18)]'}`}>
      <div className={`h-full rounded-full transition-all duration-500 ${player ? 'bg-gradient-to-r from-blue-700 via-sky-500 to-cyan-200' : 'bg-gradient-to-r from-red-800 via-rose-500 to-orange-300'}`} style={{ width: percentage + '%' }} />
    </div>
  </div>;
}

export function CardDuelGame() {
  const [game, setGame] = useState<GameState>(createGame);
  const [selectedHand, setSelectedHand] = useState<number | null>(null);
  const [notice, setNotice] = useState('Escolha uma carta da sua mão para começar.');
  const [showRules, setShowRules] = useState(false);
  const [wins, setWins] = useState(0);
  const [losses, setLosses] = useState(0);
  const [mastery, setMastery] = useState<CardMastery>({});
  const [shards, setShards] = useState(0);
  const [packReveal, setPackReveal] = useState<Card[]>([]);
  const [selectedDeckIds, setSelectedDeckIds] = useState<string[]>(() => cardLibrary.map(card => card.id));
  const [deckEditorOpen, setDeckEditorOpen] = useState(false);
  const processedResult = useRef<string | null>(null);
  const selectedCard = selectedHand === null ? null : game.hand[selectedHand] ?? null;

  useEffect(() => {
    try {
      const savedDeck = window.localStorage.getItem('trilha-ether-custom-deck-v1');
      if (savedDeck) {
        const parsed = JSON.parse(savedDeck);
        if (Array.isArray(parsed)) {
          const valid = parsed.filter((id): id is string => typeof id === 'string' && cardLibrary.some(card => card.id === id));
          if (valid.length >= 8) setSelectedDeckIds(valid);
        }
      }
      const saved = window.localStorage.getItem('trilha-ether-card-mastery-v1');
      if (saved) setMastery(JSON.parse(saved) as CardMastery);
      const savedShards = Number(window.localStorage.getItem('trilha-ether-shards-v1') ?? '0');
      if (Number.isFinite(savedShards) && savedShards >= 0) setShards(savedShards);
    } catch { setMastery({}); }
  }, []);

  useEffect(() => {
    if (!game.result || processedResult.current === game.result) return;
    processedResult.current = game.result;
    if (game.result === 'victory') setWins(value => value + 1);
    if (game.result === 'defeat') setLosses(value => value + 1);
    const reward = game.result === 'victory' ? 30 : 15;
    const shardReward = game.result === 'victory' ? 100 : 25;
    setShards(current => {
      const total = current + shardReward;
      try { window.localStorage.setItem('trilha-ether-shards-v1', String(total)); } catch { /* armazenamento pode estar indisponível */ }
      return total;
    });
    const updated = { ...mastery };
    [...new Set(game.usedCardIds)].forEach(id => { updated[id] = (updated[id] ?? 0) + reward; });
    setMastery(updated);
    try { window.localStorage.setItem('trilha-ether-card-mastery-v1', JSON.stringify(updated)); } catch { /* armazenamento pode estar indisponível */ }
  }, [game.result, game.usedCardIds, mastery]);
  const monstersOnField = game.playerField.filter(Boolean).length;
  function toggleStance(index: number) {
    if (!canPlay || game.attacked.includes(index)) return;
    const monster = game.playerField[index];
    if (!monster) return;
    const stance = monster.stance === 'defense' ? 'attack' : 'defense';
    const next = { ...game, playerField: game.playerField.map((item, slot) => slot === index ? { ...item, stance } : item) };
    setGame(updateLog(next, monster.name + ' mudou para posição de ' + (stance === 'defense' ? 'defesa.' : 'ataque.')));
    setNotice('Posição alterada para ' + (stance === 'defense' ? 'defesa' : 'ataque') + '.');
  }
  const canPlay = game.turn === 'player' && !game.result;
  const deckComposition = {
    monster: cardLibrary.filter(card => card.type === 'monster' && selectedDeckIds.includes(card.id)).length,
    spell: cardLibrary.filter(card => card.type === 'spell' && selectedDeckIds.includes(card.id)).length,
    trap: cardLibrary.filter(card => card.type === 'trap' && selectedDeckIds.includes(card.id)).length,
  };
  const deckAdvice = selectedDeckIds.length < 8
    ? 'Selecione pelo menos 8 tipos para montar seu baralho.'
    : deckComposition.monster < 5
      ? 'Dica: inclua mais monstros para manter opções de invocação durante o duelo.'
      : deckComposition.spell + deckComposition.trap === 0
        ? 'Seu baralho está sem magias e armadilhas. Adicione algumas cartas de suporte.'
        : deckComposition.spell + deckComposition.trap > deckComposition.monster
          ? 'Há mais cartas de suporte do que monstros. Considere equilibrar a composição.'
          : deckComposition.trap === 0
            ? 'Dica: algumas armadilhas podem ajudar a responder aos ataques do rival.'
            : 'Composição variada! Ajuste as proporções conforme sua estratégia.';

  const lastLogs = useMemo(() => game.log.slice(-4).reverse(), [game.log]);

  function updateLog(state: GameState, message: string): GameState {
    return { ...state, log: [...state.log, message].slice(-12) };
  }

  function finishIfNeeded(state: GameState): GameState {
    if (state.enemyHp <= 0) {

      return { ...state, enemyHp: 0, turn: 'ended', result: 'victory', log: [...state.log, 'Vitória! Você dominou o campo com estratégia.'] };
    }
    if (state.playerHp <= 0) {

      return { ...state, playerHp: 0, turn: 'ended', result: 'defeat', log: [...state.log, 'Fim do duelo. Ajuste sua estratégia e tente novamente.'] };
    }
    return state;
  }

  function playSelected() {
    if (!canPlay || selectedHand === null) return;
    const card = game.hand[selectedHand];
    if (!card) return;
    if (card.cost > game.energy) { setNotice('Energia insuficiente. Encerre o turno para recarregar e aumentar sua energia máxima.'); return; }
    if (card.type === 'monster') {
      if (game.summonUsed) { setNotice('Você já invocou um monstro neste turno.'); return; }
      const slot = game.playerField.findIndex(item => item === null);
      if (slot < 0) { setNotice('Seu campo de monstros está cheio.'); return; }
      const cardLevel = Math.min(5, Math.floor((mastery[card.id] ?? 0) / 100) + 1);
      const cardBonus = (cardLevel - 1) * 50;
      const summoned = { ...card, stance: 'attack' as const, atk: card.atk + game.boost + cardBonus, def: card.def + cardBonus };
      let next: GameState = { ...game, usedCardIds: [...game.usedCardIds, card.id], energy: game.energy - card.cost, hand: game.hand.filter((_, index) => index !== selectedHand), playerField: game.playerField.map((item, index) => index === slot ? summoned : item), summonUsed: true, boost: 0 };
      if (summoned.summonEffect === 'restore') next.playerHp = Math.min(4000, next.playerHp + 400);
      if (summoned.summonEffect === 'eclipse') next.enemyHp = Math.max(0, next.enemyHp - 350);
      next = updateLog(next, summoned.name + ' entrou no campo!' + (summoned.summonEffect === 'restore' ? ' Sua habilidade restaurou 400 PV.' : summoned.summonEffect === 'eclipse' ? ' Sua habilidade causou 350 de dano ao rival.' : ''));
      next = finishIfNeeded(next);
      setGame(next);
      setNotice('Monstro invocado! Você pode atacar ou preparar uma armadilha.');
      setSelectedHand(null);
      return;
    }
    if (card.type === 'trap') {
      const slot = game.traps.findIndex(item => item === null);
      if (slot < 0) { setNotice('Todas as zonas de armadilha estão ocupadas.'); return; }
      const next = { ...game, usedCardIds: [...game.usedCardIds, card.id], energy: game.energy - card.cost, hand: game.hand.filter((_, index) => index !== selectedHand), traps: game.traps.map((item, index) => index === slot ? card : item) };
      setGame(updateLog(next, 'Uma armadilha foi preparada em segredo.'));
      setNotice('Armadilha preparada. Ela será ativada quando o rival atacar.');
      setSelectedHand(null);
      return;
    }
    let next: GameState = { ...game, usedCardIds: [...game.usedCardIds, card.id], energy: game.energy - card.cost, hand: game.hand.filter((_, index) => index !== selectedHand) };
    const hasLightAlly = next.playerField.some(monster => monster?.element === 'Luz');
    const hasFireAlly = next.playerField.some(monster => monster?.element === 'Fogo');
    if (card.effect === 'heal') next.playerHp = Math.min(4000, next.playerHp + (hasLightAlly ? 1000 : 700));
    if (card.effect === 'burn') next.enemyHp = Math.max(0, next.enemyHp - (hasFireAlly ? 950 : 650));
    let drawnCount = 0;
    if (card.effect === 'draw') {
      const drawn = next.deck.slice(0, 2);
      drawnCount = drawn.length;
      next.deck = next.deck.slice(drawnCount);
      next.hand = [...next.hand, ...drawn];
    }
    if (card.effect === 'boost') next.boost += next.playerField.some(monster => monster?.element === 'Natureza') ? 600 : 400;
    const comboMessage = card.effect === 'heal' && hasLightAlly ? ' Sinergia de Luz: cura ampliada!' : card.effect === 'burn' && hasFireAlly ? ' Sinergia de Fogo: dano ampliado!' : card.effect === 'boost' && next.playerField.some(monster => monster?.element === 'Natureza') ? ' Sinergia da Natureza: fortalecimento ampliado!' : '';
    const effectDescription = card.effect === 'draw'
      ? (drawnCount > 0 ? 'Você comprou ' + drawnCount + (drawnCount === 1 ? ' carta.' : ' cartas.') : 'Seu baralho está vazio; nenhuma carta foi comprada.')
      : card.description;
    next = finishIfNeeded(updateLog(next, card.name + ' foi ativada. ' + effectDescription + comboMessage));
    setGame(next);
    setNotice(card.effect === 'draw'
      ? (drawnCount > 0 ? drawnCount + (drawnCount === 1 ? ' carta adicionada à sua mão.' : ' cartas adicionadas à sua mão.') : 'Seu baralho está vazio.')
      : 'Magia resolvida com sucesso.');
    setSelectedHand(null);
  }

  function attackWith(index: number) {
    if (!canPlay || game.attacked.includes(index)) return;
    const attacker = game.playerField[index];
    if (!attacker) return;
    if (attacker.stance === 'defense') { setNotice('Mude o monstro para posição de ataque antes de atacar.'); return; }
    const targetIndex = game.enemyField.reduce((bestIndex, card, index, field) => {
      if (!card) return bestIndex;
      if (bestIndex < 0) return index;
      const current = field[bestIndex];
      if (!current) return index;
      const currentValue = current.stance === 'defense' ? current.def : current.atk;
      const candidateValue = card.stance === 'defense' ? card.def : card.atk;
      return candidateValue < currentValue ? index : bestIndex;
    }, -1);
    let next: GameState = { ...game, attacked: [...game.attacked, index] };
    if (targetIndex < 0) {
      next.enemyHp = Math.max(0, next.enemyHp - attacker.atk);
      next = updateLog(next, attacker.name + ' atacou diretamente: ' + attacker.atk + ' de dano!');
    } else {
      const defender = next.enemyField[targetIndex];
      if (!defender) return;
      const defendingValue = defender.stance === 'defense' ? defender.def : defender.atk;
      if (attacker.atk > defendingValue) {
        next.enemyField = next.enemyField.map((item, slot) => slot === targetIndex ? null : item);
        if (defender.stance !== 'defense') next.enemyHp = Math.max(0, next.enemyHp - (attacker.atk - defendingValue));
        next = updateLog(next, attacker.name + ' venceu o confronto contra ' + defender.name + (defender.stance === 'defense' ? ' em defesa!' : ' em ataque!'));
      } else if (attacker.atk < defendingValue) {
        next.playerField = next.playerField.map((item, slot) => slot === index ? null : item);
        if (defender.stance !== 'defense') next.playerHp = Math.max(0, next.playerHp - (defendingValue - attacker.atk));
        next = updateLog(next, defender.name + ' resistiu ao ataque e repeliu ' + attacker.name + '.');
      } else {
        next.playerField = next.playerField.map((item, slot) => slot === index ? null : item);
        next.enemyField = next.enemyField.map((item, slot) => slot === targetIndex ? null : item);
        next = updateLog(next, 'As forças se igualaram: os dois monstros deixaram o campo.');
      }
    }
    setGame(finishIfNeeded(next));
    setNotice('Ataque resolvido. Observe o campo antes de escolher sua próxima jogada.');
  }

  function endTurn() {
    if (!canPlay) return;
    let next: GameState = { ...game, turn: 'enemy' };
    const emptyEnemySlot = next.enemyField.findIndex(item => item === null);
    if (emptyEnemySlot >= 0) {
      const playerThreats = next.playerField.filter((card): card is Card => Boolean(card));
      const availableMonsters = next.enemyDeck
        .filter(card => card.type === 'monster')
        .map(card => {
          const strongestThreat = playerThreats.reduce((best, threat) => {
            const threatPower = threat.stance === 'defense' ? threat.def : threat.atk;
            return Math.max(best, threatPower);
          }, 0);
          const canAttackSafely = playerThreats.some(threat =>
            card.atk > (threat.stance === 'defense' ? threat.def : threat.atk)
          );
          const canDefendSafely = playerThreats.some(threat => card.def >= threat.atk);
          const stance = !playerThreats.length || canAttackSafely || (!canDefendSafely && card.atk >= card.def)
            ? 'attack' as const
            : 'defense' as const;
          const matchupValue = !playerThreats.length
            ? card.atk * 0.7 + card.def * 0.3
            : stance === 'attack'
              ? card.atk - strongestThreat * 0.35 + card.def * 0.15
              : card.def - strongestThreat * 0.2 + card.atk * 0.15;
          return { card, stance, score: matchupValue };
        })
        .sort((a, b) => b.score - a.score);
      // O rival considera o campo antes de escolher: tenta superar ameaças ou montar uma defesa útil.
      const candidatePool = availableMonsters.slice(0, Math.min(3, availableMonsters.length));
      const chosenOption = candidatePool.length
        ? candidatePool[Math.floor(Math.random() * candidatePool.length)]
        : undefined;
      const chosen = chosenOption?.card;
      if (chosen) {
        const stance = chosenOption.stance;
        const card = { ...chosen, stance };
        next.enemyDeck = next.enemyDeck.filter(item => item.uid !== chosen.uid);
        next.enemyField = next.enemyField.map((item, index) => index === emptyEnemySlot ? card : item);
        if (card.summonEffect === 'restore') next.enemyHp = Math.min(4000, next.enemyHp + 400);
        if (card.summonEffect === 'eclipse') next.playerHp = Math.max(0, next.playerHp - 350);
        next = updateLog(next, 'O rival analisou o campo e invocou ' + card.name + ' em posição de ' + (stance === 'defense' ? 'defesa.' : 'ataque.') + (card.summonEffect === 'restore' ? ' A Fênix restaurou 400 PV.' : card.summonEffect === 'eclipse' ? ' O Dragão do Eclipse causou 350 de dano.' : ''));
        next = finishIfNeeded(next);
      }
    }

    // Cada criatura do rival pode atacar uma vez durante a fase inimiga.
    for (let attackerIndex = 0; attackerIndex < next.enemyField.length; attackerIndex++) {
      const enemyAttacker = next.enemyField[attackerIndex];
      if (!enemyAttacker || enemyAttacker.stance === 'defense' || next.result) continue;

      const trapIndex = next.traps.findIndex(Boolean);
      if (trapIndex >= 0) {
        const trap = next.traps[trapIndex];
        next.traps = next.traps.map((item, index) => index === trapIndex ? null : item);
        next.enemyHp = Math.max(0, next.enemyHp - (trap?.id === 'thorn-prison' ? 700 : 500));
        next = updateLog(next, (trap?.name ?? 'Armadilha') + ' foi ativada! Um ataque inimigo foi anulado.');
        if (next.enemyHp <= 0) break;
        continue;
      }

      const playerTargets = next.playerField
        .map((card, index) => ({
          card,
          index,
          value: card ? (card.stance === 'defense' ? card.def : card.atk) : Infinity,
        }))
        .filter((target): target is { card: Card; index: number; value: number } => Boolean(target.card));
      // Primeiro procura um confronto que possa vencer; só recua para o alvo mais fraco se nenhum for favorável.
      const winningTarget = playerTargets
        .filter(target => enemyAttacker.atk >= target.value)
        .sort((a, b) => a.value - b.value)[0];
      const fallbackTarget = playerTargets.sort((a, b) => a.value - b.value)[0];
      const playerTarget = (winningTarget ?? fallbackTarget)?.index ?? -1;
      if (playerTarget >= 0) {
        const defender = next.playerField[playerTarget];
        if (!defender) continue;
        const defendingValue = defender.stance === 'defense' ? defender.def : defender.atk;
        if (enemyAttacker.atk < defendingValue) {
          next = updateLog(next, enemyAttacker.name + ' avaliou a defesa de ' + defender.name + ' e recuou para evitar perder o confronto.');
          continue;
        }
        if (enemyAttacker.atk > defendingValue) {
          next.playerField = next.playerField.map((item, index) => index === playerTarget ? null : item);
          if (defender.stance !== 'defense') next.playerHp = Math.max(0, next.playerHp - (enemyAttacker.atk - defendingValue));
          next = updateLog(next, enemyAttacker.name + ' venceu o confronto contra ' + defender.name + '.');
        } else if (enemyAttacker.atk < defendingValue) {
          next.enemyField = next.enemyField.map(item => item?.uid === enemyAttacker.uid ? null : item);
          if (defender.stance !== 'defense') next.enemyHp = Math.max(0, next.enemyHp - (defendingValue - enemyAttacker.atk));
          next = updateLog(next, defender.name + ' bloqueou o ataque de ' + enemyAttacker.name + '.');
        } else {
          next.playerField = next.playerField.map((item, index) => index === playerTarget ? null : item);
          next.enemyField = next.enemyField.map(item => item?.uid === enemyAttacker.uid ? null : item);
          next = updateLog(next, 'O confronto terminou empatado. Ambos os monstros foram removidos.');
        }
      } else {
        next.playerHp = Math.max(0, next.playerHp - enemyAttacker.atk);
        next = updateLog(next, 'O rival atacou diretamente e causou ' + enemyAttacker.atk + ' de dano.');
      }
      if (next.playerHp <= 0 || next.enemyHp <= 0) break;
    }
    next = finishIfNeeded(next);
    if (next.result) { setGame(next); return; }
    const drawn = next.deck[0];
    next = {
      ...next, turn: 'player', round: next.round + 1, summonUsed: false, attacked: [], maxEnergy: Math.min(10, next.maxEnergy + 1), energy: Math.min(10, next.maxEnergy + 1),
      deck: next.deck.slice(drawn ? 1 : 0),
      hand: drawn ? [...next.hand, drawn] : next.hand,
    };
    next = updateLog(next, drawn ? 'Sua vez! Uma carta foi comprada.' : 'Sua vez! Seu baralho acabou: use bem sua mão.');
    setGame(next);
    setSelectedHand(null);
    setNotice('Seu turno começou. Planeje sua próxima jogada.');
  }

  function openBoosterPack() {
    if (shards < 150) {
      setNotice('Você precisa de 150 fragmentos para abrir um pacote. Vença duelos para ganhar mais!');
      return;
    }
    const rarityRoll = () => {
      const roll = Math.random();
      return roll < 0.55 ? 'Comum' : roll < 0.85 ? 'Rara' : roll < 0.97 ? 'Épica' : 'Lendária';
    };
    const revealed = Array.from({ length: 3 }, (_, index) => {
      const rarity = rarityRoll();
      const pool = cardLibrary.filter(card => card.rarity === rarity);
      const fallback = cardLibrary.filter(card => card.rarity === 'Comum');
      const chosen = (pool.length ? pool : fallback)[Math.floor(Math.random() * (pool.length || fallback.length))];
      return { ...chosen, uid: 'pack-' + Date.now() + '-' + index };
    });
    const remaining = shards - 150;
    setShards(remaining);
    try { window.localStorage.setItem('trilha-ether-shards-v1', String(remaining)); } catch { /* armazenamento pode estar indisponível */ }
    const updated = { ...mastery };
    revealed.forEach(card => { updated[card.id] = (updated[card.id] ?? 0) + 20; });
    setMastery(updated);
    try { window.localStorage.setItem('trilha-ether-card-mastery-v1', JSON.stringify(updated)); } catch { /* armazenamento pode estar indisponível */ }
    setPackReveal(revealed);
    setNotice('Pacote aberto! Cada carta revelada recebeu 20 XP de maestria.');
  }

  function toggleDeckCard(id: string) {
    setSelectedDeckIds(current => {
      const exists = current.includes(id);
      if (exists && current.length <= 8) {
        setNotice('Seu baralho precisa ter pelo menos 8 tipos de cartas.');
        return current;
      }
      const updated = exists ? current.filter(item => item !== id) : [...current, id];
      try { window.localStorage.setItem('trilha-ether-custom-deck-v1', JSON.stringify(updated)); } catch { /* armazenamento pode estar indisponível */ }
      return updated;
    });
  }

  function restart() {
    processedResult.current = null;
    setGame(createGame(selectedDeckIds));
    setSelectedHand(null);
    setNotice('Novo duelo iniciado. Boa estratégia!');
  }

  return (
    <section className="relative overflow-hidden rounded-[28px] border border-amber-200/20 bg-[#070d1d] p-3 text-white shadow-2xl sm:p-5">
      <style>{`
        @keyframes ether-shimmer { 0% { transform: translateX(-140%) rotate(18deg); } 100% { transform: translateX(240%) rotate(18deg); } }
        @keyframes ether-pulse { 0%,100% { box-shadow: 0 0 14px rgba(34,211,238,.08); } 50% { box-shadow: 0 0 25px rgba(34,211,238,.2); } }
        .card-forge { position: relative; isolation: isolate; }
        .card-forge:not(:disabled)::after { content: ''; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: linear-gradient(110deg,transparent 25%,rgba(255,255,255,.11) 45%,transparent 65%); transform: translateX(-140%); transition: transform .65s ease; }
        .card-forge:not(:disabled):hover::after { transform: translateX(140%); }
        .card-art { animation: ether-pulse 3.5s ease-in-out infinite; }
      `}</style>
      <div className="pointer-events-none absolute inset-0 opacity-40" style={{ background: 'radial-gradient(ellipse at 50% -10%, rgba(79,70,229,.42), transparent 55%), radial-gradient(ellipse at 100% 70%, rgba(14,165,233,.12), transparent 42%)' }} />
      <div className="relative z-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl border border-amber-200/30 bg-gradient-to-br from-amber-300/20 to-violet-500/20 p-3 text-amber-200 shadow-lg"><Crown size={25}/></div>
            <div><p className="text-[9px] font-black tracking-[.32em] text-amber-200/80">DUEL ARENA · EDIÇÃO MASTER</p><h3 className="text-xl font-black tracking-tight sm:text-2xl">Lendas do Éter</h3><p className="text-xs text-slate-400">Duelo estratégico de monstros, magias e armadilhas</p></div>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setDeckEditorOpen(value => !value)} className="rounded-xl border border-cyan-200/25 bg-cyan-300/10 px-3 py-2 text-xs font-bold text-cyan-100 hover:bg-cyan-300/20"><Shield size={14} className="mr-1 inline"/>Montar baralho</button>
            <button type="button" onClick={() => setShowRules(value => !value)} className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"><BookOpen size={14} className="mr-1 inline"/>Regras</button>
            <button type="button" onClick={restart} className="rounded-xl border border-amber-200/30 bg-amber-300/10 px-3 py-2 text-xs font-bold text-amber-100 hover:bg-amber-300/20"><RefreshCw size={14} className="mr-1 inline"/>Novo duelo</button>
          </div>
        </div>

        {showRules && <div className="mb-4 rounded-2xl border border-cyan-200/20 bg-cyan-950/30 p-3 text-xs leading-relaxed text-slate-200"><strong className="text-cyan-200">Como jogar:</strong> invoque um monstro por turno, alterne entre posição de ataque e defesa antes de atacar, use magias para mudar o duelo e prepare armadilhas para deter o rival. Seus monstros atacam uma vez por turno. Em posição de defesa, o monstro usa DEF e não causa perda de PV ao ser superado. Quando não houver defensor inimigo, o ataque atinge os pontos de vida do rival. Vença reduzindo os 4.000 PV dele a zero.</div>}

        {deckEditorOpen && <div className="mb-4 rounded-2xl border border-cyan-200/25 bg-slate-900/95 p-3">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div><p className="text-[10px] font-black tracking-[.2em] text-cyan-200">CONSTRUTOR DE BARALHO</p><p className="text-[9px] text-slate-400">Escolha as cartas que deseja levar para o próximo duelo. Mínimo: 8 tipos.</p></div>
            <span className="rounded-full bg-cyan-300/10 px-3 py-1 text-[10px] font-black text-cyan-100">{selectedDeckIds.length}/{cardLibrary.length} selecionadas</span>
          </div>
          <div className="mb-3 grid grid-cols-3 gap-2">
            {(['monster', 'spell', 'trap'] as CardType[]).map(type => {
              const count = cardLibrary.filter(card => card.type === type && selectedDeckIds.includes(card.id)).length;
              return <div key={type} className="rounded-lg border border-white/10 bg-black/20 px-2 py-2 text-center">
                <span className="block text-[8px] font-black tracking-widest text-slate-500">{typeLabels[type]}</span>
                <strong className="text-sm text-cyan-100">{count}</strong>
                <span className="block text-[8px] text-slate-500">tipos escolhidos</span>
              </div>;
            })}
          </div>
          <p className="mb-3 rounded-lg border border-amber-200/15 bg-amber-200/[.05] px-3 py-2 text-[9px] leading-relaxed text-amber-100/90" role="status">DICA DE ESTRATÉGIA · {deckAdvice}</p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {cardLibrary.map(card => <button key={card.id} type="button" onClick={() => toggleDeckCard(card.id)} className={'flex min-w-0 items-center gap-2 rounded-xl border p-2 text-left transition ' + (selectedDeckIds.includes(card.id) ? 'border-cyan-200/40 bg-cyan-300/10' : 'border-white/10 bg-black/20 opacity-60')}>
              <span className={'flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[10px] font-black ' + (selectedDeckIds.includes(card.id) ? 'bg-cyan-300 text-slate-950' : 'bg-white/10 text-slate-400')}>{selectedDeckIds.includes(card.id) ? '✓' : '+'}</span>
              <span className="min-w-0"><span className="block truncate text-[9px] font-bold text-white">{card.name}</span><span className="block text-[8px] text-slate-400">{typeLabels[card.type]} · {card.rarity}</span></span>
            </button>)}
          </div>
          <p className="mt-3 text-[9px] text-emerald-200">Baralho salvo automaticamente neste dispositivo. As alterações entram no próximo duelo.</p>
          <button type="button" onClick={() => setDeckEditorOpen(false)} className="mt-2 w-full rounded-xl bg-cyan-300/15 px-3 py-2 text-[10px] font-black text-cyan-100">CONCLUIR BARALHO</button>
        </div>}

        <div className="mb-3 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-white/10 bg-white/[.04] p-2"><span className="block text-[8px] font-bold tracking-widest text-slate-500">RODADA</span><strong className="text-lg">{game.round}</strong></div>
          <div className="rounded-xl border border-white/10 bg-white/[.04] p-2 text-center"><span className="block text-[8px] font-bold tracking-widest text-slate-500">BARALHO</span><strong className="text-lg">{game.deck.length}</strong><span className="text-[9px] text-slate-500"> cartas restantes</span><span className="mt-1 block text-[7px] font-bold tracking-wider text-cyan-200/55">PILHA DE COMPRA</span></div>
          <div className="rounded-xl border border-white/10 bg-white/[.04] p-2 text-right"><span className="block text-[8px] font-bold tracking-widest text-slate-500">VITÓRIAS</span><strong className="text-lg text-amber-200">{wins}</strong><span className="text-[9px] text-slate-500"> / {losses} derrotas</span></div>
        </div>

        <div className="relative isolate mb-4 overflow-hidden rounded-[26px] border border-slate-500/30 p-2 shadow-[0_25px_70px_rgba(0,0,0,.55)] sm:p-3" style={{ background: 'radial-gradient(circle at 50% 0%, rgba(226,232,240,.20), transparent 24%), linear-gradient(90deg, rgba(8,35,76,.96) 0%, rgba(10,19,37,.98) 49.5%, rgba(54,12,22,.98) 50.5%, rgba(76,12,22,.96) 100%), repeating-linear-gradient(0deg, rgba(255,255,255,.035) 0 2px, transparent 2px 42px)' }}>
          <div className="pointer-events-none absolute inset-0 -z-10 opacity-50" style={{ backgroundImage: 'radial-gradient(ellipse at 15% 30%, rgba(37,99,235,.35), transparent 42%), radial-gradient(ellipse at 85% 30%, rgba(220,38,38,.34), transparent 42%), repeating-linear-gradient(135deg, transparent 0 22px, rgba(255,255,255,.025) 23px 24px)' }}/>
          <div className="relative mb-3 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/35 px-3 py-2">
            <div className="flex min-w-0 items-center gap-2 text-sky-200"><Shield size={18}/><span className="truncate text-[9px] font-black tracking-[.2em] sm:text-[10px]">BASTIÃO AZUL · VOCÊ</span></div>
            <div className="flex shrink-0 flex-col items-center rounded-xl border border-amber-200/30 bg-black/55 px-3 py-1.5 shadow-[0_0_18px_rgba(251,191,36,.10)]">
              <span className="text-[8px] font-black tracking-[.22em] text-amber-100 sm:text-[9px]">ARENA DO ÉTER</span>
              <span className="mt-0.5 flex items-center gap-1.5 text-[7px] font-bold tracking-[.16em] text-slate-300"><span className={`h-1.5 w-1.5 rounded-full ${game.turn === 'player' ? 'bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,.9)]' : game.turn === 'enemy' ? 'bg-rose-300 shadow-[0_0_8px_rgba(253,164,175,.9)]' : 'bg-slate-500'}`}/>{game.turn === 'player' ? 'SEU TURNO' : game.turn === 'enemy' ? 'TURNO DO RIVAL' : 'DUELO ENCERRADO'} · RODADA {game.round}</span>
            </div>
            <div className="flex min-w-0 items-center gap-2 text-rose-200"><span className="truncate text-[9px] font-black tracking-[.2em] sm:text-[10px]">GUARDIÃO SOMBRIO</span><Orbit size={18}/></div>
          </div>
          <div className="relative grid grid-cols-1 gap-2 lg:grid-cols-2 lg:gap-3">
        <div className="order-2 rounded-2xl border border-rose-300/30 bg-black/30 p-3 shadow-inner lg:order-2">
          <div className="mb-2 flex items-center gap-2"><div className="rounded-lg bg-rose-400/15 p-1.5 text-rose-200"><Orbit size={16}/></div><div className="min-w-0 flex-1"><p className="text-[10px] font-black tracking-[.2em] text-rose-200">RIVAL · GUARDIÃO SOMBRIO</p><p className="text-[9px] text-slate-500">Oponente controlado pelo jogo</p></div><span className="rounded-full border border-rose-200/20 bg-rose-300/10 px-2 py-1 text-[9px] font-bold text-rose-200">OPONENTE</span></div>
          <LifeBar label="Pontos de vida" hp={game.enemyHp}/>
          <div className="mb-2 mt-4 flex items-center justify-between text-[8px] font-black tracking-[.2em] text-rose-200/70"><span>ZONA DE MONSTROS</span><span>{game.enemyField.filter(Boolean).length}/3 OCUPADAS</span></div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {game.enemyField.map((card, index) => <div key={index} className="relative isolate flex min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-rose-200/30 bg-gradient-to-br from-rose-950/35 via-black/35 to-slate-950/60 p-1 shadow-[inset_0_0_22px_rgba(244,63,94,.08)]">
              {card ? <><div className="pointer-events-none absolute inset-2 rounded-lg bg-rose-500/10 blur-xl"/><CardFace card={card} compact disabled/><span className="mt-1 rounded-full border border-rose-200/25 bg-rose-950/70 px-2 py-0.5 text-[7px] font-black tracking-[.16em] text-rose-100">{card.stance === 'defense' ? 'POSIÇÃO DE DEFESA' : 'POSIÇÃO DE ATAQUE'}</span></> : <div className="text-center text-[9px] font-bold tracking-widest text-rose-100/30"><Shield size={22} className="mx-auto mb-1"/>ZONA {index + 1}<span className="mt-1 block text-[7px] text-rose-200/30">ESPAÇO LIVRE</span></div>}
            </div>)}
          </div>
        </div>

        <div className="order-3 my-2 flex items-center justify-center gap-3 text-[9px] font-black tracking-[.24em] text-amber-200/60 lg:hidden"><span className="h-px flex-1 bg-gradient-to-r from-transparent to-amber-200/30"/><Swords size={15}/> CAMPO DE DUELO <span className="h-px flex-1 bg-gradient-to-l from-transparent to-amber-200/30"/></div>

        <div className="order-1 rounded-2xl border border-sky-300/30 bg-black/30 p-3 shadow-inner lg:order-1">
          <div className="mb-2 flex items-center gap-2"><div className="rounded-lg bg-sky-300/15 p-1.5 text-sky-200"><Shield size={16}/></div><div className="min-w-0 flex-1"><p className="text-[10px] font-black tracking-[.2em] text-sky-200">SEU CAMPO · ESTRATEGISTA</p><p className="text-[9px] text-slate-500">Prepare sua linha de defesa e ataque</p></div><span className="rounded-full border border-sky-200/20 bg-sky-300/10 px-2 py-1 text-[9px] font-bold text-sky-200">VOCÊ</span></div>
          <LifeBar label="Pontos de vida" hp={game.playerHp} player/>
          <div className="mb-2 mt-4 flex items-center justify-between text-[8px] font-black tracking-[.2em] text-sky-200/80"><span>ZONA DE MONSTROS</span><span>{monstersOnField}/3 OCUPADAS</span></div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {game.playerField.map((card, index) => <div key={index} className="relative isolate flex min-h-[190px] flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed border-sky-200/35 bg-gradient-to-br from-blue-950/40 via-black/35 to-slate-950/60 p-1 shadow-[inset_0_0_22px_rgba(56,189,248,.09)]">
              {card ? <><div className="pointer-events-none absolute inset-2 rounded-lg bg-sky-500/10 blur-xl"/><CardFace card={card} compact disabled/><div className="mt-1 grid w-full grid-cols-2 gap-1"><button type="button" disabled={!canPlay || game.attacked.includes(index)} onClick={() => toggleStance(index)} className="rounded-lg bg-sky-500/15 px-1 py-1.5 text-[8px] font-black text-sky-100 disabled:opacity-35">{card.stance === 'defense' ? 'EM DEFESA' : 'EM ATAQUE'}</button><button type="button" disabled={!canPlay || game.attacked.includes(index)} onClick={() => attackWith(index)} className="flex items-center justify-center gap-1 rounded-lg bg-rose-500/15 px-1 py-1.5 text-[9px] font-black text-rose-200 disabled:opacity-35"><Swords size={11}/>{game.attacked.includes(index) ? 'ATACOU' : 'ATACAR'}</button></div></> : <div className="text-center text-[9px] font-bold tracking-widest text-sky-100/35"><Plus size={22} className="mx-auto mb-1"/>ZONA {index + 1}<span className="mt-1 block text-[7px] text-sky-200/35">ESPAÇO LIVRE</span></div>}
            </div>)}
          </div>
          <div className="mb-2 mt-4 flex items-center justify-between text-[8px] font-black tracking-[.2em] text-violet-200/80"><span>ZONA DE ARMADILHAS</span><span>{game.traps.filter(Boolean).length}/3 PREPARADAS</span></div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {game.traps.map((card, index) => <div key={index} className={`relative flex min-h-[62px] items-center justify-center overflow-hidden rounded-lg border px-1 text-center transition-all ${card ? 'border-violet-200/45 bg-gradient-to-br from-violet-900/55 via-slate-950/80 to-fuchsia-950/45 shadow-[inset_0_0_18px_rgba(167,139,250,.16),0_0_12px_rgba(139,92,246,.10)]' : 'border-dashed border-violet-200/20 bg-violet-950/20'}`}>
              {card ? <><div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(216,180,254,.16),transparent_70%)]"/><div className="relative flex flex-col items-center gap-1"><div className="flex h-7 w-7 items-center justify-center rounded-md border border-violet-100/40 bg-violet-950/80 text-violet-100 shadow-[0_0_12px_rgba(196,181,253,.25)]"><ShieldAlert size={16}/></div><span className="text-[8px] font-black tracking-[.12em] text-violet-100">ARMADILHA OCULTA</span><span className="text-[7px] font-bold text-violet-200/55">PRONTA PARA ATIVAR</span></div></> : <span className="text-[8px] font-bold tracking-widest text-violet-100/25">ZONA {index + 1} · VAZIA</span>}
            </div>)}
          </div>
        </div>
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:flex">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-amber-200/60 bg-slate-950/95 text-amber-100 shadow-[0_0_28px_rgba(251,191,36,.28)]">
              <Swords size={30}/>
            </div>
          </div>
        </div>
        </div>

        <div className="mt-3 rounded-2xl border border-white/10 bg-slate-900/80 p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><div><p className="text-[10px] font-black tracking-[.2em] text-amber-200">SUA MÃO</p><p className="text-[9px] text-slate-500">{game.hand.length} cartas disponíveis · {monstersOnField}/3 monstros no campo</p></div><span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-2 py-1 text-[9px] font-black text-cyan-100"><Zap size={11} className="mr-1 inline"/>ENERGIA {game.energy}/{game.maxEnergy}</span><span className="rounded-full bg-white/5 px-2 py-1 text-[9px] font-bold text-slate-300">{game.turn === 'player' ? 'SEU TURNO' : game.turn === 'enemy' ? 'TURNO DO RIVAL' : 'DUELO ENCERRADO'}</span></div>
          <div className="flex gap-2 overflow-x-auto px-1 pb-3 pt-1">
            {game.hand.map((card, index) => <CardFace key={card.uid} card={card} affordable={card.cost <= game.energy} selected={selectedHand === index} onClick={() => { setSelectedHand(index); setNotice(card.name + ' selecionada. ' + card.description); }} disabled={!canPlay}/>)}
            {!game.hand.length && <p className="w-full py-8 text-center text-xs text-slate-500">Sua mão está vazia. Encerre o turno para comprar uma carta.</p>}
          </div>
          {selectedCard && <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-200/20 bg-amber-200/5 p-2">
            <div className="min-w-0 flex-1"><p className="text-[10px] font-black text-amber-100">{selectedCard.name}</p><p className="text-[9px] text-slate-400">{selectedCard.description}</p></div>
            <button type="button" onClick={playSelected} disabled={!canPlay} className="rounded-lg bg-gradient-to-r from-amber-300 to-orange-400 px-3 py-2 text-[10px] font-black text-slate-950 shadow-lg disabled:opacity-40">{selectedCard.type === 'monster' ? 'INVOCAR' : selectedCard.type === 'trap' ? 'PREPARAR' : 'ATIVAR'}</button>
          </div>}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="min-h-8 flex-1 text-[10px] leading-relaxed text-slate-400" role="status">{notice}</p>
            <button type="button" onClick={endTurn} disabled={!canPlay} className="rounded-xl border border-cyan-200/25 bg-cyan-300/10 px-4 py-2.5 text-[10px] font-black tracking-wider text-cyan-100 transition hover:bg-cyan-300/20 disabled:opacity-35">ENCERRAR TURNO <ArrowUpRight size={13} className="ml-1 inline"/></button>
          </div>
        </div>

        <div className="mt-3 rounded-2xl border border-violet-200/20 bg-gradient-to-br from-violet-950/35 to-slate-950 p-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0"><p className="text-[10px] font-black tracking-[.2em] text-violet-200">LOJA · PACOTES DO ÉTER</p><p className="mt-1 text-[9px] text-slate-400">Ganhe fragmentos nos duelos e abra pacotes com 3 cartas surpresa.</p><p className="mt-2 text-sm font-black text-amber-200">◆ {shards} fragmentos</p></div>
            <button type="button" onClick={openBoosterPack} disabled={shards < 150} className="rounded-xl border border-violet-200/30 bg-violet-300/15 px-4 py-3 text-[10px] font-black text-violet-100 disabled:cursor-not-allowed disabled:opacity-40">ABRIR PACOTE · 150 ◆</button>
          </div>
          {packReveal.length > 0 && <div className="mt-3 rounded-xl border border-amber-200/20 bg-black/25 p-2"><div className="mb-2 flex items-center justify-between"><p className="text-[9px] font-black tracking-widest text-amber-200">CARTAS REVELADAS</p><button type="button" onClick={() => setPackReveal([])} className="text-[9px] font-bold text-slate-400">FECHAR</button></div><div className="grid grid-cols-3 gap-2">{packReveal.map((card, index) => <div key={card.uid} className="min-w-0"><CardFace card={card} compact disabled/><p className="mt-1 text-center text-[8px] font-bold text-emerald-200">+20 XP</p></div>)}</div></div>}
          <p className="mt-2 text-[8px] text-slate-500">Recompensas: +100 fragmentos por vitória e +25 por participação. Os pacotes concedem cartas aleatórias da coleção atual e experiência de maestria.</p>
        </div>

        <div className="mt-3 rounded-2xl border border-amber-200/15 bg-amber-200/[.04] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><div><p className="text-[10px] font-black tracking-[.2em] text-amber-200">COLEÇÃO · MESTRIA</p><p className="text-[9px] text-slate-500">Cartas usadas ganham experiência ao fim do duelo.</p></div><span className="rounded-full bg-amber-200/10 px-2 py-1 text-[9px] font-bold text-amber-100">+30 XP vitória · +15 XP participação</span></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {cardLibrary.filter(card => card.type === 'monster').slice(0, 6).map(card => {
              const xp = mastery[card.id] ?? 0;
              const level = Math.min(5, Math.floor(xp / 100) + 1);
              return <div key={card.id} className="rounded-xl border border-white/10 bg-black/20 p-2"><div className="flex items-center justify-between gap-1"><span className="truncate text-[9px] font-bold text-slate-200">{card.name}</span><span className="shrink-0 rounded bg-amber-200/10 px-1.5 py-0.5 text-[8px] font-black text-amber-100">NÍV. {level}</span></div><div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-cyan-300" style={{ width: (level >= 5 ? 100 : xp % 100) + '%' }}/></div><p className="mt-1 text-[8px] text-slate-500">{xp} XP · {level >= 5 ? 'nível máximo' : (100 - xp % 100) + ' XP para evoluir'}</p>{level > 1 && <p className="mt-1 text-[8px] font-bold text-emerald-200">+{(level - 1) * 50} ATQ / DEF ao invocar</p>}</div>;
            })}
          </div>
        </div>

        <div className="mt-3 grid gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-black/20 p-3"><div className="mb-2 flex items-center gap-2 text-[9px] font-black tracking-widest text-amber-200"><WandSparkles size={13}/> EFEITO ATIVO</div><p className="text-[10px] text-slate-400">{game.boost > 0 ? 'Próximo monstro recebe +' + game.boost + ' ATQ.' : 'Nenhum efeito aguardando resolução.'}</p></div>
          <div className="rounded-xl border border-white/10 bg-black/20 p-3"><div className="mb-2 flex items-center gap-2 text-[9px] font-black tracking-widest text-cyan-200"><Target size={13}/> REGISTRO DO DUELO</div><div className="space-y-1">{lastLogs.map((line, index) => <p key={index} className="text-[9px] leading-relaxed text-slate-400">• {line}</p>)}</div></div>
        </div>

        {game.result && <div className="absolute inset-0 z-20 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl border border-amber-200/30 bg-gradient-to-br from-slate-900 to-indigo-950 p-6 text-center shadow-2xl">
            <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl border border-amber-200/30 bg-amber-200/10 text-amber-200">{game.result === 'victory' ? <Trophy size={32}/> : <ShieldAlert size={32}/>}</div>
            <p className="text-[9px] font-black tracking-[.3em] text-amber-200">LENDAS DO ÉTER</p>
            <h4 className="mt-2 text-2xl font-black">{game.result === 'victory' ? 'Vitória lendária!' : 'Fim do duelo'}</h4>
            <p className="mt-2 text-xs text-slate-400">{game.result === 'victory' ? 'Sua estratégia venceu o Guardião Sombrio.' : 'Toda batalha ensina uma nova estratégia.'}</p>
            <button type="button" onClick={restart} className="mt-5 w-full rounded-xl bg-gradient-to-r from-amber-300 to-orange-400 px-4 py-3 text-xs font-black text-slate-950"><RefreshCw size={14} className="mr-2 inline"/>JOGAR NOVAMENTE</button>
          </div>
        </div>}
      </div>
    </section>
  );
}
