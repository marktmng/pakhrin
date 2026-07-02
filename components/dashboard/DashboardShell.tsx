"use client";

import { useState, type ReactNode } from "react";

import DashboardHeader from "./DashboardHeader";
import DashboardSidebar from "./DashboardSidebar";
import MobileSidebarDrawer from "./MobileSidebarDrawer";

interface DashboardShellProps {
  children: ReactNode;
}

export default function DashboardShell({
  children,
}: DashboardShellProps) {
  const [
    sidebarOpen,
    setSidebarOpen,
  ] = useState(false);

  const closeSidebar = () =>
    setSidebarOpen(false);

  return (
    <div className="flex min-h-screen bg-[#191814] text-white">
      <DashboardSidebar />

      <MobileSidebarDrawer
        open={sidebarOpen}
        onClose={closeSidebar}
      >
        <DashboardSidebar
          variant="drawer"
          onNavigate={closeSidebar}
        />
      </MobileSidebarDrawer>

      <div className="flex flex-1 flex-col">
        <DashboardHeader
          onMenuClick={() =>
            setSidebarOpen(true)
          }
        />

        <main className="flex-1 p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
