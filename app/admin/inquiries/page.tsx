import InquiryTable from "@/components/admin/InquiryTable";

export default function InquiriesPage() {
  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          Admin
        </p>

        <h1 className="mt-4 text-5xl font-semibold text-white">
          Inquiries
        </h1>

        <p className="mt-4 text-white/50">
          Manage website inquiries and project requests.
        </p>
      </div>

      <InquiryTable />
    </div>
  );
}