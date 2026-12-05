import { Architecture } from '@/components/art';
import { Reveal } from '@/components/Reveal';
import { Btn, TextLink } from '@/components/ui';
import { profile } from '@/data/profile';

export const metadata = { title: 'Partnership' };

export default function Partnership() {
  return (
    <>
      <header className="phead">
        <div className="art"><Architecture tone="blue" uid="ph" /></div>
        <div className="grain" aria-hidden="true" />
        <div className="wrap">
          <span className="eyebrow" style={{ color: '#93b4ff' }}>Partnership</span>
          <h1 className="display h-xl" style={{ maxWidth: '18ch' }}>One specialised growth partner. <em>A coordinated international acquisition approach.</em></h1>
        </div>
      </header>

      <section className="sect bg-porcelain">
        <div className="wrap split">
          <div>
            <Reveal><span className="eyebrow">Your growth partner</span><h2 className="display h-lg mt-2">{profile.name}</h2></Reveal>
            <Reveal delay={1}>
              <p className="lede mt-2">An independent international digital growth professional based in Thailand, specialising in customer acquisition, performance marketing, conversion optimisation, international market expansion and multilingual communication.</p>
              <p className="body mt-2">His {profile.brand} initiative connects Asian businesses with Arabic-speaking customers and international markets. Professional credentials, references and examples of work can be reviewed together at the introductory meeting.</p>
              <ul className="expert">{profile.expertise.map((e) => <li key={e}>{e}</li>)}</ul>
              <div className="btn-row mt-3">{profile.sites.map((s) => <a key={s.url} className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.label}<span className="arr" /></a>)}</div>
            </Reveal>
          </div>
          <Reveal delay={1}>
            <div className="portrait"><span className="mono">W</span><div><b>{profile.name}</b><span>{profile.role}</span></div></div>
            <div className="facts mt-2">{profile.facts.map((f) => <div key={f.l}><span className="num">{f.v}</span><span className="l">{f.l}</span></div>)}</div>
          </Reveal>
        </div>
      </section>

      <section className="sect bg-stone" id="native">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Native Arabic communication</span><h2 className="display h-xl mt-1">Beyond <em>translation.</em></h2></div>
            <p className="lede">The goal is to speak naturally and professionally to Arabic-speaking prospects. {profile.name} contributes personally to Arabic content development; automated translation is not the value proposition. Additional editorial review can be added if separately confirmed.</p></div>
          <ul className="fw">{profile.nativeArabic.map((n, i) => <li key={n}><i>{String(i + 1).padStart(2, '0')}</i>{n}</li>)}</ul>
        </div>
      </section>

      <section className="sect bg-midnight on-dark" id="scope">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Proposed service scope</span><h2 className="display h-lg mt-1">An end-to-end <em>growth service.</em></h2></div>
            <p className="lede">Direct prospect communication, negotiation and sales-related activities remain subject to contractual agreement, Singha Estate approval, applicable Thai law, appropriate work authorisation and any relevant professional or regulatory requirements. No authority to act as a property broker or sales representative is claimed.</p></div>
          <div className="scope4">{profile.scope.map((s) => <Reveal as="article" key={s.t}><h3>{s.t}</h3><ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul></Reveal>)}</div>
        </div>
      </section>

      <section className="sect bg-porcelain" id="models">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Commercial collaboration options</span><h2 className="display h-lg mt-1">Three possible <em>models.</em></h2></div>
            <p className="lede">The commercial relationship is not yet defined, and no fees, commission rates or sales are promised. The advertising media budget is always separate from professional service fees.</p></div>
          <div className="models">{profile.models.map((m) => <Reveal as="article" key={m.k}><span className="k">MODEL {m.k}</span><h3>{m.t}</h3><ul>{m.items.map((i) => <li key={i}>{i}</li>)}</ul></Reveal>)}</div>
          <div className="split mt-5" style={{ alignItems: 'start' }}>
            <div><h3 className="display h-md">A rate card, tailored to the work.</h3><p className="body mt-2">A current rate card was requested. Rather than publish generic prices, a tailored rate card can be aligned with the factors below once scope is discussed.</p><div className="mt-3"><Btn href="#discuss">Discuss Scope and Commercial Structure</Btn></div></div>
            <ul className="tools" style={{ flexDirection: 'column', gap: 0 }}>{profile.rateCardFactors.map((f) => <li key={f} style={{ padding: '12px 0 12px 14px', borderBottom: '1px solid var(--line)', width: '100%' }}>{f}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="sect bg-white" id="discuss">
        <div className="wrap">
          <div className="shead"><div><span className="eyebrow">Discovery meeting</span><h2 className="display h-lg mt-1">A collaboration <em>agenda.</em></h2></div>
            <p className="lede">A proposed next step is a focused discovery meeting to align commercial objectives, project selection, responsibilities and the most appropriate GCC acquisition model.</p></div>
          <ol className="agenda">{profile.agenda.map((a) => <li key={a}>{a}</li>)}</ol>
          <div className="btn-row mt-4"><Btn href="https://wadhah.digital/" external>Contact via wadhah.digital</Btn><TextLink href="/ar/investor-experience?view=management">Revisit the investor demo</TextLink></div>
        </div>
      </section>
    </>
  );
}
