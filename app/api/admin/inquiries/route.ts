import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const inquiries =
      await prisma.contactLead.findMany({
        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(
      inquiries
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to load inquiries",
      },
      {
        status: 500,
      }
    );
  }
}