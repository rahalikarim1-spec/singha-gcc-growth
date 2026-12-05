import Link from 'next/link';
import { Architecture, Facade, GulfMap } from '@/components/art';
import { Reveal, CountUp } from '@/components/Reveal';
import { Btn, TextLink, SecHead } from '@/components/ui';
import { ProcessFlow } from '@/components/ProcessFlow';
import { profile } from '@/data/profile';
import { ahrefs } from '@/data/ahrefs';
import { metaIntel, googleIntel } from '@/data/advertising';
import { captions } from '@/data/sources';
import { motivations } from '@/data/strategy';

export const metadata = { title: 'Unlocking the GCC Opportunity' };

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero" aria-labelledby="hero-h">
        <div className="art"><Architecture tone="blue" uid="hh" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="wrap hero-in">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>Strategic proposal · prepared for Singha Estate</span>
          <h1 id="hero-h" className="display h-hero">Unlocking the<br /><em>GCC</em> Opportunity.</h1>
          <p className="lede">Connecting Singha Estate’s premium real estate portfolio with Arabic-speaking audiences through market intelligence, native communication and performance-driven customer acquisition.</p>
          <div className="btn-row mt-3">
            <Btn href="#question" variant="light">Explore the Opportunity</Btn>
            <Link className="link" href="/ar/investor-experience">View Investor Experience<span className="arr" /></Link>
          </div>
          <div className="hero-foot">
            <div className="byline"><b>{profile.name}</b><span>{profile.role} · {profile.brand}</span></div>
            <div className="scrollcue"><span>Scroll</span><i /></div>
          </div>
        </div>
      </section>

      {/* STRATEGIC QUESTION */}
      <section className="sect bg-porcelain" id="question">
        <div className="wrap split">
          <div>
            <Reveal><span className="eyebrow">The strategic question</span></Reveal>
            <Reveal delay={1}><h2 className="display h-xl mt-2">A new market requires more than a new <em>language.</em></h2></Reveal>
            <Reveal delay={2}>
              <div className="mt-3 stack">
                <p className="lede">Entering an international market is not simply a translation exercise.</p>
                <p className="body">It requires understanding how potential buyers discover opportunities, evaluate credibility, interpret ownership regulations and move from interest to a qualified commercial conversation.</p>
                <p className="body">The GCC initiative brings together research, native Arabic communication and measurable acquisition infrastructure.</p>
              </div>
            </Reveal>
          </div>
          <Reveal image>
            <div className="frame ar-4x5"><Facade seed={5} /><span className="tag">Illustrative architectural imagery</span></div>
          </Reveal>
        </div>
      </section>

      {/* RESEARCH SNAPSHOT */}
      <section className="sect bg-white" id="snapshot">
        <div className="wrap">
          <SecHead idx="03" eyebrow="Research snapshot" title={<>Selected signals from the <em>market research.</em></>}>
            <p className="lede">Figures are third-party estimates and public-library observations, shown as context for the proposal rather than as Singha Estate performance results.</p>
          </SecHead>
          <div className="snap">
            <div className="cell c-a"><span className="num"><CountUp to={ahrefs.domainRating} /></span><h3>Ahrefs Domain Rating</h3><p>An established backlink profile at root-domain level.</p></div>
            <div className="cell c-b"><span className="num"><CountUp to={2.9} decimals={1} suffix="K" /></span><h3>Linking websites</h3><p>Approximately 2,900 referring domains.</p></div>
            <div className="cell c-c"><span className="num"><CountUp to={metaIntel.results} /></span><h3>Active Meta ad results</h3><p>Results returned by the public Ads Library. Not unique campaigns.</p></div>
            <div className="cell c-d"><span className="num"><CountUp to={googleIntel.creatives} /></span><h3>Reported Google ad creatives</h3><p>Creatives, not campaigns; no spend or performance implied.</p></div>
            <div className="cell c-e"><span className="num">1K–10K</span><h3>Worldwide monthly searches for “buy property in Thailand”</h3><p>A Keyword Planner range, directional only.</p></div>
          </div>
          <div style={{ marginTop: 20, display: 'grid', gap: 4 }}>
            <p className="caption">{captions.ahrefs}</p>
            <p className="caption">{captions.meta} {captions.google}</p>
            <p className="caption">{captions.keywordsWorldwide}</p>
          </div>
          <div className="mt-3"><TextLink href="/en/research">Explore Market Intelligence</TextLink></div>
        </div>
      </section>

      {/* OBSERVATIONS */}
      <section className="sect bg-midnight on-dark">
        <div className="wrap">
          <SecHead idx="04" eyebrow="Three strategic observations" title={<>What the research <em>suggests.</em></>}>
            <p className="lede">Observations from public sources and project-owner research. They are hypotheses to test, not conclusions about Singha Estate’s internal performance.</p>
          </SecHead>
          <div className="obs">
            {[
              ['01', 'Established Digital Foundations', 'Singha Estate has an existing digital presence, advertising activity and a recognised residential portfolio.'],
              ['02', 'An International Communication Opportunity', 'The reviewed advertising sample is predominantly Thai-language, creating a hypothesis worth testing for dedicated Arabic communication.'],
              ['03', 'A Dedicated Investor Journey', 'Potential foreign buyers may benefit from an integrated experience covering property discovery, ownership education and qualified consultation.'],
            ].map(([n, t, d], i) => (
              <Reveal as="article" delay={(i as 0 | 1 | 2)} key={n}><div className="n">{n}</div><h3>{t}</h3><p>{d}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* GCC OPPORTUNITY */}
      <section className="sect bg-porcelain">
        <div className="wrap">
          <SecHead idx="05" eyebrow="The GCC opportunity" title={<>From international interest to meaningful <em>investor engagement.</em></>}>
            <p className="lede">Six markets worth evaluating — Saudi Arabia, the UAE, Kuwait, Qatar, Bahrain and Oman. They are shown as candidates, not ranked, and no demand is assumed by country.</p>
          </SecHead>
          <Reveal image><div className="mapbox"><GulfMap /></div></Reveal>
          <div className="split mt-4" style={{ alignItems: 'start' }}>
            <div>
              <h3 className="display h-md">Potential motivations, not a profile of every buyer.</h3>
              <p className="body mt-2">Interest in luxury lifestyle, international property ownership, portfolio diversification, long-term residence considerations, family and personal use — and the trust that native-language communication can build. These are working hypotheses to validate through research.</p>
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
          <SecHead idx="06" eyebrow="The proposed solution" title={<>One connected path from market intelligence to <em>measured results.</em></>}>
            <p className="lede">Explore each stage of the proposed acquisition system. Every stage links to its detail in the Growth Strategy.</p>
          </SecHead>
          <ProcessFlow />
          <div className="mt-4"><Btn href="/en/strategy" variant="light">Discover the Growth Strategy</Btn></div>
        </div>
      </section>

      {/* INVESTOR DEMO */}
      <section className="sect bg-stone" id="demo">
        <div className="wrap">
          <SecHead idx="07" eyebrow="Investor demonstration" title={<>The strategy, <em>experienced</em> as a buyer would.</>}>
            <p className="lede">Experience how a potential Arabic-speaking buyer could discover a Singha Estate property, understand ownership considerations and request a private consultation.</p>
          </SecHead>
          <Reveal image>
            <div className="device" style={{ maxWidth: 1060, margin: '0 auto' }}>
              <div className="bar"><i /><i /><i /><span>investor-experience · illustrative Arabic landing page</span></div>
              <div className="screen">
                <div className="art"><Architecture tone="dusk" uid="dev" align="left" /></div>
                <div className="copy">
                  <small>بانكوك، تايلاند</small>
                  <b>امتلك عنوانك في قلب بانكوك</b>
                  <span className="mini">استكشف المشروع</span>
                </div>
              </div>
            </div>
          </Reveal>
          <div className="btn-row mt-4" style={{ justifyContent: 'center' }}>
            <Btn href="/ar/investor-experience">Experience the Arabic Journey</Btn>
            <Link className="link" href="/ar/investor-experience?view=management">View with English Explanations<span className="arr" /></Link>
          </div>
        </div>
      </section>

      {/* PARTNER */}
      <section className="sect bg-porcelain" id="partner">
        <div className="wrap split">
          <div>
            <Reveal><span className="eyebrow">Your strategic partner</span></Reveal>
            <Reveal delay={1}><h2 className="display h-lg mt-2">International experience.<br /><em>Native Arabic communication.</em><br />One accountable growth partner.</h2></Reveal>
            <Reveal delay={2}>
              <p className="body mt-3">{profile.name} is an independent international growth professional based in Thailand, working across digital customer acquisition, performance marketing, conversion optimisation and multilingual market expansion through {profile.brand}.</p>
              <div className="btn-row mt-3">
                <TextLink href="/en/partnership">Meet your growth partner</TextLink>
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

      {/* FINAL CTA */}
      <section className="cta">
        <div className="art"><Architecture tone="blue" uid="cta" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="wrap">
          <Reveal><span className="eyebrow" style={{ color: '#93b4ff' }}>Next step</span></Reveal>
          <Reveal delay={1}><h2 className="display h-xl">Let’s explore what this opportunity could <em>become.</em></h2></Reveal>
          <Reveal delay={2}><p className="lede">A structured discussion to align market priorities, suitable properties, commercial objectives and the most appropriate collaboration model.</p></Reveal>
          <Reveal delay={3}><Btn href="/en/partnership#discuss" variant="light">Discuss the GCC Initiative</Btn></Reveal>
        </div>
      </section>
    </>
  );
}
