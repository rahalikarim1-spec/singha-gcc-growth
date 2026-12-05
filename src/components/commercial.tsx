import Link from 'next/link';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import { roleStages, singhaContributes, wadhahContributes, beyondTranslation, documents, rateCard, rateCardFactors, costComponents } from '@/data/commercial';

/** Connected 7-stage ribbon (home page summary of the role). */
export function RoleStrip() {
  return (
    <ol className="rstrip">
      {roleStages.map((r) => (
        <li key={r.k}><span className="n">{r.k}</span><b>{r.t}</b><span>{r.line}</span></li>
      ))}
    </ol>
  );
}

/** Your Business Intelligence. My Acquisition Expertise. */
export function Collab() {
  return (
    <div className="collab">
      <div className="collab-row">
        <Reveal as="div" className="col sg">
          <span className="who">Singha Estate contributes</span>
          <h3>Your business intelligence</h3>
          <ul>{singhaContributes.map((x) => <li key={x}>{x}</li>)}</ul>
        </Reveal>
        <div className="mid" aria-hidden="true">
          <svg viewBox="0 0 80 240" preserveAspectRatio="none"><path d="M0 40 C40 40 40 120 80 120" /><path d="M0 200 C40 200 40 120 80 120" /><rect x="72" y="112" width="16" height="16" transform="rotate(45 80 120)" /></svg>
        </div>
        <Reveal as="div" delay={1} className="col wb">
          <span className="who">Wadhah Belhassen contributes</span>
          <h3>My acquisition expertise</h3>
          <ul>{wadhahContributes.map((x) => <li key={x}>{x}</li>)}</ul>
        </Reveal>
      </div>
      <div className="collab-out">
        <span>Together</span>
        <b>A tailored, commercially relevant GCC acquisition strategy</b>
        <p>A collaborative approach that works alongside Singha Estate’s existing marketing and sales teams — it complements them rather than replacing them.</p>
      </div>
    </div>
  );
}

/** Native Arabic: translation versus native communication. */
export function NativeCompare() {
  return (
    <div className="nc" role="table" aria-label="Translation compared with native Arabic communication">
      <div className="nc-h" role="row"><span role="columnheader" /><span role="columnheader">Translation</span><span role="columnheader" className="b">Native Arabic communication</span></div>
      {beyondTranslation.map((r) => (
        <div className="nc-r" role="row" key={r.k}><b role="rowheader">{r.k}</b><span role="cell" className="a">{r.a}</span><span role="cell" className="b">{r.b}</span></div>
      ))}
    </div>
  );
}

/** Arabic advert → message-matched landing page → ownership guide → consultation. */
export function AdToLanding() {
  const steps = [
    { t: 'Arabic advertisement', c: 'Meta · YouTube · Search', ar: 'امتلك عنوانك في قلب بانكوك', d: 'A native headline and a single clear promise.' },
    { t: 'Message-matched landing page', c: 'Same promise, same language', ar: 'عنوان يعكس تطلعاتك', d: 'The visitor lands on what the advert said — never a generic home page.' },
    { t: 'Ownership and process guide', c: 'Education and trust', ar: 'هل يمكنك تملك شقة باسمك؟', d: 'The first objection is answered before it becomes a reason to leave.' },
    { t: 'Private consultation', c: 'Qualification', ar: 'احجز استشارة خاصة', d: 'A short, respectful form with clear conditions.' },
  ];
  return (
    <ol className="a2l">
      {steps.map((s, n) => (
        <li key={s.t}>
          <div className="mock"><span className="bar" /><b lang="ar" dir="rtl">{s.ar}</b><i /></div>
          <span className="n">{String(n + 1).padStart(2, '0')}</span>
          <h4>{s.t}</h4><span className="c">{s.c}</span><p>{s.d}</p>
        </li>
      ))}
    </ol>
  );
}

