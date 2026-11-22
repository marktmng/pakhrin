import { Prisma } from "@prisma/client";
import { redirect } from "next/navigation";

import AutomationLeadsTable from "@/components/admin/AutomationLeadsTable";
import { requireAdmin } from "@/lib/auth";
import { getAutomationLeadsSummarySafe } from "@/lib/automation/queries";
import { toAdminLead } from "@/lib/automation/serializers";
import type { AdminAutomationLead } from "@/lib/automation/types";
import { isValidAnalysisStatus } from "@/lib/automation/validation";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type AutomationLeadsPageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function AdminAutomationLeadsPage({
  searchParams,
}: AutomationLeadsPageProps) {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/");
  }

  const resolvedSearchParams = await searchParams;
  const rawStatus =
    typeof resolvedSearchParams.status === "string"
      ? resolvedSearchParams.status.toUpperCase()
      : "ALL";
  const initialStatus = isValidAnalysisStatus(rawStatus) ? rawStatus : "ALL";

  const { summary, schemaReady } = await getAutomationLeadsSummarySafe();

  let leads: AdminAutomationLead[] = [];
  let total = 0;

  if (schemaReady) {
    const where: Prisma.AutomationAnalysisLeadWhereInput =
      initialStatus !== "ALL" ? { analysisStatus: initialStatus } : {};

    const [rows, count] = await Promise.all([
      prisma.automationAnalysisLead.findMany({
        where,
        orderBy: { createdAt: "desc" },
        take: 15,
      }),
      prisma.automationAnalysisLead.count({ where }),
    ]);

    leads = rows.map(toAdminLead);
    total = count;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          Administration
        </p>

        <h1 className="mt-4 text-5xl font-semibold text-white">
          Automation Leads
        </h1>

        <p className="mt-4 text-white/50">
          Review submitted business websites, AI analysis progress, and tailored
          automation recommendations.
        </p>
      </div>

      <AutomationLeadsTable
        initialLeads={leads}
        initialTotal={total}
        initialTotalPages={Math.max(1, Math.ceil(total / 15))}
        initialSummary={summary}
        initialStatusFilter={initialStatus}
        schemaReady={schemaReady}
      />
    </div>
  );
}
