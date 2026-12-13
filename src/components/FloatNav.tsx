'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useView } from './investor/ViewContext';

const pages: [string, string, string][] = [
  ['Overview', '/en', '01'], ['Market Intelligence', '/en/research', '02'], ['Growth Strategy', '/en/strategy', '03'],
  ['My Role & Deliverables', '/en/role', '04'], ['Investor Experience', '/ar/investor-experience', '05'], ['Execution Strategy', '/en/execution-strategy', '06'], ['Partnership', '/en/partnership', '07'], ['Next Step / Contact', '/en/partnership#discuss', '08'],
];

const jumps: Record<string, [string, string][]> = {
  '/en': [['Why the GCC', 'question'], ['Research snapshot', 'snapshot'], ['The Awareness Gap', 'awareness'], ['Proposed solution', 'solution'], ['My role', 'role'], ['Investor demonstration', 'demo'], ['Your partner', 'partner']],
  '/en/research': [['Context', 'context'], ['Digital Footprint', 'footprint'], ['Search Demand', 'demand'], ['Advertising', 'advertising'], ['Strategic Implications', 'implications']],
  '/en/strategy': [['Awareness Gap', 'awareness'], ['Two Engines', 'engines'], ['Segments', 'segments'], ['Demand Capture', 'capture'], ['Demand Creation', 'creation'], ['Conversion', 'journey'], ['Measurement', 'measurement'], ['90-Day Pilot', 'pilot']],
  '/en/role': [['My Role', 'role'], ['Collaboration', 'collab'], ['Services', 'services'], ['Deliverables', 'deliverables'], ['Next step', 'next']],
  '/en/partnership': [['Credentials', 'credentials'], ['Commercial framework', 'commercial'], ['Discovery', 'discovery'], ['Research evidence', 'evidence'], ['Business consultation', 'discuss'], ['Contact', 'contact']],
  '/en/execution-strategy': [['Commercial challenge', 'challenge'], ['Why Wadhah Belhassen', 'why'], ['Thailand case', 'thailand'], ['Portfolio', 'portfolio'], ['GCC markets', 'markets'], ['Global Arabic wealth', 'global'], ['Acquisition engines', 'engines'], ['Ecosystem', 'ecosystem'], ['Luxury media', 'media'], ['Resources', 'resources'], ['Accountability', 'partnership'], ['180-day roadmap', 'roadmap'], ['Measurement', 'measurement'], ['Vision', 'vision']],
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
    window.dispatchEvent(new CustomEvent('float-open', { detail: 'sections' }));
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); box.current?.querySelector<HTMLElement>('.fnav-btn')?.focus(); } };
    const onDoc = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const onOther = (e: Event) => { if ((e as CustomEvent).detail !== 'sections') setOpen(false); };
    box.current?.querySelector<HTMLElement>('.fnav-panel a, .fnav-panel button')?.focus({ preventScroll: true });
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDoc); window.addEventListener('float-open', onOther);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDoc); window.removeEventListener('float-open', onOther); };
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
