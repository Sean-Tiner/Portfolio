import type { DemoBackend, DemoEndpoint } from '@/types';

export const backends: DemoBackend[] = [
  {
    id: 'league',
    name: 'Sports Federation API',
    summary: 'Federation, match and commerce platform backend, running in production for a client.',
    stack: ['Rust', 'Actix-web', 'Diesel', 'PostgreSQL', 'Redis', 'OpenAPI'],
    highlights: [
      'Layered design: api → domain services → Diesel repositories → infra',
      'Role and permission-based access with a generic approval workflow',
      'Player transfers, federation memberships, match events and standings',
      'Payment webhooks, invoice PDFs and a Redis-backed job queue',
    ],
  },
  {
    id: 'retail',
    name: 'Retail Distribution API',
    summary: 'Retail and distribution backend with KRA eTIMS tax integration.',
    stack: ['PHP', 'Laravel', 'Eloquent', 'JWT', 'Queues'],
    highlights: [
      'Repository, Criteria, Presenter and Transformer layering',
      'JWT auth with refresh tokens and permission middleware',
      'Inventory, purchases, sales and stock transfers across branches',
      'Queued SMS and email notifications; eTIMS sync jobs',
    ],
  },
];

export const endpoints: DemoEndpoint[] = [
  { label: 'List matches', service: 'league', path: '/matches', description: 'Paginated fixtures and results' },
  { label: 'League standings', service: 'league', path: '/standings', description: 'Computed from match results' },
  { label: 'List products', service: 'retail', path: '/products', description: 'Catalogue with units and tax category' },
  { label: 'List sales', service: 'retail', path: '/sales', description: 'Sales with eTIMS sync status' },
];

// Fictional data. Keys are `${service}:${path}`.
export const fixtures: Record<string, unknown> = {
  'league:/matches': {
    data: [
      { id: 'm_001', home: 'Austin Lions', away: 'Portland Tide', score: [2, 1], status: 'completed', venue: 'Riverside Park', kickoff: '2026-10-03T23:00:00Z' },
      { id: 'm_002', home: 'Denver Hawks', away: 'Nashville Rangers', score: [0, 0], status: 'completed', venue: 'Summit Arena', kickoff: '2026-10-03T20:00:00Z' },
      { id: 'm_003', home: 'Columbus Falcons', away: 'Austin Lions', score: null, status: 'scheduled', venue: 'Lakefront Stadium', kickoff: '2027-02-14T20:00:00Z' },
    ],
    meta: { page: 1, per_page: 3, total: 3 },
  },
  'league:/standings': {
    data: [
      { rank: 1, team: 'Austin Lions', played: 10, won: 7, drawn: 2, lost: 1, points: 23 },
      { rank: 2, team: 'Denver Hawks', played: 10, won: 6, drawn: 3, lost: 1, points: 21 },
      { rank: 3, team: 'Portland Tide', played: 10, won: 5, drawn: 2, lost: 3, points: 17 },
    ],
    meta: { total: 3 },
  },
  'retail:/products': {
    data: [
      { id: 101, sku: 'RICE-5LB', name: 'Long Grain Rice 5 lb', unit: 'Bag', price: 6.49, currency: 'USD', tax_category: 'exempt' },
      { id: 102, sku: 'OIL-48OZ', name: 'Canola Oil 48 oz', unit: 'Bottle', price: 5.29, currency: 'USD', tax_category: 'exempt' },
      { id: 103, sku: 'SOAP-4OZ', name: 'Bar Soap 4 oz', unit: 'Bar', price: 1.79, currency: 'USD', tax_category: 'taxable' },
    ],
    meta: { page: 1, per_page: 3, total: 3 },
  },
  'retail:/sales': {
    data: [
      { id: 5001, branch: 'Downtown Store', total: 48.75, currency: 'USD', payment_type: 'Card', etims_status: 'synced', created_at: '2026-12-18T15:12:00Z' },
      { id: 5002, branch: 'Downtown Store', total: 19.3, currency: 'USD', payment_type: 'Cash', etims_status: 'pending', created_at: '2026-12-18T15:40:00Z' },
    ],
    meta: { page: 1, per_page: 2, total: 2 },
  },
};
