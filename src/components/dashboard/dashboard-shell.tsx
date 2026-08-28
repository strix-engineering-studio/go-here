import Link from "next/link";
import { Building2, Navigation, QrCode, Map, DoorOpen, Rocket, LayoutDashboard, LogOut } from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/building", label: "Building", icon: Building2 },
  { href: "/dashboard/floors", label: "Floors", icon: Map },
  { href: "/dashboard/rooms", label: "Rooms", icon: DoorOpen },
  { href: "/dashboard/navigation", label: "Navigation", icon: Navigation },
  { href: "/dashboard/qr", label: "QR Codes", icon: QrCode },
  { href: "/dashboard/publish", label: "Publish", icon: Rocket },
];

function NavLink({ href, label, Icon, active }: { href: string; label: string; Icon: typeof LayoutDashboard; active: boolean }) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium transition ${
        active ? "bg-emerald-400 text-slate-950" : "text-slate-200 hover:bg-slate-800/80 hover:text-white"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

export function DashboardShell({ title, subtitle, children, activeHref }: { title: string; subtitle: string; children: React.ReactNode; activeHref: string }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 lg:px-8">
        <aside className="hidden w-72 shrink-0 rounded-3xl border border-slate-800 bg-slate-900/90 p-4 shadow-2xl lg:block">
          <div className="mb-6 flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-950/80 p-3">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">GoHere</p>
              <p className="mt-1 text-lg font-semibold">Admin Console</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navItems.map(({ href, label, icon: Icon }) => (
              <NavLink key={href} href={href} label={label} Icon={Icon} active={activeHref === href} />
            ))}
          </nav>

          <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-950/80 p-3 text-sm text-slate-300">
            <p className="font-medium text-white">Single-user product</p>
            <p className="mt-1 text-xs leading-6 text-slate-400">One building, one admin, one published visitor flow.</p>
          </div>

          <form action="/api/admin/logout" method="POST" className="mt-6">
            <button type="submit" className="flex w-full items-center gap-2 rounded-2xl border border-slate-700 px-3 py-2 text-sm text-slate-200 transition hover:border-rose-400 hover:text-white">
              <LogOut className="h-4 w-4" />
              Sign out
            </button>
          </form>
        </aside>

        <main className="flex-1">
          <header className="mb-6 flex items-center justify-between rounded-3xl border border-slate-800 bg-slate-900/80 p-4 shadow-xl">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">Building management</p>
              <h1 className="mt-2 text-2xl font-semibold text-white">{title}</h1>
              <p className="mt-1 text-sm text-slate-400">{subtitle}</p>
            </div>
            <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-300">
              Live
            </div>
          </header>

          <div className="space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
