import CareerEditor from "@/components/admin/CareerEditor";
import { prisma } from "@/lib/prisma";

export default async function EditCareerPage(
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } =
    await params;

  const career =
    await prisma.career.findUnique(
      {
        where: {
          id,
        },
      }
    );

  if (!career) {
    return (
      <div className="text-white p-10">
        Career not found.
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#191814] text-white p-10">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-black mb-10">
          Edit Job
        </h1>

        <CareerEditor
          career={
            career
          }
        />

      </div>
    </section>
  );
}