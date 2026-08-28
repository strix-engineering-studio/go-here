import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { qrCodes } from "@/lib/building-data";
import { requireAdminSession } from "@/lib/admin-auth";

export default async function QrPage() {
  await requireAdminSession();

  return (
    <DashboardShell title="QR Codes" subtitle="Monitor visitor anchors and route launch points." activeHref="/dashboard/qr">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {qrCodes.map((qr) => (
          <div key={qr.id} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{qr.code}</p>
                <h2 className="mt-2 text-lg font-semibold text-white">{qr.label}</h2>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-300">{qr.status}</span>
            </div>
            <dl className="mt-4 space-y-2 text-sm text-slate-300">
              <div className="flex justify-between"><dt>Floor</dt><dd>{qr.floor}</dd></div>
              <div className="flex justify-between"><dt>Node</dt><dd>{qr.nodeId}</dd></div>
            </dl>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
