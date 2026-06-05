import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function CareerPage(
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
      <div className="min-h-screen bg-[#191814] text-white flex items-center justify-center">
        Job not found.
      </div>
    );
  }

  return (
    <section className="bg-[#191814] text-white min-h-screen px-6 md:px-20 py-24">

      <div className="max-w-5xl">

        <p className="uppercase tracking-[0.3em] text-[#b88a2f] text-sm mb-4">
          Career Opportunity
        </p>

        <h1 className="text-5xl md:text-7xl font-black mb-6">
          {career.position}
        </h1>

        <div className="flex flex-wrap gap-3 mb-8">

          <span className="px-5 py-3 rounded-full bg-white/10">
            {career.location}
          </span>

          <span className="px-5 py-3 rounded-full bg-white/10">
            {career.jobType}
          </span>

          {career.salary && (
            <span className="px-5 py-3 rounded-full bg-white/10">
              {career.salary}
            </span>
          )}

        </div>

        <Link
          href={`/careers/${career.id}/apply`}
          className="
            inline-flex
            items-center
            justify-center
            bg-[#b88a2f]
            text-black
            font-bold
            px-8
            py-4
            rounded-2xl
            mb-14
            hover:scale-105
            transition
          "
        >
          Apply Now
        </Link>

        <div className="border-t border-white/10 pt-12">

          <h2 className="text-3xl font-bold mb-8">
            Job Description
          </h2>

          <div
            className="
              prose
              prose-invert
              max-w-none
              prose-headings:text-white
              prose-p:text-white/80
              prose-li:text-white/80
              prose-strong:text-white
            "
            dangerouslySetInnerHTML={{
              __html:
                career.description,
            }}
          />

        </div>

      </div>

    </section>
  );
}