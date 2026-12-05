'use client';
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import Link from 'next/link';

export type View = 'investor' | 'management';
const Ctx = createContext<{ view: View; setView: (v: View) => void }>({ view: 'investor', setView: () => {} });
export const useView = () => useContext(Ctx);

export type Note = { ar?: string; en: string; why: string; motivation: string; stage: string; objective: string; source: string; related: string };

/** Wraps the investor site; owns the Investor/Management switch and keeps scroll position. */
export function Shell({ initial, children, path }: { initial: View; children: ReactNode; path: string }) {
  const [view, setViewState] = useState<View>(initial);
  const setView = useCallback((v: View) => {
    setViewState(v);
    const url = new URL(window.location.href);
    if (v === 'management') url.searchParams.set('view', 'management'); else url.searchParams.delete('view');
    window.history.replaceState(null, '', url.pathname + url.search + url.hash);
  }, []);
  useEffect(() => { document.documentElement.dataset.view = view; }, [view]);
  return (
    <Ctx.Provider value={{ view, setView }}>
      <div className="strip" role="region" aria-label="Proposal demonstration controls" dir="ltr">
        <div className="strip-in">
          <Link href="/en" className="strip-back">← Back to proposal</Link>
          <span className="strip-label">Demonstration · prepared for Singha Estate</span>
          <div className="strip-seg" role="group" aria-label="View mode">
            <button aria-pressed={view === 'investor'} onClick={() => setView('investor')}>Investor View</button>
            <button aria-pressed={view === 'management'} onClick={() => setView('management')}>Management View</button>
          </div>
        </div>
      </div>
      <div className="a-site" data-path={path}>{children}</div>
    </Ctx.Provider>
  );
}

/** A section of the Arabic page; in Management View it gains an English annotation rail. */
export function Frame({ id, note, children, className = '' }: { id?: string; note?: Note; children: ReactNode; className?: string }) {
  const { view } = useView();
  const m = view === 'management' && note;
  return (
    <section id={id} className={`frame-grid ${m ? 'is-mgmt' : ''}`}>
      <div className={`frame-ar ${className}`}>{children}</div>
      {m && (
        <aside className="note" aria-label="Management annotation">
          <details className="note-d" open>
            <summary>English explanation</summary>
            <div className="note-in">
              <span className="note-k">Management annotation</span>
              {note.ar && <p className="note-ar" lang="ar" dir="rtl">{note.ar}</p>}
              <p className="note-tr">“{note.en}”</p>
              <dl>
                <div><dt>Why this message</dt><dd>{note.why}</dd></div>
                <div><dt>Buyer motivation</dt><dd>{note.motivation}</dd></div>
                <div><dt>Funnel stage</dt><dd>{note.stage}</dd></div>
                <div><dt>Conversion objective</dt><dd>{note.objective}</dd></div>
                <div><dt>Acquisition source</dt><dd>{note.source}</dd></div>
                <div><dt>Related content</dt><dd>{note.related}</dd></div>
              </dl>
            </div>
          </details>
        </aside>
      )}
    </section>
  );
}

/** English interpretation line shown only in Management View. */
export function En({ children }: { children: ReactNode }) {
  const { view } = useView();
  if (view !== 'management') return null;
  return <span className="en-line" dir="ltr" lang="en">{children}</span>;
}
