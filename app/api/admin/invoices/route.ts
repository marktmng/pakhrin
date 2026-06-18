import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function POST(
  request: Request
) {
  try {
    const {
      email,
      projectName,
      serviceType,
      totalAmount,
    } = await request.json();

    const user =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (!user) {
      return NextResponse.json(
        {
          error:
            "User not found.",
        },
        {
          status: 404,
        }
      );
    }

    const count =
      await prisma.invoice.count();

    const invoice =
      await prisma.invoice.create({
        data: {
          invoiceNumber: `INV-${String(
            count + 1
          ).padStart(4, "0")}`,

          userId: user.id,

          projectName,

          serviceType,

          totalAmount:
            Number(totalAmount),

          paidAmount: 0,

          remainingAmount:
            Number(totalAmount),

          status: "PENDING",
        },
      });

    return NextResponse.json(
      invoice
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Unable to create invoice",
      },
      {
        status: 500,
      }
    );
  }
}

export async function GET() {
  try {
    const invoices =
      await prisma.invoice.findMany({
        include: {
          user: true,
        },

        orderBy: {
          createdAt: "desc",
        },
      });

    return NextResponse.json(
      invoices
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Unable to fetch invoices",
      },
      {
        status: 500,
      }
    );
  }
}