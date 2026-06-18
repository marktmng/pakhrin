import { stripe } from "@/lib/stripe";
import { NextResponse } from "next/server";

export async function POST(
  request: Request
) {
  try {
    const {
      service,
      paymentType,
      amount,
    } = await request.json();

    const session =
      await stripe.checkout.sessions.create({
        payment_method_types: ["card"],

        line_items: [
          {
            price_data: {
              currency: "nzd",

              product_data: {
                name: `${service} (${paymentType})`,
              },

              unit_amount: amount * 100,
            },

            quantity: 1,
          },
        ],

        mode: "payment",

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
        error: "Unable to create checkout session",
      },
      {
        status: 500,
      }
    );
  }
}