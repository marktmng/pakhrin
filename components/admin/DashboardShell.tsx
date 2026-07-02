"use client";

import { useState, type ReactNode } from "react";

import MobileSidebarDrawer from "@/components/dashboard/MobileSidebarDrawer";

import AdminHeader from "./AdminHeader";
import AdminSidebar from "./AdminSidebar";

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
    <div className="relative min-h-screen overflow-hidden bg-[#191814] text-white">
      {/* BACKGROUND GLOW */}
      <div className="absolute left-[-15rem] top-[-10rem] h-[40rem] w-[40rem] rounded-full bg-[#B5892D]/10 blur-[180px]" />

      <div className="absolute bottom-[-15rem] right-[-10rem] h-[40rem] w-[40rem] rounded-full bg-[#B5892D]/10 blur-[200px]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(181,137,45,0.12) 1px, transparent 1px),
              linear-gradient(90deg, rgba(181,137,45,0.12) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.65))]" />

      <div className="relative z-10 flex min-h-screen">
        {/* SIDEBAR */}
        <AdminSidebar />

        <MobileSidebarDrawer
          open={sidebarOpen}
          onClose={closeSidebar}
        >
          <AdminSidebar
            variant="drawer"
            onNavigate={closeSidebar}
          />
        </MobileSidebarDrawer>

        {/* CONTENT */}
        <div className="flex min-w-0 flex-1 flex-col">
          <AdminHeader
            onMenuClick={() =>
              setSidebarOpen(true)
            }
          />

          <main className="min-w-0 flex-1 px-6 py-8 md:px-10 lg:px-14">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
