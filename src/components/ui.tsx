import Link from 'next/link';
import type { ReactNode } from 'react';

export const Arrow = () => <span className="arr" aria-hidden="true" />;

export function Btn({ href, children, variant = '', external }: { href: string; children: ReactNode; variant?: '' | 'light' | 'ghost' | 'inv'; external?: boolean }) {
  const cls = `btn ${variant === 'light' ? 'btn-light' : variant === 'ghost' ? 'btn-ghost' : variant === 'inv' ? 'btn-ghost inv' : ''}`;
  if (external) return <a className={cls} href={href} target="_blank" rel="noopener noreferrer">{children}<Arrow /></a>;
  return <Link className={cls} href={href}>{children}<Arrow /></Link>;
}
export function TextLink({ href, children, external }: { href: string; children: ReactNode; external?: boolean }) {
  if (external || href.startsWith('http')) return <a className="link" href={href} target="_blank" rel="noopener noreferrer">{children}<span className="arr" /></a>;
  return <Link className="link" href={href}>{children}<span className="arr" /></Link>;
}
export function Caption({ children }: { children: ReactNode }) { return <p className="caption">{children}</p>; }
export function SecHead({ idx, eyebrow, title, children, tone }: { idx?: string; eyebrow?: string; title: ReactNode; children?: ReactNode; tone?: 'lg' | 'xl' }) {
  return (
    <div className="shead">
      <div>
        {idx && <span className="idx">{idx}</span>}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h2 className={`display ${tone === 'xl' ? 'h-xl' : 'h-lg'} mt-1`}>{title}</h2>
      </div>
      {children && <div>{children}</div>}
    </div>
  );
}
