"use client";

import { motion } from "framer-motion";
import { Menu, Sparkles } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { usePathname } from "next/navigation";

function getPageTitle(pathname: string) {
  if (pathname === "/admin") return "Dashboard";

  if (pathname === "/admin/automation-leads")
    return "Automation Leads";

  if (pathname.startsWith("/admin/automation-leads/"))
    return "Automation Lead Details";

  if (pathname.startsWith("/admin/blog"))
    return "Blog Management";

  if (pathname.startsWith("/admin/careers"))
    return "Career Management";

  if (pathname.startsWith("/admin/settings"))
    return "Settings";

  return "Administration";
}

type AdminHeaderProps = {
  onMenuClick?: () => void;
};

export default function AdminHeader({
  onMenuClick,
}: AdminHeaderProps) {
  const pathname = usePathname();

  const pageTitle = getPageTitle(pathname);

  const currentDate = new Date().toLocaleDateString(
    "en-NZ",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-[#191814]/80 backdrop-blur-3xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(181,137,45,0.08),transparent_35%)]" />

      <div className="relative flex h-24 items-center justify-between px-6 md:px-10">
        {/* LEFT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="flex items-center gap-4"
        >
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/[0.06] bg-white/[0.03] text-white transition hover:bg-white/[0.06] lg:hidden"
          >
            <Menu size={20} />
          </button>

          <div>
            <p className="text-[11px] uppercase tracking-[0.45em] text-[#B5892D]/70">
              Pakhreen Administration
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-[-0.04em] text-white">
              {pageTitle}
            </h1>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{
            opacity: 0,
            y: 15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="hidden items-center gap-4 md:flex"
        >
          {/* SYSTEM STATUS */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-5 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#B5892D]/10">
                <Sparkles
                  size={16}
                  className="text-[#B5892D]"
                />
              </div>

              <div>
                <p className="text-xs text-white/40">
                  System Status
                </p>

                <p className="text-sm font-medium text-white">
                  Operational
                </p>
              </div>
            </div>
          </div>

          {/* DATE */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-5 py-3 backdrop-blur-xl">
            <p className="text-xs text-white/40">
              Today
            </p>

            <p className="text-sm font-medium text-white">
              {currentDate}
            </p>
          </div>

          {/* ACCOUNT */}
          <div className="rounded-2xl border border-white/[0.06] bg-white/[0.03] px-5 py-3 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "h-11 w-11",
                  },
                }}
              />

              <div>
                <p className="text-xs text-white/40">
                  Account
                </p>

                <p className="text-sm font-medium text-white">
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
}
