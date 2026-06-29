export const dynamic = "force-dynamic"; // always current data

import BlogCard from "@/components/BlogCard";
import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";

// BLOG PAGE
export default async function Blog() {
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

  const featuredBlog = blogs[0];
  const remainingBlogs = blogs.slice(1);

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
            bg-[#b88a2f]/10
            blur-[120px]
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
          {/* FEATURED BLOG */}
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
                    priority
                    sizes="100vw"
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
                  className={index === 3 ? "md:col-span-2" : ""}
                >
                  <BlogCard
                    blog={{
                      title: blog.title,
                      excerpt: blog.excerpt,
                      slug: blog.slug,
                      coverImage: blog.coverImage,
                      date: new Date(
                        blog.createdAt
                      ).toLocaleDateString(),
                    }}
                  />
                </div>
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="flex items-center justify-center py-32">
          <div className="max-w-2xl text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              No Articles Yet
            </h2>

            <p className="text-lg leading-relaxed text-white/60">
              We&apos;re working on insightful articles covering software
              development, cloud computing, AI, cybersecurity, and
              digital innovation. Check back soon for the latest
              updates from Pakhreen.
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
