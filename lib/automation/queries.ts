import { Prisma } from "@prisma/client";

import { prisma } from "@/lib/prisma";

import type { AutomationLeadsSummary } from "./types";

export async function getAutomationLeadsSummary(): Promise<AutomationLeadsSummary> {
  const grouped = await prisma.automationAnalysisLead.groupBy({
    by: ["analysisStatus"],
    _count: {
      _all: true,
    },
  });

  const summary: AutomationLeadsSummary = {
    total: 0,
    pending: 0,
    processing: 0,
    completed: 0,
    failed: 0,
  };

  for (const row of grouped) {
    const count = row._count._all;
    summary.total += count;
    if (row.analysisStatus === "PENDING") summary.pending = count;
    if (row.analysisStatus === "PROCESSING") summary.processing = count;
    if (row.analysisStatus === "COMPLETED") summary.completed = count;
    if (row.analysisStatus === "FAILED") summary.failed = count;
  }

  return summary;
}

export async function getAutomationLeadsSummarySafe(): Promise<{
  summary: AutomationLeadsSummary;
  schemaReady: boolean;
}> {
  try {
    const summary = await getAutomationLeadsSummary();
    return { summary, schemaReady: true };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2021"
    ) {
      return {
        summary: {
          total: 0,
          pending: 0,
          processing: 0,
          completed: 0,
          failed: 0,
        },
        schemaReady: false,
      };
    }
    throw error;
  }
}
