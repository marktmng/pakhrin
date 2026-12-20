import { createHmac, createHash, timingSafeEqual } from "node:crypto";
import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import type { N8nAnalysisRequestPayload } from "./types";
import { validateN8nSuccessPayload } from "./validation";

const N8N_REQUEST_TIMEOUT_MS = 5 * 60 * 1000;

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
 * Dispatches an analysis request to the external n8n workflow securely from the server.
 * Supports both synchronous JSON responses from n8n and asynchronous 202 + callback execution.
 */
export async function triggerAutomationAnalysis(leadId: string): Promise<void> {
  const lead = await prisma.automationAnalysisLead.findUnique({
    where: { id: leadId },
  });

  if (!lead || lead.analysisStatus === "COMPLETED") {
    return;
  }

  const config = getN8nConfig();
  if (!config) {
    console.warn(
      "N8N_WEBHOOK_URL or N8N_WEBHOOK_SECRET is not configured; marking lead as FAILED."
    );
    await markLeadFailed(
      leadId,
      "The AI automation analysis service is not yet connected. Our team has recorded your request and can follow up directly."
    );
    return;
  }

  await prisma.automationAnalysisLead.update({
    where: { id: leadId },
    data: {
      analysisStatus: "PROCESSING",
      errorMessage: null,
    },
  });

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
      return;
    }

    // Async workflow accepted; n8n will POST results to /api/automation-analysis/callback
    if (response.status === 202) {
      return;
    }

    const text = await response.text();
    if (!text.trim()) {
      return;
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
      return;
    }

    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      const record = parsed as Record<string, unknown>;

      if (record.status === "PROCESSING" || record.accepted === true) {
        return;
      }

      if (record.status === "FAILED") {
        const message =
          typeof record.errorMessage === "string" && record.errorMessage.trim()
            ? record.errorMessage.trim().slice(0, 500)
            : "The automation workflow could not analyze this website.";
        await markLeadFailed(leadId, message);
        return;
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
      return;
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
  } catch (error) {
    console.error("Failed to trigger n8n automation analysis:", error);
    await markLeadFailed(
      leadId,
      "Unable to reach the automation analysis service right now. Please retry shortly."
    );
  }
}
