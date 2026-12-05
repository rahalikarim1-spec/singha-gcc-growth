import { Architecture, Arch } from '@/components/art';
import { Reveal, CountUp } from '@/components/Reveal';
import { Btn, TextLink } from '@/components/ui';
import { ChapterNav, KeywordExplorer } from '@/components/research';
import { company, portfolio } from '@/data/company';
import { ahrefs } from '@/data/ahrefs';
import { keywordRecords, arabicThemes } from '@/data/keywords';
import { metaIntel, googleIntel, concepts, searchAd, techObservations, competitors, benchmarkDimensions } from '@/data/advertising';
import { captions, platformLinks } from '@/data/sources';
import { researchCredit, researchPlatforms } from '@/data/commercial';
import { referenceProject } from '@/data/properties';
import type { ReactNode } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export const metadata = { title: 'Market Intelligence' };

function Wqa({ tells, opp, act, href, cta }: { tells: string; opp: string; act: string; href: string; cta: string }) {
  return (
    <>
      <div className="wqa">
        <div><h4>What the data tells us</h4><p>{tells}</p></div>
        <div><h4>The commercial opportunity</h4><p>{opp}</p></div>
        <div><h4>How we could act</h4><p>{act}</p></div>
      </div>
      <p className="wqa-go"><TextLink href={href}>{cta}</TextLink></p>
    </>
  );
}
function Chapter({ n, id, title, lede, children }: { n: string; id: string; title: ReactNode; lede?: string; children: ReactNode }) {
  return (
    <section className="chapter" id={id}>
      <div className="wrap">
        <div className="chap-head">
          <Reveal><span className="n">{n}</span></Reveal>
          <Reveal delay={1}><h2 className="display h-lg">{title}</h2>{lede && <p className="lede mt-2">{lede}</p>}</Reveal>
        </div>
        {children}
      </div>
    </section>
  );
}

const intents = ['Purchase', 'Discovery', 'Education', 'Investment', 'Research'] as const;

