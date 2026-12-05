'use client';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { keywordRecords, fmtRange, fmtBid, type Cluster, type Intent } from '@/data/keywords';

export const chapters = [
  ['01', 'Context', 'context'], ['02', 'Digital footprint', 'footprint'], ['03', 'Search demand', 'demand'], ['04', 'GCC signals', 'gcc'],
  ['05', 'Advertising', 'advertising'], ['06', 'Technical', 'technical'], ['07', 'Competitive', 'competitive'], ['08', 'Implications', 'implications'],
] as const;

export function ChapterNav() {
  const [on, setOn] = useState<string>('context');
  useEffect(() => {
    const els = chapters.map(([, , id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) setOn(e.target.id); }); }, { rootMargin: '-30% 0px -60% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return (
    <div className="chapnav"><div className="wrap"><nav className="in" aria-label="Research chapters">
      {chapters.map(([n, t, id]) => <a key={id} href={`#${id}`} className={on === id ? 'on' : ''}><b>{n}</b>{t}</a>)}
    </nav></div></div>
  );
}

export function Bars({ rows }: { rows: { label: string; value: string; w: number; bronze?: boolean }[] }) {
  const [on, setOn] = useState(false);
  useEffect(() => { const t = setTimeout(() => setOn(true), 50); return () => clearTimeout(t); }, []);
  return (
    <div className="bars">{rows.map((r) => (
      <div className="row" key={r.label}><div className="lab"><span>{r.label}</span><b>{r.value}</b></div>
        <div className="track"><i className={r.bronze ? 'b' : ''} style={{ ['--w' as string]: on ? r.w : 0 } as React.CSSProperties} /></div></div>
    ))}</div>
  );
}

const bands = [['all', 'All ranges'], ['10', '10–100'], ['100', '100–1K'], ['1000', '1K–10K'], ['10000', '10K–100K']] as const;
const pos = (v: number) => ((Math.log10(v) - 1) / 4) * 100;

function Sel({ label, v, set, opts }: { label: string; v: string; set: (s: string) => void; opts: [string, string][] }) {
  return <label>{label}<select value={v} onChange={(e) => set(e.target.value)}>{opts.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></label>;
}

export function KeywordExplorer() {
  const [q, setQ] = useState('');
  const [scope, setScope] = useState('all');
  const [lang, setLang] = useState('all');
  const [cluster, setCluster] = useState('all');
  const [intent, setIntent] = useState('all');
  const [band, setBand] = useState('all');
  const [view, setView] = useState<'table' | 'chart'>('table');

  const rows = useMemo(() => keywordRecords.filter((r) => {
    if (scope !== 'all' && r.scope !== scope) return false;
    if (lang !== 'all' && r.language !== lang) return false;
    if (cluster !== 'all' && r.cluster !== (cluster as Cluster)) return false;
    if (intent !== 'all' && r.intent !== (intent as Intent)) return false;
    if (band !== 'all' && r.min !== Number(band)) return false;
    const s = q.trim().toLowerCase();
    if (s && !(`${r.keyword} ${r.meaning ?? ''} ${r.category}`.toLowerCase().includes(s))) return false;
    return true;
  }), [q, scope, lang, cluster, intent, band]);

  const reset = () => { setQ(''); setScope('all'); setLang('all'); setCluster('all'); setIntent('all'); setBand('all'); };
  return (
    <div className="kx">
      <div className="kx-bar">
        <label className="grow">Search keywords<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Bangkok, شقق, foreigners" aria-label="Search keywords" /></label>
        <Sel label="Market sample" v={scope} set={setScope} opts={[['all', 'All samples'], ['Worldwide', 'Worldwide'], ['GCC sample', 'GCC sample (5 locations)']]} />
        <Sel label="Language" v={lang} set={setLang} opts={[['all', 'All'], ['English', 'English'], ['Arabic', 'Arabic']]} />
        <Sel label="Content cluster" v={cluster} set={setCluster} opts={[['all', 'All clusters'], ['Property discovery', 'Property discovery'], ['Ownership & legal education', 'Ownership & legal'], ['Investment & lifestyle consideration', 'Investment & lifestyle']]} />
        <Sel label="Buyer intent" v={intent} set={setIntent} opts={[['all', 'All'], ['Purchase', 'Purchase'], ['Discovery', 'Discovery'], ['Education', 'Education'], ['Investment', 'Investment'], ['Research', 'Price research']]} />
        <Sel label="Search range" v={band} set={setBand} opts={bands.map(([k, t]) => [k, t] as [string, string])} />
        <div className="seg" role="group" aria-label="View"><button aria-pressed={view === 'table'} onClick={() => setView('table')}>Table</button><button aria-pressed={view === 'chart'} onClick={() => setView('chart')}>Range chart</button></div>
        <span className="kx-count" aria-live="polite">{rows.length} of {keywordRecords.length} selected records</span>
      </div>
      {rows.length === 0 ? (
        <div className="empty">No selected records match these filters. <button className="link" onClick={reset} style={{ background: 'none', border: 0, borderBottom: '1px solid', marginLeft: 8 }}>Reset filters</button></div>
      ) : view === 'table' ? (
        <div className="tbl-scroll"><table>
          <thead><tr><th>Keyword</th><th>Monthly search range</th><th>Top-of-page bid</th><th>Intent</th><th>Language</th><th>Scope</th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}>
              <td><div className={`kw ${r.language === 'Arabic' ? 'ar' : ''}`}>{r.keyword}</div>
                <div className="mean">{r.meaning ?? r.category}{r.competition ? ` · ${r.competition} competition` : ''}</div>
                {r.note && <div className="nt">{r.note}</div>}</td>
              <td><span className="rg">{fmtRange(r.min, r.max)}</span>{r.yoy && <span className="yoy">{r.yoy} YoY</span>}</td>
              <td>{fmtBid(r.bid)}</td>
              <td><span className="tag">{r.intent}</span></td>
              <td>{r.language}</td>
              <td>{r.scope}</td>
            </tr>))}</tbody></table></div>
      ) : (
        <div style={{ padding: 'clamp(16px,2.4vw,32px)' }}>
          <div className="legend"><span><i style={{ background: 'var(--ink)' }} />English · worldwide</span><span><i style={{ background: 'var(--bronze)' }} />Arabic · worldwide</span><span><i style={{ background: '#3c5a74' }} />GCC sample</span></div>
          <div className="rangechart">
            {rows.map((r) => (
              <div className="rc-row" key={r.id}>
                <span className={`t ${r.language === 'Arabic' ? 'ar' : ''}`} title={r.keyword}>{r.keyword}</span>
                <div className="rc-plot" role="img" aria-label={`${r.keyword}: ${fmtRange(r.min, r.max)} monthly searches`}>
                  <i className={r.language === 'Arabic' ? 'ar' : r.scope === 'GCC sample' ? 'g' : ''} style={{ left: `${pos(r.min)}%`, width: `${pos(r.max) - pos(r.min)}%` }} />
                </div>
              </div>))}
          </div>
          <div className="rc-axis"><span /><div><span>10</span><span>100</span><span>1K</span><span>10K</span><span>100K</span></div></div>
          <p className="caption" style={{ marginTop: 16 }}>Each bar spans the reported Keyword Planner range on a logarithmic scale — a band, not an exact volume. Overlapping queries are not additive.</p>
        </div>
      )}
    </div>
  );
}

export function Pre({ children }: { children: ReactNode }) { return <>{children}</>; }
