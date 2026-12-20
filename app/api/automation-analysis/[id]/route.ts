import { after, NextResponse, type NextRequest } from "next/server";

import {
  processAutomationQueue,
  recoverStaleProcessingLeads,
  STALE_PROCESSING_TIMEOUT_MS,
} from "@/lib/automation/n8n";
import { checkRateLimit, getClientIp } from "@/lib/automation/rate-limit";
import { toPublicAnalysis } from "@/lib/automation/serializers";
import { prisma } from "@/lib/prisma";

const ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;
const POLL_RATE_LIMIT = 120;
const POLL_WINDOW_MS = 60 * 1000;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const clientIp = getClientIp(request);
    const rateCheck = checkRateLimit(
      `automation-poll:ip:${clientIp}`,
      POLL_RATE_LIMIT,
      POLL_WINDOW_MS
    );

    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Too many status requests. Please slow down." },
        {
          status: 429,
          headers: {
            "Retry-After": String(rateCheck.retryAfterSeconds),
          },
        }
      );
    }

    const { id } = await params;

    if (!id || !ID_PATTERN.test(id)) {
      return NextResponse.json(
        { error: "Invalid analysis identifier." },
        { status: 400 }
      );
    }

    let lead = await prisma.automationAnalysisLead.findUnique({
      where: { id },
    });

    if (!lead) {
      return NextResponse.json(
        { error: "Analysis record not found." },
        { status: 404 }
      );
    }

    if (
      lead.analysisStatus === "PROCESSING" &&
      Date.now() - lead.updatedAt.getTime() > STALE_PROCESSING_TIMEOUT_MS
    ) {
      await recoverStaleProcessingLeads();
      after(async () => {
        await processAutomationQueue();
      });

      const refreshed = await prisma.automationAnalysisLead.findUnique({
        where: { id },
      });
      if (refreshed) {
        lead = refreshed;
      }
    }

    return NextResponse.json(
      { analysis: toPublicAnalysis(lead) },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Failed to fetch automation analysis status:", error);
    return NextResponse.json(
      { error: "Unable to retrieve analysis status." },
      { status: 500 }
    );
  }
}
