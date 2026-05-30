import { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { TopNavbar } from "@/components/layout/top-navbar";

export const DashboardShell = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(56,189,248,0.15),transparent_35%),radial-gradient(circle_at_80%_0%,rgba(14,165,233,0.2),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(59,130,246,0.12),transparent_35%)]" />
      <div className="flex">
        <Sidebar />
        <main className="w-full">
          <TopNavbar />
          <div className="p-4 lg:p-8">{children}</div>
        </main>
      </div>
    </div>
  );
};
