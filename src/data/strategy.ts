export const pillars = [
  { n: '01', id: 'intelligence', t: 'Market Intelligence', d: 'Validate which GCC markets, properties and messages deserve investment before scaling media.', how: ['Keyword and demand research', 'Competitive benchmarking', 'Audience hypotheses and validation', 'Property and inventory fit'], href: '/en/research' },
  { n: '02', id: 'creation', t: 'Demand Creation', d: 'Introduce Bangkok’s premium residential opportunity to audiences who are not yet searching for it.', how: ['Meta and YouTube storytelling', 'Arabic editorial content', 'Progressive awareness-to-consultation sequence', 'Approved remarketing'], href: '#creation' },
  { n: '03', id: 'capture', t: 'Demand Capture', d: 'Meet high-intent searches with message-matched Arabic and English destinations.', how: ['Google Search Ads', 'Organic SEO and GEO', 'Brand and project search', 'Ownership and residency content'], href: '#capture' },
  { n: '04', id: 'experience', t: 'Investor Experience', d: 'A native Arabic journey from property discovery to ownership education and consultation.', how: ['Arabic landing architecture', 'Ownership and process education', 'Mobile-first conversion design'], href: '/ar/investor-experience' },
  { n: '05', id: 'qualification', t: 'Commercial Qualification', d: 'Separate curiosity from commercial intent before it reaches the sales team.', how: ['Qualification framework', 'Appointment coordination', 'Sales-team feedback loop'], href: '#journey' },
  { n: '06', id: 'measurement', t: 'Performance Measurement', d: 'Measure what matters commercially, not only what is cheap to count.', how: ['GA4, GTM and conversion tracking', 'CRM feedback and offline attribution', 'Qualified-lead and appointment KPIs'], href: '#measurement' },
];

export const markets = ['Saudi Arabia', 'United Arab Emirates', 'Kuwait', 'Qatar', 'Bahrain', 'Oman'];
export const motivations = ['Premium urban lifestyle', 'International asset diversification', 'Personal or family accommodation', 'Long-term connections with Thailand', 'International property ownership', 'Bangkok’s connectivity', 'Residence considerations'];

export const personas = [
  { k: 'A', t: 'The International Lifestyle Buyer', motivation: 'A refined urban base in Bangkok for personal and family time.', info: 'Neighbourhood, design, services, how ownership works.', objection: 'Distance, trust and unfamiliar procedures.', message: 'Own your address in the heart of Bangkok.', next: 'Explore the project, then a private consultation.' },
  { k: 'B', t: 'The Portfolio Diversification Buyer', motivation: 'International exposure through a considered residential asset.', info: 'Ownership framework, buying process, due-diligence steps.', objection: 'Legal clarity, liquidity, and over-promised returns.', message: 'Clear ownership information before any decision.', next: 'Ownership guide, then a qualified consultation.' },
  { k: 'C', t: 'The Thailand-Connected Buyer', motivation: 'A long-standing relationship with Thailand through travel, family or business.', info: 'Longer-stay considerations, local process, post-purchase support.', objection: 'Residence expectations and ongoing responsibilities.', message: 'Residence information, honestly framed.', next: 'Residence guide, then a consultation.' },
];

export const captureMap = [
  { from: 'High-intent property search', to: 'Property landing page' },
  { from: 'Ownership-related search', to: 'Ownership education guide' },
  { from: 'Residency-related search', to: 'Residence information guide' },
  { from: 'Investment exploration', to: 'Property discovery and consultation' },
];

export const sequence = [
  { t: 'Awareness', d: 'Discover Bangkok’s premium residential opportunities.' },
  { t: 'Consideration', d: 'Understand the property and its location.' },
  { t: 'Education', d: 'Understand ownership and buying procedures.' },
  { t: 'Conversion', d: 'Request a private consultation.' },
];

export const seoClusters = [
  { t: 'Arabic Property Discovery', intent: 'Browsing and comparing residences', format: 'Property pages and curated collections', conv: 'Project exploration' },
  { t: 'Bangkok Neighbourhood and Lifestyle', intent: 'Understanding where to live', format: 'Area guides', conv: 'Property discovery' },
  { t: 'Foreign Condominium Ownership', intent: 'Can I own, and how?', format: 'Explainers and FAQ', conv: 'Ownership guide to consultation' },
  { t: 'Buying Property in Thailand', intent: 'Process and sequence', format: 'Step-by-step guides', conv: 'Consultation request' },
  { t: 'Long-Term Residence Information', intent: 'Residence options', format: 'Educational overview, official sources', conv: 'Consultation request' },
  { t: 'Property Purchase FAQs', intent: 'Specific, factual questions', format: 'Structured FAQ', conv: 'Trust and consultation' },
  { t: 'Project-Specific Residential Content', intent: 'Evaluating a named project', format: 'Project landing pages', conv: 'Qualified enquiry' },
];

