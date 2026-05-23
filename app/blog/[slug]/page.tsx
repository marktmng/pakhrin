import "./blog.css";

import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogDetail({
  params,
}: Props) {
  const { slug } = await params;

  const blog =
    await prisma.blog.findUnique({
      where: {
        slug,
      },
    });

  if (!blog) {
    notFound();
  }

  return (
    <section
      className="
        min-h-screen
        bg-[#13120f]
        text-white
        py-16 md:py-24
        px-5 md:px-10
      "
    >
      <div className="max-w-6xl mx-auto">
        {/* TITLE */}
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1
            className="
              text-4xl
              sm:text-5xl
              md:text-7xl
              font-bold
              leading-tight
            "
          >
            {blog.title}
          </h1>

          <p className="text-white/50 mt-6">
            Published by Pakhreen
          </p>
        </div>

        {/* COVER IMAGE */}
        {blog.coverImage && (
          <div className="mb-16">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="
                w-full
                max-h-[700px]
                object-cover
                rounded-[30px]
                border border-white/10
              "
            />
          </div>
        )}

        {/* EXCERPT */}
        {blog.excerpt && (
          <div className="max-w-4xl mx-auto mb-16">
            <p
              className="
                text-xl
                md:text-2xl
                text-white/70
                leading-relaxed
                text-center
              "
            >
              {blog.excerpt}
            </p>
          </div>
        )}

        {/* CONTENT */}
        <article
          className="
            max-w-4xl
            mx-auto
            rounded-[30px]
            border border-white/10
            bg-white/[0.03]
            backdrop-blur-xl
            p-6 md:p-12
          "
        >
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{
              __html: blog.content,
            }}
          />
        </article>
      </div>
    </section>
  );
}