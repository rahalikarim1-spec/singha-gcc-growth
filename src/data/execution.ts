/**
 * Commercial Partnership Strategy — content for /en/execution-strategy (English only).
 * A personal commercial response to Singha Estate's interest in the SMYTH'S developments.
 * No budgets, fees, commissions, conversion rates, forecasts or guaranteed outcomes appear here.
 * Fact status is tracked in docs/internal/EXECUTION-EVIDENCE-REGISTER.md (git-ignored).
 */

export const exSections = [
  { id: 'perspective', k: '01', t: 'My response to SMYTH’S' },
  { id: 'portfolio', k: '02', t: 'Portfolio diversification' },
  { id: 'approach', k: '03', t: 'My commercial approach' },
  { id: 'engines', k: '04', t: 'Three acquisition engines' },
  { id: 'framework', k: '05', t: 'Shared responsibilities' },
  { id: 'alignment', k: '06', t: 'Commercial alignment' },
] as const;

export const comparison = {
  single: ['Extremely narrow buyer segment', 'Long and uncertain transaction cycles', 'Limited market validation', 'Restricted use of qualified demand', 'High dependence on individual transactions'],
  diversified: ['Multiple investment capacities', 'Greater commercial flexibility', 'Broader acquisition opportunities', 'Better market intelligence', 'Sustainable pipeline development'],
};

export const ladder = [
  { k: '01', t: 'Residential Investment', what: 'Condominiums and urban residential properties.', why: 'Market validation, individual investor acquisition and initial commercial performance measurement.', art: 'tower' },
  { k: '02', t: 'Premium Residences', what: 'High-end condominiums and international second homes.', why: 'Acquisition of affluent individual buyers and families.', art: 'residence' },
  { k: '03', t: 'Luxury Properties', what: 'Luxury residences and exclusive villas.', why: 'Private buyers seeking architectural quality, lifestyle and privacy.', art: 'villa' },
  { k: '04', t: 'Ultra-Luxury Private Estates', what: 'SMYTH’S Kaset-Nawamin and SMYTH’S Ramintra.', why: 'Qualified HNWI and UHNWI acquisition.', art: 'estate', flagship: true },
  { k: '05', t: 'Institutional Opportunities', what: 'Potential bulk acquisitions, hospitality assets, commercial real estate and strategic investment partnerships.', why: 'Development of management-authorised institutional investment opportunities.', art: 'commercial' },
] as const;

export const pillars = [
  { t: 'Dubai — Market Transformation', d: 'Firsthand exposure to the region’s real estate growth.' },
  { t: 'Qatar — International Sales', d: 'External sales with business owners and affluent customers.' },
  { t: 'Digital Acquisition Engineering', d: 'Commercial understanding turned into measurable acquisition infrastructure.' },
];

/** City positions are plotted to scale (equirectangular). Borders are intentionally omitted. */
export const gulf = [
  { c: 'Saudi Arabia', city: 'Riyadh', lon: 46.72, lat: 24.71, d: 'Private wealth and business owners.', dx: -14, dy: 8, a: 'end' },
  { c: 'United Arab Emirates', city: 'Dubai', lon: 55.3, lat: 25.2, d: 'Entrepreneurs and family offices.', dx: 16, dy: -10, a: 'start' },
  { c: 'Qatar', city: 'Doha', lon: 51.53, lat: 25.29, d: 'Relationship-driven private wealth.', dx: 14, dy: 22, a: 'start' },
  { c: 'Kuwait', city: 'Kuwait City', lon: 47.98, lat: 29.38, d: 'Thailand familiarity.', dx: 16, dy: 6, a: 'start' },
  { c: 'Oman', city: 'Muscat', lon: 58.41, lat: 23.59, d: 'Targeted market validation.', dx: -14, dy: 28, a: 'end' },
  { c: 'Bahrain', city: 'Manama', lon: 50.58, lat: 26.23, d: 'Financial and corporate networks.', dx: -14, dy: -10, a: 'end' },
] as const;

export const clusters = [
  { t: 'GCC core markets', p: 'Saudi Arabia · UAE · Qatar · Kuwait · Oman · Bahrain' },
  { t: 'European wealth and business centres', p: 'London · Paris · Geneva · Zurich' },
  { t: 'North American business centres', p: 'New York · Miami · Los Angeles · Toronto' },
  { t: 'Asian business hubs', p: 'Singapore · Kuala Lumpur · Bangkok · Hong Kong' },
];

