export type Lang = 'English' | 'Arabic';
export type Scope = 'Worldwide' | 'GCC sample';
export type Intent = 'Discovery' | 'Purchase' | 'Education' | 'Investment' | 'Research';
export type Cluster = 'Property discovery' | 'Ownership & legal education' | 'Investment & lifestyle consideration';

export type KeywordRecord = {
  id: string;
  keyword: string;
  meaning?: string;
  language: Lang;
  scope: Scope;
  category: string;
  intent: Intent;
  cluster: Cluster;
  min: number;
  max: number;
  bid?: [number, number];
  competition?: string;
  yoy?: string;
  note?: string;
};

const r = (x: KeywordRecord) => x;

export const keywordRecords: KeywordRecord[] = [
  r({ id: 'e1', keyword: 'Thailand houses for sale', language: 'English', scope: 'Worldwide', category: 'Residential property discovery', intent: 'Discovery', cluster: 'Property discovery', min: 10000, max: 100000, note: 'Overlaps with “Thailand homes for sale”; ranges are not additive.' }),
  r({ id: 'e2', keyword: 'Thailand homes for sale', language: 'English', scope: 'Worldwide', category: 'Residential property discovery', intent: 'Discovery', cluster: 'Property discovery', min: 10000, max: 100000, note: 'Overlaps with “Thailand houses for sale”; ranges are not additive.' }),
  r({ id: 'e3', keyword: 'Buy property in Thailand', language: 'English', scope: 'Worldwide', category: 'Property acquisition', intent: 'Purchase', cluster: 'Property discovery', min: 1000, max: 10000, bid: [0.21, 1.67] }),
  r({ id: 'e4', keyword: 'Bangkok condos for sale', language: 'English', scope: 'Worldwide', category: 'Condominium purchase', intent: 'Purchase', cluster: 'Property discovery', min: 1000, max: 10000, bid: [0.06, 0.67] }),
  r({ id: 'e5', keyword: 'Bangkok property for sale', language: 'English', scope: 'Worldwide', category: 'Residential property purchase', intent: 'Purchase', cluster: 'Property discovery', min: 1000, max: 10000, bid: [0.07, 0.72] }),
  r({ id: 'e6', keyword: 'Luxury villas Thailand', language: 'English', scope: 'Worldwide', category: 'Luxury real estate discovery', intent: 'Discovery', cluster: 'Investment & lifestyle consideration', min: 1000, max: 10000, bid: [0.35, 1.89] }),
  r({ id: 'e7', keyword: 'Luxury condos for sale Bangkok', language: 'English', scope: 'Worldwide', category: 'Luxury condominium purchase', intent: 'Purchase', cluster: 'Property discovery', min: 100, max: 1000, bid: [0.25, 0.86] }),
  r({ id: 'e8', keyword: 'Can foreigners buy property in Thailand', language: 'English', scope: 'Worldwide', category: 'Foreign ownership education', intent: 'Education', cluster: 'Ownership & legal education', min: 1000, max: 10000, bid: [0.05, 1.77] }),
  r({ id: 'e9', keyword: 'Thailand property investment', language: 'English', scope: 'Worldwide', category: 'Property investment', intent: 'Investment', cluster: 'Investment & lifestyle consideration', min: 100, max: 1000, bid: [0.72, 4.45] }),
  r({ id: 'e10', keyword: 'International property investment', language: 'English', scope: 'Worldwide', category: 'International investment exploration', intent: 'Investment', cluster: 'Investment & lifestyle consideration', min: 100, max: 1000, bid: [2.01, 9.27] }),

  r({ id: 'a1', keyword: 'شراء عقار في تايلاند', meaning: 'Buying property in Thailand', language: 'Arabic', scope: 'Worldwide', category: 'Property acquisition', intent: 'Purchase', cluster: 'Property discovery', min: 10, max: 100, bid: [0.33, 2.53] }),
  r({ id: 'a2', keyword: 'شقق للبيع في تايلاند', meaning: 'Apartments for sale in Thailand', language: 'Arabic', scope: 'Worldwide', category: 'Residential property discovery', intent: 'Purchase', cluster: 'Property discovery', min: 10, max: 100, bid: [0.12, 2.41] }),
  r({ id: 'a3', keyword: 'شقق للبيع في بانكوك', meaning: 'Apartments for sale in Bangkok', language: 'Arabic', scope: 'Worldwide', category: 'Residential property discovery', intent: 'Purchase', cluster: 'Property discovery', min: 10, max: 100, bid: [0.08, 0.81] }),

  r({ id: 'g1', keyword: 'Buy property Dubai', language: 'English', scope: 'GCC sample', category: 'Regional property purchase', intent: 'Purchase', cluster: 'Investment & lifestyle consideration', min: 1000, max: 10000, bid: [2.88, 12.56], note: 'Evidence of property search activity in the sample, potentially domestic or regional. Not demand for Thai property.' }),
  r({ id: 'g2', keyword: 'International real estate', language: 'English', scope: 'GCC sample', category: 'International property consideration', intent: 'Investment', cluster: 'Investment & lifestyle consideration', min: 100, max: 1000, bid: [2.11, 6.38], yoy: '+900%', note: 'Reported growth may reflect a low comparison base; a directional signal only.' }),
  r({ id: 'g3', keyword: 'Buy property overseas', language: 'English', scope: 'GCC sample', category: 'Overseas property consideration', intent: 'Investment', cluster: 'Investment & lifestyle consideration', min: 10, max: 100, bid: [2.35, 20.34] }),
  r({ id: 'g4', keyword: 'Bali property investment', language: 'English', scope: 'GCC sample', category: 'Alternative international destination', intent: 'Investment', cluster: 'Investment & lifestyle consideration', min: 10, max: 100, bid: [1.11, 4.15], competition: 'High' }),
  r({ id: 'g5', keyword: 'Buy property Bali', language: 'English', scope: 'GCC sample', category: 'Alternative international destination', intent: 'Purchase', cluster: 'Investment & lifestyle consideration', min: 10, max: 100, bid: [0.53, 2.43], competition: 'High' }),
  r({ id: 'g6', keyword: 'Bangkok condo prices', language: 'English', scope: 'GCC sample', category: 'Thai residential price research', intent: 'Research', cluster: 'Property discovery', min: 10, max: 100, bid: [0.04, 0.25], competition: 'Medium' }),
  r({ id: 'g7', keyword: 'Thailand condo prices', language: 'English', scope: 'GCC sample', category: 'Thai residential price research', intent: 'Research', cluster: 'Property discovery', min: 10, max: 100, note: 'Observed keyword theme; bid values not supplied.' }),
  r({ id: 'g8', keyword: 'Thailand real estate prices', language: 'English', scope: 'GCC sample', category: 'Thai residential price research', intent: 'Research', cluster: 'Property discovery', min: 10, max: 100, note: 'Observed keyword theme; bid values not supplied.' }),
  r({ id: 'g9', keyword: 'Thailand villa prices', language: 'English', scope: 'GCC sample', category: 'Thai residential price research', intent: 'Research', cluster: 'Property discovery', min: 10, max: 100, note: 'Observed keyword theme; bid values not supplied.' }),
];

