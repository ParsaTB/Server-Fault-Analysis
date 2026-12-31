import Link from "next/link";
import {
  Activity,
  BarChart3,
  GitBranch,
  LayoutDashboard,
  Settings2,
  ShieldCheck,
} from "lucide-react";

const navigationItems = [
  {
    label: "Overview",
    href: "#overview",
    icon: LayoutDashboard,
  },
  {
    label: "Parameters",
    href: "#parameters",
    icon: Settings2,
  },
  {
    label: "Probability Analysis",
    href: "#analysis",
    icon: BarChart3,
  },
  {
    label: "Probability Tree",
    href: "#probability-tree",
    icon: GitBranch,
  },
];

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-border bg-surface/60 lg:flex lg:flex-col">
      <div className="flex h-20 items-center gap-3 border-b border-border px-6">
        <div className="flex size-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Activity size={21} />
        </div>

        <div>
          <p className="text-sm font-semibold tracking-tight">
            Fault Analytics
          </p>
          <p className="mt-0.5 text-xs text-muted">Probability Dashboard</p>
        </div>
      </div>

      <div className="flex-1 px-4 py-7">
        <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigationItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = index === 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "group flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-colors",
                  isActive
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted hover:bg-surface-secondary hover:text-foreground",
                ].join(" ")}
              >
                <Icon size={18} strokeWidth={1.8} />

                <span>{item.label}</span>

                {isActive && (
                  <span className="ml-auto size-1.5 rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="mt-10">
          <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            System
          </p>

          <div className="rounded-xl border border-border bg-background/60 p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck size={16} className="text-success" />
              <span className="text-xs font-medium text-foreground">
                Analysis Engine
              </span>
            </div>

            <p className="mt-2 text-xs leading-5 text-muted">
              Probability calculations are running locally in your browser.
            </p>

            <div className="mt-3 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-success" />
              <span className="text-[11px] text-success">Operational</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-border px-6 py-2.5">
        <p className="text-xs text-muted">Engineering Probability Project</p>
        <p className="mt-1 text-[11px] text-muted-foreground">
          Bayesian Inference · v1.0
        </p>
      </div>
    </aside>
  );
}
