import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const settings =
    await prisma.siteSettings.findUnique({
      where: {
        id: 1,
      },
    });

  return NextResponse.json(settings);
}