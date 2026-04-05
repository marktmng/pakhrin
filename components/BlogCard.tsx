"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type Blog = {
  title: string;
  excerpt: string;
  slug: string;
  date: string;
};

export default function BlogCard({ blog }: { blog: Blog }) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      className="bg-white/10 backdrop-blur-md p-6 rounded-2xl transition hover:bg-white/20 hover:shadow-xl"
    >
      <Link href={`/blog/${blog.slug}`}>
        <h2 className="text-xl font-semibold mb-3">{blog.title}</h2>

        <p className="text-sm text-white/70 mb-4">
          {blog.excerpt}
        </p>

        <span className="text-xs text-white/50">
          {blog.date}
        </span>
      </Link>
    </motion.div>
  );
}