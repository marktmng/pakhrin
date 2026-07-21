import { revalidateTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PUT(request: Request) {
  const body = await request.json();

  const settings =
    await prisma.siteSettings.upsert({
      where: {
        id: 1,
      },

      update: {
        companyName: body.companyName,
        email: body.email,
        phone: body.phone,

        linkedin: body.linkedin,
        instagram: body.instagram,
        facebook: body.facebook,
        youtube: body.youtube,
        tiktok: body.tiktok,
      },

      create: {
        id: 1,

        companyName: body.companyName,
        email: body.email,
        phone: body.phone,

        linkedin: body.linkedin,
        instagram: body.instagram,
        facebook: body.facebook,
        youtube: body.youtube,
        tiktok: body.tiktok,
      },
    });

  revalidateTag("site-settings", {
    expire: 0,
  });

  return NextResponse.json(settings);
}
