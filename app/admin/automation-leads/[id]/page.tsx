import { Prisma, type AutomationAnalysisLead } from "@prisma/client";
import { notFound, redirect } from "next/navigation";

import AutomationLeadDetail from "@/components/admin/AutomationLeadDetail";
import { requireAdmin } from "@/lib/auth";
import { toAdminLead } from "@/lib/automation/serializers";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type AutomationLeadDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminAutomationLeadDetailPage({
  params,
}: AutomationLeadDetailPageProps) {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/");
  }

  const { id } = await params;

  let lead: AutomationAnalysisLead | null = null;

  try {
    lead = await prisma.automationAnalysisLead.findUnique({
      where: { id },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2021"
    ) {
      notFound();
    }
    throw error;
  }

  if (!lead) {
    notFound();
  }

  return <AutomationLeadDetail initialLead={toAdminLead(lead)} />;
}
