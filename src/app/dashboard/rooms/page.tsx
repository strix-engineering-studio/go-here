import { DashboardShell } from "@/components/dashboard/dashboard-shell";
import { rooms } from "@/lib/building-data";
import { requireAdminSession } from "@/lib/admin-auth";

export default async function RoomsPage() {
  await requireAdminSession();

  return (
    <DashboardShell title="Rooms" subtitle="Track destinations, room metadata, and accessibility state." activeHref="/dashboard/rooms">
      <div className="grid gap-4 lg:grid-cols-2">
        {rooms.map((room) => (
          <div key={room.id} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold text-white">{room.name}</h2>
                <p className="text-sm text-slate-400">{room.roomNumber}</p>
              </div>
              <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-emerald-300">{room.status}</span>
            </div>
            <p className="mt-4 text-sm text-slate-300">{room.description}</p>
            <dl className="mt-4 space-y-2 text-sm text-slate-300">
              <div className="flex justify-between"><dt>Floor</dt><dd>{room.floor}</dd></div>
              <div className="flex justify-between"><dt>Category</dt><dd>{room.category}</dd></div>
              <div className="flex justify-between"><dt>Accessible</dt><dd>{room.accessible ? "Yes" : "No"}</dd></div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-2">
              {room.aliases.map((alias) => (
                <span key={alias} className="rounded-full border border-slate-700 bg-slate-950 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">{alias}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </DashboardShell>
  );
}