export const articles = [
  { ar: 'دليل شراء العقارات في تايلاند للأجانب', en: 'Guide to buying property in Thailand for foreigners' },
  { ar: 'هل يمكن للأجانب تملك شقة في بانكوك؟', en: 'Can foreigners own an apartment in Bangkok?' },
  { ar: 'خطوات شراء شقة في تايلاند', en: 'Steps to buy an apartment in Thailand' },
  { ar: 'ما الذي يجب معرفته قبل شراء عقار في بانكوك؟', en: 'What to know before buying property in Bangkok' },
  { ar: 'دليل الإقامة طويلة الأمد في تايلاند', en: 'Guide to long-term residence in Thailand' },
  { ar: 'كيف تختار موقعاً مناسباً للسكن في بانكوك؟', en: 'How to choose a suitable area to live in Bangkok' },
];

export const geo = ['Clear factual answers', 'Credible sources', 'Descriptive headings', 'Structured entities', 'Consistent multilingual terminology', 'High-quality original content', 'Strong topical architecture', 'Accessible HTML', 'Accurate author and organisation information'];

export const journey = [
  { t: 'Discovery', d: 'Advertisement or organic result' },
  { t: 'Arabic landing page', d: 'Relevant, message-matched' },
  { t: 'Property & lifestyle', d: 'Exploration' },
  { t: 'Ownership education', d: 'Framework and quota' },
  { t: 'Process clarity', d: 'Buying steps' },
  { t: 'Consultation request', d: 'Private, in Arabic' },
  { t: 'Qualification', d: 'Intent and fit' },
  { t: 'Sales coordination', d: 'Developer team' },
  { t: 'Follow-up', d: 'Commercial' },
];

export const qualificationFields = ['Preferred property type', 'Purchase objective', 'Approximate budget range', 'Desired timeline', 'Current country of residence', 'Preferred communication language', 'Preferred consultation channel'];

export const measurementTools = ['Google Tag Manager', 'Google Analytics 4', 'Google Ads conversion tracking', 'Meta Pixel and Conversions API', 'Google Search Console', 'Microsoft Clarity', 'CRM integration', 'Offline conversion attribution'];
export const measurementStages = ['Landing-page visit', 'Engaged visit', 'Property detail interaction', 'Ownership guide interaction', 'Consultation CTA interaction', 'Form start', 'Consultation request', 'Qualified lead', 'Appointment scheduled', 'Appointment completed', 'Sales-qualified opportunity', 'Property reservation', 'Completed transaction'];
export const kpis = ['Traffic quality', 'Landing-page conversion rate', 'Cost per lead', 'Qualified lead rate', 'Cost per qualified lead', 'Appointment rate', 'Cost per appointment', 'Sales opportunity rate', 'Attributed revenue'];

export const pilot = [
  { n: '01', days: 'Days 1–30', t: 'Foundation and Validation', singha: ['Confirm the priority project and inventory', 'Share brand guidelines and approved assets', 'Confirm foreign ownership availability', 'Nominate marketing and sales contacts'], me: ['Market intelligence brief', 'Arabic messaging framework', 'Landing-page and ownership-guide architecture', 'Tracking and qualification design'], out: 'Pilot blueprint agreed', items: ['Align business objectives', 'Select a suitable residential project', 'Confirm inventory and foreign ownership considerations', 'Review available marketing assets', 'Validate target markets', 'Develop Arabic messaging', 'Create acquisition infrastructure', 'Define measurement and qualification'] },
  { n: '02', days: 'Days 31–60', t: 'Acquisition and Learning', singha: ['Approve campaigns and creative', 'Give sales feedback on enquiries', 'Support consultation scheduling'], me: ['Launch approved Google Ads and Meta Ads', 'Test Arabic creative concepts', 'Monitor engagement and search behaviour', 'Report learnings regularly'], out: 'First qualified consultations and learnings', items: ['Launch approved acquisition campaigns', 'Test Arabic creative concepts', 'Monitor search behaviour', 'Evaluate landing-page engagement', 'Generate consultation opportunities', 'Collect qualification feedback', 'Identify promising audience and message combinations'] },
  { n: '03', days: 'Days 61–90', t: 'Optimisation and Strategic Evaluation', singha: ['Review lead quality with the sales team', 'Share commercial feedback', 'Decide on next steps'], me: ['Optimise media allocation and conversion', 'Analyse qualified-lead quality', 'Evaluate the commercial pipeline', 'Recommend expansion, adjustment or discontinuation'], out: 'Pilot review and recommendation', items: ['Improve conversion experience', 'Optimise media allocation', 'Analyse qualified-lead quality', 'Review sales-team feedback', 'Evaluate commercial pipeline development', 'Recommend expansion, adjustment or discontinuation'] },
];

export const expansion = ['Chinese-speaking audiences', 'Russian-speaking audiences', 'French-speaking audiences', 'Singapore', 'Malaysia', 'Other international residential buyers'];
export const framework = ['Market-specific research', 'Native-language communication', 'Dedicated acquisition campaigns', 'Culturally appropriate content', 'Conversion architecture', 'Commercial qualification', 'Performance measurement'];

export const scenarioDefaults = {
  base: { budget: 100000, cpc: 40, cvr: 2, qlr: 30, apr: 50, close: 5, value: 10000000 },
};
