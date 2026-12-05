/* Original, procedurally generated architectural artwork.
   These are illustrations, not photographs of any real building. */

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Mood = 'dusk' | 'night' | 'dawn';
const moods = {
  dusk: { sky: ['#0a111a', '#1a2c44', '#52627a', '#d1a06c', '#f4cf98'], glow: '#f0c48a', far: '#243448', mid: '#142030', near: '#0a121b', win: ['#f3d9a4', '#e9c27e', '#f7e8c8', '#bfd4e6'], haze: '#e0b383' },
  night: { sky: ['#060a10', '#0c1622', '#16273a', '#27405a', '#4a6a86'], glow: '#7ea3c4', far: '#1a2a3c', mid: '#0f1a28', near: '#070d14', win: ['#f3d9a4', '#e9c27e', '#cfe0ef', '#f7e8c8'], haze: '#6f93b3' },
  dawn: { sky: ['#1b2b3f', '#46607a', '#9fb0bb', '#e6d3b6', '#f4e2c4'], glow: '#fbeccc', far: '#5d7388', mid: '#34495e', near: '#1a2a3b', win: ['#fff1cf', '#f6dca6', '#e9eef2', '#f0c98b'], haze: '#f3e0bf' },
} as const;

export function Skyline({ seed = 7, mood = 'dusk', tower = true, towerX = 0.64, uid }: { seed?: number; mood?: Mood; tower?: boolean; towerX?: number; uid?: string }) {
  const m = moods[mood];
  const id = uid ?? `sk${seed}${mood}`;
  const R = rng(seed);
  const W = 1600, H = 900, base = 800;

  const layer = (n: number, y: number, hMin: number, hMax: number, wMin: number, wMax: number, density: number, winScale: number) => {
    const rects: { x: number; y: number; w: number; h: number; top: number }[] = [];
    let x = -30;
    while (x < W + 30) {
      const w = wMin + R() * (wMax - wMin);
      const h = hMin + Math.pow(R(), 1.6) * (hMax - hMin);
      rects.push({ x, y: y - h, w, h, top: Math.floor(R() * 5) });
      x += w * (0.55 + R() * 0.55);
      if (rects.length > n) break;
    }
    const lit: string[][] = [[], [], [], []];
    let body = '';
    rects.forEach((b) => {
      body += `M${b.x.toFixed(1)} ${y}V${b.y.toFixed(1)}H${(b.x + b.w).toFixed(1)}V${y}Z`;
      if (b.top === 1) { const sw = b.w * 0.55, sx = b.x + b.w * 0.22; body += `M${sx.toFixed(1)} ${b.y}V${(b.y - 26).toFixed(1)}H${(sx + sw).toFixed(1)}V${b.y}Z`; }
      if (b.top === 2) { const cx = b.x + b.w / 2; body += `M${(cx - 1.4).toFixed(1)} ${b.y}V${(b.y - 46 - R() * 40).toFixed(1)}H${(cx + 1.4).toFixed(1)}V${b.y}Z`; }
      if (b.top === 3) body += `M${b.x.toFixed(1)} ${b.y}L${(b.x + b.w).toFixed(1)} ${(b.y - 18).toFixed(1)}V${b.y}Z`;
      const cs = 9 * winScale, rs = 13 * winScale;
      for (let cx = b.x + 5; cx < b.x + b.w - 7; cx += cs) {
        for (let cy = b.y + 10; cy < y - 8; cy += rs) {
          if (R() < density) {
            const k = Math.floor(R() * 4);
            lit[k].push(`M${cx.toFixed(1)} ${cy.toFixed(1)}h${(3.4 * winScale).toFixed(1)}v${(5.2 * winScale).toFixed(1)}h-${(3.4 * winScale).toFixed(1)}z`);
          }
        }
      }
    });
    return { body, lit };
  };

  const far = layer(60, base - 40, 120, 330, 34, 90, 0.07, 0.8);
  const mid = layer(60, base - 8, 160, 430, 40, 110, 0.16, 0.95);
  const near = layer(40, base + 30, 120, 340, 60, 150, 0.22, 1.25);

  const tw = 118, tx = W * towerX - tw / 2, ty = 170;
  const towerWin: string[] = [];
  for (let cx = tx + 7; cx < tx + tw - 9; cx += 9) for (let cy = ty + 40; cy < base - 6; cy += 12) if (R() < 0.58) towerWin.push(`M${cx.toFixed(1)} ${cy}h4v6h-4z`);
  const fins: number[] = []; for (let i = 0; i <= 8; i++) fins.push(tx + (tw / 8) * i);

  const streaks = Array.from({ length: 46 }, () => ({ x: R() * W, y: base + 14 + R() * 90, w: 30 + R() * 220, o: 0.04 + R() * 0.18 }));
  const clouds = [ { x: 360, y: 560, rx: 380, ry: 22 }, { x: 1180, y: 520, rx: 460, ry: 26 }, { x: 800, y: 640, rx: 560, ry: 18 } ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" role="img" aria-label="Illustrative architectural skyline at dusk">
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          {m.sky.map((c, i) => <stop key={i} offset={`${[0, 28, 52, 76, 100][i]}%`} stopColor={c} />)}
        </linearGradient>
        <radialGradient id={`${id}g`} cx={towerX} cy="0.78" r="0.55">
          <stop offset="0" stopColor={m.glow} stopOpacity="1" /><stop offset="0.4" stopColor={m.glow} stopOpacity="0.38" /><stop offset="1" stopColor={m.glow} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}h`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.haze} stopOpacity="0" /><stop offset="1" stopColor={m.haze} stopOpacity="0.55" />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#26394f" /><stop offset="0.42" stopColor="#101b28" /><stop offset="1" stopColor="#070d14" />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.near} /><stop offset="1" stopColor="#04080c" />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.glow} stopOpacity="0.5" /><stop offset="1" stopColor={m.glow} stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}b`} x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="14" /></filter>
        <filter id={`${id}b2`}><feGaussianBlur stdDeviation="3" /></filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}s)`} />
      <rect width={W} height={H} fill={`url(#${id}g)`} />
      <g filter={`url(#${id}b)`} fill={m.glow} opacity="0.22">{clouds.map((c, i) => <ellipse key={i} cx={c.x} cy={c.y} rx={c.rx} ry={c.ry} />)}</g>
      <path d={far.body} fill={m.far} />
      {far.lit.map((p, i) => <path key={i} d={p.join('')} fill={m.win[i]} opacity="0.35" />)}
      <rect y="470" width={W} height="330" fill={`url(#${id}h)`} />
      <path d={mid.body} fill={m.mid} />
      {mid.lit.map((p, i) => <path key={i} d={p.join('')} fill={m.win[i]} opacity="0.62" />)}
      {tower && (
        <g>
          <rect x={tx - 60} y={ty - 20} width={tw + 120} height={base - ty + 40} fill={m.glow} opacity="0.06" filter={`url(#${id}b)`} />
          <path d={`M${tx} ${base}V${ty + 30}L${tx + 12} ${ty + 6}H${tx + tw - 12}L${tx + tw} ${ty + 30}V${base}Z`} fill={`url(#${id}t)`} />
          <path d={`M${tx + tw / 2 - 2} ${ty + 6}V${ty - 70}H${tx + tw / 2 + 2}V${ty + 6}Z`} fill="#0a121b" />
          <circle cx={tx + tw / 2} cy={ty - 74} r="3" fill="#ff9a6b" filter={`url(#${id}b2)`} />
          {fins.map((x, i) => <line key={i} x1={x} x2={x} y1={ty + 36} y2={base} stroke="#3a526b" strokeWidth="0.7" opacity="0.5" />)}
          <path d={towerWin.join('')} fill={m.win[0]} opacity="0.75" />
          <rect x={tx} y={ty + 30} width={tw} height="2" fill={m.glow} opacity="0.5" />
          <rect x={tx + tw - 5} y={ty + 30} width="1.5" height={base - ty - 30} fill={m.glow} opacity="0.35" />
        </g>
      )}
      <path d={near.body} fill={m.near} />
      {near.lit.map((p, i) => <path key={i} d={p.join('')} fill={m.win[i]} opacity="0.55" />)}
      <rect y={base} width={W} height={H - base} fill={`url(#${id}w)`} />
      {tower && <rect x={tx + 8} y={base} width={tw - 16} height="95" fill={`url(#${id}r)`} filter={`url(#${id}b2)`} />}
      {streaks.map((s, i) => <rect key={i} x={s.x} y={s.y} width={s.w} height="1.5" fill={m.glow} opacity={s.o} />)}
    </svg>
  );
}

