import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  const start = Date.now();

  try {
    const settings =
      await prisma.siteSettings.findUnique({
        where: {
          id: 1,
        },
      });

    console.log(
      "Settings query took:",
      Date.now() - start,
      "ms"
    );

    return NextResponse.json(
      settings ?? {}
    );
  } catch (error) {
    console.error(
      "Settings API Error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Failed to load settings",
      },
      {
        status: 500,
      }
    );
  }
}