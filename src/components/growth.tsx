'use client';
import { useState, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { awareness, engines, engineChain, roleStages } from '@/data/commercial';

/** Roving-tabindex style arrow-key support for a horizontal tablist. */
function tabKeys(e: KeyboardEvent, i: number, n: number, set: (v: number) => void, prefix: string) {
  let next = i;
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % n;
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i + n - 1) % n;
  else if (e.key === 'Home') next = 0;
  else if (e.key === 'End') next = n - 1;
  else return;
  e.preventDefault();
  set(next);
  document.getElementById(`${prefix}-${next}`)?.focus();
}

/* ---------------- The Awareness Gap ---------------- */
export function AwarenessJourney() {
  const [i, setI] = useState(0);
  const s = awareness[i];
  return (
    <div className="aw">
      <div className="aw-steps" role="tablist" aria-label="Buyer awareness journey">
        {awareness.map((a, n) => (
          <button key={a.k} role="tab" id={`aw-t-${n}`} tabIndex={i === n ? 0 : -1} aria-selected={i === n} aria-controls="aw-panel" data-done={n <= i}
            style={{ ['--n' as string]: n + 1 }} onClick={() => setI(n)} onKeyDown={(e) => tabKeys(e, i, awareness.length, setI, 'aw-t')}>
            <span className="bar"><i /></span>
            <span className="k">{a.k}</span><span className="t">{a.t}</span><span className="st">{a.stage}</span>
          </button>
        ))}
      </div>
      <div className="aw-panel" role="tabpanel" id="aw-panel" aria-labelledby={`aw-t-${i}`}>
        <div className="c1"><span className="h-label">At this stage the buyer</span><p className="big">{s.buyer}</p></div>
        <div><span className="h-label">Marketing intervention</span><p>{s.move}</p>
          <ul className="tools mt-1">{s.channels.map((c) => <li key={c}>{c}</li>)}</ul></div>
        <div><span className="h-label">In the Arabic investor experience</span><p className="where">{s.where}</p>
          <div className="mt-1"><Link className="link" href={s.href}>See it in the demo<span className="arr" /></Link></div></div>
      </div>
    </div>
  );
}

/* ---------------- Demand creation + capture ---------------- */
export function DualEngine() {
  const [sel, setSel] = useState<'capture' | 'create'>('create');
  const e = engines[sel];
  return (
    <div className="de" data-sel={sel}>
      <div className="de-grid">
        <div className="de-engines" role="group" aria-label="Acquisition engines">
          {(['create', 'capture'] as const).map((id) => {
            const x = engines[id];
            return (
              <button key={id} className={`de-eng ${id}`} aria-pressed={sel === id} onClick={() => setSel(id)}>
                <span className="tag">{x.tag}</span>
                <span className="h">{x.t}</span>
                <span className="ul">{x.channels.map((c) => <span className="li" key={c}>{c}</span>)}</span>
              </button>
            );
          })}
        </div>
        <svg className="de-merge" viewBox="0 0 90 300" preserveAspectRatio="none" aria-hidden="true">
          <path className={`p create ${sel === 'create' ? 'on' : ''}`} d="M0 70 C45 70 45 150 90 150" />
          <path className={`p capture ${sel === 'capture' ? 'on' : ''}`} d="M0 230 C45 230 45 150 90 150" />
          <rect x="82" y="142" width="14" height="14" transform="rotate(45 89 149)" />
        </svg>
        <ol className="de-chain" aria-label="Where both engines lead">
          {engineChain.map((c, n) => (
            <li key={c.t}><span className="n">{String(n + 1).padStart(2, '0')}</span><div><b>{c.t}</b><span>{c.d}</span></div></li>
          ))}
        </ol>
      </div>
      <div className="de-detail" aria-live="polite">
        <div><span className="h-label">{e.t}</span><p className="big">{e.blurb}</p></div>
        <div><span className="h-label">Role in the system</span><p>{e.role}</p></div>
        <div><span className="h-label">Signals it uses</span><p>{e.signal}</p></div>
        <div><span className="h-label">How it is measured</span><p>{e.measure}</p></div>
      </div>
      <p className="de-note"><b>One signal among several.</b> Direct Arabic keyword volume is only one acquisition signal. English-language searches may also come from GCC audiences, and nationality is never inferred from the language of a search.</p>
    </div>
  );
}

/* ---------------- My role in your international growth ---------------- */
export function RoleJourney() {
  const [i, setI] = useState(0);
  const s = roleStages[i];
  return (
    <div className="rj">
      <div className="rj-rib" role="tablist" aria-label="Stages of the acquisition journey">
        {roleStages.map((r, n) => (
          <button key={r.k} role="tab" id={`rj-t-${n}`} tabIndex={i === n ? 0 : -1} aria-selected={i === n} aria-controls="rj-panel" data-done={n <= i}
            onClick={() => setI(n)} onKeyDown={(e) => tabKeys(e, i, roleStages.length, setI, 'rj-t')}>
            <span className="k">{r.k}</span><span className="t">{r.short}</span>
          </button>
        ))}
      </div>
      <div className="rj-panel" role="tabpanel" id="rj-panel" aria-labelledby={`rj-t-${i}`}>
        <div className="l">
          <span className="eyebrow">Stage {s.k}</span>
          <h3 className="display h-md mt-1">{s.t}</h3>
          <p className="lede mt-1">{s.line}</p>
          <div className="mt-2"><Link className="link" href={s.to.href}>{s.to.l}<span className="arr" /></Link></div>
        </div>
        <div className="r">
          <span className="h-label">My contribution</span>
          <ul className="rj-list">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
          {s.note && <p className="rj-note">{s.note}</p>}
        </div>
      </div>
    </div>
  );
}
