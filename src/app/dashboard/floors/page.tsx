import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { floors } from "@/lib/building-data";
import { requireAdminSession } from "@/lib/admin-auth";

export default async function FloorsPage() {
  await requireAdminSession();

  return (
    <DashboardShell title="Floors" subtitle="Manage levels, accessibility, and map dimensions." activeHref="/dashboard/floors">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {floors.map((floor) => (
          <div key={floor.id} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">{floor.name}</h2>
              <span className="rounded-full border border-slate-700 bg-slate-950 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">Level {floor.level}</span>
            </div>
            <dl className="mt-4 space-y-2 text-sm text-slate-300">
              <div className="flex justify-between"><dt>Map</dt><dd>{floor.mapWidth} × {floor.mapHeight}</dd></div>
              <div className="flex justify-between"><dt>Scale</dt><dd>{floor.scale}x</dd></div>
              <div className="flex justify-between"><dt>Status</dt><dd>{floor.status}</dd></div>
            </dl>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
