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
      { id: 'm_001', home: 'Nairobi Lions', away: 'Mombasa Tide', score: [2, 1], status: 'completed', venue: 'Riverside Park', kickoff: '2026-10-03T15:00:00Z' },
      { id: 'm_002', home: 'Kisumu Hawks', away: 'Nakuru Rangers', score: [0, 0], status: 'completed', venue: 'Lakeview Grounds', kickoff: '2026-10-03T13:00:00Z' },
      { id: 'm_003', home: 'Eldoret Falcons', away: 'Nairobi Lions', score: null, status: 'scheduled', venue: 'North Ridge Arena', kickoff: '2026-11-14T15:00:00Z' },
    ],
    meta: { page: 1, per_page: 3, total: 3 },
  },
  'league:/standings': {
    data: [
      { rank: 1, team: 'Nairobi Lions', played: 10, won: 7, drawn: 2, lost: 1, points: 23 },
      { rank: 2, team: 'Kisumu Hawks', played: 10, won: 6, drawn: 3, lost: 1, points: 21 },
      { rank: 3, team: 'Mombasa Tide', played: 10, won: 5, drawn: 2, lost: 3, points: 17 },
    ],
    meta: { total: 3 },
  },
  'retail:/products': {
    data: [
      { id: 101, sku: 'RICE-2KG', name: 'Pishori Rice 2kg', unit: 'Pack', price: 420, tax_category: 'B' },
      { id: 102, sku: 'OIL-1L', name: 'Cooking Oil 1L', unit: 'Bottle', price: 310, tax_category: 'B' },
      { id: 103, sku: 'SOAP-250', name: 'Bar Soap 250g', unit: 'Piece', price: 95, tax_category: 'A' },
    ],
    meta: { page: 1, per_page: 3, total: 3 },
  },
  'retail:/sales': {
    data: [
      { id: 5001, branch: 'Main Branch', total: 1250, payment_type: 'M-Pesa', etims_status: 'synced', created_at: '2026-10-17T09:12:00Z' },
      { id: 5002, branch: 'Main Branch', total: 730, payment_type: 'Cash', etims_status: 'pending', created_at: '2026-10-17T09:40:00Z' },
    ],
    meta: { page: 1, per_page: 2, total: 2 },
  },
};
