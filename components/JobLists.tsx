import { prisma } from "@/lib/prisma";
import JobCard from "./JobCard";

export default async function JobLists() {
  const careers = await prisma.career.findMany({
    select: {
      id: true,
      position: true,
      location: true,
      jobType: true,
    },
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

      {careers.length > 0 ? (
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
      ) : (
        <div className="flex items-center justify-center py-24">
          <div className="max-w-xl text-center">
            <h2 className="text-3xl font-bold mb-4">
              No Open Positions
            </h2>

            <p className="text-[#191814]/70 leading-relaxed">
              We don&apos;t have any job openings at the moment. We&apos;re always
              looking for talented people, so please check back later for
              future opportunities.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
