/** Commercial storytelling, role, services and partnership content. Typed so it can be edited without touching layout. */

export const researchCredit = 'Project research — Wadhah Belhassen / Arabic Market Asia';
export const researchPlatforms = ['Ahrefs', 'Google Keyword Planner', 'Meta Ads Library', 'Google Ads Transparency Center', 'Official corporate sources'];

/* ---------- The Awareness Gap ---------- */
export const awarenessHypotheses = [
  'Be unfamiliar with Thailand as an international property destination',
  'Believe that foreigners cannot own residential property in Thailand',
  'Confuse condominium ownership with land ownership',
  'Be unfamiliar with the property buying process',
  'Be unaware of relevant long-term residence programmes',
  'Lack access to clear information in their preferred language',
  'Require professional guidance before considering a purchase',
];

export const awareness = [
  { k: '01', t: 'Unaware', stage: 'Awareness', buyer: 'Has not yet considered Thailand as a place to own a home.', move: 'Premium Bangkok storytelling in Arabic on Meta and YouTube reaches relevant audiences before they ever search.', channels: ['Meta Ads', 'YouTube', 'Arabic video'], where: 'Hero · Bangkok lifestyle', href: '/ar/investor-experience#top' },
  { k: '02', t: 'Discover', stage: 'Awareness', buyer: 'Sees Bangkok as a residential option — in their own language.', move: 'Arabic editorial content and organic search put property and lifestyle guides in front of curious readers.', channels: ['Arabic SEO', 'Editorial content', 'Lifestyle social'], where: 'Why Bangkok · Aspirations', href: '/ar/investor-experience#bangkok' },
  { k: '03', t: 'Understand', stage: 'Education', buyer: 'Learns that a qualified foreign buyer can own a condominium unit — and how that differs from land.', move: 'Ownership education and a structured FAQ answer the first objection clearly and precisely.', channels: ['Ownership guide', 'FAQ and GEO', 'Search ads'], where: 'Ownership · Land vs condominium', href: '/ar/investor-experience#ownership' },
  { k: '04', t: 'Trust', stage: 'Education', buyer: 'Finds clear, credible information in Arabic, backed by official references.', move: 'A step-by-step buying process, official sources and consistent native copy build confidence.', channels: ['Buying-process guide', 'Official references', 'Native copy'], where: 'Buying process · Residency', href: '/ar/investor-experience#process' },
  { k: '05', t: 'Consider', stage: 'Consideration', buyer: 'Compares the project, the lifestyle and their personal objectives.', move: 'Project pages, consented remarketing and residence information keep the conversation moving.', channels: ['Project landing page', 'Remarketing', 'Residence guide'], where: 'Project · Residency', href: '/ar/investor-experience#project' },
  { k: '06', t: 'Consult', stage: 'Conversion', buyer: 'Requests a private consultation in Arabic.', move: 'A short qualification step and appointment coordination connect the enquiry to the Singha Estate sales team.', channels: ['Consultation form', 'Qualification', 'Appointment coordination'], where: 'Private consultation', href: '/ar/investor-experience#consult' },
];

/* ---------- Demand capture + creation ---------- */
export const engines = {
  capture: {
    t: 'Demand Capture', tag: 'Meets existing intent',
    blurb: 'Reaches buyers who are already searching — in Arabic or English — and sends them to the page that answers their question.',
    channels: ['Google Search Ads', 'SEO', 'GEO', 'High-intent property searches', 'Ownership-related searches', 'Project-specific searches'],
    role: 'Converts existing search intent into well-matched, measurable destinations.',
    signal: 'Search queries, ownership and project searches, brand searches.',
    measure: 'Qualified consultation requests per search theme.',
  },
  create: {
    t: 'Demand Creation', tag: 'Develops new interest',
    blurb: 'Introduces Bangkok’s residential opportunity to relevant audiences who are not yet searching, and educates them step by step.',
    channels: ['Meta Ads', 'YouTube', 'Arabic video content', 'Premium real-estate storytelling', 'Investor education', 'Lifestyle communication', 'Approved audience development and remarketing'],
    role: 'Builds awareness, understanding and trust before the search begins.',
    signal: 'Engagement with video, education content and ownership guides.',
    measure: 'Engaged visits, guide interactions and consultation requests from new audiences.',
  },
};
export const engineChain = [
  { t: 'Arabic Investor Experience', d: 'Native landing page, ownership guide and buying-process clarity' },
  { t: 'Qualified Consultation', d: 'A private consultation preceded by a short qualification step' },
  { t: 'Commercial Opportunity', d: 'A sales-ready enquiry with context and intent' },
  { t: 'Sales Team Coordination', d: 'Hand-over to Singha Estate’s team, with a feedback loop to campaigns' },
];

