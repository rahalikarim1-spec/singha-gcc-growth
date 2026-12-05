'use client';
import { useState } from 'react';
import Link from 'next/link';

const stages = [
  { k: '01', t: 'Market Intelligence', d: 'Validate which GCC markets, properties and messages deserve investment before scaling media.', c: ['Search-demand and keyword research', 'Competitive benchmarking', 'Property and inventory fit'], href: '/en/strategy#pillars' },
  { k: '02', t: 'Audience Acquisition', d: 'Create and capture attention with Arabic-first creative on Meta and YouTube, and message-matched Google Search.', c: ['Demand creation', 'Demand capture', 'Approved remarketing'], href: '/en/strategy#creation' },
  { k: '03', t: 'Arabic Investor Experience', d: 'A native Arabic journey that moves from property discovery to ownership education and a private consultation.', c: ['Native RTL landing architecture', 'Ownership and process education', 'Mobile-first conversion design'], href: '/ar/investor-experience' },
  { k: '04', t: 'Qualified Consultation', d: 'A short, respectful qualification step that separates curiosity from commercial intent.', c: ['Purpose, budget range, timeline', 'Preferred language and channel', 'No unnecessary sensitive data'], href: '/en/strategy#journey' },
  { k: '05', t: 'Sales Coordination', d: 'Hand-over to the developer’s sales team with context, and a feedback loop back into campaigns.', c: ['Appointment coordination', 'Sales-team feedback', 'Subject to contract and approval'], href: '/en/strategy#journey' },
  { k: '06', t: 'Commercial Measurement', d: 'Track qualified leads, appointments and opportunities, not only clicks and form fills.', c: ['GA4, GTM, conversion tracking', 'CRM feedback and offline attribution', 'Cost per qualified lead'], href: '/en/strategy#measurement' },
];

export function ProcessFlow() {
  const [i, setI] = useState(0);
  const s = stages[i];
  const x = (n: number) => 40 + n * 124;
  return (
    <div className="flow-wrap">
      <div role="tablist" aria-label="Acquisition stages" className="flow-list">
        {stages.map((st, n) => (
          <button key={st.k} role="tab" id={`tab-${n}`} aria-selected={i === n} aria-controls="flow-panel" onClick={() => setI(n)} onMouseEnter={() => setI(n)} onFocus={() => setI(n)}>
            <span className="k">{st.k}</span><span className="t">{st.t}</span><span className="a" />
          </button>
        ))}
      </div>
      <div className="flow-stage" role="tabpanel" id="flow-panel" aria-labelledby={`tab-${i}`}>
        <svg className="flow-svg" viewBox="0 0 740 70" role="img" aria-label={`Stage ${i + 1} of 6: ${s.t}`}>
          <line x1="40" y1="35" x2="700" y2="35" stroke="rgba(255,255,255,.18)" />
          <line x1="40" y1="35" x2={x(i)} y2="35" stroke="#93b4ff" strokeWidth="1.5" style={{ transition: 'all .6s cubic-bezier(.22,.7,.18,1)' }} />
          {stages.map((_, n) => (
            <g key={n} style={{ cursor: 'pointer' }} onClick={() => setI(n)}>
              <rect x={x(n) - 7} y="28" width="14" height="14" transform={`rotate(45 ${x(n)} 35)`} fill={n <= i ? '#93b4ff' : '#0b1a2f'} stroke={n <= i ? '#93b4ff' : 'rgba(255,255,255,.35)'} style={{ transition: 'fill .4s' }} />
              <text x={x(n)} y="68" textAnchor="middle" fill={n === i ? '#fff' : '#7f8993'} fontSize="11" letterSpacing="2" fontFamily="var(--f-sans)">0{n + 1}</text>
            </g>
          ))}
        </svg>
        <div>
          <h3>{s.t}</h3>
          <p>{s.d}</p>
          <ul className="chips">{s.c.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div style={{ marginTop: 28 }}><Link className="link" href={s.href}>See this stage in the strategy<span className="arr" /></Link></div>
      </div>
    </div>
  );
}
