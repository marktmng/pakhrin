"use client";

import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  Calendar,
  ExternalLink,
  Globe,
  Mail,
  RefreshCw,
  Save,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import RecommendationCards from "@/components/automation-finder/RecommendationCards";
import type {
  AdminAutomationLead,
  AutomationAnalysisStatusValue,
} from "@/lib/automation/types";
import { getSafeHttpHref } from "@/lib/automation/validation";

import AutomationStatusBadge from "./AutomationStatusBadge";

interface AutomationLeadDetailProps {
  initialLead: AdminAutomationLead;
}

const STATUS_VALUES: AutomationAnalysisStatusValue[] = [
  "PENDING",
  "PROCESSING",
  "COMPLETED",
  "FAILED",
];

export default function AutomationLeadDetail({
  initialLead,
}: AutomationLeadDetailProps) {
  const router = useRouter();
  const [lead, setLead] = useState<AdminAutomationLead>(initialLead);
  const [selectedStatus, setSelectedStatus] =
    useState<AutomationAnalysisStatusValue>(initialLead.analysisStatus);

  const [savingStatus, setSavingStatus] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (
      lead.analysisStatus !== "PENDING" &&
      lead.analysisStatus !== "PROCESSING"
    ) {
      return;
    }

    const timer = window.setInterval(async () => {
      try {
        const res = await fetch(`/api/admin/automation-leads/${lead.id}`, {
          cache: "no-store",
        });
        if (!res.ok) return;
        const data = (await res.json()) as { lead?: AdminAutomationLead };
        if (data.lead) {
          setLead(data.lead);
          setSelectedStatus(data.lead.analysisStatus);
        }
      } catch {
        // Ignore transient poll errors
      }
    }, 3000);

    return () => window.clearInterval(timer);
  }, [lead.id, lead.analysisStatus]);

  const handleSaveStatus = async () => {
    try {
      setSavingStatus(true);
      setFeedback(null);

      const response = await fetch(`/api/admin/automation-leads/${lead.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          analysisStatus: selectedStatus,
        }),
      });

      const data = (await response.json()) as {
        lead?: AdminAutomationLead;
        error?: string;
      };

      if (!response.ok || !data.lead) {
        throw new Error(data.error || "Unable to update lead status.");
      }

      setLead(data.lead);
      setSelectedStatus(data.lead.analysisStatus);
      setFeedback({ type: "success", text: "Lead status updated." });
    } catch (error) {
      setFeedback({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "Unable to update lead status.",
      });
    } finally {
      setSavingStatus(false);
    }
  };

  const handleRetry = async () => {
    try {
      setRetrying(true);
      setFeedback(null);

      const response = await fetch(
        `/api/admin/automation-leads/${lead.id}/retry`,
        {
          method: "POST",
        }
      );

      const data = (await response.json()) as {
        lead?: AdminAutomationLead;
        error?: string;
      };

      if (!response.ok || !data.lead) {
        throw new Error(data.error || "Unable to retry analysis.");
      }

      setLead(data.lead);
      setSelectedStatus(data.lead.analysisStatus);
      setFeedback({
        type: "success",
        text: "Analysis re-queued on the existing lead record.",
      });
    } catch (error) {
      setFeedback({
        type: "error",
        text:
          error instanceof Error ? error.message : "Unable to retry analysis.",
      });
    } finally {
      setRetrying(false);
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Delete automation lead for ${lead.email}? This action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      setDeleting(true);
      setFeedback(null);

      const response = await fetch(`/api/admin/automation-leads/${lead.id}`, {
        method: "DELETE",
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Unable to delete lead.");
      }

      router.push("/admin/automation-leads");
      router.refresh();
    } catch (error) {
      setFeedback({
        type: "error",
        text:
          error instanceof Error ? error.message : "Unable to delete lead.",
      });
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Back + Header */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Link
            href="/admin/automation-leads"
            className="inline-flex items-center gap-2 text-sm text-[#B5892D] transition hover:text-[#EFDAAD]"
          >
            <ArrowLeft size={15} />
            <span>Back to Automation Leads</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <h1 className="text-3xl font-semibold text-white md:text-4xl">
              {lead.email}
            </h1>
            <AutomationStatusBadge status={lead.analysisStatus} />
          </div>

          <p className="mt-2 text-sm text-white/50">Lead ID: {lead.id}</p>
        </div>

        {/* Admin Actions */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5">
            <select
              value={selectedStatus}
              onChange={(e) =>
                setSelectedStatus(
                  e.target.value as AutomationAnalysisStatusValue
                )
              }
              aria-label="Update analysis status"
              className="rounded-xl bg-[#191814] px-3 py-2 text-sm text-white outline-none"
            >
              {STATUS_VALUES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handleSaveStatus}
              disabled={savingStatus || selectedStatus === lead.analysisStatus}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B5892D] px-3.5 py-2 text-xs font-semibold text-[#191814] transition hover:bg-[#EFDAAD] disabled:opacity-45"
            >
              <Save size={14} />
              <span>{savingStatus ? "Saving..." : "Update"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleRetry}
            disabled={retrying || lead.analysisStatus === "PROCESSING"}
            className="inline-flex items-center gap-2 rounded-2xl border border-[#B5892D]/35 bg-[#B5892D]/15 px-4 py-3 text-sm font-medium text-[#EFDAAD] transition hover:bg-[#B5892D]/25 disabled:opacity-45"
          >
            <RefreshCw
              size={15}
              className={retrying ? "animate-spin" : undefined}
            />
            <span>{retrying ? "Retrying..." : "Retry Analysis"}</span>
          </button>

          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex items-center gap-2 rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/20 disabled:opacity-45"
          >
            <Trash2 size={15} />
            <span>{deleting ? "Deleting..." : "Delete"}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={`rounded-2xl border px-5 py-3.5 text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
              : "border-red-500/30 bg-red-500/10 text-red-300"
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Lead Info Grid */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/40">
            <Mail size={14} className="text-[#B5892D]" />
            <span>Customer Email</span>
          </div>
          <p className="mt-3 break-all text-base font-medium text-white">
            {lead.email}
          </p>
          <p className="mt-2 text-xs text-white/50">
            Marketing consent:{" "}
            <span className="text-white/80">
              {lead.marketingConsent ? "Opted In" : "No"}
            </span>
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/40">
            <Globe size={14} className="text-[#B5892D]" />
            <span>Website URL</span>
          </div>
          <a
            href={getSafeHttpHref(lead.websiteUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1.5 break-all text-base font-medium text-[#EFDAAD] hover:underline"
          >
            <span>{lead.websiteUrl}</span>
            <ExternalLink size={14} className="shrink-0" />
          </a>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/40">
            <Building2 size={14} className="text-[#B5892D]" />
            <span>Business Category</span>
          </div>
          <p className="mt-3 text-base font-medium text-white">
            {lead.businessType || "Not yet detected"}
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-white/40">
            <Calendar size={14} className="text-[#B5892D]" />
            <span>Submission Date</span>
          </div>
          <p className="mt-3 text-base font-medium text-white">
            {new Date(lead.createdAt).toLocaleString("en-NZ")}
          </p>
          <p className="mt-2 text-xs text-white/50">
            Updated: {new Date(lead.updatedAt).toLocaleString("en-NZ")}
          </p>
        </div>
      </div>

      {lead.errorMessage && (
        <div className="flex items-start gap-3 rounded-3xl border border-red-500/25 bg-red-500/10 p-6 text-sm text-red-200">
          <AlertTriangle size={18} className="mt-0.5 shrink-0 text-red-300" />
          <div>
            <p className="font-semibold text-red-200">Analysis Issue</p>
            <p className="mt-1 text-red-200/85">{lead.errorMessage}</p>
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-white">
          Generated Automation Recommendations
        </h2>

        {lead.recommendations && lead.recommendations.length > 0 ? (
          <RecommendationCards
            recommendations={lead.recommendations}
            compact
          />
        ) : (
          <div className="rounded-3xl border border-dashed border-white/15 bg-white/[0.02] p-10 text-center">
            <p className="text-base font-medium text-white/80">
              No recommendations stored yet.
            </p>
            <p className="mt-2 text-sm text-white/45">
              {lead.analysisStatus === "PENDING" ||
              lead.analysisStatus === "PROCESSING"
                ? "The analysis workflow is currently processing this submission."
                : "Use Retry Analysis above once the n8n workflow is connected to generate three tailored recommendations."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
