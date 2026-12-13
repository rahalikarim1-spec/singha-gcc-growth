import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { Btn, TextLink, SecHead, Positioning } from '@/components/ui';
import { media } from '@/data/media';
import { profile } from '@/data/profile';
import * as d from '@/data/execution';

export const metadata = {
  title: 'Execution Strategy',
  robots: { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
};

const ICONS: Record<string, React.ReactNode> = {
  house: <><path d="M3 11l9-7 9 7" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" /></>,
  layers: <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>,
  crest: <><path d="M12 3l8 3v6c0 4.5-3.2 7.6-8 9-4.8-1.4-8-4.5-8-9V6l8-3z" /><path d="M9 12l2 2 4-4" /></>,
  org: <><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" /></>,
  people: <><circle cx="9" cy="8" r="3" /><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /><circle cx="17" cy="9" r="2.4" /><path d="M16 14.2c2.9.2 5 2.4 5 5.3" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>,
};
const Ico = ({ n }: { n: keyof typeof ICONS }) => (
  <svg className="ex-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>
);
const Ul = ({ items, cls = '' }: { items: readonly string[]; cls?: string }) => <ul className={`ex-ul ${cls}`}>{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export default function ExecutionStrategy() {
  return (
    <>
      <header className="phead">
        <div className="grain" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>International market development</span>
          <h1 className="display h-xl" style={{ maxWidth: '20ch' }}>Global Arabic market development &amp; <em>commercial execution.</em></h1>
          <p className="lede mt-2">A commercial execution framework for Singha Estate management, prepared by {profile.name}, {profile.brand}.</p>
          <p className="ex-conf">Confidential management document · Preliminary · All cooperation subject to a mutually agreed commercial and legal framework.</p>
          <nav className="ex-jump" aria-label="On this page">
            {d.exNav.map((n, i) => <a key={n.id} href={`#${n.id}`}><b>{String(i + 1).padStart(2, '0')}</b>{n.t}</a>)}
          </nav>
        </div>
      </header>

      {/* 01 */}
      <section className="sect bg-porcelain" id="challenge">
        <div className="wrap">
          <SecHead idx="01" eyebrow="International market development" title={<>Building a market. <em>Not just selling a property.</em></>}>
            <p className="lede">An ultra-luxury flagship requires a broader commercial strategy.</p>
          </SecHead>
          <Reveal>
            <div className="ex-prose">
              <p>SMYTH’S represents a highly exclusive residential proposition. However, developing an entirely new international acquisition market exclusively around a property category valued at approximately THB 120 million<sup>*</sup> introduces significant commercial limitations.</p>
              <p>The objective is not simply to generate inquiries for an individual development. It is to establish a sustainable acquisition infrastructure capable of identifying, qualifying and developing commercially relevant demand across different investment capacities.</p>
              <p>SMYTH’S should serve as the flagship of this strategy, supported by complementary property categories and investment opportunities that enable broader market participation and measurable commercial development.</p>
            </div>
          </Reveal>
          <div className="ex-cmp">
            <Reveal><div className="col a"><span className="who">Single-product acquisition</span><Ul items={d.challenge.single} /></div></Reveal>
            <Reveal delay={1}><div className="col b"><span className="who">Diversified market development</span><Ul items={d.challenge.diversified} /></div></Reveal>
          </div>
          <p className="pull mt-3">A new international market should be developed around qualified demand, not restricted to a single transaction profile.</p>
          <p className="caption mt-1"><sup>*</sup> Indicative reference only; subject to confirmation by Singha Estate.</p>
        </div>
      </section>

      {/* 02 */}
      <section className="sect bg-white" id="why">
        <div className="wrap">
          <SecHead idx="02" eyebrow="Why Wadhah Belhassen" title={<>Firsthand GCC experience. <em>Commercial intelligence. Digital execution.</em></>}>
            <p className="lede">Not a conventional digital marketing agency operating remotely without firsthand knowledge of the region.</p>
          </SecHead>
          <div className="ex-founder">
            <div className="ex-cards two">
              {d.founder.map((f) => (
                <Reveal as="article" key={f.t} className="ex-card">
                  <h3>{f.t}</h3>
                  <p>{f.lead}</p>
                  <Ul items={f.items} />
                </Reveal>
              ))}
            </div>
            <aside>
              <figure className="portrait-fig">
                <div className="portrait-frame">
                  <Image src={media.partnerPortrait.src!} alt={media.partnerPortrait.alt} width={1000} height={1250} loading="lazy" sizes="(max-width: 900px) 92vw, 30vw" />
                </div>
              </figure>
              <div className="mt-2"><Positioning /></div>
            </aside>
          </div>
          <div className="ex-statement">
            <span>International Market Development &amp; Customer Acquisition Partner</span>
            <p>My experience combines firsthand knowledge of Gulf commercial environments, international sales experience, cultural intelligence and the technical capabilities required to build measurable customer acquisition systems.</p>
            <p>The proposed value is not limited to Arabic advertising. It is the ability to connect regional commercial understanding with structured digital execution and international business development.</p>
          </div>
          <p className="caption mt-1">Professional background is provided by the founder. Family names, titles or affiliations are never treated as evidence of wealth, purchasing capacity or existing connections.</p>
        </div>
      </section>

      {/* 03 */}
      <section className="sect bg-porcelain" id="thailand">
        <div className="wrap">
          <SecHead idx="03" eyebrow="The Thailand investment case" title={<>Why Thailand. Why Singha Estate. <em>Why international capital.</em></>}>
            <p className="lede">A balanced rationale, presented with its risks. Statistics are added only where verified against authoritative sources.</p>
          </SecHead>
          <div className="ex-grid3">
            {d.thailandCase.map((c, i) => (
              <Reveal as="article" key={c.t} className="ex-card"><span className="k">{String(i + 1).padStart(2, '0')}</span><h3>{c.t}</h3><p>{c.d}</p></Reveal>
            ))}
          </div>
          <div className="ex-risk">
            <div>
              <span className="who">Risks and considerations</span>
              <h3>Presented alongside the opportunity.</h3>
              <p>Property in Thailand is subject to rules that shape which buyers can acquire which assets, and how. Each should be reviewed with qualified legal and tax advisers before any transaction.</p>
            </div>
            <Ul items={d.thailandRisks} cls="cols" />
          </div>
          <p className="authnote"><b>Ownership.</b> Foreign ownership rules differ by property type. Landed residences and condominium units are treated differently under Thai law, so each approved product’s eligibility and ownership structure must be confirmed by Singha Estate and legal counsel. No guaranteed returns, rental yields, capital appreciation, residency rights or unrestricted foreign ownership are implied.</p>
        </div>
      </section>

      {/* 04 */}
      <section className="sect bg-midnight on-dark" id="portfolio">
        <div className="wrap">
          <SecHead idx="04" eyebrow="Product portfolio diversification" title={<>One acquisition ecosystem. <em>Multiple investment capacities.</em></>}>
            <p className="lede">A central commercial requirement: a qualified prospect should not be lost simply because their budget does not match SMYTH’S.</p>
          </SecHead>
          <ol className="ex-tiers" aria-label="Product ladder">
            {d.tiers.map((t) => (
              <Reveal as="li" key={t.k} className={t.flagship ? 'flag' : ''}>
                <span className="k">Tier {t.k}</span>
                <h3>{t.t}</h3>
                <Ul items={t.items} />
                <p>{t.purpose}</p>
              </Reveal>
            ))}
          </ol>
          <div className="ex-split mt-3">
            <div>
              <span className="who">Commercial logic</span>
              <h3 className="display h-md mt-1">A diversified portfolio enables the acquisition infrastructure to:</h3>
            </div>
            <Ul items={d.tierLogic} />
          </div>
          <div className="ex-req"><span>Management requirement</span><p>Access to an approved and diversified property portfolio is fundamental to validating and scaling the proposed international acquisition strategy.</p></div>
          <p className="caption mt-1">Tiers are a planning framework. They are not official price segments and do not represent available inventory.</p>
        </div>
      </section>

      {/* 05 */}
      <section className="sect bg-white" id="markets">
        <div className="wrap">
          <SecHead idx="05" eyebrow="Country-specific GCC execution" title={<>Six GCC markets. <em>Six distinct commercial strategies.</em></>}>
            <p className="lede">The GCC is never treated as a single, homogeneous Arabic-speaking audience. These are proposed execution priorities that require validation, not established buyer demand.</p>
          </SecHead>
          <div className="ex-grid3 ctry">
            {d.countries.map((c, i) => (
              <Reveal as="article" key={c.c} className="ex-card">
                <span className="k">{String(i + 1).padStart(2, '0')}</span>
                <h3>{c.c}</h3>
                <p className="cities">{c.cities}</p>
                <span className="who">Strategic focus</span>
                <Ul items={c.focus} />
              </Reveal>
            ))}
          </div>
          <div className="ex-needs"><span className="who">For every market</span><Ul items={d.countryNeeds} cls="chipsl" /></div>
          <p className="authnote">Housing-related audience strategies must comply with applicable advertising policies and privacy laws. Targeting configurations, prospect data and research methods are deliberately not detailed here.</p>
        </div>
      </section>

      {/* 06 */}
      <section className="sect bg-porcelain" id="global">
        <div className="wrap">
          <SecHead idx="06" eyebrow="Global Arabic wealth" title={<>Beyond the GCC. <em>Reaching Arabic-speaking investors worldwide.</em></>}>
            <p className="lede">Arabic-speaking entrepreneurs, investors, executives and affluent families may reside or conduct business across Europe, North America and Asia.</p>
          </SecHead>
          <div className="ex-clusters">
            {d.clusters.map((c, i) => (
              <Reveal as="article" key={c.t} className="ex-card"><Ico n="globe" /><span className="k">Cluster {String(i + 1).padStart(2, '0')}</span><h3>{c.t}</h3><p>{c.p}</p></Reveal>
            ))}
          </div>
          <div className="ex-split mt-3">
            <div>
              <span className="who">Execution priorities</span>
              <h3 className="display h-md mt-1">Geography is a hypothesis. Qualification is the test.</h3>
              <p className="body mt-1">Nationality alone is never evidence of purchasing capacity. Arabic-language and English-language acquisition are both used where relevant, and expansion follows validated regional performance rather than simultaneous worldwide advertising.</p>
            </div>
            <Ul items={d.prioritise} />
          </div>
          <p className="caption mt-1">Proposed market clusters are opportunities to evaluate, not established buyer populations. Additional markets are assessed against verified commercial demand.</p>
        </div>
      </section>

      {/* 07 */}
      <section className="sect bg-midnight on-dark" id="engines">
        <div className="wrap">
          <SecHead idx="07" eyebrow="Three commercial acquisition engines" title={<>Three acquisition engines. <em>One integrated commercial infrastructure.</em></>} />
          <div className="ex-engines">
            {d.engines.map((e, i) => (
              <Reveal as="article" key={e.k} delay={(i as 0 | 1 | 2)}>
                <Ico n={(['house', 'crest', 'org'] as const)[i]} />
                <span className="k">Engine {e.k}</span>
                <h3>{e.t}</h3>
                <p className="tgt">{e.target}</p>
                {e.products.length > 0 && <><span className="who">Potential products</span><Ul items={e.products} /></>}
                <span className="who">{i === 2 ? 'Business development channels' : 'Acquisition channels'}</span>
                <Ul items={e.channels} />
                {e.goals.length > 0 && <><span className="who">Commercial objectives</span><Ul items={e.goals} /></>}
              </Reveal>
            ))}
          </div>
          <div className="ex-proc">
            <span className="who">Institutional commercial process</span>
            <ol>{d.instProcess.map((s, i) => <li key={s}><b>{String(i + 1).padStart(2, '0')}</b>{s}</li>)}</ol>
          </div>
          <p className="authnote">Institutional activities require separate corporate authorisation. Nothing here implies authority to offer securities, manage funds, provide regulated investment advice or act as an unauthorised property intermediary, nor that any investment organisation has expressed interest in Singha Estate.</p>
        </div>
      </section>

      {/* 08 */}
      <section className="sect bg-white" id="ecosystem">
        <div className="wrap">
          <SecHead idx="08" eyebrow="The acquisition ecosystem" title={<>Engineering the complete <em>customer journey.</em></>}>
            <p className="lede">The architecture below shows the methodology. The operational playbook, targeting and prospect data are not part of this document.</p>
          </SecHead>
          <ol className="ex-chain" aria-label="Acquisition architecture">
            {d.chain.map((c, i) => <Reveal as="li" key={c}><b>{String(i + 1).padStart(2, '0')}</b><span>{c}</span></Reveal>)}
          </ol>
          <div className="ex-duo mt-3">
            <div><span className="who">Acquisition capabilities</span><Ul items={d.capabilitiesList} cls="chipsl" /></div>
            <div><span className="who">Potential technology</span><Ul items={d.toolsList} cls="chipsl" /></div>
          </div>
          <p className="caption mt-1">Final tool selection depends on Singha Estate’s existing infrastructure and approved resources. No tracking is installed and no external accounts are connected by this website.</p>
        </div>
      </section>

      {/* 09 */}
      <section className="sect bg-porcelain" id="media">
        <div className="wrap">
          <SecHead idx="09" eyebrow="Luxury media, video and influence" title={<>Exceptional properties require <em>exceptional communication.</em></>}>
            <p className="lede">High-value real estate acquisition needs a different creative standard from conventional lead generation.</p>
          </SecHead>
          <div className="ex-trio">
            <div className="ex-card"><span className="who">Content framework</span><Ul items={d.mediaThemes} /></div>
            <div className="ex-card"><span className="who">Potential formats</span><Ul items={d.mediaFormats} /></div>
            <div className="ex-card"><span className="who">Creator categories</span><Ul items={d.creators} /><p className="small">Creators are selected for audience relevance, credibility, geographic distribution and commercial suitability, not follower count alone. Content usage rights and advertising disclosure are required.</p></div>
          </div>
          <p className="caption mt-1">Conceptual illustrations are never presented as actual Singha Estate properties.</p>
        </div>
      </section>

      {/* 10 */}
      <section className="sect bg-midnight on-dark" id="resources">
        <div className="wrap">
          <SecHead idx="10" eyebrow="Operational resources" title={<>Commercial accountability requires <em>operational capacity.</em></>}>
            <p className="lede">What is required from Singha Estate to execute the strategy responsibly.</p>
          </SecHead>
          <div className="svc4 ex-res">
            {d.resources.map((r, i) => <Reveal as="article" key={r.t}><span className="k">{String(i + 1).padStart(2, '0')}</span><h3>{r.t}</h3><ul>{r.items.map((x) => <li key={x}>{x}</li>)}</ul></Reveal>)}
          </div>
          <div className="ex-req dark"><span>Core statement</span><p>The scope of commercial accountability must correspond to the approved product portfolio, operational resources and authority available to execute the strategy.</p></div>
        </div>
      </section>

      {/* 11 */}
      <section className="sect bg-white" id="partnership">
        <div className="wrap">
          <SecHead idx="11" eyebrow="Partnership and shared accountability" title={<>Clear responsibilities. <em>Shared commercial objectives.</em></>} />
          <div className="ex-matrix">
            <div className="col a"><span className="who">{profile.brand} — proposed responsibilities</span><Ul items={d.responsibilities.ama} /></div>
            <div className="col b"><span className="who">Singha Estate — proposed responsibilities</span><Ul items={d.responsibilities.singha} /></div>
          </div>
          <div className="ex-shared"><span className="who">Shared commercial objectives</span><Ul items={d.responsibilities.shared} cls="chipsl" /></div>
          <div className="ex-req"><span>Accountability</span><p>{profile.brand} proposes accountability for the agreed market development strategy, acquisition infrastructure, execution quality and measurable performance indicators. Final property transactions depend on product availability, pricing, customer demand, ownership eligibility, legal conditions and the coordinated commercial capabilities of both parties. No individual property sale or institutional transaction is guaranteed.</p></div>
          <div className="ex-split mt-3">
            <div>
              <span className="who">Legal and professional framework</span>
              <h3 className="display h-md mt-1">Execution requires a defined mandate.</h3>
              <p className="body mt-1">A professional title does not itself provide legal authorisation. {profile.name} is not presented as an authorised real estate broker or investment intermediary.</p>
            </div>
            <Ul items={d.responsibilities.legal} />
          </div>
        </div>
      </section>

      {/* 12 */}
      <section className="sect bg-porcelain" id="roadmap">
        <div className="wrap">
          <SecHead idx="12" eyebrow="Commercial execution roadmap" title={<>From strategic alignment to <em>market activation.</em></>}>
            <p className="lede">An indicative 180-day roadmap.</p>
          </SecHead>
          <ol className="ex-phases">
            {d.phases.map((p) => (
              <Reveal as="li" key={p.k}><span className="k">Phase {p.k}</span><h3>{p.t}</h3><span className="days">{p.d}</span><Ul items={p.items} /></Reveal>
            ))}
          </ol>
          <p className="authnote">The timeline begins only after commercial, legal and operational approvals are in place. It is indicative and is not a commitment to achieve property sales within a fixed period.</p>
        </div>
      </section>

      {/* 13 */}
      <section className="sect bg-white" id="measurement">
        <div className="wrap">
          <SecHead idx="13" eyebrow="Performance and commercial measurement" title={<>Measure commercial progress, <em>not advertising activity alone.</em></>}>
            <p className="lede">Advertising diagnostics are separated from commercial performance.</p>
          </SecHead>
          <div className="ex-trio">
            <div className="ex-card"><Ico n="chart" /><span className="who">Advertising diagnostics</span><Ul items={d.measures.diag} /></div>
            <div className="ex-card hl"><Ico n="chart" /><span className="who">Commercial indicators</span><Ul items={d.measures.commercial} /></div>
            <div className="ex-card"><Ico n="chart" /><span className="who">Institutional indicators</span><Ul items={d.measures.inst} /></div>
          </div>
          <p className="authnote">Performance targets require validated baseline data. No conversion rates, sales projections, revenue forecasts or guaranteed commercial outcomes are stated. The objective is reliable market intelligence and measurable commercial capability over time.</p>
        </div>
      </section>

      {/* final */}
      <section className="sect bg-midnight on-dark" id="vision">
        <div className="wrap">
          <SecHead idx="14" eyebrow="Strategic partnership vision" title={<>A shared vision. <em>A structured execution.</em></>} tone="xl" />
          <div className="ex-vision">
            <div>
              <p className="big">The proposed strategy is designed to establish a sustainable international acquisition and business development capability for Singha Estate.</p>
              <p className="lede mt-1">SMYTH’S represents the flagship of this initiative, supported by a diversified property portfolio, country-specific market intelligence, private wealth acquisition, institutional development and an integrated commercial infrastructure.</p>
              <p className="lede mt-1">The objective is to transform firsthand GCC commercial knowledge and digital acquisition expertise into measurable long-term business value.</p>
            </div>
            <ol className="ex-found">{d.foundations.map((f, i) => <li key={f}><b>{String(i + 1).padStart(2, '0')}</b>{f}</li>)}</ol>
          </div>
          <div className="ex-sign">
            <b>{profile.name}</b>
            <span>{profile.brand}</span>
            <span>International Market Development &amp; Customer Acquisition</span>
          </div>
          <div className="btn-row mt-3">
            <Btn href="/en/partnership" variant="light">Partnership</Btn>
            <TextLink href="/en/role">My role &amp; deliverables</TextLink>
            <TextLink href="/en">Back to the proposal</TextLink>
          </div>
        </div>
      </section>
    </>
  );
}