export const engines = [
  {
    k: '01', tag: 'B2C', t: 'Residential Acquisition',
    target: 'Individual property buyers and investors across different investment capacities.',
    products: 'Condominiums, premium residences and approved residential properties.',
    exec: ['Google Ads', 'Meta Ads', 'Arabic landing pages', 'SEO', 'Video content', 'CRM qualification and nurturing'],
    goal: 'Generate qualified residential demand and develop measurable sales opportunities.',
    journey: ['Search & Discovery', 'Arabic Experience', 'Qualification', 'Sales Coordination'],
  },
  {
    k: '02', tag: 'HNWI & UHNWI', t: 'Private Wealth Acquisition',
    target: 'Qualified high-net-worth individuals, international entrepreneurs and affluent private buyers.',
    products: 'SMYTH’S and other approved luxury developments.',
    exec: ['Premium architectural media', 'Cinematic video', 'Selected influencer partnerships', 'International luxury networks', 'Concierge partnerships', 'Authorised private introductions', 'Personalised Arabic communication'],
    goal: 'Develop high-quality private consultations, qualified property viewings and commercial opportunities.',
    journey: ['Trust & Discovery', 'Private Engagement', 'Qualification', 'Exclusive Property Experience'],
  },
  {
    k: '03', tag: 'B2B', t: 'Institutional Business Development',
    target: 'Family offices, real estate investment companies, corporate investment departments and strategic institutional partners.',
    products: '',
    exec: ['Account-Based Marketing', 'Corporate intelligence', 'LinkedIn Sales Navigator', 'Executive outreach', 'Management-approved investment presentations', 'Professional business introductions'],
    goal: 'Develop institutional relationships and identify strategic transaction opportunities approved by Singha Estate.',
    journey: ['Target Institutions', 'Executive Engagement', 'Management Introduction', 'Corporate Evaluation'],
  },
] as const;
export const engineNote = 'Institutional activities require a separate approved mandate. No existing institutional interest or investment authorisation is implied.';
export const foundation = ['Market Intelligence', 'Arabic Content', 'Digital Acquisition', 'CRM', 'Commercial Qualification', 'Analytics', 'Continuous Optimisation'];

export const bring = ['GCC and global Arabic market intelligence', 'International market development strategy', 'Country-specific customer acquisition', 'Arabic communication and localisation', 'Digital acquisition infrastructure and campaign optimisation', 'Creative direction and performance measurement'];
export const provide = ['Diversified property portfolio with confirmed inventory and pricing', 'Suitable foreign ownership arrangements', 'Advertising, creative production and media resources', 'Technology, CRM and internal sales coordination', 'Executive sponsorship and legal authorisation'];
export const stages = [
  { k: '01', t: 'Commercial Alignment', d: 'Portfolio, roles and legal framework.' },
  { k: '02', t: 'Infrastructure', d: 'Arabic experiences, CRM, measurement.' },
  { k: '03', t: 'Market Activation', d: 'Country campaigns and approved B2B.' },
  { k: '04', t: 'Optimisation & Expansion', d: 'Review and controlled expansion.' },
];
export const metrics = ['Qualified Opportunities', 'Private Consultations', 'Property Viewings', 'Institutional Meetings', 'Sales Pipeline'];

export const questions = [
  { k: '01', t: 'Property Portfolio', q: 'Would Singha Estate be open to extending the acquisition scope beyond SMYTH’S to include a diversified portfolio of condominiums, premium residences and other properties suitable for international buyers?' },
  { k: '02', t: 'Market Development', q: 'Do you envision this collaboration primarily as a buyer acquisition initiative for specific developments, or as the development of a dedicated commercial acquisition channel for the GCC and global Arabic-speaking markets?' },
  { k: '03', t: 'Institutional Opportunities', q: 'Would Singha Estate be open to developing strategic relationships with family offices, investment companies and institutional partners, where relevant opportunities exist within its corporate portfolio?' },
  { k: '04', t: 'Operational Resources', q: 'What level of marketing investment, creative production, technology, internal sales coordination and executive support could Singha Estate allocate to this initiative?' },
  { k: '05', t: 'Legal & Commercial Framework', q: 'What professional and commercial structure would Singha Estate consider for this collaboration, and which property categories and ownership arrangements could be offered to international buyers?' },
];

/** Executive Summary variant for this page only. */
export const execSummary = {
  points: [
    { k: '01', t: 'SMYTH’S is the flagship', d: 'The highest tier of a wider portfolio, not the commercial limitation of the strategy.' },
    { k: '02', t: 'A diversified portfolio is required', d: 'Five tiers, from residential investment to institutional opportunities, so qualified prospects are not lost when budgets differ. Only confirmed inventory with suitable ownership arrangements enters the programme.' },
    { k: '03', t: 'Three acquisition engines', d: 'Residential (B2C), Private Wealth (HNWI and UHNWI) and Institutional (B2B), on one shared commercial infrastructure.' },
    { k: '04', t: 'Shared resources and responsibilities', d: 'Arabic Market Asia leads strategy, acquisition and optimisation. Singha Estate holds portfolio, pricing, viewings, negotiation, contracts and closing.' },
    { k: '05', t: 'Five alignment questions', d: 'Portfolio, market development, institutional opportunities, operational resources, and legal and commercial framework.' },
  ],
};
