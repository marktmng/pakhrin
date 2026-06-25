"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Clock3,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Blog = {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
  coverImage?: string | null;
};

export default function BlogCard({
  blog,
}: {
  blog: Blog;
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      whileHover={{
        y: -8,
      }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[2rem]
        border
        border-white/[0.08]
        bg-[rgba(255,255,255,0.03)]
        backdrop-blur-2xl
      "
    >
      {/* PREMIUM ATMOSPHERE */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_35%,rgba(184,138,47,0.05))]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* GOLD LIGHT */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          pointer-events-none
          absolute
          -left-32
          -top-32
          h-[280px]
          w-[280px]
          rounded-full
          bg-[#b88a2f]/15
          blur-[90px]
        "
      />

      {/* SECOND LIGHT */}
      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          pointer-events-none
          absolute
          -bottom-32
          -right-32
          h-[240px]
          w-[240px]
          rounded-full
          bg-white/[0.04]
          blur-[100px]
        "
      />

      <Link
        href={`/blog/${blog.slug}`}
        className="relative z-10 block h-full"
      >
        {/* IMAGE */}
        {blog.coverImage && (
          <div className="relative overflow-hidden">
            {/* IMAGE OVERLAY */}
            <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-black/40" />

            <motion.div
              whileHover={{
                scale: 1.05,
              }}
              transition={{
                duration: 0.8,
                ease: "easeOut",
              }}
              className="
                relative
                h-[240px]
                w-full
                transition-transform
                duration-700
              "
            >
              <Image
                src={blog.coverImage}
                alt={blog.title}
                fill
                sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>

            {/* FLOATING TAG */}
            <div
              className="
                absolute
                left-5
                top-5
                z-20
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-white/10
                bg-black/30
                px-3
                py-2
                backdrop-blur-xl
              "
            >
              <div className="h-2 w-2 rounded-full bg-[#b88a2f]" />

              <span className="text-[10px] uppercase tracking-[0.25em] text-white/75">
                Insight
              </span>
            </div>
          </div>
        )}

        {/* CONTENT */}
        <div className="relative flex h-[calc(100%-240px)] flex-col p-7">
          {/* DATE */}
          <div className="mb-5 flex items-center gap-2 text-white/35">
            <Clock3 size={14} />

            <span className="text-[11px] uppercase tracking-[0.28em]">
              {blog.date}
            </span>
          </div>

          {/* TITLE */}
          <h2
            className="
              mb-5
              text-2xl
              font-semibold
              leading-[1.1]
              tracking-tight
              text-white
              transition-all
              duration-500
              group-hover:text-[#e4bb63]
              md:text-[2rem]
            "
          >
            {blog.title}
          </h2>

          {/* EXCERPT */}
          <p
            className="
              mb-8
              text-sm
              leading-7
              text-white/60
              transition-all
              duration-500
              group-hover:text-white/78
              md:text-[15px]
            "
          >
            {blog.excerpt}
          </p>

          {/* FOOTER */}
          <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full border border-white/10 bg-white/[0.04]" />

              <div>
                <p className="text-xs text-white/75">
                  Pakhreen
                </p>

                <p className="text-[10px] uppercase tracking-[0.25em] text-white/30">
                  Editorial
                </p>
              </div>
            </div>

            {/* CTA */}
            <motion.div
              whileHover={{
                x: 4,
              }}
              className="
                flex
                items-center
                gap-2
                text-sm
                font-medium
                text-[#b88a2f]
                transition-all
                duration-300
                group-hover:text-[#e4bb63]
              "
            >
              Read Article

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </motion.div>
          </div>
        </div>

        {/* BORDER SHINE */}
        <div
          className="
            pointer-events-none
            absolute
            inset-0
            rounded-[2rem]
            border
            border-transparent
            opacity-0
            transition-opacity
            duration-700
            group-hover:opacity-100
          "
          style={{
            background:
              "linear-gradient(135deg, rgba(184,138,47,0.35), transparent 35%, rgba(255,255,255,0.08)) border-box",
            WebkitMask:
              "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      </Link>
    </motion.article>
  );
}
