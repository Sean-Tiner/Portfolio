import type { DemoBackend } from '@/types';

export default function BackendCard({ backend }: { backend: DemoBackend }) {
  return (
    <article className="rounded-xl border border-purple-500/30 bg-gray-800/60 p-6">
      <h3 className="text-xl font-bold text-white">{backend.name}</h3>
      <p className="mt-1 text-gray-300">{backend.summary}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {backend.stack.map((tech) => (
          <span key={tech} className="rounded-full bg-purple-600/20 px-3 py-1 text-xs text-purple-300">
            {tech}
          </span>
        ))}
      </div>

      <ul className="mt-4 list-disc space-y-1 pl-5 text-sm text-gray-300">
        {backend.highlights.map((h) => (
          <li key={h}>{h}</li>
        ))}
      </ul>

      {backend.video && (
        <video className="mt-4 w-full rounded-lg" src={backend.video} controls preload="metadata" />
      )}
    </article>
  );
}