/** Proposed Arabic content themes. No search volumes are assigned. */
export const arabicThemes: { ar: string; en: string }[] = [
  { ar: 'الاستثمار العقاري في تايلاند', en: 'Real estate investment in Thailand' },
  { ar: 'شراء شقة في بانكوك', en: 'Buying an apartment in Bangkok' },
  { ar: 'تملك الأجانب للعقارات في تايلاند', en: 'Foreign ownership of property in Thailand' },
  { ar: 'شقق فاخرة للبيع في بانكوك', en: 'Luxury apartments for sale in Bangkok' },
  { ar: 'الإقامة طويلة الأمد في تايلاند', en: 'Long-term residence in Thailand' },
  { ar: 'قوانين شراء العقار في تايلاند', en: 'Property purchase regulations in Thailand' },
  { ar: 'أفضل المناطق للسكن في بانكوك', en: 'Best areas to live in Bangkok' },
  { ar: 'شراء عقار في بانكوك للأجانب', en: 'Buying property in Bangkok as a foreigner' },
];

export const fmtRange = (min: number, max: number) => {
  const f = (n: number) => (n >= 1000 ? `${n / 1000}K` : `${n}`);
  return `${f(min)}–${f(max)}`;
};
export const fmtBid = (b?: [number, number]) => (b ? `€${b[0].toFixed(2)}–€${b[1].toFixed(2)}` : '—');
