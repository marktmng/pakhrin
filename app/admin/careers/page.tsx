export const dynamic =
  "force-dynamic";

import { prisma } from "@/lib/prisma";
import { Plus } from "lucide-react";
import Link from "next/link";

import CareerTable from "@/components/admin/CareerTable";

export default async function CareersAdminPage() {
  const careers =
    await prisma.career.findMany({
      select: {
        id: true,
        position: true,
        location: true,
        jobType: true,
        isActive: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

  return (
    <section className="min-h-screen bg-[#191814] text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 mb-12">

          <div>

            <p className="uppercase tracking-[0.25em] text-[#b88a2f] text-sm mb-3">
              Recruitment
            </p>

            <h1 className="text-5xl md:text-6xl font-black">
              Careers Manager
            </h1>

            <p className="mt-4 text-white/60">
              Manage jobs and
              opportunities.
            </p>

          </div>

          <Link
            href="/admin/careers/new"
            className="
              flex
              items-center
              gap-2
              bg-[#b88a2f]
              text-black
              px-6
              py-4
              rounded-2xl
              font-bold
            "
          >
            <Plus size={18} />
            New Job
          </Link>

        </div>

        <CareerTable
          careers={careers}
        />

      </div>

    </section>
  );
}
