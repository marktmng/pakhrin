import { headers } from "next/headers";
import { NextResponse } from "next/server";

import type { PaymentType } from "@prisma/client";
import Stripe from "stripe";

import { prisma } from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export async function POST(
  request: Request
) {
  const body =
    await request.text();

  const signature =
    (await headers()).get(
      "stripe-signature"
    );

  if (!signature) {
    return NextResponse.json(
      {
        error:
          "Missing signature",
      },
      {
        status: 400,
      }
    );
  }

  let event: Stripe.Event;

  try {
    event =
      stripe.webhooks.constructEvent(
        body,
        signature,
        process.env
          .STRIPE_WEBHOOK_SECRET!
      );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Invalid webhook signature",
      },
      {
        status: 400,
      }
    );
  }

  if (
    event.type ===
    "checkout.session.completed"
  ) {
    const session =
      event.data.object as Stripe.Checkout.Session;

    const invoiceId =
      session.metadata?.invoiceId;

    const paymentType =
      session.metadata?.paymentType;

    if (!invoiceId) {
      return NextResponse.json({
        received: true,
      });
    }

    const invoice =
      await prisma.invoice.findUnique({
        where: {
          id: invoiceId,
        },
      });

    if (!invoice) {
      return NextResponse.json({
        received: true,
      });
    }

    const amount =
      (session.amount_total ?? 0) /
      100;

    await prisma.payment.create({
      data: {
        invoiceId,
        amount,
        paymentType:
          paymentType as PaymentType,
        stripeSessionId:
          session.id,
      },
    });

    const paidAmount =
      invoice.paidAmount + amount;

    const remainingAmount =
      Math.max(
        invoice.totalAmount -
          paidAmount,
        0
      );

    let status:
      | "PENDING"
      | "PARTIAL"
      | "PAID" =
      "PENDING";

    if (
      paidAmount > 0 &&
      remainingAmount > 0
    ) {
      status = "PARTIAL";
    }

    if (
      remainingAmount === 0
    ) {
      status = "PAID";
    }

    await prisma.invoice.update({
      where: {
        id: invoiceId,
      },

      data: {
        paidAmount,
        remainingAmount,
        status,
      },
    });
  }

  return NextResponse.json({
    received: true,
  });
}
