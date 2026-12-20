import { auth } from "@clerk/nextjs/server";
import { Prisma } from "@prisma/client";
import { after, NextResponse } from "next/server";

import {
  processAutomationQueue,
  recoverStaleProcessingLeads,
  STALE_PROCESSING_TIMEOUT_MS,
} from "@/lib/automation/n8n";
import { toPublicAnalysis } from "@/lib/automation/serializers";
import { prisma } from "@/lib/prisma";
import { syncUser } from "@/lib/user-sync";

export async function GET() {
  try {
    const { userId: clerkUserId } = await auth();

    if (!clerkUserId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = await syncUser();

    if (!user) {
      return NextResponse.json(
        { analyses: [] },
        {
          status: 200,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    let leads = await prisma.automationAnalysisLead.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 50,
    });

    const hasStaleProcessing = leads.some(
      (lead) =>
        lead.analysisStatus === "PROCESSING" &&
        Date.now() - lead.updatedAt.getTime() > STALE_PROCESSING_TIMEOUT_MS
    );

    if (hasStaleProcessing) {
      await recoverStaleProcessingLeads();
      after(async () => {
        await processAutomationQueue();
      });

      leads = await prisma.automationAnalysisLead.findMany({
        where: {
          userId: user.id,
        },
        orderBy: {
          createdAt: "desc",
        },
        take: 50,
      });
    }

    return NextResponse.json(
      {
        analyses: leads.map(toPublicAnalysis),
      },
      {
        status: 200,
        headers: { "Cache-Control": "no-store" },
      }
    );
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      (error.code === "P2021" || error.code === "P2022")
    ) {
      return NextResponse.json(
        { analyses: [] },
        {
          status: 200,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    console.error("Failed to fetch customer automation analyses:", error);
    return NextResponse.json(
      { error: "Unable to load automation analysis history." },
      { status: 500 }
    );
  }
}
