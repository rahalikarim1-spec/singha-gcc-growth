export const company = {
  name: 'Singha Estate Public Company Limited',
  short: 'Singha Estate',
  country: 'Thailand',
  description:
    'A Thai real estate company with a portfolio spanning residential development, hospitality and other real estate-related activities.',
  links: {
    corporate: 'https://www.singhaestate.co.th/',
    residential: 'https://residential.singhaestate.co.th/en/',
    investor: 'https://investor.singhaestate.co.th/en/',
  },
};

/**
 * Residential research references (spelling to be verified against official
 * branding before client-facing release). Not a statement of current inventory
 * or of foreign-ownership eligibility.
 */
export const portfolio = [
  { name: 'THE EXTRO', place: 'Phayathai–Rangnam', family: 'Condominium', reference: true },
  { name: 'THE ESSE', place: 'Asoke', family: 'Condominium' },
  { name: 'THE ESSE', place: 'at Singha Complex', family: 'Condominium' },
  { name: 'THE ESSE', place: 'Sukhumvit 36', family: 'Condominium' },
  { name: 'SANTIBURI', place: '', family: 'Residential' },
  { name: 'SIRANINN', place: '', family: 'Residential' },
  { name: 'S’RIN', place: 'Ratchaphruek–Sai 1', family: 'Residential' },
  { name: 'S’RIN', place: 'Prannok–Kanchana', family: 'Residential' },
  { name: 'SHAWN', place: 'Panya Indra', family: 'Residential' },
  { name: 'SHAWN', place: 'Wongwaen–Chatuchot', family: 'Residential' },
  { name: 'SMYTH’S', place: 'Kaset–Nawamin', family: 'Residential' },
  { name: 'SMYTH’S', place: 'Ramintra', family: 'Residential' },
  { name: 'LA SOIE de S', place: '', family: 'Residential' },
  { name: 'SENTRE', place: '', family: 'Residential' },
];

/**
 * INTERNAL RESEARCH FILE — preliminary historical financial inputs (THB billions
 * unless stated). Deliberately NOT rendered publicly: reconcile with the
 * official financial statements and confirm metric definitions first.
 * Do not read total revenue as residential revenue; do not mix quarterly
 * with year-to-date figures.
 */
export const financialResearchInternal = {
  unit: 'THB billions',
  groupRevenue: { 2022: 12.53, 2023: 14.675, 2024: 15.095, 2025: 13.988 },
  residentialRevenue: { 2022: 2.572, 2023: 3.416, 2024: 3.275, 2025: 2.039 },
  h12026: { groupRevenue: 6.153, residentialRevenueMillions: 503 },
  q32026: { groupRevenue: 3.943, profitMillions: 239 },
  status: 'unreconciled',
};
