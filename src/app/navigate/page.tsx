import { VisitorNavigation } from "@/components/navigation/visitor-navigation";

export default function NavigatePage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(16,185,129,0.18),_transparent_30%),_linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <p className="text-xs uppercase tracking-[0.4em] text-emerald-400">GoHere</p>
          <h1 className="mt-3 text-4xl font-semibold text-white md:text-5xl">Indoor navigation</h1>
        </div>

        <VisitorNavigation />
      </div>
    </main>
  );
}
