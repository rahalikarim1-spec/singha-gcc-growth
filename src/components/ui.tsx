import Link from 'next/link';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { profile } from '@/data/profile';
import { media } from '@/data/media';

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

/** Marks the part of the work that is personally owned by the growth partner. */
export function RoleTag({ children }: { children: ReactNode }) {
  return <p className="roletag"><b>My role</b><span>{children}</span></p>;
}

/**
 * Reusable media container. Renders approved photography when `src` is supplied;
 * otherwise renders the original artwork passed as `art`. No empty placeholder is ever shown.
 */
export function Media({ src, alt, art, className = '' }: { src?: string; alt?: string; art: ReactNode; className?: string }) {
  return (
    <div className={`media ${className}`}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={alt ?? ''} loading="lazy" />
      ) : art}
    </div>
  );
}

/** Standard professional positioning block. */
export function Positioning({ tone = 'light', photo = false }: { tone?: 'light' | 'dark'; photo?: boolean }) {
  return (
    <div className={`posit ${tone} ${photo ? 'has-photo' : ''}`}>
      {photo && media.partnerHeadshot.src && (
        <Image className="posit-img" src={media.partnerHeadshot.src} alt={media.partnerHeadshot.alt} width={96} height={96} sizes="96px" />
      )}
      <b>{profile.name}</b>
      <span>{profile.role}</span>
      <ul>{profile.positioning.map((x) => <li key={x}>{x}</li>)}</ul>
    </div>
  );
}
