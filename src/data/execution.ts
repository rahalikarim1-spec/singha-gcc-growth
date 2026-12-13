/**
 * Execution Strategy — content for /en/execution-strategy (English only, confidential management content).
 * No budgets, fees, commissions, conversion rates, forecasts or guaranteed outcomes appear here.
 * Facts and their status are tracked in docs/internal/EXECUTION-EVIDENCE-REGISTER.md (kept out of version control).
 */

export const exNav = [
  { id: 'challenge', t: 'The commercial challenge' },
  { id: 'why', t: 'Why Wadhah Belhassen' },
  { id: 'thailand', t: 'The Thailand investment case' },
  { id: 'portfolio', t: 'Portfolio diversification' },
  { id: 'markets', t: 'Country-specific execution' },
  { id: 'global', t: 'Global Arabic wealth' },
  { id: 'engines', t: 'Three acquisition engines' },
  { id: 'ecosystem', t: 'The acquisition ecosystem' },
  { id: 'media', t: 'Luxury media and video' },
  { id: 'resources', t: 'Operational resources' },
  { id: 'partnership', t: 'Shared accountability' },
  { id: 'roadmap', t: '180-day roadmap' },
  { id: 'measurement', t: 'Measurement' },
  { id: 'vision', t: 'Partnership vision' },
] as const;

export const challenge = {
  single: ['Extremely narrow buyer segment', 'High dependency on individual transactions', 'Limited market validation', 'Long and uncertain sales cycles', 'Restricted lead utilisation', 'Limited flexibility when buyer budgets differ', 'Significant ownership and legal considerations'],
  diversified: ['Multiple investment capacities', 'Broader qualified demand', 'Multiple acquisition pathways', 'Improved commercial flexibility', 'More meaningful performance data', 'Greater opportunity for long-term market development', 'Reduced dependency on one property category'],
};

export const founder = [
  { t: 'Dubai — economic and real estate transformation', lead: 'Firsthand experience living and working in Dubai, with direct exposure to:', items: ['The region’s rapid economic development', 'The evolution of the Dubai real estate market', 'International property demand', 'The emergence of luxury developments', 'Changing buyer expectations', 'Multicultural commercial environments', 'Relationship-driven business development'] },
  { t: 'Qatar — international external sales management', lead: 'Professional experience in external sales management within an international company operating in Qatar:', items: ['Direct commercial communication', 'Business development', 'Customer relationship management', 'Professional interactions with entrepreneurs and business owners', 'Exposure to affluent customers and high-value commercial environments', 'Understanding of regional purchasing behaviour', 'Adapting commercial communication to different customer profiles'] },
  { t: 'GCC cultural and commercial intelligence', lead: 'Practical understanding of:', items: ['Gulf Arabic dialects', 'Differences between GCC markets', 'Regional business etiquette', 'Professional titles and formal introductions', 'Family business environments', 'Social and commercial relationship dynamics', 'Executive communication', 'Country-specific customer expectations', 'Privacy and trust requirements in high-value transactions'] },
  { t: 'Digital acquisition engineering', lead: 'Capabilities in:', items: ['Google Ads', 'Meta Ads', 'SEO', 'Conversion Rate Optimisation', 'Funnel strategy', 'Market intelligence', 'Website and landing page development', 'GA4', 'Google Tag Manager', 'CRM integration', 'Performance measurement', 'Creative strategy', 'Marketing automation'] },
];

export const thailandCase = [
  { t: 'Geographic diversification', d: 'Exposure to Southeast Asia within an internationally diversified property allocation.' },
  { t: 'Regional connectivity', d: 'Bangkok’s international connections to the Gulf and Asia, to be evidenced with verified route and visitor data before use.' },
  { t: 'Bangkok’s business environment', d: 'An international business and services centre with a large expatriate and visitor community.' },
  { t: 'Tourism and hospitality ecosystem', d: 'A mature hospitality sector that supports lifestyle appeal. Tourism is context, not evidence of property transactions.' },
  { t: 'Healthcare and wellness', d: 'Established private healthcare and wellness infrastructure relevant to family and long-stay lifestyles.' },
  { t: 'International residential demand', d: 'Foreign buyers are an established part of Thailand’s residential market. Current volumes require verified sources.' },
  { t: 'Architectural differentiation', d: 'Design-led, low-density private residences offer a proposition distinct from typical high-rise supply.' },
  { t: 'Developer credibility', d: 'Singha Estate’s listed-developer standing, track record and corporate governance, to be referenced from official investor materials.' },
  { t: 'Commercial investment opportunities', d: 'Potential residential, hospitality and commercial opportunities, available only where confirmed by management.' },
];
export const thailandRisks = [
  'Foreign property ownership restrictions',
  'Land ownership limitations',
  'Leasehold considerations',
  'Resale liquidity',
  'Currency risk',
  'Property operating expenses',
  'Taxation',
  'Market fluctuations',
  'Legal due diligence',
];

