import "./blog.css";

import { prisma } from "@/lib/prisma";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";

import {
  ArrowLeft,
  Clock3,
  Sparkles,
} from "lucide-react";

import Link from "next/link";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

const getBlogBySlug = cache(async (slug: string) => {
  return prisma.blog.findUnique({
    where: {
      slug,
    },
  });
});

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Article Not Found",
    };
  }

  const description =
    blog.excerpt ||
    "Insights from Pakhreen on software, design, and digital systems.";

  return {
    title: blog.title,
    description,
    openGraph: {
      type: "article",
      title: blog.title,
      description,
      publishedTime:
        blog.createdAt?.toISOString(),
      images: blog.coverImage
        ? [
            {
              url: blog.coverImage,
              alt: blog.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
      images: blog.coverImage
        ? [blog.coverImage]
        : undefined,
    },
  };
}

export default async function BlogDetail({
  params,
}: Props) {
  const { slug } = await params;

  const blog =
    await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  return (
    <section
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#13120f]
        text-white
      "
    >
      {/* ATMOSPHERE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(184,138,47,0.12),transparent_30%)]" />

      <div className="absolute top-[-12rem] left-[-10rem] h-[32rem] w-[32rem] rounded-full bg-[#b88a2f]/10 blur-[140px]" />

      <div className="absolute bottom-[-10rem] right-[-10rem] h-[30rem] w-[30rem] rounded-full bg-white/[0.03] blur-[140px]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)
            `,
            backgroundSize: "44px 44px",
          }}
        />
      </div>

      {/* FLOATING QUESTION MARK */}
      <div
        className="
          pointer-events-none
          fixed
          right-[-2rem]
          top-1/2
          z-0
          -translate-y-1/2
          select-none
          text-[12rem]
          font-bold
          leading-none
          text-white/[0.03]
          md:text-[18rem]
          lg:text-[26rem]
        "
      >
        ?
      </div>

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-5
          py-14
          md:px-10
          md:py-20
        "
      >
        {/* TOP BAR */}
        <div className="mb-14 flex items-center justify-between">
          <Link
            href="/blog"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-full
              border
              border-white/[0.08]
              bg-white/[0.03]
              px-5
              py-3
              text-sm
              uppercase
              tracking-[0.25em]
              text-white/70
              backdrop-blur-xl
              transition-all
              duration-300
              hover:border-[#b88a2f]/30
              hover:bg-[#b88a2f]/10
              hover:text-white
            "
          >
            <ArrowLeft
              size={16}
              className="transition-transform duration-300 group-hover:-translate-x-1"
            />

            Back
          </Link>

          <div
            className="
              hidden
              items-center
              gap-2
              rounded-full
              border
              border-white/[0.08]
              bg-white/[0.03]
              px-4
              py-2
              backdrop-blur-xl
              md:flex
            "
          >
            <Sparkles
              size={14}
              className="text-[#b88a2f]"
            />

            <span className="text-[10px] uppercase tracking-[0.28em] text-white/55">
              Editorial
            </span>
          </div>
        </div>

        {/* HERO */}
        <div className="mx-auto mb-20 max-w-5xl text-center">
          {/* DATE */}
          <div className="mb-8 flex items-center justify-center gap-3 text-white/35">
            <Clock3 size={15} />

            <span className="text-[11px] uppercase tracking-[0.35em]">
              {blog.createdAt
                ? new Date(
                    blog.createdAt
                  ).toLocaleDateString(
                    "en-NZ",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )
                : "Pakhreen Editorial"}
            </span>
          </div>

          {/* TITLE */}
          <h1
            className="
              text-4xl
              font-semibold
              leading-[0.92]
              tracking-tight
              text-white
              sm:text-5xl
              md:text-7xl
              lg:text-[6rem]
            "
          >
            {blog.title}
          </h1>

          {/* EXCERPT */}
          {blog.excerpt && (
            <p
              className="
                mx-auto
                mt-10
                max-w-3xl
                text-base
                leading-relaxed
                text-white/60
                md:text-2xl
              "
            >
              {blog.excerpt}
            </p>
          )}
        </div>

        {/* COVER IMAGE */}
        {blog.coverImage && (
          <div className="relative mb-20">
            {/* GLOW */}
            <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] bg-[radial-gradient(circle,rgba(184,138,47,0.14)_0%,transparent_70%)]" />

            <div
              className="
                relative
                overflow-hidden
                rounded-[2.5rem]
                border
                border-white/[0.08]
                bg-white/[0.02]
                shadow-[0_30px_100px_rgba(0,0,0,0.45)]
              "
            >
              {/* IMAGE OVERLAY */}
              <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-black/30" />

              <Image
                src={blog.coverImage}
                alt={blog.title}
                width={1600}
                height={900}
                preload
                fetchPriority="high"
                quality={90}
                sizes="(min-width: 1280px) 1024px, (min-width: 768px) 90vw, 100vw"
                className="
                  max-h-[720px]
                  w-full
                  object-cover
                "
              />
            </div>
          </div>
        )}

        {/* ARTICLE */}
        <div className="relative mx-auto max-w-5xl">
          {/* SIDE GLOW */}
          <div className="pointer-events-none absolute -left-20 top-20 h-[20rem] w-[20rem] rounded-full bg-[radial-gradient(circle,rgba(184,138,47,0.14)_0%,transparent_70%)]" />

          <article
            className="
              relative
              overflow-hidden
              rounded-[2.5rem]
              border
              border-white/[0.08]
              bg-[rgba(255,255,255,0.03)]
              p-6
              shadow-[0_20px_80px_rgba(0,0,0,0.35)]
              backdrop-blur-md
              md:backdrop-blur-2xl
              md:p-12
              lg:p-16
            "
          >
            {/* INNER LIGHT */}
            <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03),transparent_40%,rgba(184,138,47,0.04))]" />

            {/* TOP LINE */}
            <div
              className="
                relative
                z-10
                mb-10
                flex
                items-center
                justify-between
                border-b
                border-white/[0.06]
                pb-6
              "
            >
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-white/30">
                  PAKHREEN JOURNAL
                </p>

                <p className="mt-2 text-sm text-white/45">
                  Thoughtful engineering, design, and digital systems.
                </p>
              </div>

              <div
                className="
                  hidden
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/[0.08]
                  bg-white/[0.03]
                  text-[#b88a2f]
                  md:flex
                "
              >
                <Sparkles size={16} />
              </div>
            </div>

            {/* CONTENT */}
            <div
              className="
                relative
                z-10
                blog-content
              "
              dangerouslySetInnerHTML={{
                __html: blog.content,
              }}
            />
          </article>
        </div>

        {/* FOOTER CTA */}
        <div className="mx-auto mt-28 max-w-5xl">
          <div
            className="
              relative
              overflow-hidden
              rounded-[2.5rem]
              border
              border-white/[0.08]
              bg-[rgba(255,255,255,0.03)]
              px-6
              py-16
              text-center
              backdrop-blur-2xl
              md:px-12
            "
          >
            {/* GLOW */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(184,138,47,0.14),transparent_55%)]" />

            {/* HUGE QUESTION */}
            <div
              className="
                pointer-events-none
                absolute
                right-0
                top-1/2
                -translate-y-1/2
                select-none
                text-[8rem]
                font-bold
                leading-none
                text-white/[0.03]
                md:text-[14rem]
              "
            >
              ?
            </div>

            <div className="relative z-10">
              <p className="mb-5 text-[10px] uppercase tracking-[0.38em] text-white/35">
                CONTINUE EXPLORING
              </p>

              <h2
                className="
                  mx-auto
                  max-w-3xl
                  text-3xl
                  font-semibold
                  leading-[1]
                  tracking-tight
                  md:text-5xl
                "
              >
                Discover more insights,
                engineering systems,
                and digital thinking.
              </h2>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/blog"
                  className="
                    inline-flex
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/[0.08]
                    bg-white/[0.03]
                    px-8
                    py-4
                    text-sm
                    uppercase
                    tracking-[0.25em]
                    text-white/75
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-[#b88a2f]/30
                    hover:bg-[#b88a2f]
                    hover:text-[#13120f]
                  "
                >
                  Explore Articles
                </Link>

                <Link
                  href="/get-started"
                  className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#b88a2f]/20
                  bg-[#b88a2f]
                  px-8
                  py-4
                  text-sm
                  uppercase
                  tracking-[0.25em]
                  text-[#13120f]
                  transition-all
                  duration-300
                  hover:scale-[1.03]
                  hover:bg-[#c08f31]
                  hover:shadow-[0_0_40px_rgba(184,138,47,0.35)]
                "
                >
                  Start Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
