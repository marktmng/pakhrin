import BillingHero from "@/components/dashboard/billing/BillingHero";
import BillingInvoices from "@/components/dashboard/billing/BillingInvoices";
import BillingOverview from "@/components/dashboard/billing/BillingOverview";
import BillingPaymentCard from "@/components/dashboard/billing/BillingPaymentCard";

export default function BillingPage() {
  return (
    <div className="space-y-10">
      <BillingHero />

      <BillingOverview />

      <BillingPaymentCard />

      <BillingInvoices />
    </div>
  );
}