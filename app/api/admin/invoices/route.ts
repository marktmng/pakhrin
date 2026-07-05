import { NextResponse } from "next/server";

import { InvoiceStatus } from "@prisma/client";
import type Stripe from "stripe";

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

function getStripeObjectId(
  value: string | { id: string } | null
) {
  if (!value) {
    return null;
  }

  if (typeof value === "string") {
    return value;
  }

  return value.id;
}

function getStripeCustomerId(
  customer: Stripe.Subscription["customer"]
) {
  if (typeof customer === "string") {
    return customer;
  }

  if (
    "deleted" in customer &&
    customer.deleted
  ) {
    return null;
  }

  return customer.id;
}

function getStripeProductId(
  product: Stripe.Price["product"]
) {
  if (typeof product === "string") {
    return product;
  }

  if (
    "deleted" in product &&
    product.deleted
  ) {
    return null;
  }

  return product.id;
}

function getStripePriceData(
  price: Stripe.Price
): Stripe.SubscriptionCreateParams.Item.PriceData | null {
  const productId =
    getStripeProductId(
      price.product
    );

  if (
    !productId ||
    !price.recurring
  ) {
    return null;
  }

  const priceData: Stripe.SubscriptionCreateParams.Item.PriceData =
    {
      currency: price.currency,
      product: productId,
      recurring: {
        interval:
          price.recurring.interval,
        interval_count:
          price.recurring
            .interval_count,
      },
    };

  if (price.unit_amount !== null) {
    priceData.unit_amount =
      price.unit_amount;
  } else if (
    price.unit_amount_decimal
  ) {
    priceData.unit_amount_decimal =
      price.unit_amount_decimal;
  } else {
    return null;
  }

  if (price.tax_behavior) {
    priceData.tax_behavior =
      price.tax_behavior;
  }

  return priceData;
}

function getStripeSubscriptionItems(
  subscription: Stripe.Subscription
): Stripe.SubscriptionCreateParams.Item[] {
  const subscriptionItems: Stripe.SubscriptionCreateParams.Item[] =
    [];

  for (const item of subscription.items
    .data) {
    const subscriptionItem: Stripe.SubscriptionCreateParams.Item =
      {
        quantity: item.quantity ?? 1,
      };

    if (item.price.active) {
      subscriptionItem.price =
        item.price.id;
    } else {
      const priceData =
        getStripePriceData(
          item.price
        );

      if (!priceData) {
        return [];
      }

      subscriptionItem.price_data =
        priceData;
    }

    subscriptionItems.push(
      subscriptionItem
    );
  }

  return subscriptionItems;
}

function getNextBillingDate(
  subscription: Stripe.Subscription
) {
  const nextPeriodEnd =
    subscription.items.data.reduce<
      number | null
    >((nextBillingDate, item) => {
      if (
        typeof item.current_period_end !==
          "number" ||
        item.current_period_end <= 0
      ) {
        return nextBillingDate;
      }

      if (
        nextBillingDate === null ||
        item.current_period_end <
          nextBillingDate
      ) {
        return item.current_period_end;
      }

      return nextBillingDate;
    }, null);

  return nextPeriodEnd
    ? new Date(nextPeriodEnd * 1000)
    : null;
}

async function createReplacementSubscription(
  invoiceId: string,
  previousSubscription: Stripe.Subscription
) {
  const defaultPaymentMethod =
    getStripeObjectId(
      previousSubscription.default_payment_method
    );

  const defaultSource =
    getStripeObjectId(
      previousSubscription.default_source
    );

  const createParams: Stripe.SubscriptionCreateParams =
    {
      customer: getStripeCustomerId(
        previousSubscription.customer
      )!,

      items:
        getStripeSubscriptionItems(
          previousSubscription
        ),

      metadata: {
        ...previousSubscription.metadata,
        invoiceId,
        billingType: "RECURRING",
        resumedFromSubscriptionId:
          previousSubscription.id,
      },

      off_session: true,
      payment_behavior:
        "error_if_incomplete",
    };

  if (defaultPaymentMethod) {
    createParams.default_payment_method =
      defaultPaymentMethod;
  }

  if (defaultSource) {
    createParams.default_source =
      defaultSource;
  }

  return stripe.subscriptions.create(
    createParams
  );
}

async function cancelSubscriptionQuietly(
  stripeSubscriptionId: string
) {
  try {
    await stripe.subscriptions.cancel(
      stripeSubscriptionId
    );
  } catch (error) {
    console.error(
      "Unable to roll back resumed Stripe subscription",
      error
    );
  }
}

