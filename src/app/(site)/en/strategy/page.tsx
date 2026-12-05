import Image from 'next/image';
import { Architecture, GulfMap } from '@/components/art';
import { Reveal } from '@/components/Reveal';
import { Btn, TextLink, RoleTag } from '@/components/ui';
import { AwarenessJourney, DualEngine } from '@/components/growth';
import { NativeCompare, AdToLanding, EnquiryToOpportunity } from '@/components/commercial';
import { awarenessHypotheses } from '@/data/commercial';
import { PillarDiagram, JourneyLine, Simulator } from '@/components/strategy';
import * as S from '@/data/strategy';

export const metadata = { title: 'Growth Strategy' };

export default function Strategy() {
  return (
    <>
      <header className="phead">
        <div className="art phead-img strat">
          <Image src="/images/growth-strategy-hero.webp" alt="" fill priority fetchPriority="high" sizes="100vw" />
        </div>
        <div className="grain" aria-hidden="true" />
        <p className="hero-credit">Conceptual visual — not commercial activity or measured data.</p>
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>Growth Strategy</span>
          <h1 className="display h-xl" style={{ maxWidth: '18ch' }}>A complete path from discovery to <em>qualified investor engagement.</em></h1>
          <p className="lede">A coordinated acquisition system that connects market intelligence, awareness, native Arabic communication and measurable commercial opportunities — with clear responsibilities at every stage.</p>
        </div>
      </header>

      <section className="sect bg-midnight on-dark" id="pillars">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">The framework</span><h2 className="display h-lg mt-1">Six pillars, <em>one system.</em></h2></div><div><p className="lede">Select a pillar to see how it connects to the next. Each links to its detailed section.</p><RoleTag>Strategy ownership and day-to-day coordination across all six pillars.</RoleTag></div></div>
          <PillarDiagram />
        </div>
      </section>

      <section className="sect bg-white" id="awareness">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">A market-development hypothesis</span><h2 className="display h-lg mt-1">The <em>Awareness Gap.</em></h2></div>
            <div><p className="big">Potential customers cannot consider an opportunity they have not yet discovered.</p><p className="lede mt-1">Market-development hypotheses informed by professional experience with Arabic-speaking markets: some potential buyers may simply not yet know what is possible in Thailand. Each stage below is a marketing intervention that develops — and then validates — that interest.</p><RoleTag>Define the awareness hypotheses, Arabic messaging and education path.</RoleTag></div></div>
          <AwarenessJourney />
          <div className="aw-hyp">
            <span className="h-label">Potential buyers may…</span>
            <ul className="tools mt-1">{awarenessHypotheses.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sect bg-midnight on-dark" id="engines">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Demand capture + demand creation</span><h2 className="display h-lg mt-1">Two engines, <em>one destination.</em></h2></div>
            <div><p className="lede">Demand capture meets buyers who are already searching. Demand creation introduces Bangkok to those who are not — and educates them. Both lead to the same Arabic investor experience, and on to a qualified consultation and the sales team.</p><RoleTag>Plan, launch and optimise both engines — Google Ads, Meta Ads, SEO, GEO and YouTube strategy.</RoleTag></div></div>
          <DualEngine />
        </div>
      </section>

      <section className="sect bg-porcelain" id="segments">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Market segmentation</span><h2 className="display h-lg mt-1">Six GCC markets to <em>prioritise with evidence.</em></h2></div>
            <div><p className="lede">Six GCC markets are candidates, and the pilot establishes which resonate most. Arabic and English are both used where they serve the buyer.</p><RoleTag>Market and audience research, persona validation and prioritisation.</RoleTag></div></div>
          <Reveal image><div className="mapbox"><GulfMap /></div></Reveal>
          <ul className="marketline">{S.markets.map((m) => <li key={m}>{m}</li>)}</ul>
          <h3 className="display h-md mt-5">Three illustrative buyer personas</h3>
          <p className="body mt-1">Working hypotheses to be validated and refined with Singha Estate’s own customer insight.</p>
          <div className="persona-rows mt-3">
            {S.personas.map((p) => (
              <Reveal as="article" key={p.k}>
                <div><span className="k">{p.k}</span><h3>{p.t}</h3></div>
                <dl>
                  <div><dt>Motivation</dt><dd>{p.motivation}</dd></div><div><dt>Needs to know</dt><dd>{p.info}</dd></div>
                  <div><dt>Objections</dt><dd>{p.objection}</dd></div><div><dt>Message</dt><dd>{p.message}</dd></div><div><dt>Next step</dt><dd>{p.next}</dd></div>
                </dl>
              </Reveal>))}
          </div>
        </div>
      </section>

      <section className="sect bg-white" id="capture">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Demand capture</span><h2 className="display h-lg mt-1">Meet intent with a <em>matching destination.</em></h2></div>
            <div><p className="lede">Google Search, organic SEO, brand and project search, and ownership and residency content — each sending visitors to the page that answers their question, never to a generic homepage.</p><RoleTag>Google Ads and SEO/GEO planning and management; landing-page strategy.</RoleTag></div></div>
          <div className="split" style={{ alignItems: 'start' }}>
            <ul className="maps">{S.captureMap.map((m) => <li key={m.from}><span className="l">{m.from}</span><span className="ln" /><span className="r">{m.to}</span></li>)}</ul>
            <div>
              <span className="h-label">Campaign themes</span>
              <ul className="tools" style={{ flexDirection: 'column', gap: 0 }}>{['Luxury condominium Bangkok', 'Buy property in Thailand', 'Bangkok property for sale', 'Foreign property ownership Thailand', 'Arabic real estate acquisition', 'Property buying process'].map((t) => <li key={t} style={{ padding: '10px 0 10px 14px', borderBottom: '1px solid var(--line)', width: '100%' }}>{t}</li>)}</ul>
              <p className="caption mt-2">Keyword Planner bid ranges are directional; actual cost and volume are established through testing.</p>
            </div>
          </div>
          <h3 className="display h-md mt-5">From Arabic advertisement to private consultation</h3>
          <p className="body mt-1">A message-matched path: the promise made in the advertisement is the promise the visitor lands on.</p>
          <div className="mt-3"><AdToLanding /></div>
        </div>
      </section>

      <section className="sect bg-stone" id="creation">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Demand creation</span><h2 className="display h-lg mt-1">Introduce Bangkok to audiences <em>not yet searching.</em></h2></div>
            <div><p className="lede">Meta Ads, YouTube, video storytelling, Arabic editorial content, relevant partnerships and approved remarketing — written natively in Arabic. Platform rules and housing-advertising restrictions are respected in every market.</p><RoleTag>Creative strategy, Arabic copywriting, Meta Ads and YouTube planning.</RoleTag></div></div>
          <div className="seq">{S.sequence.map((s) => <article key={s.t}><h4>{s.t}</h4><p>{s.d}</p></article>)}</div>
          <ul className="tools mt-4">{['Bangkok lifestyle', 'Premium architecture', 'Condominium ownership', 'Property purchase education', 'International buyer confidence', 'Private consultation'].map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="sect bg-white" id="native">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Native Arabic communication</span><h2 className="display h-lg mt-1">Why native Arabic matters <em>beyond translation.</em></h2></div>
            <div><p className="lede">A translated page answers the questions an English page asks. Native Arabic communication starts from the questions an Arabic-speaking buyer actually has — and writes to answer them, in the register and tone that builds trust.</p><RoleTag>Native Arabic copywriting and message adaptation, written personally.</RoleTag></div></div>
          <NativeCompare />
        </div>
      </section>

      <section className="sect bg-porcelain" id="seo">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">SEO and GEO</span><h2 className="display h-lg mt-1">Useful Arabic content, <em>built to be found.</em></h2></div>
            <div><p className="lede">Seven content clusters, each with a clear search intent, format and conversion objective. GEO adds discoverability in AI-assisted search; rankings and inclusion are never guaranteed.</p><RoleTag>Arabic content architecture, SEO and GEO.</RoleTag></div></div>
          <ul className="seo-rows">{S.seoClusters.map((c, i) => <li key={c.t}><i>{String(i + 1).padStart(2, '0')}</i><b>{c.t}</b><div className="m"><div><em>Search intent</em>{c.intent}</div><div><em>Format</em>{c.format}</div><div><em>Objective</em>{c.conv}</div></div></li>)}</ul>
          <div className="split mt-5" style={{ alignItems: 'start' }}>
            <div><h3 className="display h-md">Proposed Arabic article titles</h3><ul className="articles mt-2">{S.articles.map((a) => <li key={a.en}><span className="e">{a.en}</span><span className="a">{a.ar}</span></li>)}</ul></div>
            <div><h3 className="display h-md">GEO and AI-discovery principles</h3><ul className="tools mt-2" style={{ flexDirection: 'column', gap: 0 }}>{S.geo.map((g) => <li key={g} style={{ padding: '10px 0 10px 14px', borderBottom: '1px solid var(--line)', width: '100%' }}>{g}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="sect bg-midnight on-dark" id="journey">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Investor conversion architecture</span><h2 className="display h-lg mt-1">Qualified engagement matters more than <em>lead volume.</em></h2></div>
            <div><p className="lede">Nine steps from first impression to commercial follow-up. See them in practice in the Arabic investor demonstration.</p><RoleTag>Conversion architecture and qualification framework; Arabic communication where authorised.</RoleTag></div></div>
          <JourneyLine />
          <div className="truths"><div>A conversion is not automatically a sale.</div><div>A form submission is not automatically a qualified lead.</div><div>A qualified lead is not automatically a completed transaction.</div></div>
          <h3 className="display h-md mt-5" style={{ color: '#fff' }}>From marketing enquiry to qualified commercial opportunity</h3>
          <div className="mt-3"><EnquiryToOpportunity /></div>
          <div className="split mt-5" style={{ alignItems: 'start' }}>
            <div><span className="h-label" style={{ color: '#93b4ff' }}>Proposed qualification fields</span><ul className="chips" style={{ flexDirection: 'column' }}>{S.qualificationFields.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div><p className="lede">No passports, bank statements or identity documents are requested, and the demonstration form transmits nothing.</p><div className="mt-2"><Btn href="/ar/investor-experience?view=management" variant="light">View the investor demo</Btn></div></div>
          </div>
        </div>
      </section>

      <section className="sect bg-porcelain" id="measurement">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Tracking and measurement</span><h2 className="display h-lg mt-1">Measure what matters <em>commercially.</em></h2></div>
            <div><p className="lede">Proposed for an approved implementation — nothing is installed on this proposal, and PDPA and GDPR consent requirements apply. Success is measured by qualified engagement, not ROAS alone, because property sales cycles outlast ad-optimisation windows.</p><RoleTag>Tracking architecture (GA4, GTM), reporting and ongoing optimisation.</RoleTag></div></div>
          <div className="split" style={{ alignItems: 'start' }}>
            <div><span className="h-label">Proposed tools</span><ul className="tools">{S.measurementTools.map((t) => <li key={t}>{t}</li>)}</ul>
              <span className="h-label mt-3" style={{ display: 'block' }}>KPI hierarchy</span><ol className="ranked">{S.kpis.map((k) => <li key={k}>{k}</li>)}</ol></div>
            <div><span className="h-label">Measurement stages</span><ul className="stagesline">{S.measurementStages.map((m, i) => <li key={m}><i>{String(i + 1).padStart(2, '0')}</i>{m}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="sect bg-midnight on-dark" id="simulator">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Scenario simulator · illustrative</span><h2 className="display h-lg mt-1">An illustrative <em>commercial scenario.</em></h2></div>
            <p className="lede">Edit any assumption to see how a media budget could flow through to appointments. All inputs are hypothetical and for discussion — illustrative only, not a forecast or a promise of sales.</p></div>
          <Simulator />
        </div>
      </section>

      <section className="sect bg-porcelain" id="pilot">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">The 90-day pilot</span><h2 className="display h-lg mt-1">A structured programme of <em>learning and validation.</em></h2></div>
            <div><p className="lede">A collaborative programme designed to establish quickly whether the model creates commercially valuable investor engagement. No sales outcomes are guaranteed.</p><RoleTag>Pilot planning, execution and reporting, in coordination with Singha Estate’s teams.</RoleTag></div></div>
          <div className="pilot">
            {S.pilot.map((p) => <Reveal as="article" key={p.n}><span className="dot" /><span className="days">{p.days}</span><span className="big">{p.n}</span><h3>{p.t}</h3><ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <div className="resp"><div><b>Singha Estate</b><ul>{p.singha.map((i) => <li key={i}>{i}</li>)}</ul></div><div className="me"><b>Wadhah Belhassen</b><ul>{p.me.map((i) => <li key={i}>{i}</li>)}</ul></div><p className="out"><span>Milestone</span>{p.out}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="sect bg-white" id="expansion">
        <div className="wrap expand">
          <div><span className="eyebrow">Future expansion</span><h2 className="display h-lg mt-1">The GCC is the first application, <em>not the limit.</em></h2>
            <p className="body mt-2">If the initial pilot demonstrates commercial value, this approach could become the foundation for additional international markets — each adapted to its own language and buyers. Expansion is a future possibility, not part of the initial pilot.</p>
            <ul className="tools mt-2">{S.expansion.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div><span className="h-label">The reusable framework</span><ul className="fw">{S.framework.map((f, i) => <li key={f}><i>{String(i + 1).padStart(2, '0')}</i>{f}</li>)}</ul></div>
        </div>
      </section>

      <section className="sect-tight bg-stone">
        <div className="wrap nextmark"><div><span className="eyebrow">Next</span><p className="pull mt-1">See the strategy as an Arabic-speaking buyer would.</p></div>
          <div className="btn-row"><Btn href="/ar/investor-experience">Experience the Arabic Landing Page</Btn><TextLink href="/en/role">My role &amp; deliverables</TextLink></div></div>
      </section>
    </>
  );
}
