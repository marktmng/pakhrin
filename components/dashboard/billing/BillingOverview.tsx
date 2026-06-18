import {
    CreditCard,
    FileText,
    Receipt,
} from "lucide-react";

export default function BillingOverview() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-8
        "
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
          <CreditCard
            size={24}
            className="text-[#B5892D]"
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Active Billing
        </h2>

        <p className="mt-3 text-white/50">
          Manage deposits and remaining
          project balances.
        </p>

        <p className="mt-6 text-sm text-white/30">
          Secure payments powered by
          Stripe.
        </p>
      </div>

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-8
        "
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
          <Receipt
            size={24}
            className="text-[#B5892D]"
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Payments
        </h2>

        <p className="mt-3 text-white/50">
          View payment activity and
          completed transactions.
        </p>

        <p className="mt-6 text-sm text-white/30">
          Deposit and final project
          payments are tracked here.
        </p>
      </div>

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-8
        "
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
          <FileText
            size={24}
            className="text-[#B5892D]"
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Invoices
        </h2>

        <p className="mt-3 text-white/50">
          Access project invoices and
          downloadable receipts.
        </p>

        <p className="mt-6 text-sm text-white/30">
          All billing documents are
          stored securely.
        </p>
      </div>
    </div>
  );
}