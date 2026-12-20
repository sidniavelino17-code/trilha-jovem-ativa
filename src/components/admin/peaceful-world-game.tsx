import { useEffect, useRef, useState } from 'react';

type Player = { x: number; y: number; vx: number; vy: number; grounded: boolean };
const WIDTH = 960;
const HEIGHT = 540;
const WORLD_WIDTH = 16000;
const PLAYER_WIDTH = 28;
const PLAYER_HEIGHT = 42;
const SAVE_KEY = 'trilha-mundo-sereno-v1';
const TREE_COUNT = 52;
const ROCK_COUNT = 36;

function groundAt(x: number) {
  return 390 + Math.sin(x / 520) * 24 + Math.sin(x / 175) * 9 + Math.sin(x / 1180) * 18;
}

function hash(value: number) {
  const n = Math.sin(value * 127.1 + 311.7) * 43758.5453;
  return n - Math.floor(n);
}

export function PeacefulWorldGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const keys = useRef(new Set<string>());
  const player = useRef<Player>({ x: 120, y: 300, vx: 0, vy: 0, grounded: false });
  const camera = useRef(0);
  const collected = useRef(new Set<number>());
  const choppedTrees = useRef(new Set<number>());
  const minedRocks = useRef(new Set<number>());
  const builtBlocks = useRef(new Set<number>());
  const interactPressed = useRef(false);
  const buildPressed = useRef(false);
  const [flowerCount, setFlowerCount] = useState(0);
  const [woodCount, setWoodCount] = useState(0);
  const [stoneCount, setStoneCount] = useState(0);
  const woodRef = useRef(0);
  const stoneRef = useRef(0);
  const [message, setMessage] = useState('');
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SAVE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as { x?: number; flowers?: number[]; trees?: number[]; rocks?: number[]; blocks?: number[]; wood?: number; stone?: number };
        if (typeof parsed.x === 'number') player.current.x = Math.max(40, Math.min(WORLD_WIDTH - 80, parsed.x));
        if (Array.isArray(parsed.flowers)) {
          collected.current = new Set(parsed.flowers.filter((item) => Number.isInteger(item) && item >= 0));
          setFlowerCount(collected.current.size);
        }
        if (Array.isArray(parsed.trees)) choppedTrees.current = new Set(parsed.trees);
        if (Array.isArray(parsed.rocks)) minedRocks.current = new Set(parsed.rocks);
        if (Array.isArray(parsed.blocks)) builtBlocks.current = new Set(parsed.blocks);
        if (typeof parsed.wood === 'number') { woodRef.current = parsed.wood; setWoodCount(parsed.wood); }
        if (typeof parsed.stone === 'number') { stoneRef.current = parsed.stone; setStoneCount(parsed.stone); }
      }
    } catch {
      // O jogo continua normalmente mesmo se o armazenamento local estiver indisponível.
    }
  }, []);

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', ' ', 'a', 'A', 'd', 'D', 'w', 'W'].includes(event.key)) event.preventDefault();
      keys.current.add(event.key.toLowerCase() === ' ' ? 'space' : event.key.toLowerCase());
      if (event.key.toLowerCase() === 'e' && !event.repeat) interactPressed.current = true;
      if (event.key.toLowerCase() === 'b' && !event.repeat) buildPressed.current = true;
    };
    const up = (event: KeyboardEvent) => keys.current.delete(event.key.toLowerCase() === ' ' ? 'space' : event.key.toLowerCase());
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let frame = 0;
    let last = 0;
    let lastSave = 0;

    const draw = (time: number) => {
      const dt = Math.min((time - (last || time)) / 16.67, 2);
      last = time;
      const p = player.current;
      const left = keys.current.has('arrowleft') || keys.current.has('a');
      const right = keys.current.has('arrowright') || keys.current.has('d');
      const jump = keys.current.has('arrowup') || keys.current.has('w') || keys.current.has('space');

      if (!paused) {
        const direction = Number(right) - Number(left);
        p.vx += direction * 0.72 * dt;
        p.vx *= direction ? 0.88 : 0.78;
        p.vx = Math.max(-5.2, Math.min(5.2, p.vx));
        if (jump && p.grounded) {
          p.vy = -11.5;
          p.grounded = false;
        }
        p.vy = Math.min(13, p.vy + 0.58 * dt);
        p.x = Math.max(24, Math.min(WORLD_WIDTH - 48, p.x + p.vx * dt));
        p.y += p.vy * dt;
        const floor = groundAt(p.x);
        if (p.y + PLAYER_HEIGHT >= floor) {
          p.y = floor - PLAYER_HEIGHT;
          p.vy = 0;
          p.grounded = true;
        }

        camera.current += (Math.max(0, Math.min(WORLD_WIDTH - WIDTH, p.x - WIDTH * 0.38)) - camera.current) * 0.09;

        const saveWorld = (nextWood = woodRef.current, nextStone = stoneRef.current) => {
          try {
            window.localStorage.setItem(SAVE_KEY, JSON.stringify({
              x: p.x, flowers: [...collected.current], trees: [...choppedTrees.current],
              rocks: [...minedRocks.current], blocks: [...builtBlocks.current],
              wood: nextWood, stone: nextStone,
            }));
          } catch { /* armazenamento opcional */ }
        };

        if (interactPressed.current) {
          interactPressed.current = false;
          let nearestTree = -1;
          let nearestTreeDistance = 76;
          for (let i = 0; i < TREE_COUNT; i++) {
            const treeX = 170 + i * 310 + hash(i + 30) * 90;
            const distance = Math.abs(p.x + PLAYER_WIDTH / 2 - treeX);
            if (!choppedTrees.current.has(i) && distance < nearestTreeDistance) {
              nearestTree = i;
              nearestTreeDistance = distance;
            }
          }
          let nearestRock = -1;
          let nearestRockDistance = 76;
          for (let i = 0; i < ROCK_COUNT; i++) {
            const rockX = 420 + i * 445 + hash(i + 90) * 110;
            const distance = Math.abs(p.x + PLAYER_WIDTH / 2 - rockX);
            if (!minedRocks.current.has(i) && distance < nearestRockDistance) {
              nearestRock = i;
              nearestRockDistance = distance;
            }
          }
          if (nearestTree >= 0 && nearestTreeDistance <= nearestRockDistance) {
            choppedTrees.current.add(nearestTree);
            woodRef.current += 3;
            setWoodCount(woodRef.current);
            saveWorld();
            setMessage('Você encontrou 3 madeiras!');
          } else if (nearestRock >= 0) {
            minedRocks.current.add(nearestRock);
            stoneRef.current += 2;
            setStoneCount(stoneRef.current);
            saveWorld();
            setMessage('Você encontrou 2 pedras!');
          } else {
            setMessage('Aproxime-se de uma árvore ou pedra para coletar.');
          }
        }

        if (buildPressed.current) {
          buildPressed.current = false;
          const blockX = Math.round((p.x + 52) / 48);
          if (woodRef.current >= 3 && !builtBlocks.current.has(blockX)) {
            builtBlocks.current.add(blockX);
            woodRef.current -= 3;
            setWoodCount(woodRef.current);
            saveWorld();
            setMessage('Bloco de madeira colocado!');
          } else if (builtBlocks.current.has(blockX)) {
            setMessage('Já existe um bloco nesse lugar.');
          } else {
            setMessage('Você precisa de 3 madeiras para construir.');
          }
        }

        for (let i = Math.max(0, Math.floor((p.x - 100) / 410)); i < Math.min(40, Math.ceil((p.x + 100) / 410)); i++) {
          const flowerX = 260 + i * 410;
          const flowerY = groundAt(flowerX) - 25;
          if (!collected.current.has(i) && Math.abs(p.x + PLAYER_WIDTH / 2 - flowerX) < 27 && Math.abs(p.y + PLAYER_HEIGHT / 2 - flowerY) < 38) {
            collected.current.add(i);
            setFlowerCount(collected.current.size);
            try { window.localStorage.setItem(SAVE_KEY, JSON.stringify({ x: p.x, flowers: [...collected.current], trees: [...choppedTrees.current], rocks: [...minedRocks.current], blocks: [...builtBlocks.current], wood: woodRef.current, stone: stoneRef.current })); } catch { /* armazenamento opcional */ }
          }
        }
        if (time - lastSave > 3000) {
          lastSave = time;
          try { window.localStorage.setItem(SAVE_KEY, JSON.stringify({ x: p.x, flowers: [...collected.current], trees: [...choppedTrees.current], rocks: [...minedRocks.current], blocks: [...builtBlocks.current], wood: woodRef.current, stone: stoneRef.current })); } catch { /* armazenamento opcional */ }
        }
      }

      const cam = camera.current;
      const sky = ctx.createLinearGradient(0, 0, 0, HEIGHT);
      sky.addColorStop(0, '#9ed9ed');
      sky.addColorStop(0.66, '#d7edcf');
      sky.addColorStop(1, '#f5e7bf');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, WIDTH, HEIGHT);

      // Sol e nuvens
      ctx.fillStyle = '#fff0b5';
      ctx.beginPath(); ctx.arc(790 - cam * 0.035, 94, 42, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 7; i++) {
        const x = ((i * 205 - cam * 0.12) % (WIDTH + 240) + WIDTH + 240) % (WIDTH + 240) - 100;
        const y = 65 + hash(i + 4) * 100;
        ctx.fillStyle = 'rgba(255,255,255,0.72)';
        ctx.beginPath(); ctx.ellipse(x, y, 34, 12, 0, 0, Math.PI * 2); ctx.ellipse(x + 22, y - 7, 25, 15, 0, 0, Math.PI * 2); ctx.ellipse(x + 43, y, 28, 11, 0, 0, Math.PI * 2); ctx.fill();
      }

      // Montanhas distantes em camadas
      for (let layer = 0; layer < 2; layer++) {
        ctx.beginPath();
        ctx.moveTo(0, HEIGHT);
        for (let x = 0; x <= WIDTH + 20; x += 20) {
          const worldX = x + cam * (layer === 0 ? 0.16 : 0.28);
          const y = 285 + layer * 48 + Math.sin(worldX / (125 + layer * 40)) * 24 + Math.sin(worldX / 57) * 10;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(WIDTH, HEIGHT); ctx.closePath();
        ctx.fillStyle = layer === 0 ? '#9fc9a6' : '#78ad86'; ctx.fill();
      }

      // Chão contínuo
      ctx.beginPath();
      ctx.moveTo(0, HEIGHT);
      for (let x = 0; x <= WIDTH + 12; x += 8) ctx.lineTo(x, groundAt(x + cam));
      ctx.lineTo(WIDTH, HEIGHT); ctx.closePath();
      ctx.fillStyle = '#8a6046'; ctx.fill();
      ctx.beginPath();
      for (let x = 0; x <= WIDTH + 12; x += 8) {
        const y = groundAt(x + cam);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = '#5f9b58'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.stroke();

      // Pequenos blocos de terra e pedras
      for (let x = -((cam % 48)); x < WIDTH + 48; x += 48) {
        const y = groundAt(x + cam) + 22;
        ctx.fillStyle = '#a87955'; ctx.fillRect(x, y, 45, 17);
        ctx.fillStyle = '#c18c60'; ctx.fillRect(x + 5, y + 4, 9, 5);
      }

      // Árvores e arbustos distribuídos pelo mundo
      const firstTree = Math.max(0, Math.floor(cam / 310) - 1);
      const lastTree = Math.ceil((cam + WIDTH) / 310) + 1;
      for (let i = firstTree; i <= lastTree; i++) {
        if (choppedTrees.current.has(i)) continue;
        const worldX = 170 + i * 310 + hash(i + 30) * 90;
        const x = worldX - cam;
        const ground = groundAt(worldX);
        const treeHeight = 66 + hash(i + 8) * 38;
        ctx.fillStyle = '#80563e'; ctx.fillRect(x - 7, ground - treeHeight, 14, treeHeight);
        ctx.fillStyle = i % 2 ? '#3f8558' : '#4c9561';
        ctx.beginPath(); ctx.arc(x, ground - treeHeight, 29, 0, Math.PI * 2); ctx.arc(x - 19, ground - treeHeight + 12, 21, 0, Math.PI * 2); ctx.arc(x + 19, ground - treeHeight + 13, 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(202,231,153,0.6)'; ctx.fillRect(x - 10, ground - treeHeight - 14, 8, 7);
        ctx.fillStyle = '#6c9c59'; ctx.beginPath(); ctx.ellipse(x + 48, ground - 8, 20, 9, 0, 0, Math.PI * 2); ctx.fill();
      }


      // Pedras para coleta
      for (let i = Math.max(0, Math.floor((cam - 420) / 445)); i < Math.min(ROCK_COUNT, Math.ceil((cam + WIDTH - 420) / 445)); i++) {
        if (minedRocks.current.has(i)) continue;
        const worldX = 420 + i * 445 + hash(i + 90) * 110;
        const x = worldX - cam;
        const y = groundAt(worldX);
        ctx.fillStyle = '#87949a';
        ctx.beginPath(); ctx.ellipse(x, y - 8, 15, 10, -0.15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c3d0d0';
        ctx.beginPath(); ctx.ellipse(x - 4, y - 12, 5, 3, -0.3, 0, Math.PI * 2); ctx.fill();
      }

      // Blocos simples construídos pelo jogador
      for (const block of builtBlocks.current) {
        const worldX = block * 48;
        const x = worldX - cam;
        if (x < -50 || x > WIDTH + 50) continue;
        const y = groundAt(worldX);
        ctx.fillStyle = '#b98559'; ctx.fillRect(x - 21, y - 24, 42, 24);
        ctx.strokeStyle = '#805a40'; ctx.lineWidth = 2; ctx.strokeRect(x - 21, y - 24, 42, 24);
        ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.lineTo(x, y); ctx.stroke();
      }

      // Casinhas acolhedoras
      for (let i = 0; i < 5; i++) {
        const worldX = 1150 + i * 3000;
        const x = worldX - cam;
        if (x < -120 || x > WIDTH + 120) continue;
        const y = groundAt(worldX);
        ctx.fillStyle = '#f0d4a2'; ctx.fillRect(x - 35, y - 66, 70, 66);
        ctx.fillStyle = '#a65f4c'; ctx.beginPath(); ctx.moveTo(x - 45, y - 65); ctx.lineTo(x, y - 103); ctx.lineTo(x + 45, y - 65); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#76513d'; ctx.fillRect(x - 9, y - 38, 18, 38);
        ctx.fillStyle = '#9bc9d0'; ctx.fillRect(x - 27, y - 48, 13, 13); ctx.fillRect(x + 14, y - 48, 13, 13);
      }

      // Flores coletáveis
      for (let i = Math.max(0, Math.floor((cam - 260) / 410)); i < Math.min(40, Math.ceil((cam + WIDTH - 260) / 410)); i++) {
        if (collected.current.has(i)) continue;
        const worldX = 260 + i * 410;
        const x = worldX - cam;
        const y = groundAt(worldX) - 24;
        ctx.strokeStyle = '#477c49'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x, y + 7); ctx.lineTo(x, y + 22); ctx.stroke();
        ctx.fillStyle = ['#f4a6a0', '#f8d66d', '#c8b1e8'][i % 3];
        ctx.beginPath(); ctx.arc(x - 5, y, 5, 0, Math.PI * 2); ctx.arc(x + 5, y, 5, 0, Math.PI * 2); ctx.arc(x, y - 5, 5, 0, Math.PI * 2); ctx.arc(x, y + 5, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e8a94d'; ctx.beginPath(); ctx.arc(x, y, 3, 0, Math.PI * 2); ctx.fill();
      }

      // Personagem
      const px = p.x - cam;
      const py = p.y;
      ctx.fillStyle = 'rgba(40,60,40,0.18)'; ctx.beginPath(); ctx.ellipse(px + 14, groundAt(p.x) + 3, 19, 5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#4d6e9e'; ctx.fillRect(px + 4, py + 17, 20, 20);
      ctx.fillStyle = '#f0c69d'; ctx.fillRect(px + 5, py + 2, 19, 17);
      ctx.fillStyle = '#59433b'; ctx.fillRect(px + 3, py, 23, 7);
      ctx.fillStyle = '#344b72'; ctx.fillRect(px + 4, py + 36, 8, 6); ctx.fillRect(px + 17, py + 36, 8, 6);
      ctx.fillStyle = '#344b72'; ctx.fillRect(px + (p.vx < -0.3 ? -2 : 22), py + 21, 7, 15);
      ctx.fillStyle = '#5a4438'; ctx.fillRect(px + 18, py + 8, 3, 3);

      // Dica discreta no cenário
      ctx.fillStyle = 'rgba(35,65,48,0.72)'; ctx.font = '13px sans-serif'; ctx.fillText('Explore no seu ritmo', 22, 30);
      if (paused) {
        ctx.fillStyle = 'rgba(20,35,30,0.48)'; ctx.fillRect(0, 0, WIDTH, HEIGHT);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 30px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('Passeio pausado', WIDTH / 2, HEIGHT / 2); ctx.textAlign = 'left';
      }

      frame = window.requestAnimationFrame(draw);
    };
    frame = window.requestAnimationFrame(draw);
    return () => window.cancelAnimationFrame(frame);
  }, [paused]);

  function press(key: string) { keys.current.add(key); }
  function release(key: string) { keys.current.delete(key); }
  function resetPosition() {
    player.current.x = 120;
    player.current.y = groundAt(120) - PLAYER_HEIGHT;
    player.current.vx = 0;
    player.current.vy = 0;
    camera.current = 0;
    try { window.localStorage.setItem(SAVE_KEY, JSON.stringify({ x: 120, flowers: [...collected.current] })); } catch { /* armazenamento opcional */ }
  }

  return (
    <section className="space-y-4" aria-label="Jogo Mundo Sereno">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">Estúdio de jogos • ADM</p>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Mundo Sereno</h2>
          <p className="mt-1 text-sm text-muted-foreground">Um lugar para caminhar, descobrir e descansar.</p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          <span className="rounded-full border border-border bg-card px-3 py-2">🌼 {flowerCount}</span>
          <span className="rounded-full border border-border bg-card px-3 py-2">🪵 {woodCount}</span>
          <span className="rounded-full border border-border bg-card px-3 py-2">🪨 {stoneCount}</span>
        </div>
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
        <canvas ref={canvasRef} width={WIDTH} height={HEIGHT} className="block w-full" style={{ aspectRatio: '16 / 9', imageRendering: 'pixelated' }} aria-label="Mundo 2D: use as setas ou os botões para explorar" />
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-3 py-3">
          <p className="text-xs text-muted-foreground">← → mover · Espaço/↑ pular · E coletar · B construir</p>
          <div className="flex gap-2">
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted" onClick={() => setPaused(value => !value)}>{paused ? 'Continuar' : 'Pausar'}</button>
            <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm font-medium hover:bg-muted" onClick={resetPosition}>Voltar ao início</button>
          </div>
        </div>
      </div>

      {message && <p className="rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground" role="status">{message}</p>}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <button type="button" className="rounded-xl border border-border bg-card px-3 py-3 text-sm font-medium shadow-sm active:scale-95" onClick={() => { interactPressed.current = true; }}>✋ Coletar (E)</button>
        <button type="button" className="rounded-xl border border-border bg-card px-3 py-3 text-sm font-medium shadow-sm active:scale-95" onClick={() => { buildPressed.current = true; }}>🪵 Construir (3)</button>
      </div>
      <div className="grid grid-cols-3 gap-3 sm:max-w-xs">
        <button type="button" aria-label="Mover para a esquerda" className="rounded-xl border border-border bg-card py-4 text-2xl shadow-sm active:scale-95" onPointerDown={() => press('arrowleft')} onPointerUp={() => release('arrowleft')} onPointerLeave={() => release('arrowleft')} onPointerCancel={() => release('arrowleft')}>←</button>
        <button type="button" aria-label="Pular" className="rounded-xl border border-border bg-card py-4 text-2xl shadow-sm active:scale-95" onPointerDown={() => press('space')} onPointerUp={() => release('space')} onPointerLeave={() => release('space')} onPointerCancel={() => release('space')}>↑</button>
        <button type="button" aria-label="Mover para a direita" className="rounded-xl border border-border bg-card py-4 text-2xl shadow-sm active:scale-95" onPointerDown={() => press('arrowright')} onPointerUp={() => release('arrowright')} onPointerLeave={() => release('arrowright')} onPointerCancel={() => release('arrowright')}>→</button>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">O mundo é livre e sem inimigos ou cronômetros. Colete madeira e pedras, construa pequenos blocos e explore no seu ritmo. O progresso fica salvo neste aparelho ou navegador.</p>
    </section>
  );
}
