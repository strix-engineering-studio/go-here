import Link from "next/link";

import { demoBuilding, demoNodes } from "@/lib/navigation";

export default async function NavigateNodePage({
  params,
}: {
  params: Promise<{ buildingSlug: string; nodeId: string }>;
}) {
  const { nodeId } = await params;

  return (
    <main className="mx-auto max-w-4xl px-4 py-20">
      <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-8">
        <p className="text-xs uppercase tracking-[0.36em] text-emerald-400">GoHere</p>
        <h1 className="mt-4 text-3xl font-semibold text-white">{demoBuilding.name}</h1>
        <p className="mt-2 text-slate-300">Route entry point: {demoNodes.find((item) => item.id === nodeId)?.label ?? "Unknown location"}</p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Current node</p>
            <p className="mt-3 text-2xl font-medium text-white">{nodeId}</p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Location confidence</p>
            <p className="mt-3 text-2xl font-medium text-emerald-400">87%</p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <Link href="/navigate" className="rounded-full bg-emerald-500 px-5 py-2.5 font-medium text-slate-950 hover:bg-emerald-400">
            Start navigation
          </Link>
          <Link href="/" className="rounded-full border border-white/10 px-5 py-2.5 font-medium text-white hover:border-white/30">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
