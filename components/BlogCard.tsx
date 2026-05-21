"use client";

import { motion } from "framer-motion";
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
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
      }}

      whileHover={{
        y: -10,
        scale: 1.02,
      }}

      transition={{
        duration: 0.5,
      }}

      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        bg-white/[0.06]
        backdrop-blur-xl
        border
        border-white/10
      "
    >

      {/* ANIMATED GLOW */}
      <motion.div
        animate={{
          rotate: 360,
        }}

        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}

        className="
          absolute
          -top-40
          -left-40
          w-[300px]
          h-[300px]
          rounded-full
          bg-[#b88a2f]/20
          blur-[80px]
          pointer-events-none
        "
      />

      {/* SECOND GLOW */}
      <motion.div
        animate={{
          rotate: -360,
        }}

        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}

        className="
          absolute
          -bottom-40
          -right-40
          w-[260px]
          h-[260px]
          rounded-full
          bg-white/10
          blur-[90px]
          pointer-events-none
        "
      />

      <Link
        href={`/blog/${blog.slug}`}
        className="relative z-10 block"
      >

        {/* IMAGE */}
        {blog.coverImage && (
          <div className="overflow-hidden">

            <motion.img
              src={blog.coverImage}

              alt={blog.title}

              whileHover={{
                scale: 1.06,
              }}

              transition={{
                duration: 0.7,
              }}

              className="
                w-full
                h-[220px]
                object-cover
              "
            />

          </div>
        )}

        {/* CONTENT SECTION */}
        <div className="p-6">

          {/* TITLE */}
          <h2
            className="
              text-2xl
              font-semibold
              mb-4
              text-white
              transition
              duration-300
              group-hover:text-[#f3d089]
            "
          >
            {blog.title}
          </h2>

          {/* EXCERPT */}
          <p
            className="
              text-sm
              leading-7
              text-white/65
              mb-6
              transition
              duration-300
              group-hover:text-white/85
            "
          >
            {blog.excerpt}
          </p>

          {/* FOOTER */}
          <div className="flex items-center justify-between">

            <span className="text-xs text-white/40">
              {blog.date}
            </span>

            <motion.div
              initial={{
                x: 0,
              }}

              whileHover={{
                x: 5,
              }}

              className="
                text-[#b88a2f]
                text-sm
                font-medium
              "
            >
              Read →
            </motion.div>

          </div>

        </div>

      </Link>
    </motion.div>
  );
}