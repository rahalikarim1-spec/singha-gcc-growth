'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '/en', label: 'Overview', k: '01' },
  { href: '/en/research', label: 'Market Intelligence', k: '02' },
  { href: '/en/strategy', label: 'Growth Strategy', k: '03' },
  { href: '/en/role', label: 'My Role', k: '04' },
  { href: '/ar/investor-experience', label: 'Investor Experience', k: '05' },
  { href: '/en/execution-strategy', label: 'Commercial Strategy', k: '06' },
  { href: '/en/partnership', label: 'Partnership', k: '07' },
];

export function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 24);
        const h = document.documentElement.scrollHeight - window.innerHeight;
        if (bar.current) bar.current.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => { window.removeEventListener('scroll', on); cancelAnimationFrame(raf); };
  }, []);
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [open]);
  const close = () => setOpen(false);
  return (
    <>
      <header className={`nav ${solid && !open ? 'solid' : ''} ${open ? 'open' : ''}`}>
        <div className="wrap nav-in">
          <Link href="/en" className="brand" onClick={close} aria-label="Singha Estate GCC Growth Initiative — home">
            <b>Singha Estate</b><span>GCC Growth Initiative</span>
          </Link>
          <nav className="nav-links" aria-label="Primary">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nl" aria-current={path === l.href ? 'page' : undefined}>{l.label}</Link>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <Link className="btn hide-m" href="/en/partnership#discuss">Discuss the Opportunity<span className="arr" aria-hidden="true" /></Link>
            <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
          </div>
        </div>
        <div className="progress" ref={bar} aria-hidden="true" />
      </header>
      {open && (
        <div className="sheet" role="dialog" aria-label="Menu">
          {links.map((l) => <Link key={l.href} href={l.href} className="big" onClick={close}>{l.label}<small>{l.k}</small></Link>)}
          <Link className="btn btn-light" href="/en/partnership#discuss" onClick={close}>Discuss the Opportunity<span className="arr" aria-hidden="true" /></Link>
          <Link className="link" style={{ marginTop: 28, alignSelf: 'flex-start' }} href="/ar/investor-experience?view=management" onClick={close}>Explore the Investor Demo<span className="arr" /></Link>
        </div>
      )}
    </>
  );
}
