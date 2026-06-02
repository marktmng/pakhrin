import BlogEditor from "@/components/admin/BlogEditor";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditBlogPage({
  params,
}: Props) {
  const { id } = await params;

  const blog = await prisma.blog.findUnique({
    where: {
      id,
    },
  });

  if (!blog) {
    notFound();
  }

  return <BlogEditor blog={blog} />;
}