import CareerApplicationForm from "@/components/CareerApplicationForm";
import { prisma } from "@/lib/prisma";

export default async function ApplyPage(
  {
    params,
  }: {
    params: Promise<{
      slug: string;
    }>;
  }
) {
  const { slug } =
    await params;

  const career =
    await prisma.career.findUnique(
      {
        where: {
          id: slug,
        },
      }
    );

  if (!career) {
    return (
      <div className="p-20">
        Job not found.
      </div>
    );
  }

  return (
    <section className="bg-[#191814] text-white min-h-screen px-6 md:px-20 py-24">

      <div className="max-w-3xl">

        <h1 className="text-5xl font-bold mb-3">
          Apply for
        </h1>

        <h2 className="text-3xl text-[#b88a2f] mb-10">
          {career.position}
        </h2>

        <CareerApplicationForm
          careerId={
            career.id
          }
        />

      </div>

    </section>
  );
}