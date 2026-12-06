'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { media } from '@/data/media';
import { partnershipCentre } from '@/data/commercial';

/** Second floating control (bottom-left): the Partnership Centre. Only one floating panel is open at a time. */
export function FloatPartner() {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent('float-open', { detail: 'partner' }));
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); box.current?.querySelector<HTMLElement>('.fnav-btn')?.focus(); } };
    const onDoc = (e: MouseEvent) => { if (box.current && !box.current.contains(e.target as Node)) setOpen(false); };
    const onOther = (e: Event) => { if ((e as CustomEvent).detail !== 'partner') setOpen(false); };
    box.current?.querySelector<HTMLElement>('.fnav-panel a, .fnav-panel button')?.focus({ preventScroll: true });
    document.addEventListener('keydown', onKey); document.addEventListener('mousedown', onDoc); window.addEventListener('float-open', onOther);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onDoc); window.removeEventListener('float-open', onOther); };
  }, [open]);
  const close = () => setOpen(false);
  return (
    <div className="fnav fpart" ref={box}>
      {open && (
        <div className="fnav-panel" role="dialog" aria-label="Partnership Centre">
          <div className="fp-head">{media.partnerHeadshot.src && <Image className="fp-img" src={media.partnerHeadshot.src} alt={media.partnerHeadshot.alt} width={44} height={44} sizes="44px" />}<div><span>Wadhah Belhassen · Arabic Market Asia</span><h3>Partnership Centre</h3></div></div>
          {partnershipCentre.map((p) => (
            <Link key={p.k} href={p.href} onClick={close} className="fp-row"><i>{p.k}</i><span><b>{p.t}</b><small>{p.d}</small></span></Link>
          ))}
          <div className="fnav-act">
            <Link className="pri" href="/en/partnership#discuss" onClick={close}>Schedule an Introductory Discussion</Link>
          </div>
        </div>
      )}
      <button className="fnav-btn fp-btn" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">{open ? <path d="M3 3l10 10M13 3L3 13" /> : <><circle cx="8" cy="5" r="2.6" /><path d="M2.6 14c.4-3 2.5-4.6 5.4-4.6s5 1.6 5.4 4.6" /></>}</svg>
        {open ? 'Close' : 'Work With Me'}
      </button>
    </div>
  );
}
