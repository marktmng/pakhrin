import CareerEditor from "@/components/admin/CareerEditor";

export default function AddCareerPage() {
  return (
    <section className="min-h-screen bg-[#191814] text-white p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-5xl font-black mb-10">
          Create Job
        </h1>

        <CareerEditor />
      </div>
    </section>
  );
}