/** From marketing enquiry to qualified commercial opportunity. */
export function EnquiryToOpportunity() {
  const gates = [
    { t: 'Marketing enquiry', w: 100, who: 'Marketing', c: 'A consultation request from the Arabic experience.' },
    { t: 'Qualified lead', w: 78, who: 'Marketing', c: 'Purpose, budget range, timeline and country reviewed against agreed criteria.' },
    { t: 'Consultation held', w: 58, who: 'Joint', c: 'An appointment coordinated with the sales team, in the buyer’s language.' },
    { t: 'Sales-qualified opportunity', w: 40, who: 'Sales team', c: 'Accepted by Singha Estate’s sales team on its own criteria.' },
  ];
  return (
    <div className="e2o">
      <ol>
        {gates.map((g, n) => (
          <li key={g.t}>
            <div className="bar" style={{ width: `${g.w}%` }}><span>{String(n + 1).padStart(2, '0')}</span><b>{g.t}</b></div>
            <p>{g.c}</p><span className={`own ${g.who === 'Sales team' ? 's' : g.who === 'Joint' ? 'j' : ''}`}>{g.who}</span>
          </li>
        ))}
      </ol>
      <p className="caption">Illustrative structure — bar widths show narrowing selection, not volumes or conversion rates. Feedback from the sales team flows back to campaigns at every gate.</p>
    </div>
  );
}

/** Supporting documents. A download appears only when a real file has been attached in src/data/commercial.ts. */
export function DocumentPack() {
  return (
    <ul className="docs">
      {documents.map((d, n) => (
        <li key={d.title}>
          <span className="n">{String(n + 1).padStart(2, '0')}</span>
          <div><b>{d.title}</b><span>{d.purpose}</span></div>
          {d.href
            ? <a className="state ok" href={d.href} download>Download PDF</a>
            : <span className="state">For the introductory meeting</span>}
        </li>
      ))}
    </ul>
  );
}

/** Cost structure and a rate card that renders only when real figures are supplied. */
export function RateCardBlock({ cta }: { cta: ReactNode }) {
  return (
    <div className="ratecard">
      <div>
        <h3 className="display h-md">What a collaboration is made of</h3>
        <ul className="cost">{costComponents.map((c) => <li key={c.t}><b>{c.t}</b><span>{c.d}</span></li>)}</ul>
      </div>
      <div id="ratecard">
        <h3 className="display h-md">Rate card</h3>
        {rateCard ? (
          <table className="rc-table"><thead><tr><th>Service</th><th>Basis</th><th>Fee</th></tr></thead>
            <tbody>{rateCard.map((r) => <tr key={r.item}><td>{r.item}</td><td>{r.unit}</td><td>{r.fee}</td></tr>)}</tbody></table>
        ) : (
          <>
            <p className="body mt-1">A tailored rate card is aligned with the factors below once scope and priorities are discussed, so that the investment reflects the work actually required.</p>
            <ul className="tools mt-2" style={{ flexDirection: 'column', gap: 0 }}>{rateCardFactors.map((f) => <li key={f} style={{ padding: '10px 0 10px 14px', borderBottom: '1px solid var(--line)', width: '100%' }}>{f}</li>)}</ul>
          </>
        )}
        <div className="mt-2">{cta}</div>
      </div>
    </div>
  );
}

export function ProposalMap() {
  const items = [
    { t: 'Market Intelligence', d: 'The research behind the opportunity', href: '/en/research' },
    { t: 'Growth Strategy', d: 'Awareness, demand capture and creation, measurement', href: '/en/strategy' },
    { t: 'My Role & Deliverables', d: 'Who does what across the journey', href: '/en/role' },
    { t: 'Investor View', d: 'The Arabic buyer experience', href: '/ar/investor-experience' },
    { t: 'Management View', d: 'The same page, explained in English', href: '/ar/investor-experience?view=management' },
  ];
  return (
    <ul className="pmap">
      {items.map((x, n) => (
        <li key={x.t}><Link href={x.href}><span className="n">{String(n + 1).padStart(2, '0')}</span><b>{x.t}</b><span>{x.d}</span><i aria-hidden="true" /></Link></li>
      ))}
    </ul>
  );
}
