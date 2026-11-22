import AdminDashboard from "@/components/admin/AdminDashboard";
import { getAutomationLeadsSummarySafe } from "@/lib/automation/queries";

export const dynamic = "force-dynamic";

export default async function AdminHomePage() {
  const { summary } = await getAutomationLeadsSummarySafe();

  return <AdminDashboard automationSummary={summary} />;
}
