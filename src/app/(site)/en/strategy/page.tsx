import { Skyline, GulfMap } from '@/components/art';
import { Reveal } from '@/components/Reveal';
import { Btn, TextLink } from '@/components/ui';
import { PillarDiagram, JourneyLine, Simulator } from '@/components/strategy';
import * as S from '@/data/strategy';

export const metadata = { title: 'Growth Strategy' };

export default function Strategy() {
  return (
    <>
      <header className="phead">
        <div className="art"><Skyline seed={52} mood="night" towerX={0.86} uid="sh" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#cdb78f' }}>Growth Strategy</span>
          <h1 className="display h-xl" style={{ maxWidth: '18ch' }}>A complete path from discovery to <em>qualified investor engagement.</em></h1>
          <p className="lede">A coordinated acquisition system designed to connect market intelligence, native Arabic communication and measurable commercial opportunities.</p>
        </div>
      </header>

      <section className="sect bg-midnight on-dark" id="pillars">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">The framework</span><h2 className="display h-lg mt-1">Six pillars, <em>one system.</em></h2></div><p className="lede">Select a pillar to see how it connects to the next. Each links to its detailed section.</p></div>
          <PillarDiagram />
        </div>
      </section>

      <section className="sect bg-porcelain" id="segments">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Market segmentation</span><h2 className="display h-lg mt-1">Markets to <em>evaluate,</em> not to assume.</h2></div>
            <p className="lede">Six GCC markets are candidates for evaluation. They are not ranked, and no population or demand figures are asserted. Arabic and English will both be used where they serve the buyer.</p></div>
          <Reveal image><div className="mapbox"><GulfMap /></div></Reveal>
          <ul className="marketline">{S.markets.map((m) => <li key={m}>{m}</li>)}</ul>
          <h3 className="display h-md mt-5">Three illustrative buyer personas</h3>
          <p className="body mt-1">Working hypotheses to validate through research — not existing Singha Estate customer profiles.</p>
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
            <p className="lede">Google Search, organic SEO, brand and project search, and ownership and residency content — each sending visitors to the page that answers their question, never to a generic homepage.</p></div>
          <div className="split" style={{ alignItems: 'start' }}>
            <ul className="maps">{S.captureMap.map((m) => <li key={m.from}><span className="l">{m.from}</span><span className="ln" /><span className="r">{m.to}</span></li>)}</ul>
            <div>
              <span className="h-label">Campaign themes</span>
              <ul className="tools" style={{ flexDirection: 'column', gap: 0 }}>{['Luxury condominium Bangkok', 'Buy property in Thailand', 'Bangkok property for sale', 'Foreign property ownership Thailand', 'Arabic real estate acquisition', 'Property buying process'].map((t) => <li key={t} style={{ padding: '10px 0 10px 14px', borderBottom: '1px solid var(--line)', width: '100%' }}>{t}</li>)}</ul>
              <p className="caption mt-2">Keyword Planner bid ranges are not converted into expected CPC, and no conversion volume is promised before testing.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sect bg-stone" id="creation">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Demand creation</span><h2 className="display h-lg mt-1">Introduce Bangkok to audiences <em>not yet searching.</em></h2></div>
            <p className="lede">Meta Ads, YouTube, video storytelling, Arabic editorial content, relevant partnerships and approved remarketing — written natively in Arabic rather than translated. Housing-advertising restrictions and platform targeting rules are respected in every market.</p></div>
          <div className="seq">{S.sequence.map((s) => <article key={s.t}><h4>{s.t}</h4><p>{s.d}</p></article>)}</div>
          <ul className="tools mt-4">{['Bangkok lifestyle', 'Premium architecture', 'Condominium ownership', 'Property purchase education', 'International buyer confidence', 'Private consultation'].map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <section className="sect bg-porcelain" id="seo">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">SEO and GEO</span><h2 className="display h-lg mt-1">Useful Arabic content, <em>built to be found.</em></h2></div>
            <p className="lede">Seven content clusters, each with a clear search intent, format and conversion objective. GEO is an additional discoverability opportunity — no inclusion in AI-generated answers or first-position rankings is promised.</p></div>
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
            <p className="lede">Nine steps from first impression to commercial follow-up. See them in practice in the Arabic investor demonstration.</p></div>
          <JourneyLine />
          <div className="truths"><div>A conversion is not automatically a sale.</div><div>A form submission is not automatically a qualified lead.</div><div>A qualified lead is not automatically a completed transaction.</div></div>
          <div className="split mt-4" style={{ alignItems: 'start' }}>
            <div><span className="h-label" style={{ color: '#cdb78f' }}>Proposed qualification fields</span><ul className="chips" style={{ flexDirection: 'column' }}>{S.qualificationFields.map((f) => <li key={f}>{f}</li>)}</ul></div>
            <div><p className="lede">No passports, bank statements or identity documents are requested, and the demonstration form transmits nothing.</p><div className="mt-2"><Btn href="/ar/investor-experience?view=management" variant="light">View the investor demo</Btn></div></div>
          </div>
        </div>
      </section>

      <section className="sect bg-porcelain" id="measurement">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Tracking and measurement</span><h2 className="display h-lg mt-1">Measure what matters <em>commercially.</em></h2></div>
            <p className="lede">Tools below are proposed for a future, approved implementation — nothing is installed on this proposal. PDPA, GDPR and consent requirements apply. ROAS is not used as the sole success metric, because property sales cycles outlast ad-optimisation windows.</p></div>
          <div className="split" style={{ alignItems: 'start' }}>
            <div><span className="h-label">Proposed tools</span><ul className="tools">{S.measurementTools.map((t) => <li key={t}>{t}</li>)}</ul>
              <span className="h-label mt-3" style={{ display: 'block' }}>KPI hierarchy</span><ol className="ranked">{S.kpis.map((k) => <li key={k}>{k}</li>)}</ol></div>
            <div><span className="h-label">Measurement stages</span><ul className="stagesline">{S.measurementStages.map((m, i) => <li key={m}><i>{String(i + 1).padStart(2, '0')}</i>{m}</li>)}</ul></div>
          </div>
        </div>
      </section>

      <section className="sect bg-midnight on-dark" id="simulator">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Scenario simulator</span><h2 className="display h-lg mt-1">An illustrative <em>commercial scenario.</em></h2></div>
            <p className="lede">Edit any assumption to see how a media budget could flow through to appointments. These are hypothetical inputs for discussion — not forecasts, and not Singha Estate’s historical performance.</p></div>
          <Simulator />
        </div>
      </section>

      <section className="sect bg-porcelain" id="pilot">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">The 90-day pilot</span><h2 className="display h-lg mt-1">A structured programme of <em>learning and validation.</em></h2></div>
            <p className="lede">The aim is to establish whether the model creates commercially valuable investor engagement. No completed property transactions are promised within 90 days.</p></div>
          <div className="pilot">
            {S.pilot.map((p) => <Reveal as="article" key={p.n}><span className="dot" /><span className="days">{p.days}</span><span className="big">{p.n}</span><h3>{p.t}</h3><ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul></Reveal>)}
          </div>
        </div>
      </section>

      <section className="sect bg-white" id="expansion">
        <div className="wrap expand">
          <div><span className="eyebrow">Future expansion</span><h2 className="display h-lg mt-1">The GCC is the first application, <em>not the limit.</em></h2>
            <p className="body mt-2">If the pilot proves commercially relevant, the same framework could be adapted — market by market, never copy-pasted — to other audiences. None are part of the initial pilot.</p>
            <ul className="tools mt-2">{S.expansion.map((e) => <li key={e}>{e}</li>)}</ul></div>
          <div><span className="h-label">The reusable framework</span><ul className="fw">{S.framework.map((f, i) => <li key={f}><i>{String(i + 1).padStart(2, '0')}</i>{f}</li>)}</ul></div>
        </div>
      </section>

      <section className="sect-tight bg-stone">
        <div className="wrap nextmark"><div><span className="eyebrow">Next</span><p className="pull mt-1">See the strategy as an Arabic-speaking buyer would.</p></div>
          <div className="btn-row"><Btn href="/ar/investor-experience">Experience the Arabic Landing Page</Btn><TextLink href="/en/partnership">Partnership</TextLink></div></div>
      </section>
    </>
  );
}
