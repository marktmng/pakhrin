import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

import {
  FadeUp,
  ReadingProgress,
} from "@/components/BlogAnimation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function BlogDetail({
  params,
}: Props) {

  const { slug } =
    await params;

  const blog =
    await prisma.blog.findUnique({
      where: {
        slug,
      },
    });

  if (!blog) {
    notFound();
  }

  const isPortrait =
    blog.coverImage &&
    (
      blog.coverImage.includes("portrait") ||
      blog.coverImage.includes("vertical")
    );

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-[#191814]
        text-white
        min-h-screen
        py-20
      "
    >

      {/* READING PROGRESS */}
      <ReadingProgress />

      {/* BACKGROUND GLOW */}
      <div
        className="
          absolute
          top-40
          left-1/2
          -translate-x-1/2
          w-[700px]
          h-[700px]
          bg-[#b88a2f]/10
          blur-[180px]
          rounded-full
          pointer-events-none
        "
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10">

        {/* =========================
            PORTRAIT LAYOUT
        ========================= */}
        {isPortrait ? (

          <div className="grid lg:grid-cols-2 gap-16 items-start mb-24">

            {/* IMAGE */}
            {blog.coverImage && (
              <FadeUp>

                <div className="flex justify-center">

                  <img
                    src={blog.coverImage}

                    alt={blog.title}

                    className="
                      w-auto
                      max-w-full
                      max-h-[850px]
                      rounded-3xl
                      object-contain
                      transition
                      duration-700
                      hover:scale-[1.01]
                    "
                  />

                </div>

              </FadeUp>
            )}

            {/* TITLE */}
            <div className="lg:sticky top-20">

              <FadeUp delay={0.2}>

                <h1
                  className="
                    text-5xl
                    md:text-7xl
                    font-bold
                    leading-[1.05]
                    mb-8
                  "
                >
                  {blog.title}
                </h1>

                <p className="text-white/40 text-lg">
                  Published by Pakhreen
                </p>

              </FadeUp>

            </div>
          </div>

        ) : (

          <>
            {/* =========================
                LANDSCAPE HERO IMAGE
            ========================= */}
            {blog.coverImage && (

              <FadeUp>

                <div className="mb-20">

                  <img
                    src={blog.coverImage}

                    alt={blog.title}

                    className="
                      w-full
                      h-auto
                      max-h-[700px]
                      object-contain
                      rounded-3xl
                      transition
                      duration-700
                      hover:scale-[1.01]
                    "
                  />

                </div>

              </FadeUp>
            )}

            {/* TITLE */}
            <div className="max-w-5xl mx-auto mb-20">

              <FadeUp delay={0.2}>

                <h1
                  className="
                    text-5xl
                    md:text-7xl
                    font-bold
                    leading-[1.05]
                    mb-6
                  "
                >
                  {blog.title}
                </h1>

                <p className="text-white/40 text-lg">
                  Published by Pakhreen
                </p>

              </FadeUp>

            </div>
          </>
        )}

        {/* =========================
            BLOG CONTENT
        ========================= */}
        <div className="max-w-3xl mx-auto">

          <FadeUp delay={0.3}>

            <div
              className="
                whitespace-pre-wrap
                text-sm
                md:text-[22px]
                leading-[2.1]
                text-white/70
              "
            >
              {blog.content
                .split("\n")
                .map((line, lineIndex) => (

                  <p
                    key={lineIndex}
                    className="mb-3"
                  >

                    {line
                      .split(" ")
                      .map((word, i) => (

                        <span
                          key={i}

                          className="
                            transition-all
                            duration-200
                            hover:bg-[#b88a2f]
                            hover:text-[#191814]
                            hover:px-1
                            hover:rounded-sm
                            cursor-default
                          "
                        >
                          {word}{" "}
                        </span>

                      ))}

                  </p>

                ))}
            </div>

          </FadeUp>

        </div>

        {/* BOTTOM SPACE */}
        <div className="h-32" />

      </div>
    </section>
  );
}