import type { Metadata, Viewport } from 'next';
import { display, sans, arabic } from '@/lib/fonts';
import '../globals.css';
import { Nav } from '@/components/Nav';
import { Footer } from '@/components/Footer';
import { FloatNav } from '@/components/FloatNav';
import { FloatPartner } from '@/components/FloatPartner';
import { ExecutiveSummary } from '@/components/ExecutiveSummary';

export const metadata: Metadata = {
  title: { default: 'Unlocking the GCC Opportunity — Singha Estate', template: '%s — Singha Estate GCC Growth Initiative' },
  description: 'A strategic market expansion proposal prepared for Singha Estate. Private proposal — not an official Singha Estate website.',
  robots: { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
};
export const viewport: Viewport = { themeColor: '#0b1a2f', viewportFit: 'cover' };

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${arabic.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <FloatPartner />
        <FloatNav />
        <ExecutiveSummary />
      </body>
    </html>
  );
}
