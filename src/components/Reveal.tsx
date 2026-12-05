'use client';
import { useEffect, useRef, useState, type ElementType, type ReactNode } from 'react';

/** Fades content in on scroll. Content is fully visible without JS or when motion is reduced. */
export function Reveal({ children, as: Tag = 'div', delay = 0, className = '', image = false }: { children: ReactNode; as?: ElementType; delay?: 0 | 1 | 2 | 3; className?: string; image?: boolean }) {
  const ref = useRef<HTMLElement | null>(null);
  const [pre, setPre] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.92) return;
    setPre(true);
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setPre(false); io.disconnect(); } }, { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`${image ? 'img-reveal' : 'reveal'} ${delay ? `d${delay}` : ''} ${pre ? 'pre' : ''} ${className}`}>
      {children}
    </Tag>
  );
}

/** Marks an element when it enters the viewport; children can animate from CSS custom properties. */
export function InView({ children, className = '', as: Tag = 'div' }: { children: (on: boolean) => ReactNode; className?: string; as?: ElementType }) {
  const ref = useRef<HTMLElement | null>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { const r = requestAnimationFrame(() => setOn(true)); return () => cancelAnimationFrame(r); }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={className}>{children(on)}</Tag>;
}

export function CountUp({ to, decimals = 0, suffix = '', prefix = '', duration = 1600 }: { to: number; decimals?: number; suffix?: string; prefix?: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const fmt = (n: number) => prefix + n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        el.textContent = fmt(to * (1 - Math.pow(1 - p, 4)));
        if (p < 1) requestAnimationFrame(tick); else el.textContent = fmt(to);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [to]);
  return <span ref={ref}>{fmt(to)}</span>;
}
