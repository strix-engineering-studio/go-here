import Link from "next/link";

export default function HomePage() {
  return (
    <main className="bg-slate-950 text-white">
      <section className="mx-auto flex min-h-[70vh] max-w-6xl items-center px-6 py-16 lg:px-8">
        <div className="grid w-full gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[10px] uppercase tracking-[0.28em] text-emerald-300">
              GoHere
            </p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Indoor navigation built for real buildings.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300 sm:text-lg">
              GoHere helps building owners map floors, configure destinations, publish QR-based wayfinding, and give visitors a simple, fast route to the right room.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">
                Create your building
              </Link>
              <Link href="/login" className="rounded-full border border-slate-700 px-5 py-3 text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-slate-900">
                Login
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
              <span>QR-first check-ins</span>
              <span>Visitor routing</span>
              <span>Owner dashboard</span>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-emerald-950/20">
            <div className="rounded-[24px] border border-slate-800 bg-slate-950/80 p-5">
              <p className="text-xs uppercase tracking-[0.28em] text-emerald-400">How it works</p>
              <ol className="mt-5 space-y-4 text-sm text-slate-300">
                <li><span className="font-medium text-white">1.</span> Owner builds the building map</li>
                <li><span className="font-medium text-white">2.</span> QR checkpoints are assigned to key nodes</li>
                <li><span className="font-medium text-white">3.</span> Visitors scan and start navigation</li>
                <li><span className="font-medium text-white">4.</span> Routes recalculate as visitors move</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8">
        <div className="grid gap-6 md:grid-cols-3">
          <FeatureCard title="Owner dashboard" description="Build floors, destinations, navigation graphs, and QR checkpoints from one place." />
          <FeatureCard title="QR-first wayfinding" description="Visitors enter through a QR or route link and begin navigation without logging in." />
          <FeatureCard title="Smart routes" description="Use the existing A* graph to route through floors, staircases, lifts, and destinations." />
        </div>
      </section>
    </main>
  );
}

function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
      <p className="text-lg font-semibold text-white">{title}</p>
      <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
    </div>
  );
}
