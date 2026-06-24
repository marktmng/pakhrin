import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  {
    params,
  }: {
    params: Promise<{
      id: string;
    }>;
  }
) {
  try {
    const { id } = await params;

    const inquiry =
      await prisma.contactLead.update({
        where: {
          id,
        },
        data: {
          status: "VIEWED",
        },
      });

    return NextResponse.json(
      inquiry
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Unable to update inquiry",
      },
      {
        status: 500,
      }
    );
  }
}
