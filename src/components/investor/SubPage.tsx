import Link from 'next/link';
import { Shell, Frame, En, type View } from './Shell';
import { SiteNav, SiteFooter } from './Chrome';
import { Skyline } from '@/components/art';
import type { ReactNode } from 'react';

export type Block = { h: string; p?: string[]; list?: string[]; en: string };

export function SubPage({ view, path, title, lead, leadEn, blocks, steps, sources, seed = 14 }: {
  view: View; path: string; title: string; lead: string; leadEn: string; blocks?: Block[];
  steps?: { n: string; t: string; d: string; tEn: string; dEn: string }[]; sources?: ReactNode; seed?: number;
}) {
  const q = view === 'management' ? '?view=management' : '';
  return (
    <Shell initial={view} path={path}>
      <SiteNav />
      <Frame note={{ en: leadEn, ar: title, why: 'Supporting education route linked from the main investor page; answers one buyer question in depth so the conversion path stays short.', motivation: 'Clarity before commitment.', stage: 'Education.', objective: 'Return the visitor to a private consultation once informed.', source: 'Organic search, ownership and residency searches, Meta education creative.', related: 'Educational only; not legal, investment or immigration advice.' }}>
        <div className="sub-hero">
          <div className="a-art dim"><Skyline seed={seed} mood="night" towerX={0.2} uid={`s${seed}`} /></div>
          <div className="a-in" style={{ maxWidth: 1000 }}>
            <Link className="crumb" href={`/ar/investor-experience${q}`}>→ العودة إلى الصفحة الرئيسية</Link>
            <h1>{title}</h1>
            <p className="a-lede">{lead}</p>
          </div>
        </div>
        <div className="a-sec light sub-body">
          <div className="a-in">
            {blocks?.map((b) => (
              <div key={b.h}><h2>{b.h}</h2>{b.p?.map((t) => <p key={t}>{t}</p>)}{b.list && <ul className="plain">{b.list.map((l) => <li key={l}>{l}</li>)}</ul>}<En>{b.en}</En></div>
            ))}
            {steps && <ol className="tl">{steps.map((s) => <li key={s.n}><i>{s.n}</i><div><h3>{s.t}</h3><p>{s.d}</p><En><strong>{s.tEn}.</strong> {s.dEn}</En></div></li>)}</ol>}
            {sources && <div className="srcbox">{sources}</div>}
            <div className="a-actions" style={{ marginTop: 40 }}><Link className="a-btn" href={`/ar/investor-experience${q}#consult`}>احجز استشارة خاصة<i /></Link></div>
            <p className="a-fine">معلومات تعليمية فقط، وليست استشارة قانونية أو استثمارية أو متعلقة بالإقامة. نموذج توضيحي أُعدّ ضمن مقترح لشركة Singha Estate.</p>
          </div>
        </div>
      </Frame>
      <SiteFooter />
    </Shell>
  );
}
