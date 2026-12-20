"use client";

import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Gauge,
  Workflow,
} from "lucide-react";

import type {
  AutomationRecommendation,
  ImplementationComplexity,
} from "@/lib/automation/types";

interface RecommendationCardsProps {
  recommendations: AutomationRecommendation[];
  compact?: boolean;
}

const complexityStyles: Record<
  ImplementationComplexity,
  { badge: string; dot: string }
> = {
  Low: {
    badge: "border-emerald-400/30 bg-emerald-500/10 text-emerald-300",
    dot: "bg-emerald-400",
  },
  Medium: {
    badge: "border-[#B68A2D]/40 bg-[#B68A2D]/15 text-[#EFDAAD]",
    dot: "bg-[#B68A2D]",
  },
  High: {
    badge: "border-amber-400/35 bg-amber-500/10 text-amber-300",
    dot: "bg-amber-400",
  },
};

export default function RecommendationCards({
  recommendations,
  compact = false,
}: RecommendationCardsProps) {
  return (
    <div className="grid gap-6">
      {recommendations.map((item, index) => {
        const numberLabel = String(index + 1).padStart(2, "0");
        const style = complexityStyles[item.complexity] ?? complexityStyles.Medium;

        return (
          <motion.article
            key={`${numberLabel}-${item.title}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.1 }}
            className={`group relative overflow-hidden rounded-3xl border border-[#B68A2D]/20 bg-white/[0.03] backdrop-blur-md md:backdrop-blur-xl transition-all duration-300 hover:border-[#B68A2D]/45 ${
              compact ? "p-6" : "p-7 md:p-9"
            }`}
          >
            <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[#B68A2D]/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative z-10">
              {/* Top row: Index + Title + Complexity */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#B68A2D]/30 bg-[#B68A2D]/15 text-base font-bold tracking-wider text-[#EFDAAD]">
                    {numberLabel}
                  </span>

                  <div>
                    <p className="text-[11px] uppercase tracking-[0.28em] text-[#B68A2D]/75">
                      Opportunity {numberLabel}
                    </p>
                    <h3 className="mt-1 text-xl font-semibold tracking-tight text-white md:text-2xl">
                      {item.title}
                    </h3>
                  </div>
                </div>

                <span
                  className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium ${style.badge}`}
                >
                  <Gauge className="h-3.5 w-3.5" />
                  <span>{item.complexity} Complexity</span>
                </span>
              </div>

              {/* Description */}
              <p className="mt-5 text-sm leading-relaxed text-gray-200 md:text-base">
                {item.description}
              </p>

              {/* Detail Grid */}
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-white/[0.07] bg-black/25 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B68A2D]">
                    <AlertCircle className="h-3.5 w-3.5" />
                    <span>Business Problem</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {item.businessProblem}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-black/25 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B68A2D]">
                    <Workflow className="h-3.5 w-3.5" />
                    <span>How It Operates</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {item.workflowOperation}
                  </p>
                </div>

                <div className="rounded-2xl border border-white/[0.07] bg-black/25 p-4">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-emerald-300/90">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Expected Benefits</span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                    {item.expectedBenefits}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white/35">
                <Cpu className="h-3.5 w-3.5 text-[#B68A2D]/70" />
                <span>Tailored to submitted business operations</span>
              </div>
            </div>
          </motion.article>
        );
      })}
    </div>
  );
}
