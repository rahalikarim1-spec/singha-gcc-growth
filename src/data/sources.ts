export type Source = { label: string; url: string };

/** Official platforms and reference links used across the proposal. */
export const platformLinks: Source[] = [
  { label: 'Ahrefs', url: 'https://ahrefs.com/' },
  { label: 'Semrush', url: 'https://www.semrush.com/' },
  { label: 'Google Ads', url: 'https://ads.google.com/' },
  { label: 'Meta Ads Library', url: 'https://www.facebook.com/ads/library/' },
  { label: 'Google Ads Transparency Center', url: 'https://adstransparency.google.com/' },
  { label: 'Singha Estate', url: 'https://www.singhaestate.co.th/' },
  { label: 'Singha Estate Residential', url: 'https://residential.singhaestate.co.th/en/' },
  { label: 'Singha Estate Investor Relations', url: 'https://investor.singhaestate.co.th/en/' },
  { label: 'Thailand BOI — Long-Term Resident visa', url: 'https://ltr.boi.go.th/' },
  { label: 'Thailand Department of Lands', url: 'https://www.dol.go.th/' },
];

/** Compact captions used under charts and figures. */
export const captions = {
  ahrefs: 'Source: Ahrefs domain overview, October 2026 — root-domain estimates (singhaestate.co.th).',
  keywordsWorldwide: 'Source: Google Keyword Planner, 1 December 2026 — worldwide search ranges, EUR.',
  keywordsGcc: 'Source: Google Keyword Planner, 1 December 2026 — selected five-location sample (Bahrain plus four further locations).',
  meta: 'Source: Meta Ads Library, 4 December 2026 — search “Singha Estate”, Thailand, active; result count only.',
  google: 'Source: Google Ads Transparency Center — Project research — Wadhah Belhassen / Arabic Market Asia, December 2026.',
  tech: 'Source: Browser developer-tools inspection of loaded frontend resources on the residential website.',
};
