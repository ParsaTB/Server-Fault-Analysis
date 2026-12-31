import { Activity, CircleHelp } from "lucide-react";

export function Topbar() {
  return (
    <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border px-5 sm:px-8">
      <div>
        <p className="text-xs text-muted">
          Workspace / <span className="text-foreground">Overview</span>
        </p>

        <h1 className="mt-1 text-lg font-semibold tracking-tight sm:text-xl">
          Server Fault Analysis
        </h1>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-full border border-border bg-surface px-3 py-2 sm:flex">
          <span className="size-1.5 rounded-full bg-success" />
          <span className="text-xs text-muted">Live calculations</span>
        </div>

        <button
          type="button"
          aria-label="Project information"
          className="flex size-9 items-center justify-center rounded-xl border border-border bg-surface text-muted transition-colors hover:text-foreground"
        >
          <CircleHelp size={17} />
        </button>

        <div className="flex size-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
          <Activity size={18} />
        </div>
      </div>
    </header>
  );
}
