import Header from '@/app/components/Header';
import ApiPlayground from '@/app/components/ApiPlayground';
import BackendCard from '@/app/components/BackendCard';
import { backends } from '@/app/data/demos';

export default function DemosPage() {
  return (
    <main className="min-h-screen bg-gray-900">
      <Header />
      <div className="mx-auto max-w-5xl px-6 pt-24 pb-16">
        <h1 className="text-4xl font-bold text-white">Live API Demos</h1>
        <p className="mt-2 text-gray-300">
          Try real request/response shapes from two production-style backends. Data is fictional, and
          the client&apos;s production systems are never touched.
        </p>

        <section className="mt-8">
          <ApiPlayground />
        </section>

        <section className="mt-12 grid gap-6 md:grid-cols-2">
          {backends.map((b) => (
            <BackendCard key={b.id} backend={b} />
          ))}
        </section>
      </div>
    </main>
  );
}
