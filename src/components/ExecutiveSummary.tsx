'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { execRoutes } from '@/data/executive';

const Body = dynamic(() => import('./ExecutiveSummaryBody').then((m) => m.ExecutiveSummaryBody), { ssr: false });

const SEEN = 'exec-summary-seen';
const MS = 'exec-summary-ms';
const LIMIT = 15000;

const read = (k: string) => { try { return window.sessionStorage.getItem(k); } catch { return null; } };
const write = (k: string, v: string) => { try { window.sessionStorage.setItem(k, v); } catch { /* storage unavailable */ } };

/** Third floating control. Revealed after 15 s of active browsing or once the visitor scrolls past the hero. */
export function ExecutiveSummary() {
  const path = usePathname() || '';
  const eligible = (execRoutes as readonly string[]).includes(path.replace(/\/$/, '') || '/');
  const [shown, setShown] = useState(false);
  const [openAt, setOpenAt] = useState<string | null>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const restore = useRef(true);
  const open = openAt === path && eligible;

  // restore a previous reveal from this browsing session (after hydration, so no mismatch)
  useEffect(() => {
    const id = requestAnimationFrame(() => { if (read(SEEN) === '1') setShown(true); });
    return () => cancelAnimationFrame(id);
  }, []);

  // reveal logic: single timer + single observer, only while eligible and not yet revealed
  useEffect(() => {
    if (!eligible || shown) return;
    const reveal = () => { write(SEEN, '1'); setShown(true); };
    let acc = Number(read(MS)) || 0;
    let since = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const stop = () => {
      if (timer) { clearTimeout(timer); timer = undefined; }
      if (since) { acc += Date.now() - since; since = 0; write(MS, String(Math.min(acc, LIMIT))); }
    };
    const start = () => {
      if (timer || document.visibilityState !== 'visible') return;
      if (acc >= LIMIT) { reveal(); return; }
      since = Date.now();
      timer = setTimeout(() => { timer = undefined; since = 0; acc = LIMIT; write(MS, String(LIMIT)); reveal(); }, LIMIT - acc);
    };
    const onVis = () => (document.visibilityState === 'visible' ? start() : stop());
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('pagehide', stop);
    start();

    let io: IntersectionObserver | undefined;
    const hero = document.querySelector('.hero, .phead');
    if (hero && 'IntersectionObserver' in window) {
      io = new IntersectionObserver((entries) => {
        const e = entries[entries.length - 1];
        if (e && !e.isIntersecting && e.boundingClientRect.bottom < 0) reveal();
      });
      io.observe(hero);
    }
    return () => { stop(); document.removeEventListener('visibilitychange', onVis); window.removeEventListener('pagehide', stop); io?.disconnect(); };
  }, [eligible, shown, path]);

  const close = useCallback((returnFocus = true) => {
    restore.current = returnFocus;
    setOpenAt(null);
  }, []);

  // after closing, give focus back to the trigger (unless another panel took over)
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open && restore.current) btn.current?.focus({ preventScroll: true });
    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    window.dispatchEvent(new CustomEvent('float-open', { detail: 'summary' }));
    const onOther = (e: Event) => { if ((e as CustomEvent).detail !== 'summary') close(false); };
    window.addEventListener('float-open', onOther);
    return () => window.removeEventListener('float-open', onOther);
  }, [open, close]);

  if (!eligible || !shown) return null;
  return (
    <>
      <button
        ref={btn}
        type="button"
        className="fexec"
        aria-label="Executive Summary & Next Steps"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => { restore.current = true; setOpenAt(open ? null : path); }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="5" y="4" width="14" height="17" rx="1.5" /><path d="M9 4V3h6v1" /><path d="M8.5 12.5l2.3 2.3 4.7-4.8" /><path d="M8.5 18h7" />
        </svg>
        <span className="fexec-tip" aria-hidden="true">Executive Summary</span>
        <span className="fexec-label" aria-hidden="true">Executive Summary</span>
        <span className="fexec-short" aria-hidden="true">Summary</span>
      </button>
      {open && <Body onClose={() => close(true)} variant={path.replace(/\/$/, '') === '/en/execution-strategy' ? 'commercial' : undefined} />}
    </>
  );
}
