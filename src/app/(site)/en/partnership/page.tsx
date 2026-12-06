import { Architecture } from '@/components/art';
import { Reveal } from '@/components/Reveal';
import Image from 'next/image';
import { Btn, TextLink, Positioning } from '@/components/ui';
import { DocumentPack, RateCardBlock } from '@/components/commercial';
import { profile } from '@/data/profile';
import { media } from '@/data/media';
import { commercialModels, discovery, consultPurposes, researchCredit, researchPlatforms } from '@/data/commercial';
import { platformLinks } from '@/data/sources';

export const metadata = { title: 'Partnership' };

const asked = [
  { t: 'Professional credentials', d: 'Experience and expertise', href: '#credentials' },
  { t: 'Service overview', d: 'Four service areas', href: '/en/role#services' },
  { t: 'Rate card', d: 'Commercial structure', href: '#ratecard' },
  { t: 'Introductory meeting', d: 'A business discussion', href: '#discuss' },
];

export default function Partnership() {
  return (
    <>
      <header className="phead">
        <div className="art"><Architecture tone="blue" uid="ph" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>Partnership</span>
          <h1 className="display h-xl" style={{ maxWidth: '20ch' }}>Let’s build your next international <em>growth channel.</em></h1>
          <p className="lede">Singha Estate’s residential expertise, combined with international acquisition experience, native Arabic communication and performance marketing.</p>
        </div>
      </header>

      <section className="sect bg-porcelain" id="credentials">
        <div className="wrap split">
          <div>
            <Reveal><span className="eyebrow">Professional credentials</span><h2 className="display h-lg mt-2">{profile.name}</h2></Reveal>
            <Reveal delay={1}>
              <div className="mt-2"><Positioning /></div>
              <p className="lede mt-2">{profile.role} at {profile.brand}, based in Thailand. More than 15 years of professional experience across GCC, European, North African and Asian markets, including more than USD 2 million in Google Ads expenditure managed throughout his career.</p>
              <p className="body mt-2">He communicates natively in Arabic and professionally in English and French, and brings together performance marketing, market research, multilingual content and conversion architecture in a single, accountable role.</p>
              <span className="h-label mt-3" style={{ display: 'block' }}>Expertise</span>
              <ul className="expert">{profile.expertise.map((e) => <li key={e}>{e}</li>)}</ul>
              <div className="langs mt-2">{profile.languages.map((l) => <div key={l.l}><b>{l.l}</b><span>{l.v}</span></div>)}</div>
              <div className="btn-row mt-3">{profile.sites.map((s) => <a key={s.url} className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}<span className="arr" /></a>)}</div>
            </Reveal>
          </div>
          <Reveal delay={1}>
            <figure className="portrait-fig">
              <div className="portrait-frame">
                <Image src={media.partnerPortrait.src!} alt={media.partnerPortrait.alt} width={1000} height={1250} loading="lazy" sizes="(max-width: 900px) 92vw, 40vw" />
              </div>
            </figure>
            <div className="facts mt-2">{profile.facts.map((f) => <div key={f.l}><span className="num">{f.v}</span><span className="l">{f.l}</span></div>)}</div>
          </Reveal>
        </div>
      </section>

      <section className="sect bg-stone" id="native">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Native Arabic communication</span><h2 className="display h-xl mt-1">Beyond <em>translation.</em></h2></div>
            <p className="lede">Native Arabic communication means writing for the buyer’s questions, register and trust signals — not converting English copy word for word. I contribute to Arabic content development personally; automated translation is not the value proposition.</p></div>
          <ul className="fw">{profile.nativeArabic.map((n, i) => <li key={n}><i>{String(i + 1).padStart(2, '0')}</i>{n}</li>)}</ul>
          <div className="mt-3"><TextLink href="/en/strategy#native">See native Arabic in the strategy</TextLink></div>
        </div>
      </section>

      <section className="sect bg-white" id="commercial">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Commercial framework &amp; rate card</span><h2 className="display h-lg mt-1">Four collaboration models, <em>shaped around your priorities.</em></h2></div>
            <p className="lede">The relationship can be structured in the way that best fits Singha Estate. Scope and final pricing are aligned with property priorities, market coverage and operational responsibilities, and the advertising media budget is always separate from professional fees.</p></div>
          <ul className="asked" aria-label="Information requested in the original introduction">
            {asked.map((a, n) => <li key={a.t}><a href={a.href}><span className="n">{String(n + 1).padStart(2, '0')}</span><b>{a.t}</b><span>{a.d}</span></a></li>)}
          </ul>
          <div className="models4 mt-4">{commercialModels.map((m) => <Reveal as="article" key={m.k}><span className="k">MODEL {m.k}</span><h3>{m.t}</h3><ul>{m.items.map((i) => <li key={i}>{i}</li>)}</ul></Reveal>)}</div>
          <div className="mt-5">
            <RateCardBlock cta={<Btn href="#discuss">Discuss Scope and Commercial Structure</Btn>} />
          </div>
        </div>
      </section>

      <section className="sect bg-porcelain" id="discovery">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Discovery &amp; onboarding</span><h2 className="display h-lg mt-1">Understanding your business <em>before scaling acquisition.</em></h2></div>
            <p className="lede">This proposal is based on external research and professional experience. The next stage is to align the strategy with Singha Estate’s actual business requirements. These sixteen topics are a framework for a productive introductory meeting — nothing to complete in advance.</p></div>
          <div className="disc">
            {discovery.map((g, n) => (
              <Reveal as="article" key={g.t} delay={(n % 4) as 0 | 1 | 2 | 3}><span className="k">{String(n + 1).padStart(2, '0')}</span><h3>{g.t}</h3><ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul></Reveal>
            ))}
          </div>
          <div className="btn-row mt-3"><Btn href="/en/role#collab">How we would work together</Btn><TextLink href="#discuss">Private business consultation</TextLink></div>
        </div>
      </section>

      <section className="sect bg-midnight on-dark" id="evidence">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Research evidence</span><h2 className="display h-lg mt-1">The interactive proposal comes first. <em>The evidence follows.</em></h2></div>
            <p className="lede">Every figure on the Market Intelligence page is attributed to its platform. The original screenshots from those platforms are being organised into a separate Research Evidence report, with the other supporting documents below.</p></div>
          <div className="evid">
            <div>
              <span className="h-label">Research compiled by</span>
              <p className="big">{researchCredit}</p>
              <span className="h-label mt-2" style={{ display: 'block' }}>Platforms and sources</span>
              <ul className="tools mt-1">{researchPlatforms.map((p) => <li key={p}>{p}</li>)}</ul>
              <div className="linkcloud mt-2">{platformLinks.slice(0, 5).map((l) => <a key={l.url} className="ext" href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</div>
              <div className="mt-3"><Btn href="/en/research" variant="light">Review the Market Intelligence</Btn></div>
            </div>
            <div>
              <span className="h-label">Supporting documents</span>
              <DocumentPack />
            </div>
          </div>
        </div>
      </section>

      <section className="sect bg-white" id="discuss">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Private business consultation</span><h2 className="display h-lg mt-1">An introductory discussion <em>between Singha Estate and me.</em></h2></div>
            <p className="lede">A business conversation between Wadhah Belhassen and Singha Estate’s management. It is separate from the property consultation shown to Arabic-speaking buyers in the investor demo.</p></div>
          <div className="consult2">
            <ol className="agenda">{consultPurposes.map((a) => <li key={a}>{a}</li>)}</ol>
            <div className="cbox">
              <span className="h-label">Next step</span>
              <p className="big">Schedule an Introductory Discussion</p>
              <p className="body mt-1">The simplest way to begin is through my professional website, where I can be contacted directly. No scheduling service is connected to this proposal.</p>
              <div className="btn-row mt-2"><Btn href="https://wadhah.digital/" external>Schedule an Introductory Discussion</Btn></div>
              <p className="caption mt-2">Opens wadhah.digital in a new tab.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sect-tight bg-stone" id="contact">
        <div className="wrap contact">
          <div><span className="eyebrow">Professional websites &amp; contact</span><h2 className="display h-md mt-1">{profile.name} · {profile.brand}</h2></div>
          <div className="btn-row">
            {profile.sites.map((s) => <a key={s.url} className="btn btn-ghost" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}<span className="arr" aria-hidden="true" /></a>)}
            <TextLink href="/en/role">My role &amp; deliverables</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