export const tiers = [
  { k: '01', t: 'Residential Investment', items: ['Condominiums', 'Urban residences', 'Individual investment properties', 'Management-approved properties eligible for foreign acquisition'], purpose: 'Market validation, initial customer acquisition, commercial performance measurement and individual investment opportunities.' },
  { k: '02', t: 'Premium Residential', items: ['Premium condominiums', 'High-end residences', 'International second homes', 'Family-oriented properties'], purpose: 'Broader participation from affluent individual and family buyers.' },
  { k: '03', t: 'Luxury Residential', items: ['Luxury residences', 'High-end villas', 'Exclusive residential developments'], purpose: 'Buyers seeking design-led, private residences.' },
  { k: '04', t: 'Ultra-Luxury Private Estates', items: ['SMYTH’S Kaset-Nawamin', 'SMYTH’S Ramintra'], purpose: 'Qualified high-net-worth and ultra-high-net-worth individuals, private international buyers and affluent families. Flagship tier.', flagship: true },
  { k: '05', t: 'Institutional Investment Opportunities', items: ['Bulk property acquisitions', 'Hospitality assets', 'Commercial real estate', 'Corporate investment opportunities', 'Strategic joint ventures'], purpose: 'Management-approved opportunities only. Not presented as currently available unless confirmed by management.' },
];
export const tierLogic = ['Capture different purchasing capacities', 'Match prospects with appropriate products', 'Reduce the loss of commercially relevant leads', 'Test different acquisition channels', 'Identify actual demand by price category', 'Generate better market intelligence', 'Build a sustainable sales pipeline'];

export const countries = [
  { c: 'Saudi Arabia', cities: 'Riyadh · Jeddah · Al Khobar · Dammam · Dhahran', focus: ['International property buyers', 'Business owners', 'Family enterprises', 'Private wealth', 'International investment diversification', 'Institutional partnerships'] },
  { c: 'United Arab Emirates', cities: 'Dubai · Abu Dhabi · Sharjah', focus: ['International entrepreneurs', 'Private wealth networks', 'Family offices', 'Arabic-speaking international residents', 'International real estate investors', 'Corporate partnerships'] },
  { c: 'Qatar', cities: 'Doha · Lusail · Al Rayyan', focus: ['Private wealth', 'High-value residential demand', 'Relationship-based business development', 'International property investment', 'Family business networks'] },
  { c: 'Kuwait', cities: 'Kuwait City and relevant surrounding commercial areas', focus: ['Familiarity with Thailand', 'International residential investment', 'Family lifestyle', 'Luxury property', 'Professional and business networks'] },
  { c: 'Oman', cities: 'Muscat and relevant business centres', focus: ['Individual residential investment', 'International property demand', 'Commercial market testing', 'Business partnerships'] },
  { c: 'Bahrain', cities: 'Manama and relevant commercial centres', focus: ['Financial services', 'Corporate investment', 'Private wealth networks', 'Family enterprises'] },
];
export const countryNeeds = ['Local market intelligence', 'Country-specific search demand', 'Cultural localisation', 'Distinct customer motivations', 'Relevant media channels', 'Country-specific commercial partnerships', 'Appropriate acquisition channels'];

