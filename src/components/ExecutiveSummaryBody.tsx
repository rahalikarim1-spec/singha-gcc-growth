'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { media } from '@/data/media';
import { profile } from '@/data/profile';
import * as x from '@/data/executive';
import * as e from '@/data/execution';

const Dot = () => <span className="xs-dot" aria-hidden="true" />;
const List = ({ items, cols }: { items: readonly string[]; cols?: boolean }) => (
  <ul className={`xs-list${cols ? ' cols' : ''}`}>{items.map((i) => <li key={i}>{i}</li>)}</ul>
);
const Chapter = ({ n, id, title, children }: { n: string; id: string; title: string; children: React.ReactNode }) => (
  <section className="xs-ch" id={id} aria-labelledby={`${id}-h`}>
    <p className="xs-k">Chapter {n}</p>
    <h3 id={`${id}-h`}>{title}</h3>
    {children}
  </section>
);

export function ExecutiveSummaryBody({ onClose, variant }: { onClose: () => void; variant?: 'commercial' }) {
  const commercial = variant === 'commercial';
  const panel = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const cb = useRef(onClose);
  useEffect(() => { cb.current = onClose; });

  useEffect(() => {
    const y = window.scrollY;
    const html = document.documentElement;
    const sbw = window.innerWidth - html.clientWidth;
    const prev = { o: document.body.style.overflow, p: document.body.style.paddingRight };
    document.body.style.overflow = 'hidden';
    if (sbw > 0) document.body.style.paddingRight = `${sbw}px`;
    closeBtn.current?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); cb.current(); return; }
      if (e.key !== 'Tab' || !panel.current) return;
      const f = [...panel.current.querySelectorAll<HTMLElement>('a[href], button, summary, [tabindex="0"]')].filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      const a = document.activeElement as HTMLElement | null;
      if (e.shiftKey && (a === f[0] || !panel.current.contains(a))) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && (a === f[f.length - 1] || !panel.current.contains(a))) { e.preventDefault(); f[0].focus(); }
    };
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('keydown', onKey, true);
      document.body.style.overflow = prev.o; document.body.style.paddingRight = prev.p;
      if (window.scrollY !== y) window.scrollTo(0, y);
    };
  }, []);

  const jump = (id: string) => {
    const el = document.getElementById(id); const sc = scroller.current;
    if (!el || !sc) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sc.scrollTo({ top: el.offsetTop - 70, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <div className="xs-root">
      <div className="xs-back" onClick={onClose} aria-hidden="true" />
      <div className="xs-panel" ref={panel} role="dialog" aria-modal="true" aria-labelledby="xs-title">
        <header className="xs-head">
          <div className="xs-head-row">
            <div>
              <p className="xs-eyebrow">{commercial ? 'Commercial Partnership Strategy' : 'Strategic Conclusion'}</p>
              <h2 id="xs-title">Executive Summary</h2>
            </div>
            <button ref={closeBtn} type="button" className="xs-close" onClick={onClose} aria-label="Close Executive Summary">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" /></svg>
            </button>
          </div>
          <nav className="xs-chips" aria-label="Chapters">
            {commercial
              ? e.execSummary.points.map((c) => <button key={c.k} type="button" onClick={() => jump(`xc-${c.k}`)}><b>{c.k}</b> {c.t.split(' ').slice(0, 2).join(' ')}</button>)
              : x.execChapters.map((c) => <button key={c.id} type="button" onClick={() => jump(c.id)}><b>{c.k}</b> {c.short}</button>)}
          </nav>
        </header>

        <div className="xs-scroll" ref={scroller}>
          <div className="xs-intro">
            <p className="xs-sub">{commercial ? 'From SMYTH’S to Global Arabic Market Development.' : 'From strategic opportunity to collaborative growth.'}</p>
            <span className="xs-tag">{commercial ? 'Prepared for Singha Estate Management' : 'Preliminary Business Proposal'}</span>
          </div>

          {commercial && (
            <>
              {e.execSummary.points.map((c) => (
                <Chapter key={c.k} n={c.k} id={`xc-${c.k}`} title={c.t}><p>{c.d}</p></Chapter>
              ))}
              <div className="xs-cta">
                <h4>Your perspective.</h4>
                <p>Five questions to define the scope, structure and direction of our collaboration.</p>
                <a className="btn btn-light xs-btn" href="#alignment" onClick={(ev) => { ev.preventDefault(); onClose(); setTimeout(() => document.getElementById('alignment')?.scrollIntoView({ behavior: 'auto' }), 80); }}>Go to the five questions<span className="arr" aria-hidden="true" /></a>
              </div>
            </>
          )}
          {!commercial && (
            <>
          <Chapter n="01" id="xs-1" title="The Strategic Opportunity">
            <h4>{x.opportunity.headline}</h4>
            {x.opportunity.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p className="xs-hl"><span>{x.opportunity.highlight[0]}</span> <em>{x.opportunity.highlight[1]}</em></p>
            <ol className="xs-flow" aria-label="Market development methodology">
              {x.opportunity.flow.map((f, i) => <li key={f}><b>{String(i + 1).padStart(2, '0')}</b>{f}</li>)}
            </ol>
            <p className="xs-note">{x.opportunity.flowNote}</p>
          </Chapter>

          <Chapter n="02" id="xs-2" title="Complementing Your Existing Ecosystem">
            <h4>{x.ecosystem.headline}</h4>
            {x.ecosystem.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <div className="xs-duo">
              <div><h5>Singha Estate</h5><List items={x.ecosystem.singha} /></div>
              <div className="xs-plus" aria-hidden="true">+</div>
              <div><h5>Wadhah Belhassen</h5><List items={x.ecosystem.wadhah} /></div>
            </div>
            <p className="xs-hl one"><span>{x.statement}</span></p>
            <h5 className="xs-sub5">Collaboration principles</h5>
            <ol className="xs-steps">{x.ecosystem.principles.map((p, i) => <li key={p}><b>{i + 1}</b>{p}</li>)}</ol>
          </Chapter>

          <Chapter n="03" id="xs-3" title="My Proposed Contribution">
            <h4>A Dedicated GCC Growth Layer</h4>
            <div className="xs-cards">
              {x.capabilities.map((c) => (
                <details key={c.k} className="xs-card">
                  <summary><b>{c.k}</b><span>{c.t}</span><i aria-hidden="true" /></summary>
                  <List items={c.items} />
                </details>
              ))}
            </div>
            <p className="xs-note">{x.capabilityNote}</p>
            <p className="xs-note">{x.capabilityCaveat}</p>
          </Chapter>

          <Chapter n="04" id="xs-4" title="From Initial Research to Comprehensive Audit">
            <h4>{x.research.headline}</h4>
            <div className="xs-start">
              <h5>{x.research.startingPoint.title}</h5>
              {x.research.startingPoint.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p className="xs-hl one"><span>{x.research.startingPoint.highlight}</span></p>
            </div>
            {x.research.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <h5 className="xs-sub5">What the next phase would help us understand</h5>
            <List items={x.research.understand} cols />
            <p>{x.research.outro}</p>
            <div className="xs-cmp">
              <div className="cur"><h5>Current stage</h5><List items={x.research.current} /></div>
              <div className="nxt"><h5>Next stage</h5><List items={x.research.next} /></div>
            </div>
            <p className="xs-hl one"><span>{x.research.statement}</span></p>
            <p className="xs-note">{x.research.scope}</p>
          </Chapter>

          <Chapter n="05" id="xs-5" title="Internal Data Requirements">
            <h4>{x.dataIntro.headline}</h4>
            <p className="xs-cov">{x.dataIntro.coverage}</p>
            <p>{x.dataIntro.intro}</p>
            <div className="xs-cards">
              {x.dataGroups.map((g) => (
                <details key={g.k} className="xs-card">
                  <summary><b>{g.k}</b><span>{g.t}</span><i aria-hidden="true" /></summary>
                  <List items={g.items} cols />
                  {g.note && <p className="xs-note">{g.note}</p>}
                  <p className="xs-purpose"><strong>Purpose.</strong> {g.purpose}</p>
                </details>
              ))}
            </div>
            <aside className="xs-conf" aria-labelledby="xs-conf-h">
              <h4 id="xs-conf-h">{x.confidentiality.title}</h4>
              {x.confidentiality.paragraphs.map((p) => <p key={p}>{p}</p>)}
              <p className="xs-note">{x.confidentiality.note}</p>
            </aside>
          </Chapter>

          <Chapter n="06" id="xs-6" title="Proposed Collaboration Roadmap">
            <h4>{x.roadmap.headline}</h4>
            <ol className="xs-road">
              {x.roadmap.stages.map((s) => (
                <li key={s.k}>
                  <details className="xs-card">
                    <summary><b>{s.k}</b><span>{s.t}</span><i aria-hidden="true" /></summary>
                    <p>{s.lead}</p>
                    <List items={s.items} cols />
                    {s.note && <p className="xs-note">{s.note}</p>}
                  </details>
                </li>
              ))}
            </ol>
            <p className="xs-hl one"><span>{x.roadmap.statement}</span></p>
            <details className="xs-card topics">
              <summary><b>?</b><span>{x.roadmap.topicsTitle}</span><i aria-hidden="true" /></summary>
              <p className="xs-note">{x.roadmap.topicsNote}</p>
              <ol className="xs-steps">{x.roadmap.topics.map((t, i) => <li key={t}><b>{i + 1}</b>{t}</li>)}</ol>
            </details>
          </Chapter>

          <Chapter n="07" id="xs-7" title="Executive Conclusion">
            <h4>{x.conclusion.headline}</h4>
            {x.conclusion.paragraphs.map((p) => <p key={p}>{p}</p>)}
            <p className="xs-final">{x.conclusion.final}</p>
            <div className="xs-person">
              <Image src={media.partnerHeadshot.src ?? ''} alt={media.partnerHeadshot.alt} width={72} height={72} sizes="72px" />
              <div>
                <strong>{profile.name}</strong>
                <ul>{x.conclusion.identity.map((i) => <li key={i}><Dot />{i}</li>)}</ul>
              </div>
            </div>
            <div className="xs-cta">
              <h4>{x.conclusion.cta.headline}</h4>
              <p>{x.conclusion.cta.support}</p>
              <Link className="btn btn-light xs-btn" href={x.conclusion.cta.href} onClick={onClose}>{x.conclusion.cta.primary}<span className="arr" aria-hidden="true" /></Link>
              <div className="xs-links">
                <a href={profile.sites[0]?.url ?? 'https://wadhah.digital/'} target="_blank" rel="noopener noreferrer">Wadhah Belhassen — personal website</a>
                <a href={profile.sites[1]?.url ?? 'https://arabicmarket.asia/'} target="_blank" rel="noopener noreferrer">Arabic Market Asia — company website</a>
              </div>
            </div>
          </Chapter>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
