"use client";

import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CreditCard,
  Settings,
  ShieldCheck,
  User,
} from "lucide-react";
import Link from "next/link";

import AutomationAnalysisHistory from "./AutomationAnalysisHistory";

export default function UserDashboard() {
  const { user } = useUser();

  const firstName =
    user?.firstName ||
    user?.fullName?.split(" ")[0] ||
    "there";

  const cards = [
    {
      title: "Profile",
      value: "Manage",
      icon: User,
      href: "/dashboard/profile",
    },
    {
      title: "Billing",
      value: "View",
      icon: CreditCard,
      href: "/dashboard/billing",
    },
    {
      title: "Settings",
      value: "Configure",
      icon: Settings,
      href: "/dashboard/settings",
    },
    {
      title: "Account Status",
      value: "Active",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <motion.div
        initial={{
          opacity: 0,
          y: 25,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
        }}
      >
        <p className="text-xs uppercase tracking-[0.45em] text-[#B5892D]/70">
          Client Portal
        </p>

        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white md:text-6xl">
          Welcome, {firstName}
        </h1>

        <p className="mt-6 max-w-3xl text-lg text-white/50">
          Manage your account,
          profile information and
          billing details from your
          personal workspace.
        </p>
      </motion.div>

      {/* Dashboard Cards */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {cards.map((item, index) => {
          const Icon = item.icon;

          const Card = (
            <motion.div
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-[#B5892D]/10
                bg-gradient-to-br
                from-[#B5892D]/10
                to-transparent
                p-6
                backdrop-blur-xl
                transition-all
                duration-300
                hover:border-[#B5892D]/40
                hover:-translate-y-1
              "
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#B5892D]/20 blur-3xl" />
              </div>

              <div className="relative">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B5892D]/15">
                  <Icon
                    size={22}
                    className="text-[#B5892D]"
                  />
                </div>

                <p className="text-sm text-white/50">
                  {item.title}
                </p>

                <h3 className="mt-2 text-2xl font-semibold text-white">
                  {item.value}
                </h3>

                {item.href && (
                  <div className="mt-4 flex items-center gap-2 text-[#B5892D]">
                    <span className="text-sm">
                      Open
                    </span>

                    <ArrowRight
                      size={14}
                      className="
                        transition-transform
                        duration-300
                        group-hover:translate-x-1
                      "
                    />
                  </div>
                )}
              </div>
            </motion.div>
          );

          if (item.href) {
            return (
              <Link
                key={item.title}
                href={item.href}
              >
                {Card}
              </Link>
            );
          }

          return (
            <div key={item.title}>
              {Card}
            </div>
          );
        })}
      </div>

      {/* Automation Analysis History */}
      <AutomationAnalysisHistory />

      {/* Overview */}
      <div
        className="
          rounded-3xl
          border
          border-[#B5892D]/10
          bg-gradient-to-r
          from-[#B5892D]/10
          to-transparent
          p-8
        "
      >
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          PAKHREEN
        </p>

        <h3 className="mt-3 text-2xl font-semibold text-white">
          Client Workspace
        </h3>

        <p className="mt-3 max-w-2xl text-white/50">
          Access your account,
          billing information and
          future project updates from
          one centralized portal.
        </p>
      </div>
    </div>
  );
}