export const clusters = [
  { t: 'GCC core markets', p: 'Saudi Arabia · United Arab Emirates · Qatar · Kuwait · Bahrain · Oman' },
  { t: 'European wealth and business centres', p: 'London · Paris · Geneva · Zurich · Monaco · Frankfurt' },
  { t: 'North American business centres', p: 'New York · Miami · Houston · Los Angeles · Toronto' },
  { t: 'Asian business centres', p: 'Singapore · Kuala Lumpur · Bangkok · Hong Kong' },
];
export const prioritise = ['Purchasing intent', 'Investment capacity', 'Product suitability', 'Legal eligibility', 'Commercial qualification', 'Measurable acquisition performance'];

export const engines = [
  { k: '01', t: 'B2C Residential Acquisition', target: 'Individual buyers and residential property investors across different investment capacities.', products: ['Condominiums', 'Premium residences', 'Management-approved residential developments'], channels: ['Google Search', 'Meta Ads', 'SEO', 'Arabic landing pages', 'Video content', 'CRM nurturing', 'Approved communication channels'], goals: ['Qualified buyer demand', 'Market validation', 'Qualified appointments', 'Property viewings', 'Commercial pipeline development'] },
  { k: '02', t: 'Private Wealth Acquisition', target: 'Qualified HNWIs, UHNWIs, international entrepreneurs and affluent private clients. Flagship: SMYTH’S and other approved luxury developments.', products: [], channels: ['Premium architectural content', 'Luxury real estate media', 'Professional video production', 'Selected influencer collaborations', 'Luxury hospitality partnerships', 'Concierge partnerships', 'International real estate networks', 'Authorised business introductions', 'Private consultation experiences'], goals: ['High-quality private inquiries', 'Qualified purchasing capacity', 'Private consultations', 'Property viewing opportunities', 'Qualified offers and sales pipeline'] },
  { k: '03', t: 'Institutional B2B Development', target: 'Family offices, real estate investment companies, corporate investment departments, hospitality investment organisations, private equity organisations, institutional asset managers and strategic investment partners.', products: [], channels: ['Account-Based Marketing', 'LinkedIn Sales Navigator', 'Corporate intelligence', 'Executive outreach', 'Professional business introductions', 'Management-approved investment presentations', 'International business events', 'Institutional partnership development'], goals: [] },
];
export const instProcess = ['Target Account Research', 'Executive Engagement', 'Management Introduction', 'Corporate Evaluation', 'NDA and Data Room', 'Due Diligence', 'Negotiation'];

export const chain = ['Market Intelligence', 'Country-Specific Segmentation', 'Content and Creative Production', 'Digital Acquisition and Business Development', 'Arabic Customer Experiences', 'CRM and Qualification', 'Sales Coordination', 'Commercial Pipeline', 'Measurement and Optimisation'];
export const capabilitiesList = ['Google Ads', 'Meta Ads', 'YouTube', 'SEO', 'Arabic Landing Pages', 'Creative Production', 'Content Localisation', 'Influencer Marketing', 'Business Intelligence', 'CRM', 'Analytics', 'Offline Conversion Measurement', 'Marketing Automation'];
export const toolsList = ['Google Keyword Planner', 'Google Trends', 'Semrush', 'Ahrefs', 'LinkedIn Sales Navigator', 'Management-approved business intelligence tools', 'GA4', 'Google Tag Manager', 'Approved CRM infrastructure', 'WhatsApp Business', 'Corporate reporting tools'];

export const mediaThemes = ['Architectural identity', 'Property design', 'Lifestyle and privacy', 'Family-oriented experiences', 'International investment fundamentals', 'Developer credibility', 'Transparent ownership information', 'Property location and accessibility', 'Verified property specifications', 'Personalised property discovery'];
export const mediaFormats = ['Cinematic property films', 'Professional photography', 'Property walkthroughs', 'Short-form vertical videos', 'Native Arabic voice-over', 'Executive interviews', 'Educational content', 'Investor brochures', 'Private property presentations'];
export const creators = ['Luxury real estate', 'Architecture', 'Interior design', 'International business', 'Investment education', 'Premium travel', 'Luxury lifestyle'];

