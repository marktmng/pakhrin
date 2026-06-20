import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const { userId } =
      await auth();

    if (!userId) {
      return NextResponse.json(
        {
          totalInvoices: 0,
          totalPaid: 0,
          totalOutstanding: 0,
        }
      );
    }

    const user =
      await prisma.user.findUnique({
        where: {
          clerkId: userId,
        },
      });

    if (!user) {
      return NextResponse.json(
        {
          totalInvoices: 0,
          totalPaid: 0,
          totalOutstanding: 0,
        }
      );
    }

    const invoices =
      await prisma.invoice.findMany({
        where: {
          userId: user.id,
        },
      });

    const totalInvoices =
      invoices.length;

    const totalPaid =
      invoices.reduce(
        (sum, invoice) =>
          sum + invoice.paidAmount,
        0
      );

    const totalOutstanding =
      invoices.reduce(
        (sum, invoice) =>
          sum +
          invoice.remainingAmount,
        0
      );

    return NextResponse.json({
      totalInvoices,
      totalPaid,
      totalOutstanding,
    });
  } catch (error) {
    console.error(
      "Billing Overview Error:",
      error
    );

    return NextResponse.json({
      totalInvoices: 0,
      totalPaid: 0,
      totalOutstanding: 0,
    });
  }
}