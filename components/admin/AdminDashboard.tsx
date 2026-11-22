"use client";

import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Briefcase,
  CheckCircle2,
  Clock,
  Cloud,
  Database,
  FileText,
  Globe,
  Settings,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

import type { AutomationLeadsSummary } from "@/lib/automation/types";

interface AdminDashboardProps {
  automationSummary?: AutomationLeadsSummary;
}

export default function AdminDashboard({
  automationSummary = {
    total: 0,
    pending: 0,
    processing: 0,
    completed: 0,
    failed: 0,
  },
}: AdminDashboardProps) {
  const stats = [
            {
              title: "Blog Management",
              value: "Ready",
              icon: FileText,
              href: "/admin/blog",
            },
            {
              title: "Career Management",
              value: "Ready",
              icon: Briefcase,
              href: "/admin/careers",
            },
            {
              title: "Applications",
              value: "Manage",
              icon: Briefcase,
              href: "/admin/applications",
            },
            {
              title: "Site Settings",
              value: "Configured",
              icon: Settings,
              href: "/admin/settings",
            },
            {
              title: "System Status",
              value: "Operational",
              icon: ShieldCheck,
            },
          ];

  const actions = [
    {
      title: "Automation Leads",
      description:
        "Review business automation analyses, recommendations and retry failed runs.",
      href: "/admin/automation-leads",
      icon: Bot,
    },
    {
      title: "Create Blog",
      description:
        "Publish articles, insights and company updates.",
      href: "/admin/blog/new",
      icon: FileText,
    },
    {
      title: "Create Career",
      description:
        "Add new job opportunities to the careers page.",
      href: "/admin/careers/new",
      icon: Briefcase,
    },
    {
      title: "Site Settings",
      description:
        "Manage social links, contact details and platform settings.",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  const automationCards = [
    {
      title: "Total Automation Leads",
      value: automationSummary.total,
      icon: Bot,
      href: "/admin/automation-leads",
      accent: "text-[#B5892D]",
    },
    {
      title: "Pending Analyses",
      value: automationSummary.pending + automationSummary.processing,
      icon: Clock,
      href: "/admin/automation-leads?status=PENDING",
      accent: "text-amber-300",
    },
    {
      title: "Completed Analyses",
      value: automationSummary.completed,
      icon: CheckCircle2,
      href: "/admin/automation-leads?status=COMPLETED",
      accent: "text-emerald-400",
    },
    {
      title: "Failed Analyses",
      value: automationSummary.failed,
      icon: AlertTriangle,
      href: "/admin/automation-leads?status=FAILED",
      accent: "text-red-400",
    },
  ];

  const systems = [
    {
      title: "Database",
      status: "Connected",
      icon: Database,
    },
    {
      title: "Cloudflare R2",
      status: "Connected",
      icon: Cloud,
    },
    {
      title: "Website",
      status: "Online",
      icon: Globe,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Hero */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <p className="text-xs uppercase tracking-[0.45em] text-[#B5892D]/70">
          Pakhreen Administration
        </p>

        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-white md:text-6xl">
          Control Center
        </h1>

        <p className="mt-6 max-w-3xl text-lg text-white/50">
          Centralized management for blogs,
          careers, infrastructure and platform
          configuration.
        </p>
      </motion.div>

      {/* Stats */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((item, index) => {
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
                        Open Manager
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

      {/* Automation Finder Summary */}
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-white">
            Automation Leads Overview
          </h2>

          <Link
            href="/admin/automation-leads"
            className="inline-flex items-center gap-2 text-sm text-[#B5892D] transition hover:text-[#EFDAAD]"
          >
            <span>View All Leads</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {automationCards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.title} href={card.href}>
                <div className="group rounded-3xl border border-[#B5892D]/15 bg-white/[0.03] p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#B5892D]/40">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#B5892D]/15">
                    <Icon size={20} className={card.accent} />
                  </div>
                  <p className="text-sm text-white/50">{card.title}</p>
                  <p className="mt-2 text-3xl font-semibold text-white">
                    {card.value}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-6 text-2xl font-semibold text-white">
          Quick Actions
        </h2>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {actions.map((action, index) => {
            const Icon = action.icon;

            return (
              <motion.div
                key={action.title}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: 0.2 + index * 0.1,
                }}
              >
                <Link
                  href={action.href}
                  className="
                    group
                    block
                    rounded-3xl
                    border
                    border-[#B5892D]/10
                    bg-white/[0.03]
                    p-8
                    transition-all
                    duration-300
                    hover:border-[#B5892D]/40
                    hover:bg-[#B5892D]/5
                  "
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
                    <Icon
                      size={24}
                      className="text-[#B5892D]"
                    />
                  </div>

                  <h3 className="text-xl font-semibold text-white">
                    {action.title}
                  </h3>

                  <p className="mt-3 text-white/50">
                    {action.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-[#B5892D]">
                    <span>Open</span>

                    <ArrowRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* System Overview */}
      <div>
        <h2 className="mb-6 text-2xl font-semibold text-white">
          Infrastructure Status
        </h2>

        <div className="grid gap-6 lg:grid-cols-3">
          {systems.map((system) => {
            const Icon = system.icon;

            return (
              <div
                key={system.title}
                className="
                  rounded-3xl
                  border
                  border-[#B5892D]/10
                  bg-white/[0.03]
                  p-8
                "
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B5892D]/15">
                    <Icon
                      size={20}
                      className="text-[#B5892D]"
                    />
                  </div>

                  <div>
                    <h3 className="font-medium text-white">
                      {system.title}
                    </h3>

                    <p className="text-sm text-[#B5892D]">
                      {system.status}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer Note */}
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
          Platform Operational
        </h3>

        <p className="mt-3 max-w-2xl text-white/50">
          All administrative systems are
          functioning normally. Continue
          managing content, careers and
          platform configuration from the
          control center.
        </p>
      </div>
    </div>
  );
}