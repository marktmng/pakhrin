"use client";

import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";

function getPageTitle(pathname: string) {
  if (pathname === "/dashboard")
    return "Dashboard";

  if (pathname.startsWith("/dashboard/profile"))
    return "Profile";

  if (pathname.startsWith("/dashboard/projects"))
    return "Projects";

  if (pathname.startsWith("/dashboard/billing"))
    return "Billing";

  if (pathname.startsWith("/dashboard/settings"))
    return "Settings";

  return "Client Portal";
}

export default function DashboardHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#191814]/80 backdrop-blur-3xl">
      <div className="flex h-24 items-center justify-between px-6 md:px-10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.45em] text-[#B5892D]/70">
            Pakhreen Client Portal
          </p>

          <h1 className="mt-2 text-3xl font-semibold text-white">
            {getPageTitle(pathname)}
          </h1>
        </div>

        <UserButton />
      </div>
    </header>
  );
}