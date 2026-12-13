import Link from 'next/link';
import { profile } from '@/data/profile';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="cols">
          <div>
            <div className="brand"><b>Singha Estate — GCC Growth Initiative</b><span style={{ color: '#aab2ba' }}>A proposal by {profile.name}</span></div>
            <p style={{ marginTop: 18, maxWidth: '42ch' }}>Connecting Thailand’s premium real estate with affluent GCC audiences through native Arabic communication, market intelligence and intelligent digital acquisition.</p>
          </div>
          <div><h4>Proposal</h4><ul><li><Link href="/en">Overview</Link></li><li><Link href="/en/research">Market Intelligence</Link></li><li><Link href="/en/strategy">Growth Strategy</Link></li><li><Link href="/en/role">My Role &amp; Deliverables</Link></li><li><Link href="/en/execution-strategy">Commercial Strategy</Link></li><li><Link href="/en/partnership">Partnership</Link></li></ul></div>
          <div><h4>Investor demo</h4><ul><li><Link href="/ar/investor-experience">Investor View</Link></li><li><Link href="/ar/investor-experience?view=management">Management View</Link></li></ul></div>
          <div><h4>{profile.brand}</h4><ul>{profile.sites.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label}</a></li>)}</ul></div>
        </div>
        <p className="fine">Private proposal prepared for Singha Estate by {profile.name}, {profile.role}, {profile.brand}. This is not an official Singha Estate website and does not imply an existing partnership, appointment or agreement. Research figures are third-party platform estimates and public-library observations, compiled and presented by project research — Wadhah Belhassen / Arabic Market Asia; scenarios are illustrative. Illustrative imagery is original artwork and does not depict any real building.</p>
      </div>
    </footer>
  );
}
