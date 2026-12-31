import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";


interface DashboardShellProps {
  children: ReactNode;
}

export function DashboardShell({
  children,
}: DashboardShellProps) {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar />

        <main className="w-full flex-1 px-5 py-7 sm:px-8 sm:py-9">
          <div className="mx-auto w-full max-w-360">
            {children}
          </div>
        </main>

        <footer className="border-t border-border px-5 py-5 text-center sm:px-8">
          <p className="text-xs text-muted-foreground">
            Server Fault Probability Analysis · Engineering Probability
          </p>
        </footer>
      </div>
    </div>
  );
}