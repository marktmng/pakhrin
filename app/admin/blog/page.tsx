export const dynamic = "force-dynamic"; // always current data

import { prisma } from "@/lib/prisma";
import { Plus } from "lucide-react";
import Link from "next/link";

import BlogTable from "@/components/admin/BlogTable";

export default async function BlogAdminPage() {
  const blogs = await prisma.blog.findMany({
    select: {
      id: true,
      title: true,
      slug: true,
      excerpt: true,
      coverImage: true,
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

            <p
              className="
                uppercase
                tracking-[0.25em]
                text-[#b88a2f]
                text-sm
                mb-3
              "
            >
              Content Studio
            </p>

            <h1 className="text-5xl md:text-6xl font-black">
              Blog Manager
            </h1>

            <p className="mt-4 text-white/60">
              Manage, edit and publish
              articles.
            </p>

          </div>

          <div className="flex items-center gap-4">

            <div
              className="
                bg-white/[0.03]
                border
                border-white/10
                rounded-2xl
                px-6
                py-4
              "
            >
              <p className="text-white/50 text-sm">
                Total Blogs
              </p>

              <p className="text-3xl font-bold">
                {blogs.length}
              </p>
            </div>

            <Link
              href="/admin/blog/new"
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
                hover:scale-105
                transition
              "
            >
              <Plus size={18} />
              New Blog
            </Link>

          </div>

        </div>

        <BlogTable blogs={blogs} />

      </div>

    </section>
  );
}
