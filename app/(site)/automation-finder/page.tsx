import { Prisma } from "@prisma/client";
import type { Metadata } from "next";

import AutomationFinderClient from "@/components/automation-finder/AutomationFinderClient";
import { toPublicAnalysis } from "@/lib/automation/serializers";
import type { PublicAutomationAnalysis } from "@/lib/automation/types";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Business Automation Finder",
  description:
    "Enter your business website and discover three tailored AI automation opportunities to save time and streamline your operations.",
};

type AutomationFinderPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

const ID_PATTERN = /^[a-zA-Z0-9_-]{8,64}$/;

export default async function AutomationFinderPage({
  searchParams,
}: AutomationFinderPageProps) {
  const resolvedSearchParams = await searchParams;
  const rawAnalysisId = resolvedSearchParams.analysisId;
  const analysisId =
    typeof rawAnalysisId === "string" && ID_PATTERN.test(rawAnalysisId)
      ? rawAnalysisId
      : null;

  let initialAnalysis: PublicAutomationAnalysis | null = null;

  if (analysisId) {
    try {
      const lead = await prisma.automationAnalysisLead.findUnique({
        where: { id: analysisId },
      });
      if (lead) {
        initialAnalysis = toPublicAnalysis(lead);
      }
    } catch (error) {
      if (
        !(
          error instanceof Prisma.PrismaClientKnownRequestError &&
          error.code === "P2021"
        )
      ) {
        console.error("Error loading initial automation analysis:", error);
      }
    }
  }

  return <AutomationFinderClient initialAnalysis={initialAnalysis} />;
}
