import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { buildingConfig } from "@/lib/building-data";
import { requireAdminSession } from "@/lib/admin-auth";

export default async function BuildingPage() {
  await requireAdminSession();

  return (
    <DashboardShell title="Building" subtitle="Edit the core building profile and address metadata." activeHref="/dashboard/building">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Building profile</h2>
          <div className="mt-4 space-y-4 text-sm text-slate-300">
            <Field label="Name" value={buildingConfig.name} />
            <Field label="Slug" value={buildingConfig.slug} />
            <Field label="Address" value={buildingConfig.address} />
            <Field label="Time zone" value={buildingConfig.timezone} />
            <Field label="Status" value={buildingConfig.status} />
            <Field label="Version" value={`v${buildingConfig.version}`} />
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Map metadata</h2>
          <div className="mt-4 space-y-4 text-sm text-slate-300">
            <Field label="Description" value={buildingConfig.description} />
            <Field label="Latitude" value={buildingConfig.latitude} />
            <Field label="Longitude" value={buildingConfig.longitude} />
            <Field label="Published flow" value="Visitor navigation enabled" />
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3">
      <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm text-slate-100">{value}</p>
    </div>
  );
}
