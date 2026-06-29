import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

const billingIntervals = [
  "MONTHLY",
  "QUARTERLY",
  "YEARLY",
] as const;

type BillingIntervalInput =
  (typeof billingIntervals)[number];

function isBillingInterval(
  value: unknown
): value is BillingIntervalInput {
  return billingIntervals.includes(
    value as BillingIntervalInput
  );
}

function parseDateInput(
  value: unknown
) {
  if (
    typeof value !== "string" ||
    value.length === 0
  ) {
    return null;
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return date;
}

export async function POST(
  request: Request
) {
  try {
    const {
      email,
      projectName,
      serviceType,
      totalAmount,
      dueDate,
      billingType,
      billingInterval,
      nextBillingDate,
    } = await request.json();

    const invoiceBillingType =
      billingType === "RECURRING"
        ? "RECURRING"
        : "ONE_TIME";

    const invoiceBillingInterval =
      invoiceBillingType ===
        "RECURRING" &&
      isBillingInterval(
        billingInterval
      )
        ? billingInterval
        : null;

    if (
      invoiceBillingType ===
        "RECURRING" &&
      !invoiceBillingInterval
    ) {
      return NextResponse.json(
        {
          error:
            "Billing interval is required.",
        },
        {
          status: 400,
        }
      );
    }

    const invoiceTotalAmount =
      Number(totalAmount);

    if (
      !Number.isFinite(
        invoiceTotalAmount
      ) ||
      invoiceTotalAmount <= 0
    ) {
      return NextResponse.json(
        {
          error:
            "Total amount must be greater than zero.",
        },
        {
          status: 400,
        }
      );
    }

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
            invoiceTotalAmount,

          paidAmount: 0,

          remainingAmount:
            invoiceBillingType ===
            "RECURRING"
              ? 0
              : invoiceTotalAmount,

          status: "PENDING",

          dueDate:
            parseDateInput(dueDate),

          billingType:
            invoiceBillingType,

          billingInterval:
            invoiceBillingInterval,

          nextBillingDate:
            invoiceBillingType ===
            "RECURRING"
              ? parseDateInput(
                  nextBillingDate
                ) ?? new Date()
              : null,

          isRecurringActive:
            invoiceBillingType ===
            "RECURRING",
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

export async function PATCH(
  request: Request
) {
  try {
    const {
      invoiceId,
      isRecurringActive,
    } = await request.json();

    if (
      typeof invoiceId !==
        "string" ||
      typeof isRecurringActive !==
        "boolean"
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid recurring invoice update.",
        },
        {
          status: 400,
        }
      );
    }

    const invoice =
      await prisma.invoice.findUnique({
        where: {
          id: invoiceId,
        },
      });

    if (!invoice) {
      return NextResponse.json(
        {
          error:
            "Invoice not found.",
        },
        {
          status: 404,
        }
      );
    }

    if (
      invoice.billingType !==
      "RECURRING"
    ) {
      return NextResponse.json(
        {
          error:
            "Only recurring invoices can be updated.",
        },
        {
          status: 400,
        }
      );
    }

    if (
      !isRecurringActive &&
      invoice.isRecurringActive &&
      invoice.stripeSubscriptionId
    ) {
      await stripe.subscriptions.cancel(
        invoice.stripeSubscriptionId
      );
    }

    const updatedInvoice =
      await prisma.invoice.update({
        where: {
          id: invoiceId,
        },

        data: {
          isRecurringActive,
        },
      });

    return NextResponse.json(
      updatedInvoice
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Unable to update invoice",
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
