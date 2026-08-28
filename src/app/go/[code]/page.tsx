import Link from "next/link";

import { resolveQrCode } from "@/lib/navigation/qr";

export default async function GoRoutePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  const qr = resolveQrCode(code ?? "GOHERE-001");

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-5xl items-center justify-center px-6 py-20">
      <div className="w-full max-w-xl rounded-3xl border border-emerald-500/25 bg-slate-950/70 p-8 shadow-2xl shadow-emerald-950/20">
        <p className="text-xs uppercase tracking-[0.35em] text-emerald-400">GoHere QR</p>
        <h1 className="mt-5 text-4xl font-semibold text-white">Scan → Search → Go</h1>
        <p className="mt-4 text-slate-300">
          This QR checkpoint restores your position and opens the wayfinding experience.
        </p>

        <div className="mt-8 rounded-2xl border border-white/10 bg-slate-900/60 p-4 text-sm text-slate-200">
          <p className="text-slate-500">Resolved QR</p>
          <p className="mt-2 text-lg font-medium text-white">{code}</p>
        </div>

        <div className="mt-6">
          <p className="text-sm text-slate-400">
            {qr
              ? "Location restored to the nearest valid checkpoint."
              : "Checkpoint not found. Continue in fallback mode with the nearest available route."}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/navigate" className="rounded-full bg-emerald-500 px-5 py-2.5 font-medium text-slate-950 hover:bg-emerald-400">
            Open navigation
          </Link>
          <Link href="/" className="rounded-full border border-white/10 px-5 py-2.5 font-medium text-white hover:border-white/30">
            Back home
          </Link>
        </div>
      </div>
    </main>
  );
}
