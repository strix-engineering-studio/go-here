import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { buildingConfig, validateBuildingData } from "@/lib/building-data";
import { requireAdminSession } from "@/lib/admin-auth";

export default async function PublishPage() {
  await requireAdminSession();
  const validation = validateBuildingData();

  return (
    <DashboardShell title="Publish" subtitle="Review readiness and publish the building visitor experience." activeHref="/dashboard/publish">
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Publish checklist</h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            <li className="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2">Building record is complete</li>
            <li className="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2">Wayfinding graph is mapped</li>
            <li className="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2">Accessible route logic is ready</li>
            <li className="rounded-2xl border border-slate-800 bg-slate-950/60 px-3 py-2">QR links are active</li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Publishing status</h2>
          <p className={`mt-3 text-sm ${validation.valid ? "text-emerald-300" : "text-amber-300"}`}>
            {validation.summary}
          </p>
          <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-200">
            <p className="font-medium">Current release</p>
            <p className="mt-1">{buildingConfig.name} · v{buildingConfig.version}</p>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
