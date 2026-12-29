export const GAME_WIDTH = 300;
export const GAME_HEIGHT = 400;
export const MAX_LIFE = 3;
export const GAME_SECONDS = 45;

export type Hud = { score: number; life: number; time: number };
type Item = { kind: 'pearl' | 'heart' | 'jelly'; x: number; y: number; v: number; hit: boolean };
type Bubble = { x: number; y: number; r: number; v: number };
type Handlers = { onHud: (hud: Hud) => void; onEnd: (hud: Hud) => void };

const W = GAME_WIDTH;
const H = GAME_HEIGHT;

const newState = () => ({
  x: W / 2,
  score: 0,
  life: MAX_LIFE,
  time: GAME_SECONDS,
  items: [] as Item[],
  bubbles: [] as Bubble[],
  spawnIn: 0,
  invincible: 0,
  now: 0,
});

/** 버디 다이브: 캔버스에 직접 그리는 게임. 화면 위 점수판과 안내창은 React가 그립니다. */
export function createDiveGame(canvas: HTMLCanvasElement, { onHud, onEnd }: Handlers) {
  const ctx = canvas.getContext('2d')!;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = false;

  let state = newState();
  let running = false;
  let frame = 0;
  let hudKey = '';
  const keys = new Set<string>();

  const rect = (x: number, y: number, w: number, h: number, color: string) => {
    ctx.fillStyle = color;
    ctx.fillRect(Math.round(x), Math.round(y), w, h);
  };

  const drawDiver = (x: number, y: number) => {
    rect(x - 9, y - 2, 4, 14, '#f0c030');
    rect(x - 5, y - 10, 10, 10, '#2b2b2b');
    rect(x - 3, y - 7, 6, 4, '#9fd0ea');
    rect(x - 2, y - 6, 2, 1, '#fff');
    rect(x - 6, y, 12, 12, '#1d3f63');
    rect(x - 6, y + 4, 12, 2, '#ef6f84');
    rect(x - 5, y + 12, 4, 6, '#1d3f63');
    rect(x + 1, y + 12, 4, 6, '#1d3f63');
    rect(x - 7, y + 17, 5, 3, '#ffd33d');
    rect(x + 2, y + 17, 5, 3, '#ffd33d');
  };

  const drawItem = ({ kind, x, y }: Item) => {
    if (kind === 'pearl') {
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      rect(x - 2, y - 3, 2, 2, '#cfe9f5');
    } else if (kind === 'heart') {
      const c = '#ef6f84';
      rect(x - 5, y - 4, 4, 2, c);
      rect(x + 1, y - 4, 4, 2, c);
      rect(x - 6, y - 2, 12, 4, c);
      rect(x - 4, y + 2, 8, 2, c);
      rect(x - 2, y + 4, 4, 2, c);
    } else {
      const c = '#d48cf0';
      rect(x - 7, y - 6, 14, 7, c);
      rect(x - 5, y - 8, 10, 2, c);
      rect(x - 3, y - 3, 2, 2, '#fff');
      for (let i = 0; i < 4; i++) rect(x - 6 + i * 4, y + 1 + Math.floor((state.now / 120 + i) % 2), 2, 7, c);
    }
  };

  const draw = () => {
    const sea = ctx.createLinearGradient(0, 0, 0, H);
    sea.addColorStop(0, '#1f7fb8');
    sea.addColorStop(1, '#073459');
    ctx.fillStyle = sea;
    ctx.fillRect(0, 0, W, H);

    ctx.globalAlpha = 0.12;
    ctx.fillStyle = '#fff';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(40 + i * 60, 0);
      ctx.lineTo(70 + i * 60, 0);
      ctx.lineTo(40 + i * 60 + (i % 2 ? 20 : -20), H);
      ctx.lineTo(20 + i * 60, H);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    ctx.strokeStyle = 'rgba(255,255,255,.5)';
    for (const b of state.bubbles) {
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.stroke();
    }

    rect(0, H - 14, W, 14, '#e8d3a8');
    for (let i = 0; i < W; i += 26) rect(i + 6, H - 22, 4, 8, '#3aa58a');
    state.items.forEach(drawItem);

    const blink = state.invincible > 0 && Math.floor(state.now / 80) % 2 === 1;
    if (!blink) drawDiver(state.x, H - 70);
  };

  const hud = (): Hud => ({ score: state.score, life: state.life, time: Math.max(0, Math.ceil(state.time)) });
  const emitHud = () => {
    const next = hud();
    const key = `${next.score}/${next.life}/${next.time}`;
    if (key === hudKey) return;
    hudKey = key;
    onHud(next);
  };

  const step = (dt: number) => {
    const s = state;
    s.time -= dt;
    const speed = 1 + (GAME_SECONDS - s.time) / 30;

    if (keys.has('ArrowLeft')) s.x -= 220 * dt;
    if (keys.has('ArrowRight')) s.x += 220 * dt;
    s.x = Math.max(12, Math.min(W - 12, s.x));

    s.spawnIn -= dt;
    if (s.spawnIn <= 0) {
      s.spawnIn = 0.55 / speed;
      const roll = Math.random();
      s.items.push({
        kind: roll < 0.6 ? 'pearl' : roll < 0.72 ? 'heart' : 'jelly',
        x: 16 + Math.random() * (W - 32),
        y: H + 10,
        v: (70 + Math.random() * 50) * speed,
        hit: false,
      });
    }

    if (Math.random() < 0.2) {
      s.bubbles.push({ x: Math.random() * W, y: H, r: 1 + Math.random() * 3, v: 30 + Math.random() * 40 });
    }
    s.bubbles.forEach((b) => (b.y -= b.v * dt));
    s.bubbles = s.bubbles.filter((b) => b.y > -5);

    s.invincible -= dt;
    for (const item of s.items) {
      item.y -= item.v * dt;
      const touching = Math.abs(item.x - s.x) < 14 && Math.abs(item.y - (H - 64)) < 16;
      if (item.hit || !touching) continue;
      if (item.kind !== 'jelly') {
        item.hit = true;
        s.score += item.kind === 'heart' ? 30 : 10;
      } else if (s.invincible <= 0) {
        item.hit = true;
        s.life -= 1;
        s.invincible = 1.2;
        navigator.vibrate?.(60);
      }
    }
    s.items = s.items.filter((item) => item.y > -20 && (!item.hit || item.kind === 'jelly'));
  };

  const loop = (ts: number) => {
    const dt = state.now ? Math.min(0.05, (ts - state.now) / 1000) : 0;
    state.now = ts;
    step(dt);
    emitHud();
    draw();
    if (state.life <= 0 || state.time <= 0) {
      running = false;
      onEnd(hud());
      return;
    }
    frame = requestAnimationFrame(loop);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (!running || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    keys.add(e.key);
    e.preventDefault();
  };
  const onKeyUp = (e: KeyboardEvent) => keys.delete(e.key);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  draw();

  return {
    start() {
      cancelAnimationFrame(frame);
      state = newState();
      running = true;
      emitHud();
      frame = requestAnimationFrame(loop);
    },
    moveTo(clientX: number) {
      if (!running) return;
      const box = canvas.getBoundingClientRect();
      state.x = ((clientX - box.left) / box.width) * W;
    },
    destroy() {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    },
  };
}