/* ---------- Native Arabic: beyond translation ---------- */
export const beyondTranslation = [
  { k: 'Register', a: 'Word-for-word from English copy', b: 'Written in natural, professional Modern Standard Arabic for buyers' },
  { k: 'Questions', a: 'Answers the questions the English page asks', b: 'Answers the questions an Arabic-speaking buyer actually has first — ownership, process, trust' },
  { k: 'Search language', a: 'Keywords translated literally', b: 'Phrases built from how people search and ask in Arabic' },
  { k: 'Trust signals', a: 'Generic credibility claims', b: 'Official references, clear conditions and a respectful, unhurried tone' },
  { k: 'Conversion', a: 'A form and a button', b: 'A private consultation journey designed for the buyer’s language and channel' },
];

/* ---------- My role ---------- */
export const roleStages = [
  { k: '01', t: 'Market Intelligence', short: 'Research', line: 'Know where to invest attention before scaling media.', items: ['Research potential markets', 'Analyse search behaviour', 'Identify buyer motivations', 'Evaluate competitive positioning', 'Prioritise acquisition opportunities'], to: { l: 'See the research', href: '/en/research' } },
  { k: '02', t: 'Arabic Communication', short: 'Arabic', line: 'Speak to buyers in their own language, not a translation.', items: ['Develop native Arabic advertising messages', 'Create property-related content', 'Build educational communication', 'Adapt messaging to relevant customer segments'], to: { l: 'Native Arabic communication', href: '/en/strategy#native' } },
  { k: '03', t: 'Digital Infrastructure', short: 'Infrastructure', line: 'Give every click a destination built to convert.', items: ['Develop acquisition-focused landing pages', 'Create multilingual SEO architecture', 'Implement conversion optimisation', 'Design measurable customer journeys'], to: { l: 'Arabic SEO and GEO', href: '/en/strategy#seo' } },
  { k: '04', t: 'Customer Acquisition', short: 'Acquisition', line: 'Capture existing demand and create new demand.', items: ['Plan and manage approved Google Ads and Meta Ads campaigns', 'Develop creative testing strategies', 'Optimise media allocation', 'Evaluate acquisition performance'], to: { l: 'The dual-engine model', href: '/en/strategy#engines' } },
  { k: '05', t: 'Investor Qualification', short: 'Qualification', line: 'Separate curiosity from commercial intent.', items: ['Develop qualification frameworks', 'Support Arabic-speaking prospect communication where authorised', 'Help identify commercially relevant enquiries', 'Support consultation and appointment coordination'], to: { l: 'Conversion architecture', href: '/en/strategy#journey' }, note: 'Direct sales, negotiation, brokerage-related activity and prospect representation are subject to contractual agreement, applicable laws and appropriate authorisation.' },
  { k: '06', t: 'Commercial Coordination', short: 'Coordination', line: 'Keep marketing and sales working from the same picture.', items: ['Coordinate with the existing Singha Estate marketing and sales teams', 'Connect marketing activity with commercial feedback', 'Support CRM and lead-management workflows'], to: { l: 'Enquiry to opportunity', href: '/en/strategy#journey' } },
  { k: '07', t: 'Continuous Growth', short: 'Growth', line: 'Learn, optimise and find the next market.', items: ['Measure performance', 'Optimise acquisition costs', 'Improve conversion quality', 'Identify further market development opportunities'], to: { l: 'Measurement framework', href: '/en/strategy#measurement' } },
];

/* ---------- Collaboration ---------- */
export const singhaContributes = ['Residential portfolio', 'Available property inventory', 'Property specifications', 'Pricing and payment plans', 'Foreign ownership availability', 'Existing customer insights', 'Historical sales information', 'Sales team expertise', 'Commercial priorities', 'Brand guidelines'];
export const wadhahContributes = ['External market intelligence', 'GCC market research', 'Native Arabic communication', 'Digital acquisition strategy', 'Advertising management', 'SEO and GEO', 'Conversion experience', 'Lead qualification architecture', 'Tracking and optimisation'];

/* ---------- Discovery ---------- */
export const discovery = [
  { t: 'Portfolio and inventory', items: ['Priority residential projects', 'Available inventory', 'Foreign ownership availability', 'Property pricing and payment plans'] },
  { t: 'Customers and markets', items: ['Existing international customer segments', 'Customer countries of residence', 'Historical international sales', 'Buyer motivations', 'Customer objections'] },
  { t: 'Acquisition and sales', items: ['Existing customer acquisition channels', 'Lead qualification criteria', 'Sales process'] },
  { t: 'Commercial and infrastructure', items: ['Marketing budget', 'Commercial objectives', 'Existing CRM and tracking infrastructure', 'Expected collaboration responsibilities'] },
];

