"use client";

import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Eye,
  Mail,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import type {
  AdminAutomationLead,
  AutomationAnalysisStatusValue,
  AutomationLeadsSummary,
} from "@/lib/automation/types";
import { getSafeHttpHref } from "@/lib/automation/validation";

import AutomationStatusBadge from "./AutomationStatusBadge";

interface AutomationLeadsTableProps {
  initialLeads: AdminAutomationLead[];
  initialTotal: number;
  initialTotalPages: number;
  initialSummary: AutomationLeadsSummary;
  initialStatusFilter?: string;
  schemaReady: boolean;
}

const STATUS_OPTIONS: Array<{
  value: "ALL" | AutomationAnalysisStatusValue;
  label: string;
}> = [
  { value: "ALL", label: "All Statuses" },
  { value: "PENDING", label: "Pending" },
  { value: "PROCESSING", label: "Processing" },
  { value: "COMPLETED", label: "Completed" },
  { value: "FAILED", label: "Failed" },
];

const PAGE_LIMIT = 15;

export default function AutomationLeadsTable({
  initialLeads,
  initialTotal,
  initialTotalPages,
  initialSummary,
  initialStatusFilter = "ALL",
  schemaReady,
}: AutomationLeadsTableProps) {
  const [leads, setLeads] = useState<AdminAutomationLead[]>(initialLeads);
  const [summary, setSummary] =
    useState<AutomationLeadsSummary>(initialSummary);
  const [total, setTotal] = useState(initialTotal);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState(initialStatusFilter);
  const [sortOrder, setSortOrder] = useState<"desc" | "asc">("desc");

  const [loading, setLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [retryingId, setRetryingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const isFirstRender = useRef(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 250);
    return () => window.clearTimeout(timer);
  }, [search]);

  const fetchLeads = useCallback(async () => {
    if (!schemaReady) return;

    try {
      setLoading(true);
      setActionError(null);

      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_LIMIT),
        sort: sortOrder,
      });

      if (debouncedSearch) {
        params.set("search", debouncedSearch);
      }

      if (statusFilter && statusFilter !== "ALL") {
        params.set("status", statusFilter);
      }

      const response = await fetch(
        `/api/admin/automation-leads?${params.toString()}`,
        { cache: "no-store" }
      );

      const data = (await response.json()) as {
        leads?: AdminAutomationLead[];
        pagination?: { total: number; totalPages: number };
        summary?: AutomationLeadsSummary;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Failed to load automation leads.");
      }

      setLeads(data.leads ?? []);
      setTotal(data.pagination?.total ?? 0);
      setTotalPages(data.pagination?.totalPages ?? 1);
      if (data.summary) {
        setSummary(data.summary);
      }
    } catch (error) {
      setActionError(
        error instanceof Error
          ? error.message
          : "Unable to load automation leads."
      );
    } finally {
      setLoading(false);
    }
  }, [schemaReady, page, sortOrder, debouncedSearch, statusFilter]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    fetchLeads();
  }, [fetchLeads]);

  const handleRetry = async (leadId: string) => {
    try {
      setRetryingId(leadId);
      setActionError(null);

      const response = await fetch(
        `/api/admin/automation-leads/${leadId}/retry`,
        { method: "POST" }
      );

      const data = (await response.json()) as {
        lead?: AdminAutomationLead;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(data.error || "Unable to retry analysis.");
      }

      await fetchLeads();
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Unable to retry analysis."
      );
    } finally {
      setRetryingId(null);
    }
  };

  const handleDelete = async (lead: AdminAutomationLead) => {
    const confirmed = window.confirm(
      `Delete automation lead for ${lead.email} (${lead.websiteUrl})? This cannot be undone.`
    );
    if (!confirmed) return;

    try {
      setDeletingId(lead.id);
      setActionError(null);

      const response = await fetch(`/api/admin/automation-leads/${lead.id}`, {
        method: "DELETE",
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        throw new Error(data.error || "Unable to delete lead.");
      }

      await fetchLeads();
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Unable to delete lead."
      );
    } finally {
      setDeletingId(null);
    }
  };

  const summaryItems = [
    { label: "Total Leads", value: summary.total, accent: "text-white" },
    {
      label: "Pending / Processing",
      value: summary.pending + summary.processing,
      accent: "text-[#EFDAAD]",
    },
    {
      label: "Completed",
      value: summary.completed,
      accent: "text-emerald-400",
    },
    { label: "Failed", value: summary.failed, accent: "text-red-400" },
  ];

  return (
    <div className="space-y-6">
      {!schemaReady && (
        <div className="rounded-2xl border border-amber-400/30 bg-amber-500/10 p-5 text-sm text-amber-200">
          The <code className="font-mono">AutomationAnalysisLead</code> table is
          not yet in PostgreSQL. Run{" "}
          <code className="font-mono font-semibold">npx prisma db push</code>{" "}
          after backing up your database to activate live storage.
        </div>
      )}

      {/* Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryItems.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-6 py-5"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-white/45">
              {item.label}
            </p>
            <p className={`mt-2 text-3xl font-semibold ${item.accent}`}>
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.03] p-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by email or website..."
            aria-label="Search automation leads by email or website"
            className="w-full rounded-2xl border border-white/10 bg-black/25 py-3 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-[#B5892D]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by analysis status"
            className="rounded-2xl border border-white/10 bg-[#191814] px-4 py-3 text-sm text-white outline-none transition focus:border-[#B5892D]"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
              setPage(1);
            }}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/80 transition hover:border-[#B5892D]/50 hover:text-white"
          >
            <ArrowUpDown size={15} className="text-[#B5892D]" />
            <span>
              {sortOrder === "desc" ? "Newest First" : "Oldest First"}
            </span>
          </button>

          <button
            type="button"
            onClick={fetchLeads}
            disabled={loading || !schemaReady}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 text-sm text-white/80 transition hover:border-[#B5892D]/50 hover:text-white disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={loading ? "animate-spin text-[#B5892D]" : "text-[#B5892D]"}
            />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {actionError && (
        <div className="rounded-2xl border border-red-500/30 bg-red-500/10 px-5 py-3.5 text-sm text-red-300">
          {actionError}
        </div>
      )}

      {/* Results Container */}
      <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03]">
        {loading && leads.length === 0 ? (
          <div className="p-12 text-center text-white/50">
            Loading automation leads...
          </div>
        ) : leads.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-lg font-medium text-white">
              No automation leads found
            </p>
            <p className="mt-2 text-sm text-white/45">
              {debouncedSearch || statusFilter !== "ALL"
                ? "Try clearing your search query or changing the status filter."
                : "Submitted business automation analyses will appear here."}
            </p>
          </div>
        ) : (
          <>
            {/* Mobile / Tablet Cards */}
            <div className="space-y-4 p-4 xl:hidden">
              {leads.map((lead) => (
                <div
                  key={lead.id}
                  className="rounded-2xl border border-white/10 bg-black/25 p-5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium text-white">
                        {lead.email}
                      </p>
                      <a
                        href={getSafeHttpHref(lead.websiteUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-sm text-[#B5892D] hover:underline"
                      >
                        <span className="truncate">{lead.websiteUrl}</span>
                        <ExternalLink size={13} />
                      </a>
                    </div>
                    <AutomationStatusBadge status={lead.analysisStatus} />
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 text-xs text-white/60">
                    <div>
                      <p className="uppercase tracking-[0.16em] text-white/35">
                        Category
                      </p>
                      <p className="mt-1 text-sm text-white/85">
                        {lead.businessType || "Not detected"}
                      </p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.16em] text-white/35">
                        Marketing Consent
                      </p>
                      <p className="mt-1 text-sm text-white/85">
                        {lead.marketingConsent ? "Opted In" : "No"}
                      </p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.16em] text-white/35">
                        Submitted
                      </p>
                      <p className="mt-1 text-sm text-white/85">
                        {new Date(lead.createdAt).toLocaleDateString("en-NZ")}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-white/10 pt-4">
                    <Link
                      href={`/admin/automation-leads/${lead.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/5"
                    >
                      <Eye size={14} />
                      <span>Details</span>
                    </Link>

                    {lead.analysisStatus === "FAILED" && (
                      <button
                        type="button"
                        onClick={() => handleRetry(lead.id)}
                        disabled={retryingId === lead.id}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#B5892D]/35 bg-[#B5892D]/15 px-3.5 py-2 text-xs font-medium text-[#EFDAAD] hover:bg-[#B5892D]/25 disabled:opacity-50"
                      >
                        <RefreshCw
                          size={14}
                          className={
                            retryingId === lead.id ? "animate-spin" : undefined
                          }
                        />
                        <span>Retry</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(lead)}
                      disabled={deletingId === lead.id}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/25 px-3.5 py-2 text-xs font-medium text-red-300 hover:bg-red-500/10 disabled:opacity-50"
                    >
                      <Trash2 size={14} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table */}
            <div className="hidden overflow-x-auto xl:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                      Customer Email
                    </th>
                    <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                      Website
                    </th>
                    <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                      Business Category
                    </th>
                    <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                      Status
                    </th>
                    <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                      Consent
                    </th>
                    <th className="px-6 py-5 text-left text-xs uppercase tracking-[0.2em] text-white/40">
                      Submitted
                    </th>
                    <th className="px-6 py-5 text-right text-xs uppercase tracking-[0.2em] text-white/40">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="border-b border-white/5 transition hover:bg-white/[0.04]"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-2.5 text-sm text-white">
                          <Mail size={14} className="shrink-0 text-[#B5892D]" />
                          <span className="max-w-[220px] truncate">
                            {lead.email}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5">
                        <a
                          href={getSafeHttpHref(lead.websiteUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex max-w-[230px] items-center gap-1.5 text-sm text-[#EFDAAD] hover:underline"
                        >
                          <span className="truncate">{lead.websiteUrl}</span>
                          <ExternalLink size={13} className="shrink-0" />
                        </a>
                      </td>

                      <td className="px-6 py-5 text-sm text-white/75">
                        {lead.businessType || (
                          <span className="text-white/35">Pending</span>
                        )}
                      </td>

                      <td className="px-6 py-5">
                        <AutomationStatusBadge status={lead.analysisStatus} />
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            lead.marketingConsent
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-white/10 text-white/55"
                          }`}
                        >
                          {lead.marketingConsent ? "Opted In" : "No"}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-white/60">
                        {new Date(lead.createdAt).toLocaleDateString("en-NZ")}
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/automation-leads/${lead.id}`}
                            title="View lead details"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 px-3 py-2 text-xs font-medium text-white/80 transition hover:bg-white/5 hover:text-white"
                          >
                            <Eye size={14} />
                            <span>View</span>
                          </Link>

                          {lead.analysisStatus === "FAILED" && (
                            <button
                              type="button"
                              onClick={() => handleRetry(lead.id)}
                              disabled={retryingId === lead.id}
                              title="Retry failed analysis"
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#B5892D]/30 bg-[#B5892D]/15 px-3 py-2 text-xs font-medium text-[#EFDAAD] transition hover:bg-[#B5892D]/25 disabled:opacity-50"
                            >
                              <RefreshCw
                                size={14}
                                className={
                                  retryingId === lead.id
                                    ? "animate-spin"
                                    : undefined
                                }
                              />
                              <span>Retry</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleDelete(lead)}
                            disabled={deletingId === lead.id}
                            title="Delete lead"
                            className="rounded-xl border border-red-500/20 p-2 text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Pagination */}
        {total > 0 && (
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-4 text-sm text-white/60 sm:flex-row">
            <p>
              Showing page <span className="text-white">{page}</span> of{" "}
              <span className="text-white">{totalPages}</span> ({total}{" "}
              {total === 1 ? "lead" : "leads"})
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-white/80 transition hover:bg-white/5 disabled:opacity-40"
              >
                <ChevronLeft size={14} />
                <span>Previous</span>
              </button>

              <button
                type="button"
                disabled={page >= totalPages || loading}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-xl border border-white/10 px-3.5 py-2 text-xs font-medium text-white/80 transition hover:bg-white/5 disabled:opacity-40"
              >
                <span>Next</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
