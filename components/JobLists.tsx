import { prisma } from "@/lib/prisma";
import JobCard from "./JobCard";

export default async function JobLists() {
  const careers =
    await prisma.career.findMany({
      where: {
        isActive: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

  return (
    <section className="bg-[#b88a2f] text-[#191814] min-h-screen px-6 md:px-20 py-24">

      <div className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Open Positions
        </h1>

        <p className="text-[#191814]/70">
          Join Pakhreen and work on meaningful,
          scalable digital products.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">

        {careers.map((career) => (
          <JobCard
            key={career.id}
            job={{
              id: career.id,
              title: career.position,
              location: career.location,
              type: career.jobType,
            }}
          />
        ))}

      </div>

    </section>
  );
}