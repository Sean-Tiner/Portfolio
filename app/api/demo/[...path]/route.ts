import { NextRequest, NextResponse } from 'next/server';
import { fixtures } from '@/app/data/demos';

const LIVE_URLS: Record<string, string | undefined> = {
  league: process.env.LEAGUE_DEMO_URL,
  retail: process.env.RETAIL_DEMO_URL,
};

const respond = (body: unknown, source: 'live' | 'fixture', status = 200) =>
  NextResponse.json(body, { status, headers: { 'X-Demo-Source': source } });

export async function GET(req: NextRequest) {
  const [service, ...rest] = req.nextUrl.pathname.replace(/^\/api\/demo\//, '').split('/');
  const path = `/${rest.join('/')}`;
  const fixture = fixtures[`${service}:${path}`];

  // Only allow-listed paths are ever proxied, so this is not an open proxy.
  if (!fixture) return NextResponse.json({ error: 'Unknown demo endpoint' }, { status: 404 });

  const base = LIVE_URLS[service];
  if (base) {
    try {
      const res = await fetch(`${base}${path}${req.nextUrl.search}`, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(5000),
        cache: 'no-store',
      });
      if (res.ok) return respond(await res.json(), 'live');
    } catch {
      // Demo backend is asleep or unreachable: fall through to the recorded sample.
    }
  }
  return respond(fixture, 'fixture');
}
