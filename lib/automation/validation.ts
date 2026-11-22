import type {
  AutomationAnalysisStatusValue,
  AutomationRecommendation,
  ImplementationComplexity,
  N8nAnalysisResponsePayload,
} from "./types";

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

const BLOCKED_HOSTNAMES = new Set([
  "localhost",
  "localhost.localdomain",
  "ip6-localhost",
  "ip6-loopback",
  "metadata",
  "metadata.google.internal",
  "metadata.goog",
  "host.docker.internal",
  "gateway.docker.internal",
  "kubernetes.default",
  "kubernetes.default.svc",
]);

const BLOCKED_HOSTNAME_SUFFIXES = [
  ".localhost",
  ".local",
  ".internal",
  ".localdomain",
  ".arpa",
  ".lan",
  ".home",
  ".corp",
  ".intranet",
  ".nip.io",
  ".sslip.io",
  ".xip.io",
];

const DANGEROUS_SCHEME_PREFIXES = [
  "javascript:",
  "data:",
  "vbscript:",
  "file:",
  "ftp:",
  "gopher:",
  "ws:",
  "wss:",
];

const VALID_STATUSES: ReadonlySet<AutomationAnalysisStatusValue> = new Set([
  "PENDING",
  "PROCESSING",
  "COMPLETED",
  "FAILED",
]);

export function normalizeEmail(rawEmail: string): string {
  return rawEmail.trim().toLowerCase();
}

export function validateEmailAddress(
  rawEmail: string
): { valid: true; email: string } | { valid: false; error: string } {
  if (typeof rawEmail !== "string") {
    return { valid: false, error: "Please enter your email address." };
  }

  const trimmed = normalizeEmail(rawEmail);

  if (!trimmed) {
    return { valid: false, error: "Please enter your email address." };
  }

  if (trimmed.length > 254 || /[\r\n\s]/.test(trimmed)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  if (trimmed.includes("..") || !EMAIL_REGEX.test(trimmed)) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  const [, domain] = trimmed.split("@");
  const tld = domain?.split(".").pop() ?? "";
  if (tld.length < 2) {
    return { valid: false, error: "Please enter a valid email address." };
  }

  return { valid: true, email: trimmed };
}

function looksLikeIpLiteral(hostname: string): boolean {
  const clean = hostname.replace(/^\[|\]$/g, "");
  if (/^\d+(\.\d+){0,3}$/.test(clean)) {
    return true;
  }
  if (/^0x[0-9a-f]+$/i.test(clean)) {
    return true;
  }
  if (clean.includes(":")) {
    return true;
  }
  return false;
}

export function isBlockedHostname(hostname: string): boolean {
  const host = hostname.trim().toLowerCase().replace(/\.+$/, "");
  if (!host) return true;
  if (BLOCKED_HOSTNAMES.has(host)) return true;
  if (BLOCKED_HOSTNAME_SUFFIXES.some((suffix) => host.endsWith(suffix))) {
    return true;
  }
  if (looksLikeIpLiteral(host)) {
    return true;
  }
  return false;
}

/**
 * Pure, browser-safe URL normalization and syntax validation.
 * Deep DNS & SSRF checks are performed server-side in `url-security.ts`.
 */
export function normalizeWebsiteUrl(
  rawUrl: string
): { valid: true; normalizedUrl: string; hostname: string } | { valid: false; error: string } {
  if (typeof rawUrl !== "string") {
    return { valid: false, error: "Please enter your business website URL." };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { valid: false, error: "Please enter your business website URL." };
  }

  if (trimmed.length > 2048 || /[\r\n\t\s]/.test(trimmed) || trimmed.includes("\\")) {
    return { valid: false, error: "Please enter a valid website URL (e.g. https://yourbusiness.com)." };
  }

  const lower = trimmed.toLowerCase();
  if (DANGEROUS_SCHEME_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
    return { valid: false, error: "Only HTTP and HTTPS website URLs are supported." };
  }

  const hasExplicitScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(trimmed);
  const candidate = hasExplicitScheme ? trimmed : `https://${trimmed}`;

  let parsed: URL;
  try {
    parsed = new URL(candidate);
  } catch {
    return { valid: false, error: "Please enter a valid website URL (e.g. https://yourbusiness.com)." };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { valid: false, error: "Only HTTP and HTTPS website URLs are supported." };
  }

  if (parsed.username || parsed.password) {
    return { valid: false, error: "Website URL cannot include login credentials." };
  }

  if (parsed.port) {
    const allowedDefault =
      (parsed.protocol === "http:" && parsed.port === "80") ||
      (parsed.protocol === "https:" && parsed.port === "443");
    if (!allowedDefault) {
      return { valid: false, error: "Custom network ports are not supported." };
    }
    parsed.port = "";
  }

  const hostname = parsed.hostname.toLowerCase().replace(/\.+$/, "");
  if (!hostname || hostname.length > 253 || !hostname.includes(".")) {
    return { valid: false, error: "Please enter a valid public domain name." };
  }

  if (isBlockedHostname(hostname)) {
    return { valid: false, error: "Please enter a valid public business website URL." };
  }

  const labels = hostname.split(".");
  const tld = labels[labels.length - 1] ?? "";
  if (
    labels.some((label) => !label || label.length > 63 || !/^[a-z0-9-]+$/i.test(label) || label.startsWith("-") || label.endsWith("-")) ||
    !/^[a-z]{2,63}$/i.test(tld)
  ) {
    return { valid: false, error: "Please enter a valid public domain name." };
  }

  parsed.hash = "";
  parsed.hostname = hostname;

  // Canonicalize trailing slash for root URLs while preserving deep paths cleanly
  const cleanPathname = parsed.pathname === "/" ? "" : parsed.pathname.replace(/\/+$/, "");
  const normalizedUrl = `${parsed.protocol}//${parsed.host}${cleanPathname}${parsed.search}`;

  return {
    valid: true,
    normalizedUrl,
    hostname,
  };
}

export function validateComplexity(
  rawValue: unknown
): ImplementationComplexity | null {
  if (typeof rawValue !== "string") return null;
  const normalized = rawValue.trim().toLowerCase();
  if (normalized === "low") return "Low";
  if (normalized === "medium") return "Medium";
  if (normalized === "high") return "High";
  return null;
}

function readNonEmptyString(value: unknown, maxLength = 2000): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > maxLength) return null;
  return trimmed;
}

