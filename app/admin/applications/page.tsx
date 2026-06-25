export const dynamic =
  "force-dynamic";

import { prisma } from "@/lib/prisma";

import ApplicationTable from "@/components/admin/ApplicationTable";

export default async function ApplicationsPage() {
  const applications =
    await prisma.jobApplication.findMany(
      {
        select: {
          id: true,
          fullName: true,
          email: true,
          phone: true,
          status: true,
          createdAt: true,
          resumeKey: true,
          career: {
            select: {
              position: true,
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      }
    );

  return (
    <section className="min-h-screen bg-[#191814] text-white">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="mb-12">

          <p
            className="
              uppercase
              tracking-[0.25em]
              text-[#b88a2f]
              text-sm
              mb-3
            "
          >
            Recruitment
          </p>

          <h1 className="text-5xl font-black">
            Applications
          </h1>

          <p className="mt-4 text-white/60">
            Review and manage job
            applications.
          </p>

        </div>

        <div
          className="
            mb-8
            inline-flex
            px-6
            py-4
            rounded-2xl
            bg-white/[0.03]
            border
            border-white/10
          "
        >
          <div>
            <p className="text-white/50 text-sm">
              Total Applications
            </p>

            <p className="text-3xl font-bold">
              {
                applications.length
              }
            </p>
          </div>
        </div>

        <ApplicationTable
        applications={applications}
        r2Url={process.env.R2_PUBLIC_URL!}
        />

      </div>

    </section>
  );
}
