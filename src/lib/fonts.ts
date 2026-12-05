import { Cormorant_Garamond, Manrope, IBM_Plex_Sans_Arabic } from 'next/font/google';

export const display = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--f-display',
  display: 'swap',
});
export const sans = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--f-sans',
  display: 'swap',
});
export const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--f-arabic',
  display: 'swap',
});
