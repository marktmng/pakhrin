import { after, NextResponse } from "next/server";

import { resolveVerifiedUserIdForSubmittedEmail } from "@/lib/automation/account-association";
import { triggerAutomationAnalysis } from "@/lib/automation/n8n";
import { checkRateLimit, getClientIp } from "@/lib/automation/rate-limit";
import { toPublicAnalysis } from "@/lib/automation/serializers";
import { verifyPublicWebsiteUrl } from "@/lib/automation/url-security";
import { validateEmailAddress } from "@/lib/automation/validation";
import { prisma } from "@/lib/prisma";

export const maxDuration = 300;

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const IP_SUBMISSION_LIMIT = 8;
const EMAIL_SUBMISSION_LIMIT = 5;
const DEDUPLICATION_WINDOW_MS = 24 * 60 * 60 * 1000;

export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const payload = body as Record<string, unknown>;

    // Lightweight honeypot check to drop automated spam silently
    if (typeof payload._hp === "string" && payload._hp.trim().length > 0) {
      return NextResponse.json(
        { error: "Unable to process submission." },
        { status: 400 }
      );
    }

    const clientIp = getClientIp(request);
    const ipLimit = checkRateLimit(
      `automation-submit:ip:${clientIp}`,
      IP_SUBMISSION_LIMIT,
      RATE_LIMIT_WINDOW_MS
    );

    if (!ipLimit.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many analysis requests from your network. Please wait a few minutes before trying again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(ipLimit.retryAfterSeconds),
          },
        }
      );
    }

    const emailCheck = validateEmailAddress(String(payload.email ?? ""));
    if (!emailCheck.valid) {
      return NextResponse.json(
        { error: emailCheck.error, field: "email" },
        { status: 400 }
      );
    }

    const emailLimit = checkRateLimit(
      `automation-submit:email:${emailCheck.email}`,
      EMAIL_SUBMISSION_LIMIT,
      RATE_LIMIT_WINDOW_MS
    );

    if (!emailLimit.allowed) {
      return NextResponse.json(
        {
          error:
            "Too many requests for this email address. Please wait a few minutes and try again.",
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(emailLimit.retryAfterSeconds),
          },
        }
      );
    }

    const marketingConsent = payload.marketingConsent === true;
    const rawWebsiteUrl = String(payload.websiteUrl ?? "");

    const urlVerification = await verifyPublicWebsiteUrl(rawWebsiteUrl);
    if (!urlVerification.valid) {
      return NextResponse.json(
        { error: urlVerification.error, field: "websiteUrl" },
        { status: 400 }
      );
    }

    const candidateUrls = Array.from(
      new Set([
        urlVerification.normalizedInputUrl,
        urlVerification.resolvedUrl,
      ])
    );

    const recentWindowStart = new Date(Date.now() - DEDUPLICATION_WINDOW_MS);

    const authenticatedUserId = await resolveVerifiedUserIdForSubmittedEmail(
      emailCheck.email
    );

    const existingLead = await prisma.automationAnalysisLead.findFirst({
      where: {
        email: emailCheck.email,
        websiteUrl: { in: candidateUrls },
        createdAt: { gte: recentWindowStart },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    if (existingLead) {
      if (
        existingLead.analysisStatus === "PENDING" ||
        existingLead.analysisStatus === "PROCESSING" ||
        existingLead.analysisStatus === "COMPLETED"
      ) {
        if (authenticatedUserId && existingLead.userId === null) {
          await prisma.automationAnalysisLead.updateMany({
            where: { id: existingLead.id, userId: null },
            data: { userId: authenticatedUserId },
          });
        }

        return NextResponse.json(
          {
            analysis: toPublicAnalysis(existingLead),
            deduplicated: true,
          },
          { status: 200 }
        );
      }

      // Reuse failed lead instead of creating an unnecessary duplicate record
      const retriedLead = await prisma.automationAnalysisLead.update({
        where: { id: existingLead.id },
        data: {
          websiteUrl: urlVerification.resolvedUrl,
          marketingConsent:
            existingLead.marketingConsent || marketingConsent,
          analysisStatus: "PENDING",
          errorMessage: null,
          ...(authenticatedUserId && existingLead.userId === null
            ? { userId: authenticatedUserId }
            : {}),
        },
      });

      after(async () => {
        await triggerAutomationAnalysis(retriedLead.id);
      });

      return NextResponse.json(
        {
          analysis: toPublicAnalysis(retriedLead),
          deduplicated: false,
        },
        { status: 202 }
      );
    }

    const lead = await prisma.automationAnalysisLead.create({
      data: {
        userId: authenticatedUserId,
        email: emailCheck.email,
        websiteUrl: urlVerification.resolvedUrl,
        marketingConsent,
        analysisStatus: "PENDING",
      },
    });

    after(async () => {
      await triggerAutomationAnalysis(lead.id);
    });

    return NextResponse.json(
      {
        analysis: toPublicAnalysis(lead),
        deduplicated: false,
      },
      { status: 202 }
    );
  } catch (error) {
    console.error("Automation analysis submission error:", error);
    return NextResponse.json(
      { error: "Unable to start website analysis right now. Please try again." },
      { status: 500 }
    );
  }
}
