import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { Btn, TextLink, Positioning } from '@/components/ui';
import { RoleJourney } from '@/components/growth';
import { Collab } from '@/components/commercial';
import { services, deliverables } from '@/data/commercial';

export const metadata = { title: 'My Role & Deliverables' };

export default function Role() {
  return (
    <>
      <header className="phead">
        <div className="art phead-img role">
          <Image src="/images/my-role-hero.webp" alt="" fill priority fetchPriority="high" sizes="100vw" />
        </div>
        <div className="grain" aria-hidden="true" />
        <p className="hero-credit">Illustrative professional workspace.</p>
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>My role &amp; deliverables</span>
          <h1 className="display h-xl" style={{ maxWidth: '20ch' }}>From market intelligence to <em>qualified opportunities.</em></h1>
          <div className="mt-2"><Positioning tone="dark" photo /></div>
          <p className="lede mt-2">How I would contribute across the complete acquisition journey — and what you would receive.</p>
        </div>
      </header>

      <section className="sect bg-white" id="role">
        <div className="wrap">
          <div className="shead">
            <div><span className="eyebrow">My role in your international growth</span><h2 className="display h-lg mt-1">I help you <em>discover new audiences.</em></h2></div>
            <p className="lede">I do not simply analyse existing demand. I develop strategies to discover new audiences, create market awareness and transform interest into qualified commercial opportunities. Select a stage to see my proposed contribution.</p>
          </div>
          <RoleJourney />
          <p className="authnote"><b>Authorisation.</b> Direct sales, negotiation, brokerage-related activities and prospect representation are subject to contractual agreement, applicable laws and appropriate authorisation.</p>
        </div>
      </section>

      <section className="sect bg-porcelain" id="collab">
        <div className="wrap">
          <div className="shead">
            <div><span className="eyebrow">A collaborative partnership</span><h2 className="display h-lg mt-1">Your business intelligence. <em>My acquisition expertise.</em></h2></div>
            <p className="lede">The strongest strategy combines Singha Estate’s internal commercial knowledge with international acquisition experience. It is designed to work alongside your existing marketing and sales teams.</p>
          </div>
          <Collab />
          <div className="btn-row mt-3"><Btn href="/en/partnership#discovery">Understanding your business</Btn><TextLink href="/en/partnership#discuss">Private business consultation</TextLink></div>
        </div>
      </section>

      <section className="sect bg-midnight on-dark" id="services">
        <div className="wrap">
          <div className="shead">
            <div><span className="eyebrow">Service overview</span><h2 className="display h-lg mt-1">Four service areas, <em>one growth system.</em></h2></div>
            <p className="lede">Services are organised across strategy, infrastructure, acquisition and commercial enablement. Scope is agreed with Singha Estate; nothing here implies that every service has already been agreed.</p>
          </div>
          <div className="svc4">
            {services.map((s) => (
              <Reveal as="article" key={s.k}><span className="k">{s.k}</span><h3>{s.t}</h3><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="sect bg-white" id="deliverables">
        <div className="wrap">
          <div className="shead">
            <div><span className="eyebrow">Proposed deliverables</span><h2 className="display h-lg mt-1">What you would <em>receive.</em></h2></div>
            <p className="lede">A core set of deliverables for the 90-day pilot, with optional services that can be added as the collaboration develops.</p>
          </div>
          <div className="dlv">
            <div>
              <span className="h-label">Proposed core deliverables</span>
              <ol className="dlv-core">{deliverables.core.map((d) => <li key={d}>{d}</li>)}</ol>
            </div>
            <div>
              <span className="h-label">Optional services</span>
              <ul className="dlv-opt">{deliverables.optional.map((d) => <li key={d}>{d}</li>)}</ul>
              <p className="caption mt-2">Deliverables are proposals for discussion and are finalised together with Singha Estate.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sect-tight bg-stone" id="next">
        <div className="wrap nextmark"><div><span className="eyebrow">Next</span><p className="pull mt-1">Let’s align the scope with your priorities.</p></div>
          <div className="btn-row"><Btn href="/en/partnership#discuss">Schedule an Introductory Discussion</Btn><TextLink href="/en/partnership#commercial">Commercial framework</TextLink></div></div>
      </section>
    </>
  );
}