export function Facade({ seed = 3, tone = 'warm', uid }: { seed?: number; tone?: 'warm' | 'cool'; uid?: string }) {
  const R = rng(seed);
  const id = uid ?? `fc${seed}${tone}`;
  const W = 1000, H = 1250, rows = 15, cols = 5, rh = H / rows, cw = W / cols;
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cw, y = r * rh;
      const lit = R() < 0.3;
      const curtain = R() < 0.35;
      cells.push(
        <g key={`${r}-${c}`}>
          <rect x={x + 10} y={y + 26} width={cw - 20} height={rh - 44} fill={`url(#${id}g)`} />
          {lit && <rect x={x + 10} y={y + 26} width={cw - 20} height={rh - 44} fill="#f3d6a0" opacity={0.18 + R() * 0.3} />}
          {curtain && <rect x={x + 10} y={y + 26} width={(cw - 20) * (0.25 + R() * 0.4)} height={rh - 44} fill="#e9dcc3" opacity="0.22" />}
          <rect x={x + 6} y={y + rh - 20} width={cw - 12} height="3" fill="#cfd6dc" opacity="0.5" />
        </g>
      );
    }
    cells.push(<rect key={`s${r}`} x="0" y={r * rh + rh - 18} width={W} height="18" fill={`url(#${id}sl)`} />);
  }
  const mull = Array.from({ length: cols + 1 }, (_, i) => i * cw);
  const warm = false && tone === 'warm';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrative architectural facade detail">
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={warm ? '#5d7a93' : '#4a6d8c'} /><stop offset="0.5" stopColor="#1b2b3c" /><stop offset="1" stopColor="#0c141d" />
        </linearGradient>
        <linearGradient id={`${id}sl`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#eef2f7" /><stop offset="1" stopColor="#8a97a8" /></linearGradient>
        <linearGradient id={`${id}sun`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={warm ? '#f4d6a0' : '#cfe0ef'} stopOpacity="0.75" /><stop offset="0.55" stopColor={warm ? '#f4d6a0' : '#cfe0ef'} stopOpacity="0" /></linearGradient>
        <linearGradient id={`${id}v`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a111a" stopOpacity="0.55" /><stop offset="0.35" stopColor="#0a111a" stopOpacity="0" /><stop offset="1" stopColor="#0a111a" stopOpacity="0.6" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#dde4ec" />
      {cells}
      {mull.map((x, i) => <rect key={i} x={x - 4} y="0" width="8" height={H} fill="#eef2f7" opacity="0.95" />)}
      <polygon points={`0,0 ${W * 0.75},0 0,${H * 0.62}`} fill={`url(#${id}sun)`} />
      <rect width={W} height={H} fill={`url(#${id}v)`} />
    </svg>
  );
}

export function Arch({ uid = 'ar1' }: { uid?: string }) {
  return (
    <svg viewBox="0 0 800 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrative interior arch with evening light">
      <defs>
        <linearGradient id={`${uid}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9fb4c6" /><stop offset="0.55" stopColor="#e8c799" /><stop offset="1" stopColor="#f6e2bd" /></linearGradient>
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2118" /><stop offset="1" stopColor="#0d0a07" /></linearGradient>
        <linearGradient id={`${uid}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f6e2bd" stopOpacity=".6" /><stop offset="1" stopColor="#f6e2bd" stopOpacity="0" /></linearGradient>
        <filter id={`${uid}b`}><feGaussianBlur stdDeviation="10" /></filter>
      </defs>
      <rect width="800" height="1000" fill="#1d1611" />
      <path d="M170 780V380a230 230 0 0 1 460 0V780Z" fill={`url(#${uid}w)`} />
      {/* skyline seen through the arch */}
      <g fill="#243447" opacity="0.8"><rect x="200" y="560" width="46" height="220" /><rect x="262" y="500" width="38" height="280" /><rect x="318" y="600" width="60" height="180" /><rect x="400" y="470" width="42" height="310" /><rect x="460" y="580" width="54" height="200" /><rect x="530" y="530" width="70" height="250" /></g>
      <g fill="#f4d9a5" opacity=".7"><rect x="272" y="520" width="3" height="5" /><rect x="282" y="540" width="3" height="5" /><rect x="410" y="500" width="3" height="5" /><rect x="420" y="530" width="3" height="5" /><rect x="545" y="560" width="3" height="5" /><rect x="565" y="600" width="3" height="5" /></g>
      <path d="M150 800V380a250 250 0 0 1 500 0V800h-20V380a230 230 0 0 0-460 0V800Z" fill="#0f0b08" />
      <rect x="0" y="780" width="800" height="220" fill={`url(#${uid}f)`} />
      <path d="M200 790 L180 1000 H620 L600 790Z" fill={`url(#${uid}l)`} filter={`url(#${uid}b)`} />
      <rect x="120" y="780" width="560" height="4" fill="#d7b98a" opacity=".5" />
    </svg>
  );
}

const GULF = [
  { n: 'Saudi Arabia', lon: 46.7, lat: 24.7, l: [-24, 8, 'end'] },
  { n: 'Kuwait', lon: 47.98, lat: 29.4, l: [-26, -12, 'end'] },
  { n: 'Bahrain', lon: 50.55, lat: 26.2, l: [18, -26, 'start'] },
  { n: 'Qatar', lon: 51.5, lat: 25.3, l: [-16, 46, 'end'] },
  { n: 'UAE', lon: 54.4, lat: 24.5, l: [12, 70, 'start'] },
  { n: 'Oman', lon: 58.4, lat: 23.6, l: [26, 20, 'start'] },
] as const;
export function GulfMap() {
  const W = 1600, H = 720;
  const P = (lon: number, lat: number): [number, number] => [((lon - 30) / 85) * 1500 + 50, ((36 - lat) / 28) * 560 + 60];
  const bkk = P(100.5, 13.75);
  const dots: React.ReactNode[] = [];
  for (let x = 50; x <= 1550; x += 30) for (let y = 60; y <= 660; y += 30) dots.push(<circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" />);
  const lons = [40, 50, 60, 70, 80, 90, 100, 110];
  const lats = [30, 20, 10];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Abstract route diagram connecting the six GCC countries with Bangkok">
      <defs><radialGradient id="mg" cx=".4" cy=".5" r=".8"><stop offset="0" stopColor="#12263f" /><stop offset="1" stopColor="#08111e" /></radialGradient></defs>
      <rect width={W} height={H} fill="url(#mg)" />
      <g fill="#5f7790" opacity=".38">{dots}</g>
      <g stroke="#93b4ff" strokeOpacity=".16" strokeWidth="1">
        {lons.map((l) => { const [x] = P(l, 0); return <line key={l} x1={x} x2={x} y1="60" y2="660" />; })}
        {lats.map((l) => { const [, y] = P(30, l); return <line key={l} x1="50" x2="1550" y1={y} y2={y} />; })}
      </g>
      {GULF.map((g, i) => {
        const [x, y] = P(g.lon, g.lat);
        const mx = (x + bkk[0]) / 2, my = Math.min(y, bkk[1]) - 130 - i * 14;
        return <path key={g.n} d={`M${x} ${y}Q${mx} ${my} ${bkk[0]} ${bkk[1]}`} fill="none" stroke="#93b4ff" strokeWidth="1.2" strokeOpacity=".75" strokeDasharray="5 9" className="mapflow" style={{ animationDelay: `${i * 0.35}s` }} />;
      })}
      {GULF.map((g) => {
        const [x, y] = P(g.lon, g.lat);
        const [dx, dy, anchor] = g.l;
        return (
          <g key={g.n}>
            {Math.abs(dy) > 30 && <line x1={x} y1={y} x2={x + dx} y2={y + dy - 8} stroke="#e9e6df" strokeOpacity=".4" />}
            <circle cx={x} cy={y} r="14" fill="#93b4ff" opacity=".14" /><circle cx={x} cy={y} r="4.5" fill="#f7f5f0" />
            <text x={x + dx} y={y + dy} fill="#e9e6df" fontSize="21" letterSpacing="3" textAnchor={anchor} fontFamily="var(--f-sans)">{g.n.toUpperCase()}</text>
          </g>
        );
      })}
      <circle cx={bkk[0]} cy={bkk[1]} r="26" fill="#93b4ff" opacity=".18" /><circle cx={bkk[0]} cy={bkk[1]} r="8" fill="#93b4ff" />
      <text x={bkk[0] + 26} y={bkk[1] + 10} fill="#fff" fontSize="46" fontFamily="var(--f-display)" fontWeight="650">Bangkok</text>
    </svg>
  );
}

/** Abstract architectural hero: isometric prisms, fine grid and route lines. No skyline illustration. */
export function Architecture({ tone = 'blue', uid = 'ar', align = 'right' }: { tone?: 'blue' | 'dusk'; uid?: string; align?: 'right' | 'left' }) {
  const t = tone === 'blue'
    ? { bg: ['#07111f', '#0b1f3a', '#123a6b'], face: ['#35639f', '#142c50'], side: ['#1b3a68', '#0a1830'], top: '#6f9be0', edge: '#93b4ff', glow: '#2563eb', route: '#93b4ff' }
    : { bg: ['#0a121e', '#16263c', '#4a5568'], face: ['#34506f', '#101c2d'], side: ['#1d3149', '#0a121c'], top: '#c9a574', edge: '#e8c08a', glow: '#d9a05c', route: '#e8c08a' };
  const W = 1600, H = 900, base = 800, d = 52;
  const towers = [
    { x: 620, w: 92, h: 300, o: 0.45 }, { x: 790, w: 112, h: 500, o: 0.6 }, { x: 980, w: 150, h: 690, o: 1 },
    { x: 1190, w: 118, h: 440, o: 0.75 }, { x: 1350, w: 140, h: 590, o: 0.9 }, { x: 1530, w: 96, h: 350, o: 0.55 },
  ];
  const flip = align === 'left';
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio={`${flip ? 'xMinYMax' : 'xMaxYMax'} slice`} role="img" aria-label="Abstract architectural composition">
      <defs>
        <linearGradient id={`${uid}bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t.bg[0]} /><stop offset=".6" stopColor={t.bg[1]} /><stop offset="1" stopColor={t.bg[2]} /></linearGradient>
        <radialGradient id={`${uid}gl`} cx={flip ? 0.25 : 0.72} cy="0.62" r="0.5"><stop offset="0" stopColor={t.glow} stopOpacity=".5" /><stop offset="1" stopColor={t.glow} stopOpacity="0" /></radialGradient>
        <linearGradient id={`${uid}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t.face[0]} /><stop offset="1" stopColor={t.face[1]} /></linearGradient>
        <linearGradient id={`${uid}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t.side[0]} /><stop offset="1" stopColor={t.side[1]} /></linearGradient>
        <pattern id={`${uid}fl`} width="20" height="18" patternUnits="userSpaceOnUse"><rect width="20" height="1" y="17" fill="#fff" opacity=".14" /><rect width="1" height="18" fill="#fff" opacity=".07" /></pattern>
        <pattern id={`${uid}gr`} width="80" height="80" patternUnits="userSpaceOnUse"><path d="M80 0H0V80" fill="none" stroke="#fff" strokeOpacity=".05" /></pattern>
        <linearGradient id={`${uid}re`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t.edge} stopOpacity=".18" /><stop offset="1" stopColor={t.edge} stopOpacity="0" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${uid}bg)`} />
      <rect width={W} height={H} fill={`url(#${uid}gr)`} />
      <rect width={W} height={H} fill={`url(#${uid}gl)`} />
      <g transform={flip ? `translate(${W} 0) scale(-1 1)` : undefined}>
        {towers.map((b, i) => {
          const top = base - b.h;
          return (
            <g key={i} opacity={b.o}>
              <polygon points={`${b.x + b.w},${top} ${b.x + b.w + d},${top - d * 0.5} ${b.x + b.w + d},${base - d * 0.5} ${b.x + b.w},${base}`} fill={`url(#${uid}s)`} />
              <polygon points={`${b.x},${top} ${b.x + b.w},${top} ${b.x + b.w + d},${top - d * 0.5} ${b.x + d},${top - d * 0.5}`} fill={t.top} opacity=".55" />
              <rect x={b.x} y={top} width={b.w} height={b.h} fill={`url(#${uid}f)`} />
              <rect x={b.x} y={top} width={b.w} height={b.h} fill={`url(#${uid}fl)`} />
              <rect x={b.x} y={top} width="2" height={b.h} fill={t.edge} opacity=".55" />
              <rect x={b.x} y={base} width={b.w} height="80" fill={`url(#${uid}re)`} />
            </g>
          );
        })}
        <path d="M520 700C760 540 1020 470 1500 250" fill="none" stroke={t.route} strokeOpacity=".4" strokeWidth="1.2" strokeDasharray="4 8" />
        <path d="M560 760C860 640 1160 560 1580 410" fill="none" stroke={t.route} strokeOpacity=".25" strokeWidth="1" strokeDasharray="4 8" />
        {[[1500, 250], [1130, 407], [770, 585]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="9" fill={t.route} opacity=".2" /><circle cx={x} cy={y} r="3.5" fill="#fff" /></g>)}
      </g>
      <rect y={base} width={W} height={H - base} fill="#050b14" opacity=".55" />
      <rect y={base} width={W} height="1" fill={t.edge} opacity=".35" />
    </svg>
  );
}
