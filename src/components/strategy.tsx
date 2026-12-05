'use client';
import { useState } from 'react';
import Link from 'next/link';
import { pillars, journey } from '@/data/strategy';
import { InView } from './Reveal';

export function PillarDiagram() {
  const [i, setI] = useState(0);
  const p = pillars[i];
  return (
    <div className="pillar-diag">
      <div className="pillar-rail" role="tablist" aria-label="Strategic pillars">
        {pillars.map((x, n) => (
          <button key={x.id} role="tab" aria-selected={i === n} aria-controls="pillar-panel" onClick={() => setI(n)}>
            <span className="k">{x.n}</span><span className="t">{x.t}</span>
          </button>))}
      </div>
      <svg className="pillar-svg" viewBox="0 0 1200 60" aria-hidden="true" style={{ marginTop: 18 }}>
        <line x1="0" y1="30" x2="1200" y2="30" stroke="rgba(255,255,255,.16)" />
        <line x1="0" y1="30" x2={100 + i * 200} y2="30" stroke="#cdb78f" strokeWidth="2" style={{ transition: 'all .7s cubic-bezier(.22,.7,.18,1)' }} />
        {pillars.map((_, n) => <rect key={n} x={100 + n * 200 - 6} y="24" width="12" height="12" transform={`rotate(45 ${100 + n * 200} 30)`} fill={n <= i ? '#cdb78f' : '#101923'} stroke={n <= i ? '#cdb78f' : 'rgba(255,255,255,.4)'} />)}
      </svg>
      <div className="pillar-detail" id="pillar-panel" role="tabpanel">
        <div><span className="eyebrow">Pillar {p.n}</span><h3 className="display h-md mt-1" style={{ color: '#fff' }}>{p.t}</h3><p className="lede mt-1">{p.d}</p></div>
        <div>
          <ul className="chips" style={{ flexDirection: 'column', gap: 0, marginTop: 0 }}>{p.how.map((h) => <li key={h} style={{ padding: '14px 0 14px 18px', borderBottom: '1px solid var(--line-dark)', fontSize: 16, width: '100%' }}>{h}</li>)}</ul>
          <div className="mt-2"><Link className="link" href={p.href}>View details<span className="arr" /></Link></div>
        </div>
      </div>
    </div>
  );
}

export function JourneyLine() {
  return (
    <InView>{(on) => (
      <div className="journey" style={{ ['--p' as string]: on ? 1 : 0 } as React.CSSProperties}>
        {journey.map((j, n) => <article key={j.t}><i /><span>{String(n + 1).padStart(2, '0')}</span><h4>{j.t}</h4><p>{j.d}</p></article>)}
      </div>)}
    </InView>
  );
}

type S = { budget: number; cpc: number; cvr: number; qlr: number; apr: number; close: number; value: number };
const presets: Record<string, S> = {
  Conservative: { budget: 100000, cpc: 55, cvr: 1, qlr: 20, apr: 40, close: 3, value: 10000000 },
  'Illustrative base': { budget: 100000, cpc: 40, cvr: 2, qlr: 30, apr: 50, close: 5, value: 10000000 },
  Optimistic: { budget: 100000, cpc: 30, cvr: 3, qlr: 40, apr: 60, close: 7, value: 10000000 },
};
const div = (a: number, b: number) => (b > 0 && isFinite(a / b) ? a / b : 0);
const n0 = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: 0 });
const n1 = (v: number) => v.toLocaleString('en-US', { maximumFractionDigits: v < 1 ? 3 : 1 });
const thb = (v: number) => (v > 0 ? `THB ${n0(v)}` : '—');
const compact = (v: number) => (v >= 1e6 ? `THB ${(v / 1e6).toFixed(2)}M` : v > 0 ? `THB ${n0(v)}` : '—');