export function parseRecommendationList(
  raw: unknown
): AutomationRecommendation[] | null {
  if (!Array.isArray(raw) || raw.length !== 3) {
    return null;
  }

  const parsed: AutomationRecommendation[] = [];

  for (const item of raw) {
    if (!item || typeof item !== "object" || Array.isArray(item)) {
      return null;
    }

    const record = item as Record<string, unknown>;
    const title = readNonEmptyString(record.title, 180);
    const description = readNonEmptyString(record.description, 1200);
    const businessProblem = readNonEmptyString(record.businessProblem, 1200);
    const workflowOperation = readNonEmptyString(record.workflowOperation, 1600);
    const expectedBenefits = readNonEmptyString(record.expectedBenefits, 1200);
    const complexity = validateComplexity(record.complexity);

    if (
      !title ||
      !description ||
      !businessProblem ||
      !workflowOperation ||
      !expectedBenefits ||
      !complexity
    ) {
      return null;
    }

    parsed.push({
      title,
      description,
      businessProblem,
      workflowOperation,
      expectedBenefits,
      complexity,
    });
  }

  return parsed;
}

export function validateN8nSuccessPayload(
  raw: unknown
): { valid: true; data: N8nAnalysisResponsePayload } | { valid: false; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { valid: false, error: "Invalid analysis payload structure." };
  }

  const record = raw as Record<string, unknown>;
  const businessType = readNonEmptyString(record.businessType, 160);
  if (!businessType) {
    return { valid: false, error: "Missing or invalid businessType in analysis payload." };
  }

  const recommendations = parseRecommendationList(record.recommendations);
  if (!recommendations) {
    return {
      valid: false,
      error: "Analysis payload must contain exactly 3 complete recommendations.",
    };
  }

  const leadId =
    typeof record.leadId === "string" && record.leadId.trim().length > 0
      ? record.leadId.trim()
      : undefined;

  return {
    valid: true,
    data: {
      leadId,
      status: "COMPLETED",
      businessType,
      recommendations,
    },
  };
}

export function isValidAnalysisStatus(
  value: unknown
): value is AutomationAnalysisStatusValue {
  return (
    typeof value === "string" &&
    VALID_STATUSES.has(value as AutomationAnalysisStatusValue)
  );
}

export function getSafeHttpHref(rawUrl: string): string {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
    // Fall through to safe anchor
  }
  return "#";
}
