import InvoiceTable from "@/components/admin/InvoiceTable";

export default function InvoicesPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          Administration
        </p>

        <h1 className="mt-3 text-4xl font-semibold text-white">
          Invoices
        </h1>

        <p className="mt-3 text-white/50">
          Manage client invoices and payments.
        </p>
      </div>

      <InvoiceTable />
    </div>
  );
}