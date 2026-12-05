import type { Metadata, Viewport } from 'next';
import { display, sans, arabic } from '@/lib/fonts';
import '../globals.css';
import '../investor.css';

export const metadata: Metadata = {
  title: { default: 'THE EXTRO — تجربة المستثمر (نموذج توضيحي)', template: '%s — نموذج توضيحي' },
  description: 'Illustrative Arabic investor landing page prepared as part of a proposal for Singha Estate. Not an official Singha Estate website.',
  robots: { index: false, follow: false, noarchive: true, nosnippet: true, noimageindex: true },
};
export const viewport: Viewport = { themeColor: '#0b1a2f', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function ArabicLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${display.variable} ${sans.variable} ${arabic.variable}`}>
      <body className="ar-body">{children}</body>
    </html>
  );
}