/* ---------- Services ---------- */
export const services = [
  { k: '01', t: 'Strategy & Market Intelligence', items: ['Market research', 'GCC opportunity assessment', 'Customer segmentation', 'Competitive intelligence', 'Acquisition planning'] },
  { k: '02', t: 'Digital Infrastructure & Communication', items: ['Arabic copywriting', 'Multilingual content strategy', 'Landing pages', 'SEO', 'GEO', 'CRO', 'Tracking architecture'] },
  { k: '03', t: 'Acquisition & Optimisation', items: ['Google Ads', 'Meta Ads', 'YouTube strategy', 'Creative development', 'Campaign management', 'Performance optimisation'] },
  { k: '04', t: 'Commercial Enablement', items: ['Lead qualification', 'CRM integration', 'Sales feedback', 'Reporting', 'Arabic communication where authorised', 'International expansion recommendations'] },
];
export const deliverables = {
  core: ['GCC market intelligence brief and priority-market view', 'Arabic messaging framework and creative concepts', 'Arabic landing-page and ownership-guide architecture', 'Tracking and measurement plan (GA4, GTM, conversion events)', 'Approved Google Ads and Meta Ads campaigns', 'Lead-qualification framework and hand-over process', 'Regular performance reporting', '90-day pilot review with recommendations'],
  optional: ['YouTube and video content strategy', 'SEO and GEO content programme beyond the pilot', 'CRM integration and marketing automation', 'Arabic-speaking prospect communication where authorised', 'Expansion planning for additional markets'],
};

/* ---------- Commercial framework ---------- */
export const commercialModels = [
  { k: 'A', t: 'Strategic Consulting', items: ['Market and acquisition strategy', 'Advisory sessions and workshops', 'Roadmap and recommendations', 'Fee aligned to advisory scope'] },
  { k: 'B', t: 'Project-Based Implementation', items: ['Defined scope and deliverables', 'Arabic landing page, content and tracking set-up', 'Campaign preparation and launch', 'Fee structure agreed per project'] },
  { k: 'C', t: 'Ongoing Growth Management', items: ['Campaign management and optimisation', 'Reporting and measurement', 'Continuous content and conversion improvement', 'Monthly management fee, as agreed'] },
  { k: 'D', t: 'Hybrid Commercial Partnership', items: ['Strategy and management foundation', 'Agreed performance measurement', 'Potential performance incentives, where appropriate and legally authorised', 'Structured around shared commercial goals'] },
];
export const costComponents = [
  { t: 'Professional setup fees', d: 'One-time work to establish strategy, Arabic assets, tracking and campaigns.' },
  { t: 'Monthly management fees', d: 'Ongoing campaign management, optimisation and reporting.' },
  { t: 'Advertising media budget', d: 'Spent on Google, Meta and other platforms — always separate from professional fees.' },
  { t: 'Optional project development costs', d: 'Additional creative, video, development or content projects.' },
  { t: 'Potential performance incentives', d: 'Where appropriate, legally authorised and agreed in writing.' },
];
/**
 * Rate card. Intentionally null: no prices have been approved.
 * To publish it later, replace null with rows, e.g. [{ item: 'Strategic Consulting', unit: 'per engagement', fee: '…' }].
 */
export type RateRow = { item: string; unit: string; fee: string };
export const rateCard: RateRow[] | null = null;
export const rateCardFactors = ['Selected scope', 'Property portfolio and priorities', 'Market coverage', 'Content and creative requirements', 'Media budget', 'Commercial responsibilities', 'Reporting requirements'];

/* ---------- Documents ---------- */
export type Doc = { title: string; purpose: string; href?: string };
/**
 * Supporting documents. A document is shown as downloadable only when `href` is set.
 * To attach one later: place the PDF in /public/documents and set e.g. href: '/documents/research-evidence-report.pdf'.
 */
export const documents: Doc[] = [
  { title: 'Research Evidence Report', purpose: 'The original platform screenshots behind the research figures.' },
  { title: 'Professional Credentials', purpose: 'Background, experience and areas of expertise.' },
  { title: 'Service Overview and Rate Card', purpose: 'Services, collaboration models and commercial structure.' },
  { title: 'Discovery Meeting Agenda', purpose: 'A focused agenda for the introductory discussion.' },
];

/* ---------- Private business consultation ---------- */
export const consultPurposes = ['Discuss commercial objectives', 'Understand priority properties', 'Align responsibilities', 'Explore potential collaboration models', 'Review service scope', 'Discuss the acquisition pilot', 'Agree on appropriate next steps'];

/* ---------- Partnership Centre (floating panel) ---------- */
export const partnershipCentre: { k: string; t: string; d: string; href: string }[] = [
  { k: '01', t: 'Professional Credentials', d: 'Experience and expertise', href: '/en/partnership#credentials' },
  { k: '02', t: 'My Role & Responsibilities', d: 'Seven stages of the journey', href: '/en/role#role' },
  { k: '03', t: 'Service Overview', d: 'Four service areas', href: '/en/role#services' },
  { k: '04', t: 'Proposed Deliverables', d: 'Core and optional', href: '/en/role#deliverables' },
  { k: '05', t: 'Commercial Framework & Rate Card', d: 'Collaboration models', href: '/en/partnership#commercial' },
  { k: '06', t: 'Research Evidence', d: 'Sources and documents', href: '/en/partnership#evidence' },
  { k: '07', t: 'Discovery & Onboarding', d: 'Understanding your business', href: '/en/partnership#discovery' },
  { k: '08', t: 'Private Business Consultation', d: 'An introductory discussion', href: '/en/partnership#discuss' },
  { k: '09', t: 'Professional Websites & Contact', d: 'wadhah.digital · arabicmarket.asia', href: '/en/partnership#contact' },
];
