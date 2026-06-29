"use client";

import { FileText } from "lucide-react";
import { useEffect, useState } from "react";

type Invoice = {
  id: string;
  invoiceNumber: string;
  projectName: string;
  serviceType: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  status: string;
  billingType:
    | "ONE_TIME"
    | "RECURRING";
  billingInterval:
    | "MONTHLY"
    | "QUARTERLY"
    | "YEARLY"
    | null;
  nextBillingDate: string | null;
  isRecurringActive: boolean;
  stripeSubscriptionId:
    | string
    | null;
};

const billingIntervalLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  YEARLY: "Yearly",
};

function getBillingBadge(
  invoice: Invoice
) {
  if (
    invoice.billingType ===
    "ONE_TIME"
  ) {
    return "One-Time";
  }

  if (!invoice.billingInterval) {
    return "Recurring";
  }

  return `Recurring ${
    billingIntervalLabels[
      invoice.billingInterval
    ]
  }`;
}

function formatDate(
  value: string | null
) {
  if (!value) {
    return "N/A";
  }

  return new Date(
    value
  ).toLocaleDateString("en-NZ");
}

export default function BillingInvoices() {
  const [invoices, setInvoices] =
    useState<Invoice[]>([]);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const fetchInvoices =
      async () => {
        try {
          const response =
            await fetch(
              "/api/dashboard/invoices"
            );

          const data =
            await response.json();

          setInvoices(data);
        } catch (error) {
          console.error(error);
        } finally {
          setLoading(false);
        }
      };

    fetchInvoices();
  }, []);

  const handlePayment = async (
    invoiceId: string,
    paymentType:
      | "DEPOSIT"
      | "FULL"
      | "FINAL"
      | "RECURRING"
  ) => {
    try {
      const response =
        await fetch(
          "/api/stripe/invoice-checkout",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              invoiceId,
              paymentType,
            }),
          }
        );

      const data =
        await response.json();

      if (data.url) {
        window.location.href =
          data.url;
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/[0.03]
        p-8
      "
    >
      <div className="flex items-center gap-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
          <FileText
            size={24}
            className="text-[#B5892D]"
          />
        </div>

        <div>
          <h2 className="text-2xl font-semibold text-white">
            My Invoices
          </h2>

          <p className="text-white/50">
            View project invoices and
            payment status.
          </p>
        </div>
      </div>

      {loading ? (
        <div
          className="
            mt-8
            rounded-2xl
            border
            border-dashed
            border-white/10
            p-10
            text-center
          "
        >
          <p className="text-white/40">
            Loading invoices...
          </p>
        </div>
      ) : invoices.length === 0 ? (
        <div
          className="
            mt-8
            rounded-2xl
            border
            border-dashed
            border-white/10
            p-10
            text-center
          "
        >
          <p className="text-white/40">
            No invoices available.
          </p>
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {invoices.map(
            (invoice) => {
              const isRecurring =
                invoice.billingType ===
                "RECURRING";

              const hasSubscription =
                Boolean(
                  invoice.stripeSubscriptionId
                );

              return (
              <div
                key={invoice.id}
                className="
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/20
                  p-6
                "
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm text-[#B5892D]">
                        {
                          invoice.invoiceNumber
                        }
                      </p>

                      <span
                        className="
                          rounded-full
                          bg-[#B5892D]/15
                          px-3
                          py-1
                          text-xs
                          text-[#B5892D]
                        "
                      >
                        {getBillingBadge(
                          invoice
                        )}
                      </span>
                    </div>

                    <h3 className="mt-2 text-xl font-semibold text-white">
                      {
                        invoice.projectName
                      }
                    </h3>

                    <p className="mt-2 text-white/50">
                      {
                        invoice.serviceType
                      }
                    </p>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                        Billing Type
                      </p>

                      <p className="mt-1 text-white">
                        {isRecurring
                          ? "Recurring"
                          : "One-Time"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                        Interval
                      </p>

                      <p className="mt-1 text-white">
                        {invoice.billingInterval
                          ? billingIntervalLabels[
                              invoice
                                .billingInterval
                            ]
                          : "N/A"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                        Next Billing
                      </p>

                      <p className="mt-1 text-white">
                        {formatDate(
                          invoice.nextBillingDate
                        )}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                        Total
                      </p>

                      <p className="mt-1 text-white">
                        NZ$
                        {invoice.totalAmount.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                        Paid
                      </p>

                      <p className="mt-1 text-white">
                        NZ$
                        {invoice.paidAmount.toLocaleString()}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                        Remaining
                      </p>

                      <p className="mt-1 text-white">
                        {isRecurring
                          ? "N/A"
                          : `NZ$${invoice.remainingAmount.toLocaleString()}`}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <span
                      className="
                        rounded-full
                        bg-[#B5892D]/15
                        px-4
                        py-2
                        text-xs
                        font-medium
                        text-[#B5892D]
                      "
                    >
                      {invoice.status}
                    </span>

                    <a
                      href={`/api/invoices/${invoice.id}/pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        rounded-full
                        border
                        border-white/10
                        px-4
                        py-2
                        text-xs
                        text-white
                        transition
                        hover:bg-white/5
                      "
                    >
                      Download PDF
                    </a>

                    {isRecurring &&
                      !invoice
                        .isRecurringActive && (
                        <span
                          className="
                            rounded-full
                            border
                            border-white/10
                            px-4
                            py-2
                            text-xs
                            text-white/50
                          "
                        >
                          Recurring Disabled
                        </span>
                      )}

                    {isRecurring &&
                      invoice
                        .isRecurringActive &&
                      hasSubscription && (
                        <span
                          className="
                            rounded-full
                            border
                            border-green-500/30
                            bg-green-500/10
                            px-4
                            py-2
                            text-xs
                            text-green-400
                          "
                        >
                          Recurring Active
                        </span>
                      )}

                    {isRecurring &&
                      invoice
                        .isRecurringActive &&
                      !hasSubscription && (
                        <button
                          onClick={() =>
                            handlePayment(
                              invoice.id,
                              "RECURRING"
                            )
                          }
                          className="
                            rounded-full
                            bg-[#B5892D]
                            px-4
                            py-2
                            text-xs
                            font-medium
                            text-[#191814]
                          "
                        >
                          Pay Recurring
                        </button>
                      )}

                    {!isRecurring &&
                      invoice.status ===
                      "PENDING" && (
                      <div className="flex gap-2">
                        <button
                          onClick={() =>
                            handlePayment(
                              invoice.id,
                              "DEPOSIT"
                            )
                          }
                          className="
                            rounded-full
                            border
                            border-[#B5892D]/30
                            px-4
                            py-2
                            text-xs
                            text-[#B5892D]
                          "
                        >
                          Pay 50% Deposit
                        </button>

                        <button
                          onClick={() =>
                            handlePayment(
                              invoice.id,
                              "FULL"
                            )
                          }
                          className="
                            rounded-full
                            bg-[#B5892D]
                            px-4
                            py-2
                            text-xs
                            font-medium
                            text-[#191814]
                          "
                        >
                          Pay Full
                        </button>
                      </div>
                    )}

                    {!isRecurring &&
                      invoice.status ===
                      "PARTIAL" && (
                      <button
                        onClick={() =>
                          handlePayment(
                            invoice.id,
                            "FINAL"
                          )
                        }
                        className="
                          rounded-full
                          bg-[#B5892D]
                          px-4
                          py-2
                          text-xs
                          font-medium
                          text-[#191814]
                        "
                      >
                        Pay Remaining
                      </button>
                    )}

                    {!isRecurring &&
                      invoice.status ===
                      "PAID" && (
                      <span
                        className="
                          rounded-full
                          border
                          border-green-500/30
                          bg-green-500/10
                          px-4
                          py-2
                          text-xs
                          text-green-400
                        "
                      >
                        Fully Paid
                      </span>
                    )}
                  </div>
                </div>
              </div>
              );
            }
          )}
        </div>
      )}
    </div>
  );
}
