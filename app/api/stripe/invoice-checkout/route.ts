import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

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