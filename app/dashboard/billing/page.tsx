import {
  CreditCard,
  FileText,
  Receipt,
} from "lucide-react";

export default function BillingPage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <div>
        <p className="text-xs uppercase tracking-[0.45em] text-[#B5892D]/70">
          Client Portal
        </p>

        <h1 className="mt-4 text-5xl font-semibold text-white">
          Billing
        </h1>

        <p className="mt-4 max-w-2xl text-white/50">
          Manage subscriptions,
          invoices and payment history.
        </p>
      </div>

      {/* Billing Overview */}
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
            Subscription
          </h2>

          <p className="mt-3 text-white/50">
            No active subscription.
          </p>

          <p className="mt-6 text-sm text-white/30">
            Subscription plans will
            become available in a future
            update.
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
            No payment records found.
          </p>

          <p className="mt-6 text-sm text-white/30">
            Completed transactions will
            appear here.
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
            No invoices available.
          </p>

          <p className="mt-6 text-sm text-white/30">
            Future invoices and receipts
            will be stored here.
          </p>
        </div>
      </div>

      {/* Coming Soon */}
      <div
        className="
          rounded-3xl
          border
          border-[#B5892D]/20
          bg-gradient-to-r
          from-[#B5892D]/10
          to-transparent
          p-8
        "
      >
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          PAKHREEN
        </p>

        <h2 className="mt-3 text-2xl font-semibold text-white">
          Billing Features Coming Soon
        </h2>

        <p className="mt-3 max-w-2xl text-white/50">
          Future updates will include
          subscriptions, invoices,
          payment history and project
          billing management for clients.
        </p>
      </div>
    </div>
  );
}