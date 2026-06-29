import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

const recurringIntervals = {
  MONTHLY: {
    interval: "month",
    interval_count: 1,
  },
  QUARTERLY: {
    interval: "month",
    interval_count: 3,
  },
  YEARLY: {
    interval: "year",
    interval_count: 1,
  },
} as const;

const recurringIntervalLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  YEARLY: "Yearly",
};

export async function POST(
  request: Request
) {
  try {
    const {
      invoiceId,
      paymentType,
    } = await request.json();

    const invoice =
      await prisma.invoice.findUnique({
        where: {
          id: invoiceId,
        },

        include: {
          user: true,
        },
      });

    if (!invoice) {
      return NextResponse.json(
        {
          error: "Invoice not found",
        },
        {
          status: 404,
        }
      );
    }

    if (
      invoice.billingType ===
      "RECURRING"
    ) {
      if (!invoice.isRecurringActive) {
        return NextResponse.json(
          {
            error:
              "Recurring invoice is inactive",
          },
          {
            status: 400,
          }
        );
      }

      if (
        invoice.stripeSubscriptionId
      ) {
        return NextResponse.json(
          {
            error:
              "Recurring invoice already has an active subscription",
          },
          {
            status: 400,
          }
        );
      }

      if (
        !invoice.billingInterval
      ) {
        return NextResponse.json(
          {
            error:
              "Billing interval is missing",
          },
          {
            status: 400,
          }
        );
      }

      const recurringInterval =
        recurringIntervals[
          invoice.billingInterval
        ];

      const session =
        await stripe.checkout.sessions.create({
          payment_method_types: [
            "card",
          ],

          mode: "subscription",

          customer_email:
            invoice.user.email,

          metadata: {
            invoiceId:
              invoice.id,
            billingType:
              "RECURRING",
            paymentType:
              "RECURRING",
          },

          subscription_data: {
            metadata: {
              invoiceId:
                invoice.id,
              billingType:
                "RECURRING",
            },
          },

          line_items: [
            {
              quantity: 1,

              price_data: {
                currency: "nzd",

                unit_amount:
                  invoice.totalAmount *
                  100,

                recurring:
                  recurringInterval,

                product_data: {
                  name: `${invoice.projectName} (Recurring ${recurringIntervalLabels[invoice.billingInterval]})`,
                },
              },
            },
          ],

          success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing/success`,

          cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing`,
        });

      return NextResponse.json({
        url: session.url,
      });
    }

    let amount = 0;

    if (
      paymentType === "DEPOSIT"
    ) {
      amount =
        invoice.remainingAmount / 2;
    }

    if (
      paymentType === "FINAL"
    ) {
      amount =
        invoice.remainingAmount;
    }

    if (
      paymentType === "FULL"
    ) {
      amount =
        invoice.totalAmount;
    }

    const session =
      await stripe.checkout.sessions.create({
        payment_method_types: [
          "card",
        ],

        mode: "payment",

        metadata: {
          invoiceId:
            invoice.id,

          paymentType,
        },

        line_items: [
          {
            quantity: 1,

            price_data: {
              currency: "nzd",

              unit_amount:
                amount * 100,

              product_data: {
                name: `${invoice.projectName} (${paymentType})`,
              },
            },
          },
        ],

        success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing/success`,

        cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing`,
      });

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Unable to create checkout session",
      },
      {
        status: 500,
      }
    );
  }
}
