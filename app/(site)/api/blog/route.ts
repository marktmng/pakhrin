import { prisma } from "@/lib/prisma";

import { NextResponse } from "next/server";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

export async function POST(req: Request) {

  const body = await req.json();

  const blog = await prisma.blog.create({
    data: {
      title: body.title,

      excerpt: body.excerpt,

      content: body.content,

      coverImage: body.coverImage,

      slug: slugify(body.title),
    },
  });

  return NextResponse.json(blog);
}