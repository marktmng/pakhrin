import type { Prisma } from "@prisma/client";
import { after, NextResponse } from "next/server";

import {
  processAutomationQueue,
  verifyIncomingN8nRequest,
} from "@/lib/automation/n8n";
import { validateN8nSuccessPayload } from "@/lib/automation/validation";
import { prisma } from "@/lib/prisma";

export const maxDuration = 300;

export async function POST(request: Request) {
  try {
    const rawBody = await request.text();

    if (!verifyIncomingN8nRequest(request, rawBody)) {
      console.warn(
        "Rejected n8n callback request: missing or invalid webhook secret/signature."
      );
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 }
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "Invalid callback payload." },
        { status: 400 }
      );
    }

    const record = parsed as Record<string, unknown>;
    const leadId =
      typeof record.leadId === "string" ? record.leadId.trim() : "";

    if (!leadId) {
      return NextResponse.json(
        { error: "leadId is required." },
        { status: 400 }
      );
    }

    const existing = await prisma.automationAnalysisLead.findUnique({
      where: { id: leadId },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json(
        { error: "Analysis lead not found." },
        { status: 404 }
      );
    }

    if (record.status === "FAILED") {
      const errorMessage =
        typeof record.errorMessage === "string" && record.errorMessage.trim()
          ? record.errorMessage.trim().slice(0, 500)
          : "The automation workflow could not complete analysis for this website.";

      await prisma.automationAnalysisLead.update({
        where: { id: leadId },
        data: {
          analysisStatus: "FAILED",
          errorMessage,
        },
      });

      after(async () => {
        await processAutomationQueue();
      });

      return NextResponse.json({
        success: true,
        leadId,
        analysisStatus: "FAILED",
      });
    }

    const validation = validateN8nSuccessPayload(parsed);
    if (!validation.valid) {
      console.warn(
        `Rejected n8n callback payload for lead ${leadId}: ${validation.error}`
      );
      return NextResponse.json(
        { error: validation.error },
        { status: 400 }
      );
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

    after(async () => {
      await processAutomationQueue();
    });

    return NextResponse.json({
      success: true,
      leadId,
      analysisStatus: "COMPLETED",
    });
  } catch (error) {
    console.error("Error handling n8n callback:", error);
    return NextResponse.json(
      { error: "Unable to process callback." },
      { status: 500 }
    );
  }
}
