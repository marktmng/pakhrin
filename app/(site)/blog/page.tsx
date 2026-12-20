export const dynamic = "force-dynamic"; // always current data

import BlogCard from "@/components/BlogCard";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

// BLOG PAGE
type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Blog({ searchParams }: Props) {
  const resolvedSearchParams = await searchParams;
  const pageParam = resolvedSearchParams.page;
  const currentPage = typeof pageParam === "string" ? parseInt(pageParam, 10) : 1;
  const page = isNaN(currentPage) || currentPage < 1 ? 1 : currentPage;

  const limit = 12;
  const skip = (page - 1) * limit;

  const [blogs, totalBlogs] = await Promise.all([
    prisma.blog.findMany({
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
      skip,
      take: limit,
    }),
    prisma.blog.count(),
  ]);

  const totalPages = Math.ceil(totalBlogs / limit);
  const isFirstPage = page === 1;

  const featuredBlog = isFirstPage && blogs.length > 0 ? blogs[0] : null;
  const remainingBlogs = isFirstPage ? blogs.slice(1) : blogs;

  return (
    <section className="bg-[#191814] text-[#b88a2f] min-h-screen px-6 md:px-20 py-24 overflow-hidden">
      {/* HERO */}
      <div className="max-w-4xl mb-20 relative">
        {/* GLOW */}
        <div
          className="
            absolute
            -top-20
            -left-20
            w-[300px]
            h-[300px]
            rounded-full
            bg-[radial-gradient(circle,rgba(184,138,47,0.16)_0%,transparent_70%)]
            pointer-events-none
          "
        />

        <h1
          className="
            text-5xl
            md:text-8xl
            font-black
            mb-6
            leading-none
            relative
            z-10
          "
        >
          Blog
        </h1>

        <p
          className="
            text-white/70
            text-lg
            max-w-2xl
            leading-relaxed
            relative
            z-10
          "
        >
          Insights on software architecture,
          scalable systems, user experience,
          design thinking, and digital products.
        </p>
      </div>

      {blogs.length > 0 ? (
        <>
          {/* FEATURED BLOG - Only on page 1 */}
          {featuredBlog && (
            <div className="mb-20">
              <Link
                href={`/blog/${featuredBlog.slug}`}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[40px]
                  min-h-[550px]
                  block
                "
              >
                {/* IMAGE */}
                {featuredBlog.coverImage && (
                  <Image
                    src={featuredBlog.coverImage}
                    alt={featuredBlog.title}
                    fill
                    preload
                    fetchPriority="high"
                    quality={85}
                    sizes="(min-width: 1280px) 1280px, (min-width: 768px) 92vw, 100vw"
                    className="
                      absolute
                      inset-0
                      object-cover
                      transition
                      duration-700
                      group-hover:scale-105
                    "
                  />
                )}

                {/* OVERLAY */}
                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/90
                    via-black/30
                    to-transparent
                  "
                />

                {/* TEXT */}
                <div
                  className="
                    absolute
                    bottom-0
                    left-0
                    p-10
                    z-10
                  "
                >
                  <p
                    className="
                      text-[#f0c56a]
                      text-sm
                      mb-4
                      uppercase
                      tracking-[0.2em]
                    "
                  >
                    Featured Article
                  </p>

                  <h2
                    className="
                      text-4xl
                      md:text-6xl
                      font-black
                      text-white
                      leading-tight
                      max-w-[700px]
                      mb-6
                    "
                  >
                    {featuredBlog.title}
                  </h2>

                  <p
                    className="
                      text-white/70
                      text-lg
                      max-w-3xl
                    "
                  >
                    {featuredBlog.excerpt}
                  </p>
                </div>
              </Link>
            </div>
          )}

          {/* BLOG GRID */}
          {remainingBlogs.length > 0 && (
            <div
              className="
                grid
                md:grid-cols-2
                xl:grid-cols-3
                gap-8
              "
            >
              {remainingBlogs.map((blog, index) => (
                <div
                  key={blog.id}
                  // Let the grid item span normally if we are past page 1 to maintain a consistent grid layout,
                  // or let it be spanning if we are on the first page to match the previous design
                  className={isFirstPage && index === 3 ? "md:col-span-2" : ""}
                >
                  <BlogCard
                    blog={{
                      title: blog.title,
                      excerpt: blog.excerpt,
                      slug: blog.slug,
                      coverImage: blog.coverImage,
                      date: new Date(blog.createdAt).toLocaleDateString(),
                    }}
                  />
                </div>
              ))}
            </div>
          )}

          {/* PAGINATION CONTROLS */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-6 mt-24">
              {page > 1 ? (
                <Link
                  href={`/blog?page=${page - 1}`}
                  className="px-8 py-3 rounded-full border border-[#b88a2f]/20 bg-transparent text-white/80 hover:bg-[#b88a2f]/10 hover:text-white transition-all tracking-wide text-sm"
                >
                  Previous
                </Link>
              ) : (
                <div className="px-8 py-3 rounded-full border border-transparent text-white/30 cursor-not-allowed text-sm tracking-wide">
                  Previous
                </div>
              )}

              <div className="text-white/50 text-sm tracking-widest uppercase">
                Page <span className="text-white font-medium mx-1">{page}</span> of <span className="text-white font-medium mx-1">{totalPages}</span>
              </div>

              {page < totalPages ? (
                <Link
                  href={`/blog?page=${page + 1}`}
                  className="px-8 py-3 rounded-full border border-[#b88a2f]/20 bg-transparent text-white/80 hover:bg-[#b88a2f]/10 hover:text-white transition-all tracking-wide text-sm"
                >
                  Next
                </Link>
              ) : (
                <div className="px-8 py-3 rounded-full border border-transparent text-white/30 cursor-not-allowed text-sm tracking-wide">
                  Next
                </div>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="flex items-center justify-center py-32">
          <div className="max-w-2xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              No Articles Found
            </h2>

            <p className="text-lg leading-relaxed text-white/60">
              Check back soon for the latest updates from Pakhreen.
            </p>
            
            {page > 1 && (
              <div className="mt-8">
                 <Link href="/blog" className="px-8 py-3 rounded-full border border-[#b88a2f]/20 bg-transparent text-white/80 hover:bg-[#b88a2f]/10 transition-all text-sm">
                   Return to First Page
                 </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
