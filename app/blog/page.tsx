"use client";

import BlogCard from "@/components/BlogCard";
import { motion } from "framer-motion";

const blogs = [
  {
    title: "Why Good Software Fails",
    excerpt:
      "Most software doesn't fail because of bad code — it fails because of poor thinking and lack of structure.",
    slug: "why-software-fails",
    date: "April 2026",
  },
  {
    title: "Agile vs Traditional Development",
    excerpt:
      "Understanding why Agile and Scrum help deliver faster, better, and more reliable products.",
    slug: "agile-vs-traditional",
    date: "April 2026",
  },
  {
    title: "Design + Engineering Together",
    excerpt:
      "Why separating design and development leads to poor products — and how to fix it.",
    slug: "design-engineering",
    date: "April 2026",
  },
];

export default function Blog() {
  return (
    <section className="bg-[#191814] text-[#b88a2f] min-h-screen px-6 md:px-20 py-24">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Blog
        </h1>

        <p className="text-white/70">
          Insights on software, design, and building scalable digital
          products.
        </p>
      </motion.div>

      {/* GRID */}
      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog, i) => (
          <BlogCard key={i} blog={blog} />
        ))}
      </div>
    </section>
  );
}