'use client';
import { useState } from 'react';
import { endpoints } from '@/app/data/demos';

interface Result {
  status: number;
  ms: number;
  source: string;
  body: unknown;
}

export default function ApiPlayground() {
  const [selected, setSelected] = useState(endpoints[0]);
  const [result, setResult] = useState<Result | null>(null);
  const [loading, setLoading] = useState(false);

  const send = async () => {
    setLoading(true);
    const start = performance.now();
    try {
      const res = await fetch(`/api/demo/${selected.service}${selected.path}`);
      setResult({
        status: res.status,
        ms: Math.round(performance.now() - start),
        source: res.headers.get('X-Demo-Source') ?? 'unknown',
        body: await res.json(),
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-xl border border-purple-500/30 bg-gray-800/60 p-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <select
          className="flex-1 rounded-lg bg-gray-900 p-3 text-gray-100"
          value={selected.label}
          onChange={(e) => setSelected(endpoints.find((x) => x.label === e.target.value)!)}
        >
          {endpoints.map((e) => (
            <option key={e.label}>{e.label}</option>
          ))}
        </select>
        <button
          onClick={send}
          disabled={loading}
          className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 font-semibold text-white disabled:opacity-50"
        >
          {loading ? 'Sending…' : 'Send GET'}
        </button>
      </div>

      <p className="mt-3 font-mono text-sm text-gray-400">
        GET /{selected.service}
        {selected.path} <span className="text-gray-500">· {selected.description}</span>
      </p>

      {result && (
        <div className="mt-4">
          <p className="mb-2 text-sm text-gray-300">
            {result.status} · {result.ms}ms ·{' '}
            <span className={result.source === 'live' ? 'text-green-400' : 'text-yellow-400'}>
              {result.source === 'live' ? 'live API' : 'recorded sample'}
            </span>
          </p>
          <pre className="max-h-96 overflow-auto rounded-lg bg-gray-950 p-4 text-xs text-green-300">
            {JSON.stringify(result.body, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
