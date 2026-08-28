import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { navigationEdges, navigationNodes } from "@/lib/building-data";
import { requireAdminSession } from "@/lib/admin-auth";

export default async function NavigationPage() {
  await requireAdminSession();

  return (
    <DashboardShell title="Navigation" subtitle="Review graph nodes, edges, and route quality across the building." activeHref="/dashboard/navigation">
      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Nodes</h2>
          <div className="mt-4 space-y-3">
            {navigationNodes.map((node) => (
              <div key={node.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3 text-sm text-slate-300">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-white">{node.label}</span>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">{node.type}</span>
                </div>
                <p className="mt-2">Floor: {node.floor}</p>
                <p>Position: {node.x}, {node.y}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
          <h2 className="text-lg font-semibold text-white">Edges</h2>
          <div className="mt-4 space-y-3">
            {navigationEdges.map((edge) => (
              <div key={edge.id} className="rounded-2xl border border-slate-800 bg-slate-950/60 p-3 text-sm text-slate-300">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-medium text-white">{edge.from} → {edge.to}</span>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">{edge.type}</span>
                </div>
                <p className="mt-2">Distance: {edge.distance}m · ETA: {edge.estimatedTime}s</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
