import BillingHero from "@/components/dashboard/billing/BillingHero";
import BillingInvoices from "@/components/dashboard/billing/BillingInvoices";
import BillingOverview from "@/components/dashboard/billing/BillingOverview";
import ProjectCostCalculator from "@/components/dashboard/billing/ProjectCostCalculator";

export default function BillingPage() {
  return (
    <div className="space-y-10">
      <BillingHero />

      <BillingOverview />

      <ProjectCostCalculator  />

      <BillingInvoices />
    </div>
  );
}