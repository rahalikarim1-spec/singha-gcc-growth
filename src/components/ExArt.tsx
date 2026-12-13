import { gulf } from '@/data/execution';

/**
 * Conceptual architectural line illustrations for the Commercial Strategy page.
 * Original artwork in the site's blue/midnight palette. They depict property categories, not actual buildings.
 */
const S = { stroke: '#93b4ff', strokeWidth: 1.3, fill: 'none', strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
const F = { fill: 'rgba(147,180,255,.14)', stroke: '#93b4ff', strokeWidth: 1.3, strokeLinejoin: 'round' as const };
const WIN = { fill: '#2563eb', opacity: 0.9 };

function Sky({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#12263f" /><stop offset="1" stopColor="#0b1a2f" /></linearGradient>
      </defs>
      <rect width="320" height="200" fill={`url(#${id})`} />
      <line x1="0" y1="172" x2="320" y2="172" stroke="#93b4ff" strokeOpacity=".35" />
    </>
  );
}

export function ExArt({ kind, label }: { kind: 'tower' | 'residence' | 'villa' | 'estate' | 'commercial'; label: string }) {
  const id = `exg-${kind}`;
  return (
    <svg className="ex-art" viewBox="0 0 320 200" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <Sky id={id} />
      {kind === 'tower' && (
        <g>
          <rect x="70" y="40" width="64" height="132" {...F} />
          <rect x="150" y="76" width="52" height="96" {...F} />
          <rect x="218" y="104" width="40" height="68" {...F} />
          {[0, 1, 2, 3, 4, 5].map((r) => [0, 1, 2].map((c) => <rect key={`a${r}${c}`} x={78 + c * 19} y={50 + r * 20} width="10" height="10" {...WIN} opacity={(r + c) % 3 === 0 ? 0.35 : 0.85} />))}
          {[0, 1, 2, 3].map((r) => [0, 1].map((c) => <rect key={`b${r}${c}`} x={158 + c * 22} y={86 + r * 20} width="10" height="10" {...WIN} opacity={(r + c) % 2 ? 0.4 : 0.85} />))}
        </g>
      )}
      {kind === 'residence' && (
        <g>
          <path d="M60 172V70h120v102" {...F} />
          <path d="M180 172V100h80v72" {...F} />
          <path d="M52 70h136" {...S} />
          {[0, 1, 2].map((r) => <line key={r} x1="60" x2="180" y1={96 + r * 24} y2={96 + r * 24} {...S} strokeOpacity=".55" />)}
          {[0, 1, 2, 3].map((c) => <rect key={c} x={72 + c * 28} y="104" width="18" height="14" {...WIN} />)}
          {[0, 1, 2, 3].map((c) => <rect key={`x${c}`} x={72 + c * 28} y="128" width="18" height="14" {...WIN} opacity=".5" />)}
          <rect x="196" y="116" width="48" height="26" {...WIN} opacity=".7" />
        </g>
      )}
      {kind === 'villa' && (
        <g>
          <path d="M40 172V112h150v60" {...F} />
          <path d="M34 112h162" {...S} />
          <path d="M190 172V84h90v88" {...F} />
          <path d="M184 84h102" {...S} />
          <rect x="56" y="126" width="46" height="46" {...WIN} opacity=".75" />
          <rect x="116" y="126" width="60" height="30" {...WIN} opacity=".55" />
          <rect x="206" y="100" width="58" height="44" {...WIN} opacity=".8" />
          <path d="M20 172c40-8 80-8 120 0" {...S} strokeOpacity=".45" />
        </g>
      )}
      {kind === 'estate' && (
        <g>
          <path d="M30 172V116h86v56" {...F} />
          <path d="M116 172V92h92v80" {...F} />
          <path d="M208 172V124h84v48" {...F} />
          <path d="M22 116h102M108 92h108M200 124h100" {...S} />
          <rect x="44" y="130" width="58" height="26" {...WIN} opacity=".7" />
          <rect x="130" y="104" width="64" height="40" {...WIN} opacity=".85" />
          <rect x="222" y="136" width="54" height="22" {...WIN} opacity=".6" />
          <path d="M14 178h292" {...S} strokeOpacity=".35" />
          <path d="M60 186c40-6 120-6 200 0" {...S} strokeOpacity=".3" />
          <circle cx="262" cy="42" r="14" fill="none" stroke="#93b4ff" strokeOpacity=".6" />
        </g>
      )}
      {kind === 'commercial' && (
        <g>
          <path d="M56 172V60h70v112" {...F} />
          <path d="M126 172V92h60v80" {...F} />
          <path d="M186 172V48h74v124" {...F} />
          {[0, 1, 2, 3, 4].map((r) => <line key={`l${r}`} x1="56" x2="126" y1={78 + r * 20} y2={78 + r * 20} {...S} strokeOpacity=".5" />)}
          {[0, 1, 2, 3, 4, 5].map((r) => <line key={`m${r}`} x1="186" x2="260" y1={66 + r * 18} y2={66 + r * 18} {...S} strokeOpacity=".5" />)}
          {[0, 1, 2].map((r) => <rect key={`n${r}`} x="138" y={104 + r * 20} width="36" height="10" {...WIN} opacity=".7" />)}
          <path d="M223 48V28" {...S} />
        </g>
      )}
    </svg>
  );
}

/** City positions plotted to scale (equirectangular projection). Country borders are intentionally omitted. */
export function ExGulfMap() {
  const lon0 = 43.5, lon1 = 61, lat0 = 22, lat1 = 31;
  const W = 1000, H = Math.round(((lat1 - lat0) / (lon1 - lon0)) * W);
  const P = (lon: number, lat: number): [number, number] => [((lon - lon0) / (lon1 - lon0)) * W, ((lat1 - lat) / (lat1 - lat0)) * H];
  const meridians = [44, 46, 48, 50, 52, 54, 56, 58, 60];
  const parallels = [23, 25, 27, 29];
  return (
    <svg className="ex-map" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Schematic diagram of six GCC markets, with Riyadh, Dubai, Doha, Kuwait City, Muscat and Manama plotted to scale and connected to Riyadh. Country borders are omitted.">
      <rect width={W} height={H} fill="#0b1a2f" />
      <g stroke="#93b4ff" strokeOpacity=".14">
        {meridians.map((m) => { const [x] = P(m, 0); return <line key={m} x1={x} x2={x} y1="0" y2={H} />; })}
        {parallels.map((p) => { const [, y] = P(0, p); return <line key={p} x1="0" x2={W} y1={y} y2={y} />; })}
      </g>
      <g stroke="#93b4ff" strokeOpacity=".22" fill="none" strokeDasharray="4 6">
        {gulf.slice(1).map((g) => { const [x1, y1] = P(gulf[0].lon, gulf[0].lat); const [x, y] = P(g.lon, g.lat); return <line key={g.c} x1={x1} y1={y1} x2={x} y2={y} />; })}
      </g>
      <text x="24" y="40" fill="#93b4ff" fontSize="17" fontWeight="700" letterSpacing="3" fontFamily="var(--f-sans)">SCHEMATIC MARKET DIAGRAM</text>
      {gulf.map((g, i) => {
        const [x, y] = P(g.lon, g.lat);
        return (
          <g key={g.c}>
            <circle cx={x} cy={y} r="22" fill="#2563eb" opacity=".25" />
            <circle cx={x} cy={y} r="14" fill="#2563eb" stroke="#93b4ff" strokeWidth="1.5" />
            <text x={x} y={y + 5} textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700" fontFamily="var(--f-sans)">{i + 1}</text>
            <text x={x + g.dx * 1.5} y={y + g.dy} textAnchor={g.a} fill="#fff" fontSize="22" fontWeight="600" fontFamily="var(--f-sans)">{g.city}</text>
          </g>
        );
      })}
    </svg>
  );
}