export default function Research() {
  const en = keywordRecords.filter((k) => k.language === 'English' && k.scope === 'Worldwide');
  const ar = keywordRecords.filter((k) => k.language === 'Arabic');
  const clusterList = ['Property discovery', 'Ownership & legal education', 'Investment & lifestyle consideration'] as const;
  return (
    <>
      <header className="phead">
        <div className="art phead-img">
          <Image src="/images/market-intelligence-hero.webp" alt="" fill priority fetchPriority="high" sizes="100vw" />
        </div>
        <div className="grain" aria-hidden="true" />
        <p className="hero-credit">Conceptual visual — not research data.</p>
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>Research</span>
          <h1 className="display h-xl">Market <em>Intelligence</em></h1>
          <p className="lede">Where international demand exists today, where it can be developed, and how a specialised acquisition strategy can reach it.</p>
        </div>
      </header>
      <div className="kpibar"><div className="wrap"><div className="row">
        <div className="it"><span className="v">{ahrefs.domainRating}</span><span className="l">Ahrefs Domain Rating</span><span className="src">Ahrefs · Oct 2026 · root domain</span></div>
        <div className="it"><span className="v">≈2.9K</span><span className="l">Linking websites</span><span className="src">Ahrefs · Oct 2026</span></div>
        <div className="it"><span className="v">{metaIntel.results}</span><span className="l">Active Meta ad results</span><span className="src">Meta Ads Library · 4 Dec 2026</span></div>
        <div className="it"><span className="v">{googleIntel.creatives}</span><span className="l">Reported Google ad creatives</span><span className="src">Ads Transparency · Dec 2026</span></div>
        <div className="it"><span className="v">1K–10K</span><span className="l">“Buy property in Thailand”</span><span className="src">Keyword Planner · worldwide / month</span></div>
      </div>
      <p className="credit"><b>{researchCredit}</b> · Platforms: {researchPlatforms.join(' · ')}</p></div></div>
      <ChapterNav />

      {/* 01 */}
      <Chapter n="01" id="context" title={<>Combining external research with <em>internal customer intelligence.</em></>} lede={company.description}>
        <div className="split" style={{ alignItems: 'start' }}>
          <div>
            <p className="body">{company.name} operates across residential development, hospitality and related real estate activities. This proposal concerns <strong>residential customer acquisition</strong> — a new international channel for the residential portfolio, separate from Investor Relations and shareholder matters.</p>
            <p className="body">The residential brands below are research references. The next step is to pair this external view with Singha Estate’s own customer intelligence — priority projects, inventory and international buyer insight.</p>
            <div className="linkcloud">
              <a className="ext" href={company.links.corporate} target="_blank" rel="noopener noreferrer">singhaestate.co.th ↗</a>
              <a className="ext" href={company.links.residential} target="_blank" rel="noopener noreferrer">Residential ↗</a>
              <a className="ext" href={company.links.investor} target="_blank" rel="noopener noreferrer">Investor Relations ↗</a>
            </div>
          </div>
          <ul className="seo-rows" style={{ borderTop: 0 }}>
            {portfolio.map((p, i) => (
              <li key={i} style={{ gridTemplateColumns: '40px 1fr auto' }}>
                <i>{String(i + 1).padStart(2, '0')}</i><b style={{ fontSize: 22 }}>{p.name}{p.place && <span style={{ fontWeight: 400, color: 'var(--muted)' }}> {p.place}</span>}</b>
                <span className="caption" style={{ margin: 0 }}>{p.reference ? 'Demo reference' : ''}</span>
              </li>))}
          </ul>
        </div>
        <p className="caption mt-2">{referenceProject.note} Project selection, inventory and foreign-ownership availability are confirmed with Singha Estate.</p>
        <Wqa tells="A recognised multi-brand residential portfolio alongside corporate real estate activity." opp="Foreign condominium ownership has a defined legal framework, which makes the condominium category the natural starting point for a GCC acquisition channel." act="Select a priority project with suitable inventory and approved assets, then build a dedicated Arabic acquisition path around it." href="/en/partnership#discovery" cta="See the discovery framework" />
      </Chapter>

      {/* 02 */}
      <Chapter n="02" id="footprint" title={<>An established digital foundation <em>to build on.</em></>} lede="Ahrefs estimates for singhaestate.co.th — the starting point for a dedicated international acquisition layer.">
        <div className="kpis">
          <div className="kpi"><span className="k">Domain Rating</span><span className="v">{ahrefs.domainRating}<span style={{ fontSize: '.5em', color: 'var(--muted)', fontWeight: 500 }}> / 100</span></span><div className="meter"><i style={{ width: `${ahrefs.domainRating}%` }} /></div><p className="s">Backlink authority of the root domain.</p></div>
          <div className="kpi"><span className="k">Backlinks</span><span className="v">≈16,000</span><div className="meter"><i style={{ width: '81%' }} /></div><p className="s">≈81% dofollow</p></div>
          <div className="kpi"><span className="k">Linking websites</span><span className="v">≈2,900</span><div className="meter"><i style={{ width: '69%' }} /></div><p className="s">≈69% dofollow</p></div>
          <div className="kpi"><span className="k">Est. monthly visits</span><span className="v">{ahrefs.monthlyVisits.value.toLocaleString('en-US')}</span><span className="d up">▲ +{ahrefs.monthlyVisits.change.toLocaleString('en-US')} vs Sep 2026</span></div>
          <div className="kpi"><span className="k">Est. unique visitors</span><span className="v">{ahrefs.uniqueVisitors.value.toLocaleString('en-US')}</span><span className="d down">▼ −{Math.abs(ahrefs.uniqueVisitors.change).toLocaleString('en-US')} vs Sep 2026</span></div>
          <div className="kpi"><span className="k">Est. pageviews</span><span className="v">{ahrefs.pageviews.value.toLocaleString('en-US')}</span><span className="d up">▲ +{ahrefs.pageviews.change.toLocaleString('en-US')} vs Sep 2026</span></div>
        </div>
        <div className="ah-bottom">
          <div className="box"><span className="h-label">Observed leading channels</span><ol className="ranked">{ahrefs.channels.map((c) => <li key={c}>{c}</li>)}</ol></div>
          <div className="box"><span className="h-label">Observed leading countries</span><ol className="ranked">{ahrefs.countries.map((c) => <li key={c}>{c}</li>)}</ol></div>
        </div>
        <p className="caption mt-1">Channels and countries are shown in observed rank order. Estimates cover the whole root domain.</p>
        <p className="caption mt-1">{captions.ahrefs}</p>
        <Wqa tells="Domain Rating 43 with a broad backlink base, and organic, paid and direct among the leading channels." opp="A credible digital foundation that a dedicated Arabic acquisition layer can build on, with its own measurement." act="Baseline Arabic-language visibility and conversion first, then grow both through content, search and paid media." href="/en/strategy#measurement" cta="See the measurement framework" />
      </Chapter>

      {/* 03 */}
      <Chapter n="03" id="demand" title={<>Developing demand <em>beyond existing search behaviour.</em></>} lede="Selected Google Keyword Planner research: property search at scale in English and focused Arabic queries. Ranges are directional and overlapping queries are not additive.">
        <KeywordExplorer />
        <p className="caption mt-1">{captions.keywordsWorldwide} Bid figures are top-of-page bid ranges, not actual campaign CPC.</p>

        <div className="split mt-5" style={{ alignItems: 'start' }}>
          <div>
            <h3 className="display h-md">English and Arabic search intent</h3>
            <p className="body mt-2">Selected English queries reach the 10K–100K band, while the three selected direct Arabic queries sit at 10–100. Direct Arabic search is one signal among several: many potential buyers are not yet searching for Thailand at all, which is why the strategy pairs demand capture with demand creation and education.</p>
          </div>
          <div>
            {[
              { l: 'English · worldwide', r: [10000, 100000], c: 'var(--ink)', n: `${en.length} selected records` },
              { l: 'Arabic · worldwide', r: [10, 100], c: 'var(--bronze)', n: `${ar.length} selected records` },
            ].map((g) => (
              <div key={g.l} className="rc-row" style={{ gridTemplateColumns: '170px 1fr' }}>
                <span className="t">{g.l}<br /><span className="caption" style={{ fontSize: 11 }}>{g.n}</span></span>
                <div className="rc-plot"><i style={{ background: g.c, left: `${((Math.log10(g.r[0]) - 1) / 4) * 100}%`, width: `${((Math.log10(g.r[1]) - Math.log10(g.r[0])) / 4) * 100}%` }} /></div>
              </div>))}
            <div className="rc-axis" style={{ gridTemplateColumns: '170px 1fr' }}><span /><div><span>10</span><span>100</span><span>1K</span><span>10K</span><span>100K</span></div></div>
            <p className="caption mt-1">Highest selected range per group, log scale — order of magnitude only.</p>
          </div>
        </div>

        <h3 className="display h-md mt-5">Three content clusters</h3>
        <div className="clusters mt-2">
          {clusterList.map((c) => {
            const list = keywordRecords.filter((k) => k.cluster === c);
            return <article key={c}><span className="count">{list.length} selected records</span><h4>{c}</h4><ul>{list.slice(0, 5).map((k) => <li key={k.id} className={k.language === 'Arabic' ? 'arabic' : ''}>{k.keyword}</li>)}</ul></article>;
          })}
        </div>
        <div className="mt-5">
          <h3 className="display h-md">Proposed Arabic content themes</h3>
          <p className="body mt-1">Suggested campaign and content themes — no search volumes are assigned to them.</p>
          <ul className="themes mt-2">{arabicThemes.map((t) => <li key={t.ar}><span className="a">{t.ar}</span><span className="e">{t.en}</span></li>)}</ul>
        </div>
        <Wqa tells="English property search at scale, focused Arabic queries, and international real-estate interest in the GCC sample." opp="Buyers who are not yet searching for Thailand can be introduced to it, educated and guided to a consultation — demand that is developed with a specialist strategy." act="Pair Google Search and Arabic SEO (capture) with Meta, YouTube and Arabic education content (creation), measured against a small initial budget." href="/en/strategy#engines" cta="See the dual-engine strategy" />
      </Chapter>

      {/* 04 */}
      <Chapter n="04" id="gcc" title={<>Property interest across <em>the GCC sample.</em></>} lede="A selected five-location sample (Bahrain plus four further locations), read as directional signals rather than comprehensive six-country GCC data.">
        <div className="impl" style={{ borderTopColor: 'var(--line)', color: 'var(--ink)' }}>
          {[
            ['1K–10K', 'Buy property Dubai', 'Established property-search behaviour in the sample — a foundation on which international options can be introduced.'],
            ['100–1K', 'International real estate', 'Reported +900% year-over-year — a directional signal of growing interest in international real estate, from a possibly low base.'],
            ['10–100', 'Buy property overseas · Bali · Bangkok condo prices', 'Thailand-specific interest is visible alongside Bali, an active competing destination — international options are being compared.'],
            ['10–100', 'Thailand condo / real estate / villa prices', 'Price-research themes at 10–100 each: early-stage buyers evaluating what Thai residential property costs.'],
          ].map(([r, k, d], i) => (
            <Reveal as="article" key={k} delay={(i % 4) as 0 | 1 | 2 | 3}><div className="num" style={{ fontSize: 44, color: 'var(--bronze-deep)' }}>{r}</div><h3 style={{ fontSize: 22, margin: '14px 0 10px' }}>{k}</h3><p style={{ color: 'var(--muted)', fontSize: 14 }}>{d}</p></Reveal>
          ))}
        </div>
        <p className="caption mt-2">{captions.keywordsGcc}</p>
        <Wqa tells="Audiences in the sample already search for property and international real estate, with Thailand-specific themes appearing alongside other destinations." opp="Introduce Thailand into an existing habit of international property research — a position earned through education and trust." act="Test which locations and Arabic messages generate engaged visits and consultation requests." href="/en/strategy#segments" cta="See market segmentation" />
      </Chapter>

      {/* 05 */}
      <Chapter n="05" id="advertising" title={<>Introducing a <em>dedicated Arabic communication layer.</em></>} lede="What the public advertising libraries show today, and how a native Arabic layer could complement it.">
        <div className="split" style={{ alignItems: 'start' }}>
          <div>
            <span className="h-label">Meta Ads Library · 4 December 2026</span>
            <div className="big-fig"><span className="num"><CountUp to={metaIntel.results} /></span><span className="body" style={{ maxWidth: '24ch' }}>active ad results for “Singha Estate”, Thailand filter</span></div>
            <p className="notlist">A count of results returned by the public interface — not {metaIntel.notAlso.join(', ')}. The library does not show targeting, budget or performance.</p>
          </div>
          <div>
            <span className="h-label">Google Ads Transparency Center · December 2026</span>
            <div className="big-fig"><span className="num"><CountUp to={googleIntel.creatives} /></span><span className="body" style={{ maxWidth: '24ch' }}>reported ad creatives for the reviewed advertiser</span></div>
            <p className="notlist">A count of creatives, not campaigns; format split, spend and performance are not shown.</p>
          </div>
        </div>
        <div className="ads-split mt-4">
          <div><span className="h-label">Existing reviewed communication</span><ul>{metaIntel.observed.map((o) => <li key={o}>{o}</li>)}<li>Similar creatives observed under the worldwide filter</li></ul></div>
          <div className="mid" aria-hidden="true"><svg width="32" height="14" viewBox="0 0 32 14"><path d="M0 7H30M24 1l6 6-6 6" fill="none" stroke="currentColor" /></svg></div>
          <div style={{ paddingLeft: 0 }}><span className="h-label">Proposed Arabic layer</span><ul><li>Native Modern Standard Arabic copy, written for buyers — not translated</li><li>Lifestyle, education and consultation concepts for different funnel stages</li><li>Message-matched Arabic landing pages</li><li>Qualified-consultation conversion goal</li></ul></div>
        </div>
        <p className="caption mt-1">{captions.meta}</p>

        <h3 className="display h-md mt-5">Three Arabic creative concepts</h3>
        <p className="body mt-1">Concepts rendered as designed components. They are proposals — not ads that have run.</p>
        <div className="concepts mt-3">
          {concepts.map((c, i) => (
            <Reveal key={c.id} delay={i as 0 | 1 | 2}>
              <div className="concept">
                <div className="stage" style={i === 1 ? { padding: 28 } : undefined}>
                  <div className="art">
                    {i === 0 && <Architecture tone="dusk" uid="c1" align="left" />}
                    {i === 1 && <OwnershipArt />}
                    {i === 2 && <Arch uid="c3" />}
                  </div>
                  <span className="sp"><span>CONCEPT {c.n}</span><span>Illustrative</span></span>
                  <h4 style={i === 2 ? { textShadow: '0 1px 20px rgba(0,0,0,.6)' } : undefined}>{c.headline}</h4>
                  <p>{c.body}</p>
                  <span className="go">{c.cta}</span>
                </div>
                <p className="tr">{c.english}</p>
                <dl>
                  <div><dt>Motivation</dt><dd>{c.motivation}</dd></div>
                  <div><dt>Funnel stage</dt><dd>{c.stage}</dd></div>
                  <div><dt>Objective</dt><dd>{c.objective}</dd></div>
                  <div><dt>Purpose</dt><dd>{c.purpose}</dd></div>
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="display h-md mt-5">Google Search, in Arabic</h3>
        <div className="split mt-3" style={{ alignItems: 'start' }}>
          <div className="serp">
            <span className="serp lab" style={{ border: 0, padding: 0 }}>{searchAd.label}</span>
            <div className="u"><b>Ad</b> · {searchAd.display}</div>
            <div className="h">{searchAd.headlines.slice(0, 3).join(' | ')}</div>
            <div className="d">{searchAd.description}</div>
          </div>
          <div>
            <p className="body">Proposed headline ideas — not approved advertising, and no returns are promised.</p>
            <ul className="themes mt-2" style={{ gridTemplateColumns: '1fr' }}>{searchAd.headlines.map((h, i) => <li key={h}><span className="a">{h}</span><span className="e">{searchAd.headlinesEn[i]}</span></li>)}</ul>
          </div>
        </div>
        <p className="caption mt-2">{captions.google}</p>
        <Wqa tells="Predominantly Thai-language creative in the reviewed sample, no Arabic ad observed, and an existing paid presence on Google." opp="A native Arabic layer adds a new audience channel alongside existing communication, with its own destinations and measurement." act="Test three concepts, one per funnel stage, against a small budget." href="/ar/investor-experience" cta="See the Arabic journey it leads to" />
      </Chapter>

      {/* 06 */}
      <Chapter n="06" id="technical" title={<>A conversion architecture built <em>for Arabic buyers.</em></>} lede="Observed frontend resources show the current stack; a dedicated Arabic experience can be built independently of it.">
        <div className="tech">
          <div>
            <span className="h-label">Observed in loaded resources</span>
            {techObservations.observed.map((o) => <div className="codeline" key={o}>{o}</div>)}
            <p className="caption mt-1">{captions.tech} No claims are made about indexing, Core Web Vitals or security.</p>
          </div>
          <div>
            <span className="h-label">Proposed Arabic acquisition experience</span>
            <ul className="tools" style={{ flexDirection: 'column', gap: 0 }}>{techObservations.proposals.map((p) => <li key={p} style={{ padding: '9px 0 9px 14px', borderBottom: '1px solid var(--line)' }}>{p}</li>)}</ul>
          </div>
        </div>
        <div className="mt-4">
          <span className="h-label">Proposed URL architecture — for discussion, not existing pages</span>
          {techObservations.urls.map((u) => <div className="codeline" key={u}>{u}</div>)}
        </div>
        <Wqa tells="Vue.js 3.2.47, Axios 1.7.7 and utility-class styling appear in the loaded frontend resources." opp="A dedicated Arabic experience can be built for crawlability, native RTL and mobile conversion, whatever the existing stack." act="Start with one Arabic landing page and an ownership guide as the technical pilot, with hreflang and measurable conversions." href="/en/strategy#journey" cta="See the conversion architecture" />
      </Chapter>

      {/* 07 */}
      <Chapter n="07" id="competitive" title={<>Positioning an <em>Arabic-first investor experience.</em></>} lede="A benchmark set of Thai developers and eight dimensions for comparing the whole customer experience.">
        <div className="cohort" style={{ marginTop: 0 }}>{competitors.map((c) => <li key={c} style={{ fontSize: 20, fontWeight: 600 }}>{c}</li>)}</div>
        <ul className="bench mt-4">{benchmarkDimensions.map((d, i) => <li key={d.t}><i>{String(i + 1).padStart(2, '0')}</i><b>{d.t}</b><span>{d.q}</span></li>)}</ul>
        <p className="caption mt-2">Benchmark framework: competitor metrics are scored consistently during the pilot; no competitor traffic, rankings or budgets are claimed.</p>
        <Wqa tells="Sansiri, SC Asset, Raimon Land, MQDC, AP Thailand, Ananda, AssetWise, SCOPE and Banyan Group are relevant benchmarks." opp="Differentiation comes from the whole experience: native Arabic communication, investor education, dedicated campaigns and measurable qualification working together." act="Score each benchmark on the eight dimensions with a consistent method as part of the pilot." href="/en/strategy#pillars" cta="See the six-pillar framework" />
      </Chapter>

      {/* 08 */}
      <section className="chapter bg-midnight on-dark" id="implications" style={{ borderTop: 0 }}>
        <div className="wrap">
          <div className="chap-head"><Reveal><span className="n">08</span></Reveal><Reveal delay={1}><h2 className="display h-lg">What this means <em>for the strategy.</em></h2></Reveal></div>
          <div className="impl">
            {[
              ['01', 'Existing foundations', 'Singha Estate already has a digital and advertising presence that a specialised international initiative can build on.'],
              ['02', 'Language and communication', 'The reviewed advertising sample points to an opportunity to introduce Arabic-first creative concepts.'],
              ['03', 'Demand architecture', 'Direct search is one signal: pairing it with proactive audience education and discovery develops demand beyond what is searched today.'],
              ['04', 'Conversion architecture', 'A dedicated investor experience could connect advertising, property information, ownership education and qualified commercial engagement.'],
            ].map(([n, t, d], i) => <Reveal as="article" key={n} delay={i as 0 | 1 | 2 | 3}><div className="n">{n}</div><h3>{t}</h3><p>{d}</p></Reveal>)}
          </div>
          <div className="btn-row mt-4"><Btn href="/en/strategy" variant="light">Explore the Growth Strategy</Btn><Link className="link" href="/en/role">My role &amp; deliverables<span className="arr" /></Link></div>
        </div>
      </section>

      {/* methodology */}
      <section className="sect-tight bg-porcelain">
        <div className="wrap method">
          <h3 className="display h-md" style={{ marginBottom: 28 }}>Research methodology</h3>
          <details><summary>Evidence types</summary><ul><li><strong>Observed public advertising results</strong> — Meta Ads Library and Google Ads Transparency Center.</li><li><strong>Third-party traffic estimates</strong> — Ahrefs, root-domain scope.</li><li><strong>Keyword Planner ranges</strong> — directional, not exact volumes.</li><li><strong>Commercial hypotheses and illustrative scenarios</strong> — to be validated in a pilot.</li></ul></details>
          <details><summary>How to read the figures</summary><p>Search ranges are not qualified investors; top-of-page bids are not campaign CPC; Keyword Planner competition is not SEO difficulty; related queries overlap and are never summed. Ad counts are not campaigns and imply no spend or performance.</p></details>
          <details><summary>Official platforms and references</summary><div className="linkcloud">{platformLinks.map((l) => <a key={l.url} className="ext" href={l.url} target="_blank" rel="noopener noreferrer">{l.label} ↗</a>)}</div></details>
          <details><summary>Further research</summary><p>Additional research, such as Semrush exports, can be added to the proposal as the collaboration develops. The original platform screenshots will accompany the proposal in a separate Research Evidence report.</p></details>
          <div className="mt-3"><TextLink href="/en/strategy">Explore the Growth Strategy</TextLink></div>
        </div>
      </section>
    </>
  );
}

function OwnershipArt() {
  const cells = Array.from({ length: 100 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustrative grid of equal units with a share highlighted">
      <rect width="400" height="500" fill="#0b1a2f" />
      <rect width="400" height="500" fill="#1b2d42" opacity=".5" />
      <g transform="translate(60 60)">
        {cells.map((i) => { const x = (i % 10) * 28, y = Math.floor(i / 10) * 28; return <rect key={i} x={x} y={y} width="22" height="22" fill={i < 49 ? '#93b4ff' : 'none'} fillOpacity={i < 49 ? 0.85 : 0} stroke="#93b4ff" strokeOpacity=".4" />; })}
      </g>
    </svg>
  );
}
