import { NextResponse } from "next/server";

import { InvoiceStatus } from "@prisma/client";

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

function getOneTimeInvoiceStatus(
  paidAmount: number,
  remainingAmount: number
) {
  if (remainingAmount === 0) {
    return InvoiceStatus.PAID;
  }

  if (paidAmount > 0) {
    return InvoiceStatus.PARTIAL;
  }

  return InvoiceStatus.PENDING;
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
      email,
      projectName,
      serviceType,
      totalAmount,
      dueDate,
      billingType,
      billingInterval,
      nextBillingDate,
    } = await request.json();

    const isInvoiceDetailsUpdate =
      typeof email === "string" ||
      typeof projectName ===
        "string" ||
      typeof serviceType ===
        "string" ||
      typeof totalAmount !==
        "undefined" ||
      typeof billingType ===
        "string";

    if (
      typeof invoiceId !==
      "string"
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid invoice update.",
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

    if (isInvoiceDetailsUpdate) {
      if (
        typeof email !== "string" ||
        email.trim().length === 0 ||
        typeof projectName !==
          "string" ||
        projectName.trim().length ===
          0 ||
        typeof serviceType !==
          "string" ||
        serviceType.trim().length ===
          0
      ) {
        return NextResponse.json(
          {
            error:
              "Client email, project name, and service type are required.",
          },
          {
            status: 400,
          }
        );
      }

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
            email: email.trim(),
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

      const remainingAmount =
        invoiceBillingType ===
        "RECURRING"
          ? 0
          : Math.max(
              invoiceTotalAmount -
                invoice.paidAmount,
              0
            );

      const invoiceStatus =
        invoiceBillingType ===
        "RECURRING"
          ? invoice.billingType ===
            "RECURRING"
            ? invoice.status
            : InvoiceStatus.PENDING
          : getOneTimeInvoiceStatus(
              invoice.paidAmount,
              remainingAmount
            );

      const isChangingToOneTime =
        invoice.billingType ===
          "RECURRING" &&
        invoiceBillingType ===
          "ONE_TIME";

      if (
        isChangingToOneTime &&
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
            userId: user.id,

            projectName:
              projectName.trim(),

            serviceType:
              serviceType.trim(),

            totalAmount:
              invoiceTotalAmount,

            remainingAmount,

            status: invoiceStatus,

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
                  ) ??
                  invoice.nextBillingDate ??
                  new Date()
                : null,

            isRecurringActive:
              invoiceBillingType ===
              "RECURRING"
                ? invoice.billingType ===
                  "RECURRING"
                  ? invoice.isRecurringActive
                  : true
                : false,

            ...(isChangingToOneTime
              ? {
                  stripeSubscriptionId:
                    null,
                }
              : {}),
          },

          include: {
            user: true,
          },
        });

      return NextResponse.json(
        updatedInvoice
      );
    }

    if (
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

export async function DELETE(
  request: Request
) {
  try {
    const { invoiceId } =
      await request.json();

    if (
      typeof invoiceId !==
      "string"
    ) {
      return NextResponse.json(
        {
          error:
            "Invalid invoice delete request.",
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
      invoice.billingType ===
        "RECURRING" &&
      invoice.isRecurringActive &&
      invoice.stripeSubscriptionId
    ) {
      await stripe.subscriptions.cancel(
        invoice.stripeSubscriptionId
      );
    }

    await prisma.invoice.delete({
      where: {
        id: invoiceId,
      },
    });

    return NextResponse.json({
      success: true,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Unable to delete invoice",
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