export const resources = [
  { t: 'Product and commercial', items: ['Access to a diversified property portfolio', 'Confirmed inventory', 'Current pricing', 'Property specifications', 'Approved ownership structures', 'Verified property information', 'Sales documentation'] },
  { t: 'Marketing', items: ['Dedicated advertising capacity', 'Professional photography', 'Video production', 'Video editing', 'Creative production', 'Arabic localisation', 'Influencer partnerships', 'International media access'] },
  { t: 'Technology', items: ['Market intelligence tools', 'Business intelligence tools', 'CRM access', 'Analytics infrastructure', 'Landing page development resources', 'Corporate communication channels'] },
  { t: 'Business development', items: ['Internal sales coordination', 'Management support', 'Corporate introductions', 'Institutional opportunity information', 'Legal support', 'Appropriate professional authorisation'] },
  { t: 'Governance', items: ['Executive sponsorship', 'Clear responsibilities', 'Defined approval processes', 'Operational authority', 'Performance reporting', 'Regular commercial reviews'] },
];

export const responsibilities = {
  ama: ['International market development strategy', 'GCC market intelligence', 'Global Arabic market research', 'Country-specific acquisition planning', 'Arabic communication and localisation', 'Acquisition system development', 'Digital campaign strategy', 'Creative direction', 'Performance optimisation', 'Technology and analytics coordination', 'Approved business development activities', 'Customer qualification and communication within the legally permitted scope'],
  singha: ['Approved product portfolio', 'Current inventory and pricing', 'Property documentation', 'Ownership eligibility', 'Corporate approvals', 'Marketing and operational resources', 'Internal sales coordination', 'Property viewings', 'Commercial negotiation', 'Legal due diligence', 'Contracts', 'Payment processing', 'Final transaction closing'],
  shared: ['Customer acquisition', 'Lead quality', 'Qualified opportunities', 'Sales pipeline development', 'Market validation', 'Commercial performance', 'Long-term market expansion'],
  legal: ['A clearly defined professional mandate', 'Corporate legal review', 'Appropriate employment or consultancy arrangements', 'Valid work authorisation where required', 'Compliance with foreign ownership regulations', 'Compliance with applicable brokerage restrictions', 'Separate authorisation for institutional investment activities', 'An agreed commercial structure'],
};

export const phases = [
  { k: '01', t: 'Commercial Alignment', d: 'Days 1–15', items: ['Confirm product portfolio', 'Confirm available inventory', 'Define approved customer segments', 'Establish responsibilities', 'Review ownership and professional legal requirements', 'Confirm operational resources', 'Agree commercial objectives'] },
  { k: '02', t: 'Infrastructure Development', d: 'Days 16–30', items: ['Develop Arabic acquisition architecture', 'Establish approved CRM workflows', 'Prepare conversion tracking', 'Develop creative and video requirements', 'Prepare country-specific campaigns', 'Develop institutional account research'] },
  { k: '03', t: 'Market Activation', d: 'Days 31–60', items: ['Activate approved acquisition channels', 'Launch initial country-specific campaigns', 'Begin approved residential and private wealth acquisition', 'Initiate authorised institutional business development', 'Establish baseline performance data'] },
  { k: '04', t: 'Commercial Optimisation', d: 'Days 61–90', items: ['Evaluate customer quality', 'Refine acquisition channels', 'Optimise landing pages', 'Improve qualification processes', 'Review sales feedback', 'Identify commercially relevant market segments', 'Develop qualified commercial opportunities'] },
  { k: '05', t: 'Controlled Expansion', d: 'Days 91–180', items: ['Scale validated channels', 'Expand approved property categories', 'Develop additional business partnerships', 'Activate selected international Arabic-speaking markets', 'Review performance with management', 'Evaluate long-term expansion opportunities'] },
];

export const measures = {
  diag: ['CTR', 'CPC', 'Landing Page Conversion Rate', 'Cost per Lead'],
  commercial: ['Sales Qualified Leads', 'Cost per Qualified Opportunity', 'Qualified Appointments', 'Private Consultations', 'Property Viewings', 'Commercial Offers', 'Qualified Pipeline Value', 'Attributed Transactions'],
  inst: ['Qualified Target Accounts', 'Executive Engagement', 'Management Introductions', 'Commercial Discussions', 'Due Diligence Progression', 'Institutional Pipeline Value'],
};

export const foundations = ['Portfolio Diversification', 'GCC Cultural Intelligence', 'Acquisition Engineering', 'Global Private Wealth', 'Institutional Business Development'];
