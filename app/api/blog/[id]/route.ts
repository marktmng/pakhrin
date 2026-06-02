import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } = await params;

  const body = await req.json();

  const blog = await prisma.blog.update({
    where: {
      id,
    },
    data: {
      title: body.title,
      excerpt: body.excerpt,
      content: body.content,
      coverImage: body.coverImage,
    },
  });

  return NextResponse.json(blog);
}

export async function DELETE(
  req: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  const { id } = await params;

  console.log("DELETE ID:", id);

  const blog = await prisma.blog.findUnique({
    where: {
      id,
    },
  });

  console.log("FOUND BLOG:", blog);

  if (!blog) {
    return NextResponse.json(
      {
        error: "Blog not found",
        id,
      },
      {
        status: 404,
      }
    );
  }

  await prisma.blog.delete({
    where: {
      id,
    },
  });

  return NextResponse.json({
    success: true,
  });
}