function isInactiveStripeProductOrPriceError(
  error: unknown
) {
  if (
    !error ||
    typeof error !== "object"
  ) {
    return false;
  }

  const stripeError =
    error as {
      message?: unknown;
      param?: unknown;
      raw?: {
        message?: unknown;
        param?: unknown;
      };
    };

  const message =
    typeof stripeError.raw?.message ===
    "string"
      ? stripeError.raw.message
      : typeof stripeError.message ===
          "string"
        ? stripeError.message
        : "";

  const param =
    typeof stripeError.raw?.param ===
    "string"
      ? stripeError.raw.param
      : typeof stripeError.param ===
          "string"
        ? stripeError.param
        : "";

  const normalizedMessage =
    message.toLowerCase();

  const normalizedParam =
    param.toLowerCase();

  const isInactive =
    normalizedMessage.includes(
      "inactive"
    ) ||
    normalizedMessage.includes(
      "marked as inactive"
    );

  const isProductOrPrice =
    normalizedMessage.includes(
      "product"
    ) ||
    normalizedMessage.includes(
      "price"
    ) ||
    normalizedParam.includes(
      "product"
    ) ||
    normalizedParam.includes(
      "price"
    );

  return (
    isInactive && isProductOrPrice
  );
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

    if (!isRecurringActive) {
      if (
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
            isRecurringActive: false,
          },

          include: {
            user: true,
          },
        });

      return NextResponse.json(
        updatedInvoice
      );
    }

    if (invoice.isRecurringActive) {
      const updatedInvoice =
        await prisma.invoice.update({
          where: {
            id: invoiceId,
          },

          data: {
            isRecurringActive: true,
          },

          include: {
            user: true,
          },
        });

      return NextResponse.json(
        updatedInvoice
      );
    }

    if (!invoice.stripeSubscriptionId) {
      const updatedInvoice =
        await prisma.invoice.update({
          where: {
            id: invoiceId,
          },

          data: {
            isRecurringActive: true,
          },

          include: {
            user: true,
          },
        });

      return NextResponse.json(
        updatedInvoice
      );
    }

    const previousSubscription =
      await stripe.subscriptions.retrieve(
        invoice.stripeSubscriptionId
      );

    if (
      previousSubscription.status !==
      "canceled"
    ) {
      const updatedInvoice =
        await prisma.invoice.update({
          where: {
            id: invoiceId,
          },

          data: {
            isRecurringActive: true,
          },

          include: {
            user: true,
          },
        });

      return NextResponse.json(
        updatedInvoice
      );
    }

    const customerId =
      getStripeCustomerId(
        previousSubscription.customer
      );

    if (!customerId) {
      return NextResponse.json(
        {
          error:
            "Unable to resume subscription because the Stripe customer is unavailable.",
        },
        {
          status: 400,
        }
      );
    }

    const subscriptionItems =
      getStripeSubscriptionItems(
        previousSubscription
      );

    if (
      subscriptionItems.length === 0
    ) {
      return NextResponse.json(
        {
          error:
            "Unable to resume subscription because the Stripe pricing is unavailable.",
        },
        {
          status: 400,
        }
      );
    }

    let newSubscription;

    try {
      newSubscription =
        await createReplacementSubscription(
          invoice.id,
          previousSubscription
        );
    } catch (error) {
      if (
        isInactiveStripeProductOrPriceError(
          error
        )
      ) {
        return NextResponse.json(
          {
            error:
              "This subscription cannot be resumed because the original Stripe product or price is inactive. Reactivate it in Stripe or create a new recurring invoice.",
          },
          {
            status: 400,
          }
        );
      }

      throw error;
    }

    try {
      const updateResult =
        await prisma.invoice.updateMany({
          where: {
            id: invoiceId,
            isRecurringActive: false,
            stripeSubscriptionId:
              previousSubscription.id,
          },

          data: {
            isRecurringActive: true,
            stripeSubscriptionId:
              newSubscription.id,
            nextBillingDate:
              getNextBillingDate(
                newSubscription
              ) ??
              invoice.nextBillingDate ??
              new Date(),
          },
        });

      if (updateResult.count === 0) {
        await cancelSubscriptionQuietly(
          newSubscription.id
        );

        const currentInvoice =
          await prisma.invoice.findUnique({
            where: {
              id: invoiceId,
            },

            include: {
              user: true,
            },
          });

        if (!currentInvoice) {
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

        return NextResponse.json(
          currentInvoice
        );
      }
    } catch (error) {
      await cancelSubscriptionQuietly(
        newSubscription.id
      );

      throw error;
    }

    const updatedInvoice =
      await prisma.invoice.findUnique({
        where: {
          id: invoiceId,
        },

        include: {
          user: true,
        },
      });

    if (!updatedInvoice) {
      return NextResponse.json(
        {
          error: "Invoice not found.",
        },
        {
          status: 404,
        }
      );
    }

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
