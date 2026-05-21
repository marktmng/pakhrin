import BlogCard from "@/components/BlogCard";
import { prisma } from "@/lib/prisma";

// blog page
export default async function Blog() {
  const blogs = await prisma.blog.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <section className="bg-[#191814] text-[#b88a2f] min-h-screen px-6 md:px-20 py-24">
      <div className="max-w-3xl mb-16">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Blog
        </h1>

        <p className="text-white/70">
          Insights on software, design, and scalable digital products.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={{
              title: blog.title,
              excerpt: blog.excerpt,
              slug: blog.slug,
              date: new Date(blog.createdAt).toLocaleDateString(),
            }}
          />
        ))}
      </div>
    </section>
  );
}