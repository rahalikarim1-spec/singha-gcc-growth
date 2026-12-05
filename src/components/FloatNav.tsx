'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useView } from './investor/ViewContext';

const pages: [string, string, string][] = [
  ['Overview', '/en', '01'], ['Market Intelligence', '/en/research', '02'], ['Growth Strategy', '/en/strategy', '03'],
  ['Investor Experience', '/ar/investor-experience', '04'], ['Partnership', '/en/partnership', '05'], ['Next Step / Contact', '/en/partnership#discuss', '06'],
];

const jumps: Record<string, [string, string][]> = {
  '/en': [['Strategic question', 'question'], ['Research snapshot', 'snapshot'], ['Proposed solution', 'solution'], ['Investor demonstration', 'demo'], ['Your partner', 'partner']],
  '/en/research': [['Context', 'context'], ['Digital Footprint', 'footprint'], ['Search Demand', 'demand'], ['Advertising', 'advertising'], ['Strategic Implications', 'implications']],
  '/en/strategy': [['Segments', 'segments'], ['Demand Capture', 'capture'], ['Demand Creation', 'creation'], ['Conversion', 'journey'], ['Measurement', 'measurement'], ['90-Day Pilot', 'pilot']],
  '/en/partnership': [['Native Arabic', 'native'], ['Service scope', 'scope'], ['Collaboration models', 'models'], ['Discovery meeting', 'discuss']],
  investor: [['Hero', 'top'], ['Ownership', 'ownership'], ['Residency', 'residency'], ['Buying Process', 'process'], ['FAQ', 'faq'], ['Consultation', 'consult']],
};

export function FloatNav() {
  const path = usePathname() || '/en';
  const { view, setView } = useView();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const inv = path.startsWith('/ar/investor-experience');
  const main = path === '/ar/investor-experience';
  const list = inv ? jumps.investor : jumps[path] ?? [];
  const q = inv && view === 'management' ? '?view=management' : '';
  const hash = (id: string) => (inv ? `${main ? '' : '/ar/investor-experience'}${main ? '' : q}#${id}` : `#${id}`);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onDoc = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDoc);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDoc); };
  }, [open]);
  const close = () => setOpen(false);

  return (
    <div className="fnav" ref={box}>
      {open && (
        <div className="fnav-panel" role="dialog" aria-label="Quick navigation">
          <h4>Proposal</h4>
          {pages.map(([t, h, k]) => <Link key={h} href={h} onClick={close} aria-current={h === path ? 'page' : undefined}>{t}<small>{k}</small></Link>)}
          {list.length > 0 && <><div className="fnav-sep" /><h4>On this page</h4>
            {list.map(([t, id]) => <a key={id} href={hash(id)} onClick={close}>{t}</a>)}</>}
          <div className="fnav-sep" />
          <div className="fnav-act">
            {inv ? (
              <>
                <button onClick={() => { setView('investor'); close(); }} aria-pressed={view === 'investor'}>Investor View</button>
                <button onClick={() => { setView('management'); close(); }} aria-pressed={view === 'management'}>Management Mode</button>
                <Link href="/en" onClick={close}>Back to Proposal</Link>
                <Link href="/en/partnership#discuss" onClick={close}>Contact</Link>
              </>
            ) : (
              <>
                <Link href="/ar/investor-experience" onClick={close}>View Investor Demo</Link>
                <Link href="/ar/investor-experience?view=management" onClick={close}>View Management Mode</Link>
                <Link className="pri" href="/en/partnership#discuss" onClick={close}>Discuss the Opportunity</Link>
              </>
            )}
          </div>
        </div>
      )}
      <button className="fnav-btn" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{open ? <path d="M3 3l10 10M13 3L3 13" /> : <path d="M2 4h12M2 8h12M2 12h8" />}</svg>
        {open ? 'Close' : 'Sections'}
      </button>
    </div>
  );
}