export function Simulator() {
  const [scen, setScen] = useState('Illustrative base');
  const [s, setS] = useState<S>(presets['Illustrative base']);
  const set = (k: keyof S, v: string) => setS((o) => ({ ...o, [k]: Math.max(0, Number(v) || 0) }));
  const pick = (k: string) => { setScen(k); setS(presets[k]); };
  const clicks = div(s.budget, s.cpc);
  const leads = clicks * (s.cvr / 100);
  const ql = leads * (s.qlr / 100);
  const appts = ql * (s.apr / 100);
  const tx = appts * (s.close / 100);
  const gross = tx * s.value;
  const fields: { k: keyof S; l: string; u: string; max: number; step: number }[] = [
    { k: 'budget', l: 'Monthly media budget', u: 'THB', max: 1000000, step: 5000 },
    { k: 'cpc', l: 'Assumed CPC', u: 'THB', max: 200, step: 1 },
    { k: 'cvr', l: 'Landing-page conversion rate', u: '%', max: 20, step: 0.1 },
    { k: 'qlr', l: 'Qualified lead rate', u: '%', max: 100, step: 1 },
    { k: 'apr', l: 'Appointment rate (of qualified)', u: '%', max: 100, step: 1 },
    { k: 'close', l: 'Closing rate (of appointments)', u: '%', max: 50, step: 0.5 },
    { k: 'value', l: 'Average transaction value', u: 'THB', max: 50000000, step: 500000 },
  ];
  const steps = [['Estimated clicks', clicks, n0], ['Estimated leads', leads, n1], ['Qualified leads', ql, n1], ['Appointments', appts, n1], ['Expected transactions', tx, (v: number) => v.toFixed(2)]] as const;
  return (
    <div className="sim">
      <div className="in">
        <div className="scen" role="group" aria-label="Scenario">{Object.keys(presets).map((k) => <button key={k} aria-pressed={scen === k} onClick={() => pick(k)}>{k}</button>)}</div>
        {fields.map((f) => (
          <div className="field" key={f.k}>
            <label htmlFor={`f-${f.k}`}>{f.l}</label>
            <div className="box"><input id={`f-${f.k}`} type="number" min={0} step={f.step} value={s[f.k]} onChange={(e) => set(f.k, e.target.value)} /><span className="u">{f.u}</span></div>
            <input type="range" min={0} max={f.max} step={f.step} value={Math.min(s[f.k], f.max)} onChange={(e) => set(f.k, e.target.value)} aria-label={`${f.l} slider`} />
          </div>))}
        <p className="note">Defaults are hypothetical. They are not campaign forecasts or Singha Estate historical performance. All values are editable; changing one leaves the scenario label as the starting point.</p>
      </div>
      <div className="out">
        <div className="funnel" aria-label="Illustrative funnel">
          {steps.map(([l, v, f], n) => (
            <div className="stp" key={l}><span>{l}</span><div className="bar"><i style={{ width: `${n === 4 ? Math.max(1, div(v, clicks) * 100 * 8) : div(v, clicks) * 100}%` }} /></div><span className="v">{f(v)}</span></div>))}
        </div>
        <p className="note">Bars show each stage as a share of clicks; the final stage is magnified ×8 to remain visible. Expected transactions are a statistical expectation, not a guaranteed sale.</p>
        <div className="kpis4">
          <div><small>Cost per lead</small><b>{thb(div(s.budget, leads))}</b></div>
          <div><small>Cost per qualified lead</small><b>{thb(div(s.budget, ql))}</b></div>
          <div><small>Cost per appointment</small><b>{thb(div(s.budget, appts))}</b></div>
          <div><small>Monthly media budget</small><b>{thb(s.budget)}</b></div>
        </div>
        <div className="gross"><span className="num">{compact(gross)}</span><small>Illustrative gross transaction value per month (expected transactions × average transaction value). Not net profit; no commission is assumed. Media budget is separate from professional fees.</small></div>
        <details style={{ marginTop: 18 }}><summary style={{ cursor: 'pointer', fontSize: 12, letterSpacing: '.14em', textTransform: 'uppercase', color: '#cdb78f' }}>Formulas</summary>
          <p className="note">Clicks = budget ÷ CPC · Leads = clicks × conversion rate · Qualified = leads × qualified rate · Appointments = qualified × appointment rate · Transactions = appointments × closing rate · Cost per X = budget ÷ X. Zero values return “—” rather than an error.</p></details>
      </div>
    </div>
  );
}
