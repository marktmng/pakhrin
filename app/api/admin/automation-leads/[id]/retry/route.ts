import { after, NextResponse, type NextRequest } from "next/server";

import { authorizeAdminRequest } from "@/lib/automation/admin-auth";
import { triggerAutomationAnalysis } from "@/lib/automation/n8n";
import { toAdminLead } from "@/lib/automation/serializers";
import { prisma } from "@/lib/prisma";

export const maxDuration = 300;

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const authResult = await authorizeAdminRequest();
  if (!authResult.authorized) {
    return authResult.response;
  }

  try {
    const { id } = await params;

    const existing = await prisma.automationAnalysisLead.findUnique({
      where: { id },
    });

    if (!existing) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    if (existing.analysisStatus === "PROCESSING") {
      return NextResponse.json(
        { error: "Analysis is already in progress for this lead." },
        { status: 409 }
      );
    }

    const updated = await prisma.automationAnalysisLead.update({
      where: { id: existing.id },
      data: {
        analysisStatus: "PENDING",
        errorMessage: null,
      },
    });

    after(async () => {
      await triggerAutomationAnalysis(updated.id);
    });

    return NextResponse.json(
      { lead: toAdminLead(updated) },
      { status: 202 }
    );
  } catch (error) {
    console.error("Failed to retry automation analysis:", error);
    return NextResponse.json(
      { error: "Unable to retry automation analysis." },
      { status: 500 }
    );
  }
}
