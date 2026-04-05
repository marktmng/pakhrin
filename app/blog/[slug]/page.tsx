"use client";

import { useParams } from "next/navigation";

const blogData: any = {
  "why-software-fails": {
    title: "Why Good Software Fails",
    content:
      "Most software fails not because of bad code, but because of poor planning, lack of structure, and ignoring real user needs...",
  },
  "agile-vs-traditional": {
    title: "Agile vs Traditional Development",
    content:
      "Agile allows teams to deliver value faster by working in iterations and adapting to change...",
  },
  "design-engineering": {
    title: "Design + Engineering Together",
    content:
      "Separating design and development creates disconnect. The best products come from integrated thinking...",
  },
};

export default function BlogDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const blog = blogData[slug];

  if (!blog) {
    return (
      <div className="p-10 text-center">
        Blog not found
      </div>
    );
  }

  return (
    <section className="bg-[#191814] text-white min-h-screen px-6 md:px-20 py-24">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold mb-6">
          {blog.title}
        </h1>

        <p className="text-white/70 leading-relaxed">
          {blog.content}
        </p>
      </div>
    </section>
  );
}