import Image from 'next/image';
import { Reveal } from '@/components/Reveal';
import { ExArt, ExGulfMap } from '@/components/ExArt';
import { media } from '@/data/media';
import { profile } from '@/data/profile';
import * as d from '@/data/execution';

export const metadata = {
  title: 'Commercial Partnership Strategy',
  description: 'A commercial response to Singha Estate’s interest in the SMYTH’S developments, prepared by Wadhah Belhassen, Arabic Market Asia.',
  robots: { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
};

const Ul = ({ items, cls = '' }: { items: readonly string[]; cls?: string }) => <ul className={`ex-ul ${cls}`}>{items.map((i) => <li key={i}>{i}</li>)}</ul>;

/** Four-node journey diagram in the same diamond-and-line style as the ProcessFlow component. */
function Journey({ steps }: { steps: readonly string[] }) {
  const x = (n: number) => 20 + n * 120;
  return (
    <div className="ex-journey">
      <svg viewBox="0 0 380 34" role="img" aria-label={`Customer journey: ${steps.join(', then ')}`}>
        <line x1="20" y1="17" x2="380" y2="17" stroke="#93b4ff" strokeOpacity=".4" />
        {steps.map((s, n) => (
          <g key={s}>
            <rect x={x(n) - 6} y="11" width="12" height="12" transform={`rotate(45 ${x(n)} 17)`} fill={n === steps.length - 1 ? '#93b4ff' : '#0b1a2f'} stroke="#93b4ff" />
          </g>
        ))}
      </svg>
      <ol>{steps.map((s, n) => <li key={s}><b>{String(n + 1).padStart(2, '0')}</b>{s}</li>)}</ol>
    </div>
  );
}

export default function CommercialStrategy() {
  return (
    <>
      {/* HERO */}
      <header className="phead ex-hero">
        <div className="art phead-img cps">
          <Image src="/images/bangkok-executive-hero.webp" alt="" fill priority fetchPriority="high" quality={80} sizes="100vw" />
        </div>
        <div className="grain" aria-hidden="true" />
        <p className="hero-credit">Illustrative architectural visual.</p>
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>Singha Estate × Arabic Market Asia</span>
          <h1 className="display h-xl">Commercial Partnership <em>Strategy</em></h1>
          <p className="ex-sub">From SMYTH’S to Global Arabic Market Development.</p>
          <dl className="ex-who">
            <div><dt>Prepared for</dt><dd>Khun Tachamaporn (Palmmy) &amp; Khun Montira</dd></div>
            <div><dt>Prepared by</dt><dd>{profile.name}<span>{profile.brand} · International Market Development &amp; Customer Acquisition</span></dd></div>
          </dl>
          <div className="ex-open">
            <p>Following your interest in attracting high-net-worth individuals from the GCC market to the SMYTH’S developments, I have considered the commercial scope, acquisition methodology and operational requirements necessary to create meaningful results.</p>
            <p>This presentation outlines my perspective on how we could develop this opportunity into a broader, structured and sustainable commercial partnership.</p>
          </div>
          <div className="btn-row mt-3">
            <a className="btn btn-light" href="#approach">View My Commercial Approach<span className="arr" aria-hidden="true" /></a>
            <a className="btn btn-ghost inv" href="#alignment">Commercial Alignment<span className="arr" aria-hidden="true" /></a>
          </div>
          <nav className="ex-jump" aria-label="Sections">
            {d.exSections.map((s) => <a key={s.id} href={`#${s.id}`}><b>{s.k}</b>{s.t}</a>)}
          </nav>
          <p className="ex-desig">Prepared for Singha Estate Management</p>
        </div>
      </header>

      {/* 01 */}
      <section className="sect bg-porcelain" id="perspective">
        <div className="wrap">
          <div className="ex-lead">
            <div>
              <Reveal><span className="eyebrow">01 / Commercial perspective</span></Reveal>
              <Reveal delay={1}><h2 className="display h-xl mt-2">Building a market. <em>Not just selling a property.</em></h2></Reveal>
              <Reveal delay={2}>
                <div className="ex-prose">
                  <p>I see SMYTH’S as a compelling flagship opportunity for introducing Singha Estate to qualified Arabic-speaking private buyers.</p>
                  <p>However, building a new international market around a single category valued at approximately THB 120 million would limit our ability to test demand, qualify different investment capacities and build a sustainable pipeline.</p>
                  <p>My objective is to create a market development capability that generates value across multiple property categories, with SMYTH’S positioned at the highest end of that portfolio.</p>
                </div>
              </Reveal>
            </div>
            <Reveal image>
              <figure className="ex-fig">
                <div className="frame"><Image src="/images/private-wealth-estate.webp" alt="AI-generated conceptual visual of a private luxury estate with an infinity pool at dusk" fill sizes="(max-width: 960px) 92vw, 46vw" className="ex-estate" /></div>
                <figcaption className="caption">AI-generated conceptual architectural visual. Not an actual SMYTH’S property.</figcaption>
              </figure>
            </Reveal>
          </div>
          <div className="ex-cmp">
            <Reveal><div className="col a"><span className="who">Single-Product Acquisition</span><Ul items={d.comparison.single} /></div></Reveal>
            <Reveal delay={1}><div className="col b"><span className="who">Diversified Market Development</span><Ul items={d.comparison.diversified} /></div></Reveal>
          </div>
          <p className="ex-pull">SMYTH’S should be the flagship of the strategy, <em>not its commercial limitation.</em></p>
          <p className="caption">The THB 120 million reference is indicative and subject to confirmation by Singha Estate.</p>
        </div>
      </section>

      {/* 02 */}
      <section className="sect bg-midnight on-dark" id="portfolio">
        <div className="wrap">
          <div className="ex-head">
            <div>
              <span className="eyebrow">02 / Product strategy</span>
              <h2 className="display h-xl mt-2">One acquisition system. <em>Multiple investment capacities.</em></h2>
            </div>
            <div className="ex-prose">
              <p>An effective acquisition system must match qualified buyers with appropriate opportunities.</p>
              <p>A diversified portfolio lets us test purchasing motivations, build customer intelligence and keep prospects whose budgets do not match the ultra-luxury segment.</p>
            </div>
          </div>
          <ol className="ex-ladder" aria-label="Portfolio ladder, from residential investment to institutional opportunities">
            {d.ladder.map((l) => (
              <Reveal as="li" key={l.k} className={`step s${l.k}${'flagship' in l && l.flagship ? ' flag' : ''}`}>
                <div className="pic"><ExArt kind={l.art} label={`Conceptual illustration: ${l.t}`} /></div>
                <div className="tx">
                  <span className="k">{l.k}{'flagship' in l && l.flagship ? ' · Flagship' : ''}</span>
                  <h3>{l.t}</h3>
                  <p>{l.what}</p>
                  <p className="why"><b>Commercial purpose</b>{l.why}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <div className="ex-final">
            <p>A diversified portfolio is fundamental to this strategy, but only properties with confirmed inventory and suitable ownership arrangements should enter the programme.</p>
          </div>
          <p className="caption">Illustrative categories. They do not represent currently available Singha Estate inventory or prices.</p>
        </div>
      </section>

      {/* 03 */}
      <section className="sect bg-white" id="approach">
        <div className="wrap">
          <div className="ex-lead rev">
            <div>
              <span className="eyebrow">03 / Regional experience &amp; market intelligence</span>
              <h2 className="display h-xl mt-2">Firsthand experience. Country-specific execution. <em>Global reach.</em></h2>
              <div className="ex-prose">
                <p>My understanding of the Gulf comes from firsthand commercial experience, not digital research alone. I lived and worked in Dubai through the region’s real estate transformation, and managed external sales in Qatar, working with business owners and affluent customers.</p>
                <p>With my digital acquisition expertise, I can approach each GCC market on its own commercial terms.</p>
              </div>
            </div>
            <figure className="ex-portrait">
              <div className="portrait-frame">
                <Image src={media.partnerPortrait.src!} alt={media.partnerPortrait.alt} width={1000} height={1250} loading="lazy" sizes="(max-width: 900px) 70vw, 26vw" />
              </div>
              <figcaption><b>{profile.name}</b>{profile.brand}</figcaption>
            </figure>
          </div>

          <div className="ex-dubai">
            <Image src="/images/growth-strategy-hero.webp" alt="Illustrative Dubai skyline at dusk with a residential tower in the foreground" fill loading="lazy" sizes="100vw" />
            <p className="hero-credit">Illustrative visual.</p>
          </div>
          <ol className="ex-pillars">
            {d.pillars.map((p, i) => <li key={p.t}><b>{String(i + 1).padStart(2, '0')}</b><h3>{p.t}</h3><p>{p.d}</p></li>)}
          </ol>

          <div className="ex-subhead"><span className="eyebrow">Country-specific execution</span><h3 className="display h-lg mt-1">Six GCC markets. <em>Six commercial approaches.</em></h3></div>
          <div className="ex-markets">
            <figure>
              <ExGulfMap />
              <figcaption className="caption">Schematic market diagram: city positions plotted to scale, borders omitted. Initial execution priorities, not confirmed demand.</figcaption>
            </figure>
            <ol>
              {d.gulf.map((g, i) => <li key={g.c}><h4><b>{i + 1}</b>{g.c}</h4><p>{g.d}</p></li>)}
            </ol>
          </div>
          
          <div className="ex-subhead"><span className="eyebrow">Global Arabic market</span><h3 className="display h-lg mt-1">The opportunity extends <em>beyond the Gulf.</em></h3></div>
          <ul className="ex-clusters">
            {d.clusters.map((c) => <li key={c.t}><h4>{c.t}</h4><p>{c.p}</p></li>)}
          </ul>
          <p className="caption">Expansion should follow qualified demand, legal eligibility and validated performance.</p>
        </div>
      </section>

      {/* 04 */}
      <section className="sect bg-midnight on-dark" id="engines">
        <div className="wrap">
          <div className="ex-head one">
            <div>
              <span className="eyebrow">04 / Commercial execution</span>
              <h2 className="display h-xl mt-2">Three acquisition engines. <em>One commercial ecosystem.</em></h2>
            </div>
          </div>
          <div className="ex-engines">
            {d.engines.map((e, i) => (
              <Reveal as="article" key={e.k} delay={i as 0 | 1 | 2} className={`eng e${e.k}`}>
                <div className="pic">
                  {i === 0 && <Image src="/images/bangkok-executive-hero.webp" alt="Illustrative residential towers with a rooftop pool above a river at dusk" fill loading="lazy" sizes="(max-width: 960px) 92vw, 33vw" />}
                  {i === 1 && <Image src="/images/private-wealth-estate.webp" alt="AI-generated conceptual visual of a private luxury estate at dusk" fill loading="lazy" sizes="(max-width: 960px) 92vw, 33vw" />}
                  {i === 1 && <p className="hero-credit">AI-generated conceptual architectural visual. Not an actual SMYTH’S property.</p>}
                  {i === 2 && <Image src="/images/the-extro-investor-hero.webp" alt="Illustrative aerial view of a Bangkok business district at night" fill loading="lazy" sizes="(max-width: 960px) 92vw, 33vw" />}
                  <span className="tag">{e.tag}</span>
                </div>
                <div className="tx">
                  <span className="k">Engine {e.k}</span>
                  <h3>{e.t}</h3>
                  <p className="tgt"><b>Target</b>{e.target}</p>
                  {e.products && <p className="tgt"><b>Products</b>{e.products}</p>}
                  <span className="who">Execution</span>
                  <Ul items={e.exec} />
                  <p className="goal"><b>Commercial objective</b>{e.goal}</p>
                  <Journey steps={e.journey} />
                </div>
              </Reveal>
            ))}
          </div>
          <p className="authnote">{d.engineNote}</p>
          <div className="ex-found" aria-label="Shared commercial infrastructure">
            <span className="who">Shared commercial infrastructure</span>
            <ul>{d.foundation.map((f) => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 05 */}
      <section className="sect bg-porcelain" id="framework">
        <div className="wrap">
          <div className="ex-head">
            <div>
              <span className="eyebrow">05 / Operational framework</span>
              <h2 className="display h-xl mt-2">Commercial accountability requires <em>operational capacity.</em></h2>
            </div>
            <div className="ex-prose">
              <p>Results depend on combining my market development capabilities with Singha Estate’s portfolio, resources and sales infrastructure.</p>
                          </div>
          </div>
          <div className="ex-matrix">
            <div className="col a">
              <svg className="ex-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="3.4" /><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7" /></svg>
              <h3>What I Bring</h3>
              <Ul items={d.bring} />
            </div>
            <div className="col b">
              <svg className="ex-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2" /></svg>
              <h3>What Singha Estate Would Provide</h3>
              <Ul items={d.provide} />
            </div>
          </div>
          <div className="ex-resp">
            <p><b>Arabic Market Asia</b> would lead market development strategy, acquisition infrastructure, campaign execution and optimisation.</p>
            <p><b>Singha Estate</b> would retain property availability, pricing, ownership documentation, viewings, negotiations, contracts and closing.</p>
            <p>Activity must stay within an agreed, legally permitted mandate; performance is judged on shared objectives, not guaranteed transactions.</p>
          </div>

          <div className="ex-subhead"><span className="eyebrow">Execution sequence</span></div>
          <ol className="ex-stages">
            {d.stages.map((s) => <li key={s.k}><b>{s.k}</b><h3>{s.t}</h3><p>{s.d}</p></li>)}
          </ol>
          <div className="ex-metrics" aria-label="Commercial measurement">
            <span className="who">Commercial measurement</span>
            <ul>{d.metrics.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
        </div>
      </section>

      {/* 06 */}
      <section className="sect bg-midnight on-dark ex-close" id="alignment">
        <div className="wrap">
          <span className="eyebrow">06 / Your perspective</span>
          <h2 className="display h-hero mt-2">How do you envision <em>our collaboration?</em></h2>
          <p className="ex-closing-lede">To establish a commercially effective partnership, I would appreciate your perspective on five fundamental questions.</p>
          <ol className="ex-q">
            {d.questions.map((q) => (
              <Reveal as="li" key={q.k}>
                <span className="n">{q.k}</span>
                <div><h3>{q.t}</h3><p>{q.q}</p></div>
              </Reveal>
            ))}
          </ol>
          <div className="ex-end">
            <p>I believe our combined capabilities could create a valuable and sustainable commercial opportunity.</p>
            <p>Your perspective on these questions will help us define the most appropriate scope, structure and direction for our collaboration.</p>
            <p className="last">I look forward to hearing your thoughts.</p>
            <div className="sig"><b>{profile.name}</b><span>{profile.brand}</span><span>International Market Development &amp; Customer Acquisition</span></div>
          </div>
        </div>
      </section>
    </>
  );
}
