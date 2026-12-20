"use client";

import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  Bot,
  Building2,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Mail,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

import type { PublicAutomationAnalysis } from "@/lib/automation/types";
import {
  normalizeWebsiteUrl,
  validateEmailAddress,
} from "@/lib/automation/validation";

import RecommendationCards from "./RecommendationCards";

interface AutomationFinderClientProps {
  initialAnalysis?: PublicAutomationAnalysis | null;
}

interface FieldErrors {
  websiteUrl?: string;
  email?: string;
}

const POLL_INTERVAL_MS = 3000;
const MAX_POLL_ATTEMPTS = 120;

const processingSteps = [
  "Verifying website accessibility and structure",
  "Evaluating core workflows and customer touchpoints",
  "Designing 3 tailored AI automation opportunities",
];

export default function AutomationFinderClient({
  initialAnalysis = null,
}: AutomationFinderClientProps) {
  const { isSignedIn } = useUser();

  const [websiteUrl, setWebsiteUrl] = useState(
    initialAnalysis?.websiteUrl ?? ""
  );
  const [email, setEmail] = useState("");
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analysis, setAnalysis] =
    useState<PublicAutomationAnalysis | null>(initialAnalysis);
  const [pollTimedOut, setPollTimedOut] = useState(false);
  const [dedupNotice, setDedupNotice] = useState(false);

  const submitLockRef = useRef(false);
  const pollCountRef = useRef(0);

  const syncQueryParam = useCallback((id: string | null) => {
    if (typeof window === "undefined") return;
    const url = new URL(window.location.href);
    if (id) {
      url.searchParams.set("analysisId", id);
    } else {
      url.searchParams.delete("analysisId");
    }
    window.history.replaceState({}, "", url.toString());
  }, []);

  const fetchAnalysisStatus = useCallback(async (id: string) => {
    const response = await fetch(
      `/api/automation-analysis/${encodeURIComponent(id)}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("Unable to retrieve analysis progress.");
    }

    const payload = (await response.json()) as {
      analysis?: PublicAutomationAnalysis;
    };

    if (payload.analysis) {
      setAnalysis(payload.analysis);
    }
  }, []);

  const isInProgress =
    analysis?.analysisStatus === "PENDING" ||
    analysis?.analysisStatus === "PROCESSING";

  useEffect(() => {
    if (!analysis?.id || !isInProgress) {
      return;
    }

    pollCountRef.current = 0;
    setPollTimedOut(false);

    let cancelled = false;
    const intervalId = window.setInterval(async () => {
      if (cancelled) return;

      pollCountRef.current += 1;
      if (pollCountRef.current > MAX_POLL_ATTEMPTS) {
        setPollTimedOut(true);
        window.clearInterval(intervalId);
        return;
      }

      try {
        await fetchAnalysisStatus(analysis.id);
      } catch {
        // Keep polling transiently until timeout threshold
      }
    }, POLL_INTERVAL_MS);

    return () => {
      cancelled = true;
      window.clearInterval(intervalId);
    };
  }, [analysis?.id, isInProgress, fetchAnalysisStatus]);

  const validateForm = (): boolean => {
    const nextErrors: FieldErrors = {};
    const urlResult = normalizeWebsiteUrl(websiteUrl);
    if (!urlResult.valid) {
      nextErrors.websiteUrl = urlResult.error;
    }

    const emailResult = validateEmailAddress(email);
    if (!emailResult.valid) {
      nextErrors.email = emailResult.error;
    }

    setFieldErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (submitLockRef.current || isSubmitting || isInProgress) {
      return;
    }

    setSubmitError(null);
    setDedupNotice(false);

    if (!validateForm()) {
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/automation-analysis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          websiteUrl: websiteUrl.trim(),
          email: email.trim(),
          marketingConsent,
          _hp: honeypot,
        }),
      });

      const data = (await response.json()) as {
        analysis?: PublicAutomationAnalysis;
        deduplicated?: boolean;
        error?: string;
        field?: "websiteUrl" | "email";
      };

      if (!response.ok) {
        if (data.field) {
          setFieldErrors((prev) => ({
            ...prev,
            [data.field!]: data.error || "Please check this field.",
          }));
        } else {
          setSubmitError(
            data.error ||
            "We could not start your analysis right now. Please try again."
          );
        }
        return;
      }

      if (data.analysis) {
        setAnalysis(data.analysis);
        setDedupNotice(Boolean(data.deduplicated));
        setWebsiteUrl("");
        setEmail("");
        setMarketingConsent(false);
        setHoneypot("");
        setFieldErrors({});
        syncQueryParam(data.analysis.id);
      }
    } catch {
      setSubmitError(
        "A network error occurred while submitting your request. Please try again."
      );
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setWebsiteUrl("");
    setEmail("");
    setMarketingConsent(false);
    setHoneypot("");
    setSubmitError(null);
    setFieldErrors({});
    setPollTimedOut(false);
    setDedupNotice(false);
    syncQueryParam(null);
  };

  const handleManualRefresh = async () => {
    if (!analysis?.id) return;
    setPollTimedOut(false);
    try {
      await fetchAnalysisStatus(analysis.id);
    } catch {
      setSubmitError("Unable to refresh status right now. Please try again.");
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0E120E] px-6 pb-24 pt-32 text-white md:px-20 md:pt-36">
      {/* Ambient glows matching Pakhreen homepage/site theme */}
      <div className="pointer-events-none absolute -left-32 top-0 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(182,138,45,0.14)_0%,transparent_70%)]" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(182,138,45,0.14)_0%,transparent_70%)]" />

      {/* Subtle architectural grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(182,138,45,0.22) 1px, transparent 1px),
            linear-gradient(90deg, rgba(182,138,45,0.22) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-[#B68A2D]/30 bg-[#B68A2D]/10 px-5 py-2">
            <Sparkles className="h-3.5 w-3.5 text-[#B68A2D]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#EFDAAD]">
              Pakhreen Business Automation Finder
            </span>
          </div>

          <h1 className="mx-auto mt-7 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight text-[#EFDAAD] md:text-6xl">
            Discover What You Can Automate in Your Business
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
            Every business has repetitive tasks that consume valuable time. Enter
            your business website and discover three AI automation opportunities
            that could help your business work smarter.
          </p>
        </motion.div>

        {/* Form Card — shown when idle or retrying */}
        {!analysis && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mx-auto mt-12 max-w-2xl"
          >
            <div className="relative overflow-hidden rounded-3xl border border-[#B68A2D]/25 bg-white/[0.03] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.45)] backdrop-blur-md md:backdrop-blur-2xl md:p-10">
              <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#B68A2D]/10 blur-3xl" />

              <form
                onSubmit={handleSubmit}
                noValidate
                className="relative z-10 space-y-6"
              >
                {/* Honeypot field for bot filtering */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[9999px] opacity-0"
                >
                  <label htmlFor="company-website-confirm">
                    Leave this field empty
                  </label>
                  <input
                    id="company-website-confirm"
                    name="_hp"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                {/* Website URL */}
                <div>
                  <label
                    htmlFor="websiteUrl"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-[#EFDAAD]/80"
                  >
                    Business Website URL <span className="text-[#B68A2D]">*</span>
                  </label>

                  <div className="relative">
                    <Globe className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B68A2D]/70" />
                    <input
                      id="websiteUrl"
                      name="websiteUrl"
                      type="url"
                      inputMode="url"
                      required
                      placeholder="https://yourbusiness.com"
                      value={websiteUrl}
                      onChange={(e) => {
                        setWebsiteUrl(e.target.value);
                        if (fieldErrors.websiteUrl) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            websiteUrl: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.websiteUrl)}
                      aria-describedby={
                        fieldErrors.websiteUrl ? "websiteUrl-error" : undefined
                      }
                      className={`h-14 w-full rounded-2xl border bg-black/35 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:bg-black/50 ${fieldErrors.websiteUrl
                          ? "border-red-400/60 focus:border-red-400"
                          : "border-white/10 focus:border-[#B68A2D]"
                        }`}
                    />
                  </div>

                  {fieldErrors.websiteUrl && (
                    <p
                      id="websiteUrl-error"
                      role="alert"
                      className="mt-2 text-xs text-red-400"
                    >
                      {fieldErrors.websiteUrl}
                    </p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-xs font-medium uppercase tracking-[0.22em] text-[#EFDAAD]/80"
                  >
                    Business Email Address <span className="text-[#B68A2D]">*</span>
                  </label>

                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B68A2D]/70" />
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      required
                      placeholder="you@yourbusiness.com"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            email: undefined,
                          }));
                        }
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      aria-describedby={
                        fieldErrors.email ? "email-error" : undefined
                      }
                      className={`h-14 w-full rounded-2xl border bg-black/35 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/30 focus:bg-black/50 ${fieldErrors.email
                          ? "border-red-400/60 focus:border-red-400"
                          : "border-white/10 focus:border-[#B68A2D]"
                        }`}
                    />
                  </div>

                  {fieldErrors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-2 text-xs text-red-400"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* Marketing Consent */}
                <div className="rounded-2xl border border-white/[0.08] bg-black/25 p-4">
                  <label
                    htmlFor="marketingConsent"
                    className="flex cursor-pointer items-start gap-3.5"
                  >
                    <input
                      id="marketingConsent"
                      name="marketingConsent"
                      type="checkbox"
                      checked={marketingConsent}
                      onChange={(e) => setMarketingConsent(e.target.checked)}
                      className="mt-0.5 h-4 w-4 shrink-0 rounded border-white/25 bg-black/50 accent-[#B68A2D]"
                    />
                    <span className="text-xs leading-relaxed text-white/70 md:text-sm">
                      I agree to receive occasional AI automation insights,
                      workflow case studies, and service updates from Pakhreen.
                      (Optional)
                    </span>
                  </label>
                </div>

                {submitError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
                  >
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative flex w-full items-center justify-center gap-3 overflow-hidden rounded-2xl border border-[#B68A2D] bg-[#B68A2D] px-7 py-4 text-sm font-semibold text-[#0E120E] transition-all duration-300 hover:bg-[#EFDAAD] hover:border-[#EFDAAD] hover:shadow-[0_14px_40px_rgba(182,138,45,0.28)] disabled:cursor-not-allowed disabled:opacity-70 md:text-base"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting Website for Analysis...</span>
                    </>
                  ) : (
                    <>
                      <span>Find My 3 Automation Opportunities</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-1 text-xs text-white/45">
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#B68A2D]/80" />
                    Public website analysis only
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Bot className="h-3.5 w-3.5 text-[#B68A2D]/80" />
                    3 tailored recommendations
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#B68A2D]/80" />
                    Typically takes 3–5 minutes
                  </span>
                </div>
              </form>
            </div>
          </motion.div>
        )}

        {/* Analysis In Progress State */}
        {analysis && isInProgress && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-12 max-w-2xl"
          >
            <div className="rounded-3xl border border-[#B68A2D]/30 bg-white/[0.03] p-8 text-center backdrop-blur-md md:backdrop-blur-2xl md:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B68A2D]/30 bg-[#B68A2D]/15">
                <Loader2 className="h-7 w-7 animate-spin text-[#EFDAAD]" />
              </div>

              <p className="mt-6 text-xs uppercase tracking-[0.28em] text-[#B68A2D]">
                {analysis.analysisStatus === "PENDING"
                  ? "Queued for Analysis"
                  : "AI Analysis In Progress"}
              </p>

              <h2 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                Analyzing Your Business Website
              </h2>

              <p className="mt-3 text-sm text-white/65">
                Inspecting{" "}
                <span className="font-medium text-[#EFDAAD]">
                  {analysis.websiteUrl}
                </span>
              </p>

              <div className="mx-auto mt-5 max-w-xl space-y-3 rounded-2xl border border-[#B68A2D]/25 bg-black/30 p-5 text-left text-sm leading-relaxed text-white/75">
                <p className="font-medium text-[#EFDAAD]">
                  Your business automation analysis may take 3–5 minutes to
                  complete.
                </p>
                <p>
                  If your results aren&apos;t ready yet, please sign up or log
                  with same email in to your Pakhreen account and check your dashboard later.
                  Your analysis will be saved automatically and will be
                  available there once processing is complete.
                </p>
                <p className="text-white/60">Thank you for your patience!</p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {isSignedIn ? (
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-2 rounded-xl border border-[#B68A2D] bg-[#B68A2D] px-4 py-2 text-xs font-semibold text-[#0E120E] transition hover:bg-[#EFDAAD]"
                    >
                      <span>View in Dashboard</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <>
                      <Link
                        href="/sign-up"
                        className="inline-flex items-center gap-2 rounded-xl border border-[#B68A2D] bg-[#B68A2D] px-4 py-2 text-xs font-semibold text-[#0E120E] transition hover:bg-[#EFDAAD]"
                      >
                        <span>Sign Up</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/sign-in"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:border-[#B68A2D]/50 hover:text-[#EFDAAD]"
                      >
                        <span>Log In</span>
                      </Link>
                    </>
                  )}
                </div>
              </div>

              {dedupNotice && (
                <p className="mt-2 text-xs text-[#B68A2D]/85">
                  Resuming your existing analysis request.
                </p>
              )}

              <div className="mt-8 space-y-3 text-left">
                {processingSteps.map((step, index) => {
                  const isActive =
                    analysis.analysisStatus === "PROCESSING" || index === 0;
                  return (
                    <div
                      key={step}
                      className={`flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition ${isActive
                          ? "border-[#B68A2D]/25 bg-[#B68A2D]/10 text-white"
                          : "border-white/5 bg-black/20 text-white/45"
                        }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${isActive ? "bg-[#B68A2D] animate-pulse" : "bg-white/25"
                          }`}
                      />
                      <span>{step}</span>
                    </div>
                  );
                })}
              </div>

              {pollTimedOut && (
                <div className="mt-6 rounded-2xl border border-amber-400/25 bg-amber-500/10 p-4 text-sm text-amber-200">
                  <p>
                    This analysis is taking longer than the usual 3–5 minutes.
                    You can check the latest status below.
                  </p>
                  <button
                    type="button"
                    onClick={handleManualRefresh}
                    className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#B68A2D] bg-[#B68A2D]/15 px-4 py-2 text-xs font-medium text-[#EFDAAD] transition hover:bg-[#B68A2D]/25"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Check Status Now
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Failed State */}
        {analysis && analysis.analysisStatus === "FAILED" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mx-auto mt-12 max-w-2xl"
          >
            <div className="rounded-3xl border border-red-500/25 bg-white/[0.03] p-8 text-center backdrop-blur-md md:backdrop-blur-2xl md:p-10">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-red-400/25 bg-red-500/10">
                <AlertTriangle className="h-6 w-6 text-red-300" />
              </div>

              <h2 className="mt-5 text-2xl font-semibold text-white">
                We Could Not Complete the Analysis
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-white/70">
                {analysis.errorMessage ||
                  "The automated analysis service encountered an issue while evaluating this website."}
              </p>

              <p className="mt-2 text-xs text-white/45">
                Submitted URL: {analysis.websiteUrl}
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#B68A2D] bg-[#B68A2D] px-6 py-3.5 text-sm font-semibold text-[#0E120E] transition hover:bg-[#EFDAAD]"
                >
                  <RefreshCw className="h-4 w-4" />
                  Try Another Website or Retry
                </button>

                <Link
                  href="/get-started"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-medium text-white transition hover:border-[#B68A2D]/50 hover:text-[#EFDAAD]"
                >
                  Contact Support
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}

        {/* Completed Results Interface */}
        {analysis &&
          analysis.analysisStatus === "COMPLETED" &&
          analysis.recommendations && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-12 space-y-8"
            >
              <div className="flex flex-col gap-5 rounded-3xl border border-[#B68A2D]/25 bg-gradient-to-br from-[#B68A2D]/12 via-white/[0.03] to-transparent p-7 md:flex-row md:items-center md:justify-between md:p-9">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Analysis Complete</span>
                  </div>

                  <h2 className="mt-4 text-2xl font-semibold text-white md:text-3xl">
                    Your 3 Tailored AI Automation Opportunities
                  </h2>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
                    <span className="inline-flex items-center gap-2">
                      <Globe className="h-4 w-4 text-[#B68A2D]" />
                      {analysis.websiteUrl}
                    </span>

                    {analysis.businessType && (
                      <span className="inline-flex items-center gap-2 rounded-full border border-[#B68A2D]/25 bg-[#B68A2D]/10 px-3 py-0.5 text-xs text-[#EFDAAD]">
                        <Building2 className="h-3.5 w-3.5 text-[#B68A2D]" />
                        {analysis.businessType}
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl border border-white/15 bg-black/30 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-[#B68A2D]/50 hover:text-[#EFDAAD]"
                >
                  <RefreshCw className="h-4 w-4" />
                  Analyze Another Website
                </button>
              </div>

              <RecommendationCards recommendations={analysis.recommendations} />

              {/* Bottom Consultation CTA */}
              <div className="rounded-3xl border border-[#B68A2D]/25 bg-white/[0.03] p-8 text-center backdrop-blur-md md:backdrop-blur-xl md:p-10">
                <p className="text-xs uppercase tracking-[0.28em] text-[#B68A2D]">
                  Ready to Implement?
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-white md:text-3xl">
                  Turn These Opportunities Into Live Automations
                </h3>
                <p className="mx-auto mt-3 max-w-2xl text-sm text-white/65 md:text-base">
                  Pakhreen designs and deploys reliable n8n and AI workflows
                  integrated directly with your website, CRM, and operations.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  <Link
                    href="/get-started"
                    className="inline-flex items-center gap-2.5 rounded-2xl border border-[#B68A2D] bg-[#B68A2D] px-7 py-4 text-sm font-semibold text-[#0E120E] transition hover:bg-[#EFDAAD]"
                  >
                    <span>Book Automation Consultation</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
      </div>
    </section>
  );
}
