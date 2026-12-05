export const metaIntel = {
  source: 'Meta Ads Library',
  date: '4 December 2026',
  search: 'Singha Estate',
  geography: 'Thailand',
  status: 'Active',
  results: 110,
  observed: [
    'Predominantly Thai-language messaging in the reviewed sample',
    'Thai spoken content in reviewed video creatives',
    'At least one English-language THE EXTRO example',
    'No Arabic-language advertisement observed in the reviewed sample',
  ],
  notAlso: ['unique campaigns', 'unique creatives', 'ad sets', 'successful advertisements'],
};

export const googleIntel = {
  source: 'Google Ads Transparency Center',
  period: 'December 2026',
  creatives: 64,
};

export type Concept = {
  id: string;
  n: string;
  name: string;
  headline: string;
  body: string;
  cta: string;
  english: string;
  motivation: string;
  stage: string;
  objective: string;
  purpose: string;
};

export const concepts: Concept[] = [
  {
    id: 'lifestyle', n: '01', name: 'Luxury Lifestyle',
    headline: 'امتلك عنوانك في قلب بانكوك',
    body: 'اكتشف أسلوب حياة يجمع بين الرقي، والخصوصية، والاتصال بأحد أبرز المراكز الحضرية في آسيا.',
    cta: 'استكشف المشروع',
    english: 'Own your address in the heart of Bangkok.',
    motivation: 'Premium urban lifestyle and international property consideration',
    stage: 'Awareness',
    objective: 'Drive exploration of the property and the Arabic landing page',
    purpose: 'Build awareness through premium lifestyle positioning.',
  },
  {
    id: 'education', n: '02', name: 'Ownership Education',
    headline: 'هل يمكن للأجنبي تملك شقة في تايلاند باسمه؟',
    body: 'تعرّف على الإطار القانوني لتملك الوحدات السكنية في تايلاند، واكتشف الخطوات الأساسية قبل اتخاذ قرار الشراء.',
    cta: 'تعرّف على خيارات التملك',
    english: 'Can an international buyer own a condominium in Thailand in their own name?',
    motivation: 'Reducing uncertainty before a purchase decision',
    stage: 'Education',
    objective: 'Move informed prospects to the ownership guide',
    purpose: 'Reduce uncertainty and attract prospects seeking information.',
  },
  {
    id: 'consultation', n: '03', name: 'Private Consultation',
    headline: 'رحلتك نحو التملك العقاري في بانكوك تبدأ باستشارة خاصة',
    body: 'تعرّف على الخيارات العقارية المناسبة لاحتياجاتك، وناقش استفساراتك باللغة العربية قبل اتخاذ خطوتك التالية.',
    cta: 'احجز استشارة خاصة',
    english: 'Your journey towards property ownership in Bangkok begins with a private consultation.',
    motivation: 'Personal guidance in the buyer’s own language',
    stage: 'Conversion',
    objective: 'Encourage qualified consultation requests',
    purpose: 'Encourage qualified conversations.',
  },
];

export const searchAd = {
  label: 'Illustrative Arabic Google Search Ad',
  display: 'residential.singhaestate.co.th/ar',
  headlines: ['عقارات فاخرة في بانكوك', 'تملك شقتك في تايلاند', 'استشارة عقارية باللغة العربية', 'اكتشف فرص التملك في بانكوك'],
  headlinesEn: ['Luxury real estate in Bangkok', 'Own your apartment in Thailand', 'Real estate consultation in Arabic', 'Discover ownership opportunities in Bangkok'],
  description:
    'تعرّف على خيارات التملك العقاري في بانكوك، واستكشف المشاريع السكنية المناسبة لاحتياجاتك. احصل على معلومات واضحة واستشارة خاصة باللغة العربية.',
};

export const techObservations = {
  observed: ['Vue.js 3.2.47 (global production build)', 'Axios 1.7.7', 'Utility-class styling resembling Tailwind CSS conventions'],
  proposals: [
    'Crawlable content and search-friendly HTML',
    'Clear metadata and structured internal links',
    'Native RTL layout and mobile conversion optimisation',
    'Relevant property content in Arabic',
    'Accurate hreflang where appropriate',
    'Fast loading and accessible information architecture',
    'Measurable conversion actions',
  ],
  urls: [
    'residential.singhaestate.co.th/ar/',
    'residential.singhaestate.co.th/ar/properties/',
    'residential.singhaestate.co.th/ar/guides/',
    'residential.singhaestate.co.th/ar/contact/',
  ],
};

export const competitors = ['Sansiri', 'SC Asset', 'Raimon Land', 'MQDC', 'AP Thailand', 'Ananda Development', 'AssetWise', 'SCOPE', 'Banyan Group'];
export const benchmarkDimensions = [
  { t: 'Luxury positioning', q: 'How is premium positioning expressed in imagery, language and product storytelling?' },
  { t: 'International audience communication', q: 'Which languages are served, and how natively?' },
  { t: 'Property presentation', q: 'How clearly are residences, layouts and lifestyle presented?' },
  { t: 'Location storytelling', q: 'Does the neighbourhood become part of the offer?' },
  { t: 'Foreign ownership education', q: 'Is the buying framework explained to non-resident buyers?' },
  { t: 'Mobile conversion experience', q: 'How frictionless is the path to an enquiry on a phone?' },
  { t: 'Lead qualification', q: 'Are enquiries qualified before they reach sales?' },
  { t: 'Multilingual architecture', q: 'Is language handled as structure, or as an afterthought?' },
];
