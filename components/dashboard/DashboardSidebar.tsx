"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { motion } from "framer-motion";

import {
  ChevronRight,
  CreditCard,
  LayoutDashboard,
  Settings,
  User
} from "lucide-react";

const links = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Profile",
    href: "/dashboard/profile",
    icon: User,
  },
  {
    title: "Billing",
    href: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

type DashboardSidebarProps = {
  variant?: "desktop" | "drawer";
  onNavigate?: () => void;
};

export default function DashboardSidebar({
  variant = "desktop",
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const isDrawer = variant === "drawer";

  return (
    <aside
      className={`relative border-r border-white/[0.06] bg-white/[0.02] backdrop-blur-3xl ${
        isDrawer
          ? "flex h-full w-full flex-col overflow-y-auto"
          : "hidden w-[320px] lg:flex lg:flex-col"
      }`}
    >
      <div className="absolute left-0 top-0 h-full w-full bg-[radial-gradient(circle_at_top_left,rgba(181,137,45,0.08),transparent_40%)]" />

      {/* Logo Area */}
        <div className="relative border-b border-white/[0.06] p-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-[11px] uppercase tracking-[0.45em] text-[#B5892D]/70">
              Client Portal
            </p>

            <Link
              href="/dashboard"
              onClick={(e) => {
                onNavigate?.();

                if (pathname === "/dashboard") {
                  e.preventDefault();
                  window.location.reload();
                }
              }}
              className="mt-4 block"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="relative h-[40px] w-full overflow-hidden"
              >
                <Image
                  src="/assets/darkLogo.png"
                  alt="Pakhreen"
                  fill
                  sizes="256px"
                  priority
                  className="object-contain object-left"
                />

                <motion.div
                  animate={{
                    opacity: [0.25, 0.9, 0.25],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/assets/goldLogo.png"
                    alt="Pakhreen"
                    fill
                    sizes="256px"
                    priority
                    className="object-contain object-left"
                  />
                </motion.div>

                <motion.div
                  animate={{
                    x: ["-100%", "300%"],
                  }}
                  transition={{
                    duration: 3.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="
                    absolute
                    inset-y-0
                    w-20
                    bg-gradient-to-r
                    from-transparent
                    via-white/20
                    to-transparent
                    skew-x-[-20deg]
                  "
                />
              </motion.div>
            </Link>

            <p className="mt-2 text-sm text-white/40">
              Customer Workspace
            </p>
          </motion.div>
        </div>

      <div className="relative flex-1 px-5 py-8">
        <div className="space-y-2">
          {links.map((item, index) => {
            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(
                item.href + "/"
              );

            return (
              <motion.div
                key={item.href}
                initial={{
                  opacity: 0,
                  x: -20,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                }}
                transition={{
                  delay: index * 0.08,
                }}
              >
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={`group relative flex items-center justify-between overflow-hidden rounded-2xl px-5 py-4 transition-all duration-300 ${
                    active
                      ? "border border-[#B5892D]/20 bg-[#B5892D]/10"
                      : "border border-transparent hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="relative z-10 flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                        active
                          ? "bg-[#B5892D]/15"
                          : "bg-white/[0.03]"
                      }`}
                    >
                      <Icon
                        size={18}
                        className={
                          active
                            ? "text-[#B5892D]"
                            : "text-white/50"
                        }
                      />
                    </div>

                    <span
                      className={`text-sm font-medium ${
                        active
                          ? "text-white"
                          : "text-white/60"
                      }`}
                    >
                      {item.title}
                    </span>
                  </div>

                  <ChevronRight
                    size={16}
                    className="text-white/25"
                  />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
