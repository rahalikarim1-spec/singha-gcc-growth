import Link from 'next/link';
import Image from 'next/image';
import { Architecture, Facade, GulfMap } from '@/components/art';
import { Reveal, CountUp } from '@/components/Reveal';
import { Btn, TextLink, SecHead, Media, Positioning } from '@/components/ui';
import { ProcessFlow } from '@/components/ProcessFlow';
import { AwarenessJourney } from '@/components/growth';
import { RoleStrip, ProposalMap } from '@/components/commercial';
import { profile } from '@/data/profile';
import { ahrefs } from '@/data/ahrefs';
import { metaIntel, googleIntel } from '@/data/advertising';
import { captions } from '@/data/sources';
import { motivations } from '@/data/strategy';
import { awarenessHypotheses, researchCredit } from '@/data/commercial';
import { media } from '@/data/media';

export const metadata = { title: 'Unlocking the GCC Opportunity' };

const questions = [
  { q: 'Why explore the GCC market?', a: 'An audience that researches international property, and may not yet know Thailand is open to it.', href: '#question' },
  { q: 'What can be developed?', a: 'A new international acquisition channel — built on awareness, education and trust.', href: '#awareness' },
  { q: 'What is being proposed?', a: 'One connected system, from market intelligence to qualified consultations.', href: '#solution' },
  { q: 'Why work with Wadhah Belhassen?', a: '15+ years across GCC, European, North African and Asian markets — and native Arabic.', href: '#role' },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero" aria-labelledby="hero-h">
        <div className="art hero-img">
          <Image src="/images/bangkok-executive-hero.webp" alt="" fill priority fetchPriority="high" quality={80} sizes="100vw" />
        </div>
        <div className="grain" aria-hidden="true" />
        <p className="hero-credit">Illustrative architectural visual.</p>
        <div className="wrap hero-in">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>Strategic proposal · prepared for Singha Estate</span>
          <h1 id="hero-h" className="display h-hero">Unlocking the<br /><em>GCC</em> Opportunity.</h1>
          <p className="lede">Connecting Singha Estate’s premium residential portfolio with Arabic-speaking audiences through market intelligence, native communication and performance-driven customer acquisition — delivered by one dedicated growth partner.</p>
          <div className="btn-row mt-3">
            <Btn href="#question" variant="light">Explore the Opportunity</Btn>
            <Link className="link" href="/ar/investor-experience">View Investor Experience<span className="arr" /></Link>
            <Link className="link" href="/en/execution-strategy">View the Commercial Partnership Strategy<span className="arr" /></Link>
          </div>
          <div className="hero-foot">
            <div className="byline"><b>{profile.name}</b><span>{profile.role} · Based in Thailand · {profile.brand}</span></div>
            <div className="scrollcue"><span>Scroll</span><i /></div>
          </div>
        </div>
      </section>

      {/* FOUR QUESTIONS */}
      <nav className="qstrip" aria-label="The proposal in four questions">
        <div className="wrap"><ol>
          {questions.map((x, n) => (
            <li key={x.q}><a href={x.href}><span className="n">{String(n + 1).padStart(2, '0')}</span><b>{x.q}</b><span>{x.a}</span></a></li>
          ))}
        </ol></div>
      </nav>

      {/* WHY THE GCC */}
      <section className="sect bg-porcelain" id="question">
        <div className="wrap split">
          <div>
            <Reveal><span className="eyebrow">Why explore the GCC market</span></Reveal>
            <Reveal delay={1}><h2 className="display h-xl mt-2">The opportunity extends beyond <em>existing search demand.</em></h2></Reveal>
            <Reveal delay={2}>
              <div className="mt-3 stack">
                <p className="lede">International property acquisition is not driven only by buyers who are already searching for a specific country or development.</p>
                <p className="body">A specialised acquisition strategy can introduce Thailand to relevant international audiences, educate potential buyers and progressively convert interest into qualified commercial engagement.</p>
                <p className="body">It starts from what is observable — international property search, buyer motivations, Arabic-language communication — and adds what a specialist can build: awareness, education and trust.</p>
              </div>
            </Reveal>
          </div>
          <Reveal image>
            <figure className="gccfig">
              <div className="frame ar-4x5">
                <Image src="/images/gcc-investor-opportunity.webp" alt="Gulf investor overlooking a Bangkok-inspired skyline from a premium residential interior." fill loading="lazy" sizes="(max-width: 900px) 92vw, 40vw" />
              </div>
              <figcaption className="caption">Illustrative investor lifestyle visual.</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      {/* RESEARCH SNAPSHOT */}
      <section className="sect bg-white" id="snapshot">
        <div className="wrap">
          <SecHead idx="02" eyebrow="Research snapshot" title={<>A strong foundation to <em>build on.</em></>}>
            <p className="lede">Selected signals from the market research: an established digital footprint, active advertising and visible international property search.</p>
          </SecHead>
          <div className="snap">
            <div className="cell c-a"><span className="num"><CountUp to={ahrefs.domainRating} /></span><h3>Ahrefs Domain Rating</h3><p>An established backlink profile at root-domain level.</p></div>
            <div className="cell c-b"><span className="num"><CountUp to={2.9} decimals={1} suffix="K" /></span><h3>Linking websites</h3><p>Approximately 2,900 referring domains.</p></div>
            <div className="cell c-c"><span className="num"><CountUp to={metaIntel.results} /></span><h3>Active Meta ad results</h3><p>Results returned by the public Ads Library.</p></div>
            <div className="cell c-d"><span className="num"><CountUp to={googleIntel.creatives} /></span><h3>Reported Google ad creatives</h3><p>Creatives reported by the Transparency Center.</p></div>
            <div className="cell c-e"><span className="num">1K–10K</span><h3>Worldwide monthly searches for “buy property in Thailand”</h3><p>A Keyword Planner range, directional.</p></div>
          </div>
          <div style={{ marginTop: 18, display: 'grid', gap: 4 }}>
            <p className="caption">{captions.ahrefs} {captions.keywordsWorldwide}</p>
            <p className="caption">{captions.meta} {captions.google}</p>
            <p className="caption">{researchCredit}.</p>
          </div>
          <div className="mt-3"><TextLink href="/en/research">Explore Market Intelligence</TextLink></div>
        </div>
      </section>

      {/* AWARENESS GAP */}
      <section className="sect bg-porcelain" id="awareness">
        <div className="wrap">
          <SecHead idx="03" eyebrow="A market-development hypothesis" title={<>The <em>Awareness Gap.</em></>}>
            <p className="big">Potential customers cannot consider an opportunity they have not yet discovered.</p>
            <p className="lede mt-1">Based on professional experience with Arabic-speaking markets, a working hypothesis: some potential buyers may not yet understand the residential ownership opportunities available in Thailand. Each stage below is a marketing intervention that develops and validates that interest.</p>
          </SecHead>
          <AwarenessJourney />
          <div className="aw-hyp">
            <span className="h-label">Market-development hypotheses — potential buyers may…</span>
            <ul className="tools mt-1">{awarenessHypotheses.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
          <div className="btn-row mt-3"><TextLink href="/en/strategy#engines">See the two acquisition engines</TextLink><TextLink href="/ar/investor-experience">Experience the Arabic journey</TextLink></div>
        </div>
      </section>

      {/* GCC OPPORTUNITY */}
      <section className="sect bg-white" id="gcc">
        <div className="wrap">
          <SecHead idx="04" eyebrow="The GCC opportunity" title={<>From international interest to meaningful <em>investor engagement.</em></>}>
            <p className="lede">Six markets to evaluate — Saudi Arabia, the UAE, Kuwait, Qatar, Bahrain and Oman. The pilot establishes which resonate most; no single profile is assumed for every buyer.</p>
          </SecHead>
          <Reveal image><div className="mapbox"><GulfMap /></div></Reveal>
          <div className="split mt-4" style={{ alignItems: 'start' }}>
            <div>
              <h3 className="display h-md">Motivations a specialised strategy can speak to.</h3>
              <p className="body mt-2">Luxury lifestyle, international property ownership, portfolio diversification, long-term residence considerations, family and personal use — and the trust that native-language communication builds. They are working hypotheses, validated through the pilot.</p>
            </div>
            <ul className="motives" style={{ marginTop: 0 }}>
              {motivations.map((m, i) => <li key={m}><i>0{i + 1}</i>{m}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* SOLUTION */}
      <section className="sect bg-midnight on-dark" id="solution">
        <div className="wrap">
          <SecHead idx="05" eyebrow="The proposed solution" title={<>One connected path from market intelligence to <em>measured results.</em></>}>
            <p className="lede">Explore each stage of the proposed acquisition system. Every stage links to its detail in the Growth Strategy.</p>
          </SecHead>
          <ProcessFlow />
          <div className="mt-4"><Btn href="/en/strategy" variant="light">Discover the Growth Strategy</Btn></div>
        </div>
      </section>

      {/* MY ROLE */}
      <section className="sect bg-porcelain" id="role">
        <div className="wrap">
          <SecHead idx="06" eyebrow="My role & deliverables" title={<>I don’t only analyse demand. I help <em>create it.</em></>}>
            <p className="lede">Seven stages, one accountable partner: from market intelligence to continuous growth — working alongside Singha Estate’s existing marketing and sales teams.</p>
          </SecHead>
          <RoleStrip />
          <div className="btn-row mt-3"><Btn href="/en/role">My Role &amp; Deliverables</Btn><TextLink href="/en/partnership#credentials">Professional credentials</TextLink></div>
        </div>
      </section>

      {/* INVESTOR DEMO */}
      <section className="sect bg-stone" id="demo">
        <div className="wrap">
          <SecHead idx="07" eyebrow="Investor demonstration" title={<>The strategy, <em>experienced</em> as a buyer would.</>}>
            <p className="lede">Experience how a potential Arabic-speaking buyer could discover a Singha Estate property, understand ownership and request a private consultation.</p>
          </SecHead>
          <Reveal image>
            <div className="device" style={{ maxWidth: 1060, margin: '0 auto' }}>
              <div className="bar"><i /><i /><i /><span>investor-experience · screenshot of the Arabic landing page</span></div>
              <div className="screen shot">
                <Image src="/images/demo-arabic-hero-screenshot.webp" alt="Screenshot of the Arabic investor landing page: the headline “امتلك عنوانك في قلب بانكوك”, a project visual and two calls to action." width={1440} height={812} loading="lazy" sizes="(max-width: 1100px) 92vw, 1060px" />
              </div>
            </div>
          </Reveal>
          <div className="btn-row mt-4" style={{ justifyContent: 'center' }}>
            <Btn href="/ar/investor-experience">Experience the Arabic Journey</Btn>
            <Link className="link" href="/ar/investor-experience?view=management">View with English Explanations<span className="arr" /></Link>
          </div>
        </div>
      </section>

      {/* WHY WADHAH */}
      <section className="sect bg-porcelain" id="partner">
        <div className="wrap split">
          <div>
            <Reveal><span className="eyebrow">Why work with Wadhah Belhassen</span></Reveal>
            <Reveal delay={1}><h2 className="display h-lg mt-2">International experience.<br /><em>Native Arabic communication.</em><br />One accountable growth partner.</h2></Reveal>
            <Reveal delay={2}>
              <div className="mt-3"><Positioning photo /></div>
              <p className="body mt-2">{profile.name} is {profile.role} at {profile.brand}, working across Google Ads, Meta Ads, SEO, GEO, CRO, market research and conversion architecture — in Arabic, English and French — for clients in the GCC, Europe, North Africa and Asia.</p>
              <ul className="expert">{profile.expertise.slice(0, 8).map((e) => <li key={e}>{e}</li>)}</ul>
              <div className="btn-row mt-3">
                <TextLink href="/en/partnership#credentials">Professional credentials</TextLink>
                {profile.sites.map((s) => <a key={s.url} className="ext caption" style={{ paddingBottom: 3 }} href={s.url} target="_blank" rel="noopener noreferrer">{s.label} ↗</a>)}
              </div>
            </Reveal>
          </div>
          <Reveal delay={1}>
            <div className="facts">
              {profile.facts.map((f) => <div key={f.l}><span className="num">{f.v}</span><span className="l">{f.l}</span></div>)}
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROPOSAL MAP */}
      <section className="sect-tight bg-white" id="map">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Explore the proposal</span><h2 className="display h-lg mt-1">Everything behind <em>the opportunity.</em></h2></div></div>
          <ProposalMap />
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="cta">
        <div className="art"><Architecture tone="blue" uid="cta" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="wrap">
          <Reveal><span className="eyebrow" style={{ color: '#93b4ff' }}>Next step</span></Reveal>
          <Reveal delay={1}><h2 className="display h-xl">Let’s build your next international <em>growth channel.</em></h2></Reveal>
          <Reveal delay={2}><p className="lede">By combining Singha Estate’s residential expertise with my experience in international acquisition, native Arabic communication and performance marketing, we can develop a focused approach to reaching and qualifying potential GCC property buyers.</p></Reveal>
          <Reveal delay={3}><div className="btn-row"><Btn href="/en/partnership#discuss" variant="light">Schedule an Introductory Discussion</Btn><Link className="link" href="/en/role">My role &amp; deliverables<span className="arr" /></Link></div></Reveal>
        </div>
      </section>
    </>
  );
}
