
"use client";

import { useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { DashboardHeader } from "./DashboardHeader";
import { DashboardSidebar } from "./DashboardSidebar";

interface DashboardShellProps {
  children: ReactNode;
}

const pageTitles: Record<string, string> = {
  "/dashboard": "Vue d'ensemble",
  "/dashboard/servers": "Serveurs",
  "/dashboard/members": "Membres",
  "/dashboard/moderation": "Modération",
  "/dashboard/activity": "Activité",
  "/dashboard/settings": "Paramètres",
};

export function DashboardShell({ children }: DashboardShellProps) {
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const title = pageTitles[pathname] ?? "Dashboard";

  return (
    <div className="flex min-h-screen bg-[#101012] text-white">
      <DashboardSidebar
        activePath={pathname}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          title={title}
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
