"use client";

import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Calendar,
  ChevronDown,
  ChevronUp,
  Globe,
  Loader2,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import AutomationStatusBadge from "@/components/admin/AutomationStatusBadge";
import RecommendationCards from "@/components/automation-finder/RecommendationCards";
import type { PublicAutomationAnalysis } from "@/lib/automation/types";

const DASHBOARD_POLL_INTERVAL_MS = 5000;

function formatSubmissionDate(isoDate: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(isoDate));
  } catch {
    return isoDate;
  }
}

export default function AutomationAnalysisHistory() {
  const [analyses, setAnalyses] = useState<PublicAutomationAnalysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const loadAnalyses = useCallback(async (isInitial = false) => {
    try {
      const response = await fetch("/api/dashboard/automation-analyses", {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Unable to load automation analysis history.");
      }

      const data = (await response.json()) as {
        analyses?: PublicAutomationAnalysis[];
      };

      const nextAnalyses = Array.isArray(data.analyses) ? data.analyses : [];
      setAnalyses(nextAnalyses);
      setError(null);

      if (isInitial) {
        const firstCompleted = nextAnalyses.find(
          (item) =>
            item.analysisStatus === "COMPLETED" &&
            item.recommendations &&
            item.recommendations.length > 0
        );
        if (firstCompleted) {
          setExpandedId(firstCompleted.id);
        }
      }
    } catch {
      if (isInitial) {
        setError(
          "Unable to load your automation analysis history right now. Please refresh shortly."
        );
      }
    } finally {
      if (isInitial) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void loadAnalyses(true);
  }, [loadAnalyses]);

  const hasActiveAnalysis = analyses.some(
    (item) =>
      item.analysisStatus === "PENDING" || item.analysisStatus === "PROCESSING"
  );

  useEffect(() => {
    if (!hasActiveAnalysis) {
      return;
    }

    const intervalId = window.setInterval(() => {
      void loadAnalyses(false);
    }, DASHBOARD_POLL_INTERVAL_MS);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [hasActiveAnalysis, loadAnalyses]);

  return (
    <section
      aria-labelledby="automation-history-heading"
      className="rounded-3xl border border-[#B5892D]/10 bg-gradient-to-br from-[#B5892D]/10 to-transparent p-6 md:p-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
            Automation Finder
          </p>
          <h2
            id="automation-history-heading"
            className="mt-2 text-2xl font-semibold text-white"
          >
            Automation Analysis History
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-white/55">
            View your submitted business websites, live processing status, and
            tailored AI automation recommendations.
          </p>
        </div>

        <Link
          href="/automation-finder"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-2xl border border-[#B5892D]/40 bg-[#B5892D]/15 px-5 py-3 text-sm font-medium text-[#EFDAAD] transition hover:border-[#B5892D] hover:bg-[#B5892D]/25"
        >
          <Sparkles size={15} className="text-[#B5892D]" />
          <span>New Analysis</span>
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="flex items-center justify-center gap-3 rounded-2xl border border-white/[0.06] bg-black/25 px-6 py-12 text-sm text-white/60">
            <Loader2 className="h-4 w-4 animate-spin text-[#B5892D]" />
            <span>Loading your automation analyses...</span>
          </div>
        ) : error ? (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-red-500/25 bg-red-500/10 p-5 text-sm text-red-300"
          >
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        ) : analyses.length === 0 ? (
          <div className="rounded-2xl border border-white/[0.06] bg-black/25 p-8 text-center">
            <p className="text-base font-medium text-white">
              No automation analyses yet
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-white/50">
              Submit your business website in the Pakhreen Automation Finder to
              receive three tailored AI workflow recommendations.
            </p>
            <Link
              href="/automation-finder"
              className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-[#B5892D] bg-[#B5892D] px-5 py-2.5 text-sm font-semibold text-[#0E120E] transition hover:bg-[#EFDAAD]"
            >
              <span>Analyze My Website</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {analyses.map((analysis) => {
              const hasRecommendations =
                analysis.analysisStatus === "COMPLETED" &&
                Boolean(analysis.recommendations?.length);
              const isExpanded = expandedId === analysis.id;

              return (
                <div
                  key={analysis.id}
                  className="rounded-2xl border border-white/[0.08] bg-black/30 p-5 transition hover:border-[#B5892D]/30 md:p-6"
                >
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-3">
                        <AutomationStatusBadge
                          status={analysis.analysisStatus}
                        />
                        {analysis.businessType && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B5892D]/25 bg-[#B5892D]/10 px-3 py-1 text-xs text-[#EFDAAD]">
                            <Building2 size={12} className="text-[#B5892D]" />
                            <span>{analysis.businessType}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-base font-medium text-white">
                        <Globe
                          size={16}
                          className="shrink-0 text-[#B5892D]"
                        />
                        <span className="truncate">{analysis.websiteUrl}</span>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-white/45">
                        <Calendar size={13} />
                        <span>
                          Submitted {formatSubmissionDate(analysis.createdAt)}
                        </span>
                      </div>
                    </div>

                    {hasRecommendations && (
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isExpanded ? null : analysis.id)
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-[#B5892D]/30 bg-[#B5892D]/10 px-4 py-2.5 text-xs font-medium text-[#EFDAAD] transition hover:border-[#B5892D]/60 hover:bg-[#B5892D]/20"
                      >
                        <span>
                          {isExpanded
                            ? "Hide Recommendations"
                            : "View Recommendations"}
                        </span>
                        {isExpanded ? (
                          <ChevronUp size={14} />
                        ) : (
                          <ChevronDown size={14} />
                        )}
                      </button>
                    )}
                  </div>

                  {(analysis.analysisStatus === "PENDING" ||
                    analysis.analysisStatus === "PROCESSING") && (
                    <div className="mt-4 rounded-xl border border-[#B5892D]/20 bg-[#B5892D]/[0.06] px-4 py-3 text-xs leading-relaxed text-white/70">
                      {analysis.analysisStatus === "PENDING"
                        ? "Your request is queued and will begin processing shortly. Analysis typically takes 3–5 minutes, and this page updates automatically."
                        : "Your business website is currently being analyzed. Results typically take 3–5 minutes and will appear here automatically once complete."}
                    </div>
                  )}

                  {analysis.analysisStatus === "FAILED" && (
                    <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs leading-relaxed text-red-200/90">
                      <AlertTriangle
                        size={14}
                        className="mt-0.5 shrink-0 text-red-300"
                      />
                      <span>
                        {analysis.errorMessage ||
                          "We were unable to complete the automated analysis for this website."}
                      </span>
                    </div>
                  )}

                  {hasRecommendations &&
                    isExpanded &&
                    analysis.recommendations && (
                      <div className="mt-6 border-t border-white/[0.08] pt-6">
                        <RecommendationCards
                          recommendations={analysis.recommendations}
                        />
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
