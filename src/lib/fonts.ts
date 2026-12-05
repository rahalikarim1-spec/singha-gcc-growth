import { Inter_Tight, Inter, IBM_Plex_Sans_Arabic } from 'next/font/google';

/** Headings and key numbers. */
export const display = Inter_Tight({ subsets: ['latin'], variable: '--f-display', display: 'swap' });
/** Body copy. */
export const sans = Inter({ subsets: ['latin'], variable: '--f-sans', display: 'swap' });
export const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--f-arabic',
  display: 'swap',
});
