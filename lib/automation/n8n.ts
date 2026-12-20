import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import type { N8nAnalysisRequestPayload } from "./types";
import { validateN8nSuccessPayload } from "./validation";

const N8N_REQUEST_TIMEOUT_MS = 5 * 60 * 1000;
const MAX_CONCURRENT_ANALYSES = 1;
export const STALE_PROCESSING_TIMEOUT_MS = 10 * 60 * 1000;
const QUEUE_ADVISORY_LOCK_KEY = 74829103;
const MAX_SYNC_DRAIN_PER_RUN = 5;

export function getN8nConfig(): {
  webhookUrl: string;
  webhookSecret: string;
} | null {
  const webhookUrl = process.env.N8N_WEBHOOK_URL?.trim() ?? "";
  const webhookSecret = process.env.N8N_WEBHOOK_SECRET?.trim() ?? "";

  if (!webhookUrl || !webhookSecret) {
    return null;
  }

  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
  } catch {
    return null;
  }

  return { webhookUrl, webhookSecret };
}

export function getCallbackUrl(): string {
  const configured =
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL.trim()}` : "");
  const baseUrl = (configured || "http://localhost:3000").replace(/\/+$/, "");
  return `${baseUrl}/api/automation-analysis/callback`;
}

export function signWebhookPayload(rawBody: string, secret: string): string {
  const digest = createHmac("sha256", secret).update(rawBody).digest("hex");
  return `sha256=${digest}`;
}

function constantTimeEqual(a: string, b: string): boolean {
  const hashA = createHash("sha256").update(a).digest();
  const hashB = createHash("sha256").update(b).digest();
  return timingSafeEqual(hashA, hashB);
}

/**
 * Verifies inbound webhook requests from n8n using N8N_WEBHOOK_SECRET.
 * Accepts X-Webhook-Secret, Authorization: Bearer <secret>, or HMAC X-Pakhreen-Signature.
 */
export function verifyIncomingN8nRequest(
  request: Request,
  rawBody: string
): boolean {
  const secret = process.env.N8N_WEBHOOK_SECRET?.trim() ?? "";
  if (!secret) {
    return false;
  }

  const headerSecret = request.headers.get("x-webhook-secret")?.trim();
  if (headerSecret && constantTimeEqual(headerSecret, secret)) {
    return true;
  }

  const authHeader = request.headers.get("authorization")?.trim();
  if (authHeader?.toLowerCase().startsWith("bearer ")) {
    const token = authHeader.slice(7).trim();
    if (token && constantTimeEqual(token, secret)) {
      return true;
    }
  }

  const signature = request.headers.get("x-pakhreen-signature")?.trim();
  if (signature) {
    const expectedSignature = signWebhookPayload(rawBody, secret);
    if (constantTimeEqual(signature, expectedSignature)) {
      return true;
    }
  }

  return false;
}

async function markLeadFailed(leadId: string, errorMessage: string) {
  await prisma.automationAnalysisLead.update({
    where: { id: leadId },
    data: {
      analysisStatus: "FAILED",
      errorMessage,
    },
  });
}

/**
 * Marks any PROCESSING leads older than STALE_PROCESSING_TIMEOUT_MS as FAILED
 * so stuck jobs cannot block the single-active Ollama queue indefinitely.
 */
export async function recoverStaleProcessingLeads(): Promise<number> {
  const staleBefore = new Date(Date.now() - STALE_PROCESSING_TIMEOUT_MS);

  const result = await prisma.automationAnalysisLead.updateMany({
    where: {
      analysisStatus: "PROCESSING",
      updatedAt: { lt: staleBefore },
    },
    data: {
      analysisStatus: "FAILED",
      errorMessage:
        "The automation analysis timed out before completing. Please try submitting your website again.",
    },
  });

  if (result.count > 0) {
    console.warn(
      `Recovered ${result.count} stale PROCESSING automation analysis lead(s).`
    );
  }

  return result.count;
}

interface ClaimedLead {
  id: string;
  websiteUrl: string;
  email: string;
}

/**
 * Atomically claims the oldest PENDING lead if fewer than MAX_CONCURRENT_ANALYSES
 * (1) are currently PROCESSING, using a transaction-scoped PostgreSQL advisory lock
 * to protect the Contabo VPS Ollama instance from concurrent generations.
 */
async function claimNextPendingLead(): Promise<ClaimedLead | null> {
  return prisma.$transaction(async (tx) => {
    const lockRows = await tx.$queryRaw<Array<{ locked: boolean }>>`
      SELECT pg_try_advisory_xact_lock(${QUEUE_ADVISORY_LOCK_KEY}) AS locked
    `;

    if (!lockRows[0]?.locked) {
      return null;
    }

    const staleBefore = new Date(Date.now() - STALE_PROCESSING_TIMEOUT_MS);
    await tx.automationAnalysisLead.updateMany({
      where: {
        analysisStatus: "PROCESSING",
        updatedAt: { lt: staleBefore },
      },
      data: {
        analysisStatus: "FAILED",
        errorMessage:
          "The automation analysis timed out before completing. Please try submitting your website again.",
      },
    });

    const activeCount = await tx.automationAnalysisLead.count({
      where: { analysisStatus: "PROCESSING" },
    });

    if (activeCount >= MAX_CONCURRENT_ANALYSES) {
      return null;
    }

    const nextLead = await tx.automationAnalysisLead.findFirst({
      where: { analysisStatus: "PENDING" },
      orderBy: { createdAt: "asc" },
      select: {
        id: true,
        websiteUrl: true,
        email: true,
      },
    });

    if (!nextLead) {
      return null;
    }

    const updated = await tx.automationAnalysisLead.updateMany({
      where: {
        id: nextLead.id,
        analysisStatus: "PENDING",
      },
      data: {
        analysisStatus: "PROCESSING",
        errorMessage: null,
      },
    });

    if (updated.count === 0) {
      return null;
    }

    return nextLead;
  });
}

type DispatchOutcome = "ASYNC_PENDING_CALLBACK" | "FINISHED";

/**
 * Dispatches an already-claimed PROCESSING lead to the external n8n workflow.
 * Supports both asynchronous 202 + callback execution and synchronous JSON responses.
 */
async function dispatchClaimedLeadToN8n(
  lead: ClaimedLead
): Promise<DispatchOutcome> {
  const leadId = lead.id;
  const config = getN8nConfig();

  if (!config) {
    console.error(
      "N8N_WEBHOOK_URL or N8N_WEBHOOK_SECRET is missing or invalid; marking lead as FAILED."
    );
    await markLeadFailed(
      leadId,
      "The AI automation analysis service is not yet connected. Our team has recorded your request and can follow up directly."
    );
    return "FINISHED";
  }

  const payload: N8nAnalysisRequestPayload = {
    leadId: lead.id,
    websiteUrl: lead.websiteUrl,
    email: lead.email,
    callbackUrl: getCallbackUrl(),
    requestedAt: new Date().toISOString(),
  };

  const rawBody = JSON.stringify(payload);
  const signature = signWebhookPayload(rawBody, config.webhookSecret);

  try {
    const response = await fetch(config.webhookUrl, {
      method: "POST",
      signal: AbortSignal.timeout(N8N_REQUEST_TIMEOUT_MS),
      headers: {
        "Content-Type": "application/json",
        "X-Webhook-Secret": config.webhookSecret,
        Authorization: `Bearer ${config.webhookSecret}`,
        "X-Pakhreen-Signature": signature,
      },
      body: rawBody,
    });

    if (!response.ok) {
      const responseText = await response.text().catch(() => "");
      console.error(
        `n8n webhook failed with HTTP ${response.status} ${response.statusText} for lead ${leadId}:`,
        responseText.slice(0, 500)
      );
      await markLeadFailed(
        leadId,
        "The automation analysis workflow could not process this website right now. Please try again."
      );
      return "FINISHED";
    }

    // Async workflow accepted; n8n will POST results to /api/automation-analysis/callback
    if (response.status === 202) {
      return "ASYNC_PENDING_CALLBACK";
    }

    const text = await response.text();
    if (!text.trim()) {
      return "ASYNC_PENDING_CALLBACK";
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(text);
    } catch {
      console.error(
        `n8n webhook returned invalid JSON for lead ${leadId}:`,
        text.slice(0, 500)
      );
      await markLeadFailed(
        leadId,
        "Received an unexpected response format from the analysis service."
      );
      return "FINISHED";
    }

    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const record = parsed as Record<string, unknown>;

      if (record.status === "PROCESSING" || record.accepted === true) {
        return "ASYNC_PENDING_CALLBACK";
      }

      if (record.status === "FAILED") {
        const message =
          typeof record.errorMessage === "string" && record.errorMessage.trim()
            ? record.errorMessage.trim().slice(0, 500)
            : "The automation workflow could not analyze this website.";
        await markLeadFailed(leadId, message);
        return "FINISHED";
      }
    }

    const validation = validateN8nSuccessPayload(parsed);
    if (!validation.valid) {
      console.error(
        `n8n synchronous response failed validation for lead ${leadId}: ${validation.error}`,
        text.slice(0, 500)
      );
      await markLeadFailed(
        leadId,
        "The automation workflow returned an incomplete recommendation set."
      );
      return "FINISHED";
    }

    await prisma.automationAnalysisLead.update({
      where: { id: leadId },
      data: {
        analysisStatus: "COMPLETED",
        businessType: validation.data.businessType,
        recommendations:
          validation.data.recommendations as unknown as Prisma.InputJsonValue,
        errorMessage: null,
      },
    });
    return "FINISHED";
  } catch (error) {
    console.error("Failed to trigger n8n automation analysis:", error);
    await markLeadFailed(
      leadId,
      "Unable to reach the automation analysis service right now. Please retry shortly."
    );
    return "FINISHED";
  }
}

/**
 * Processes the automation analysis queue while enforcing at most
 * MAX_CONCURRENT_ANALYSES (1) active Ollama generation at a time.
 */
export async function processAutomationQueue(): Promise<void> {
  for (let i = 0; i < MAX_SYNC_DRAIN_PER_RUN; i += 1) {
    const claimed = await claimNextPendingLead();
    if (!claimed) {
      return;
    }

    const outcome = await dispatchClaimedLeadToN8n(claimed);
    if (outcome === "ASYNC_PENDING_CALLBACK") {
      return;
    }
  }
}

/**
 * Entry point for triggering automation analysis after a lead is queued as PENDING.
 * Delegates to the single-active queue processor to protect the Ollama VPS.
 */
export async function triggerAutomationAnalysis(
  _leadId?: string
): Promise<void> {
  void _leadId;
  await processAutomationQueue();
}
