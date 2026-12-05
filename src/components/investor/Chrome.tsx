'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useView } from './Shell';

const base = '/ar/investor-experience';
const items: [string, string][] = [['المشروع', 'project'], ['لماذا بانكوك', 'bangkok'], ['التملك', 'ownership'], ['الإقامة', 'residency'], ['خطوات الشراء', 'process'], ['الأسئلة', 'faq']];

export function useHref() {
  const { view } = useView();
  return (path: string, hash = '') => `${path}${view === 'management' ? '?view=management' : ''}${hash ? `#${hash}` : ''}`;
}

export function SiteNav({ home }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const href = useHref();
  const target = (id: string) => (home ? `#${id}` : href(base, id));
  return (
    <header className="a-nav">
      <div className="a-nav-in">
        <Link href={href(base)} className="a-brand" aria-label="THE EXTRO — الصفحة الرئيسية"><b>THE EXTRO</b><span>فايا تاي – رانغ نام</span></Link>
        <nav className="a-links" aria-label="التنقل الرئيسي">{items.map(([t, id]) => <a key={id} href={target(id)}>{t}</a>)}</nav>
        <div className="a-nav-r">
          <a className="a-btn sm" href={target('consult')}>احجز استشارة خاصة<i /></a>
          <button className="a-burger" aria-expanded={open} aria-label={open ? 'إغلاق القائمة' : 'فتح القائمة'} onClick={() => setOpen(!open)}><i /><i /><i /></button>
        </div>
      </div>
      {open && (
        <div className="a-sheet">
          {items.map(([t, id]) => <a key={id} href={target(id)} onClick={() => setOpen(false)}>{t}</a>)}
          <a className="a-btn" href={target('consult')} onClick={() => setOpen(false)}>احجز استشارة خاصة<i /></a>
        </div>)}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="a-foot">
      <div className="a-in">
        <div className="a-brand"><b>THE EXTRO</b><span>فايا تاي – رانغ نام</span></div>
        <p>هذه الصفحة نموذج توضيحي أُعدّ ضمن مقترح لشركة Singha Estate، وليست موقعاً رسمياً للشركة. الصور توضيحية ولا تمثل مبنى حقيقياً. المعلومات القانونية تعليمية ولا تُعد استشارة قانونية أو استثمارية أو متعلقة بالإقامة، ولا تتضمن أي وعود بعوائد مالية.</p>
        <p className="en" dir="ltr" lang="en">Illustrative demonstration prepared as part of a proposal for Singha Estate. Not an official Singha Estate website. Illustrative imagery; educational information only, not legal, investment or immigration advice.</p>
      </div>
    </footer>
  );
}
