import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { buildingConfig, floors, rooms, qrCodes, validateBuildingData } from "@/lib/building-data";
import { requireAdminSession } from "@/lib/admin-auth";

export default async function DashboardPage() {
  await requireAdminSession();
  const validation = validateBuildingData();

  return (
    <DashboardShell title="Overview" subtitle="Single-building command center for wayfinding and publishing." activeHref="/dashboard">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Building" value={buildingConfig.name} detail={buildingConfig.status} />
        <MetricCard label="Floors" value={String(floors.length)} detail="Configured levels" />
        <MetricCard label="Rooms" value={String(rooms.length)} detail="Mapped destinations" />
        <MetricCard label="QR codes" value={String(qrCodes.length)} detail={validation.valid ? "Healthy" : "Needs review"} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Building summary</h2>
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-300">Published</span>
          </div>
          <dl className="space-y-3 text-sm text-slate-300">
            <div className="flex justify-between gap-4 border-b border-slate-800 pb-2"><dt>Location</dt><dd>{buildingConfig.address}</dd></div>
            <div className="flex justify-between gap-4 border-b border-slate-800 pb-2"><dt>Slug</dt><dd>{buildingConfig.slug}</dd></div>
            <div className="flex justify-between gap-4 border-b border-slate-800 pb-2"><dt>Coordinates</dt><dd>{buildingConfig.latitude}, {buildingConfig.longitude}</dd></div>
            <div className="flex justify-between gap-4"><dt>Time zone</dt><dd>{buildingConfig.timezone}</dd></div>
          </dl>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Validation</h2>
          <p className={`mt-3 text-sm ${validation.valid ? "text-emerald-300" : "text-amber-300"}`}>
            {validation.summary}
          </p>
          {validation.issues.length > 0 ? (
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {validation.issues.map((issue) => (
                <li key={issue} className="rounded-xl border border-slate-800 bg-slate-950/60 px-3 py-2">{issue}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 text-sm text-slate-300">All core route and QR checks are passing.</p>
          )}
        </div>
      </section>
    </DashboardShell>
  );
}

function MetricCard({ label, value, detail }: { label: string; value: string; detail: string }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
      <p className="mt-4 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-400">{detail}</p>
    </div>
  );
}
