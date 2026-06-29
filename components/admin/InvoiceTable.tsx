"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";

import CreateInvoiceModal from "./CreateInvoiceModal";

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
};

const billingIntervalLabels = {
  MONTHLY: "Monthly",
  QUARTERLY: "Quarterly",
  YEARLY: "Yearly",
};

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

export default function InvoiceTable() {
  const [invoices, setInvoices] =
    useState<Invoice[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [open, setOpen] =
    useState(false);

  const [
    updatingInvoiceId,
    setUpdatingInvoiceId,
  ] = useState<string | null>(
    null
  );

  useEffect(() => {
    const fetchInvoices =
      async () => {
        try {
          const response =
            await fetch(
              "/api/admin/invoices"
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

  const handleDisableRecurring =
    async (invoiceId: string) => {
      try {
        setUpdatingInvoiceId(
          invoiceId
        );

        const response =
          await fetch(
            "/api/admin/invoices",
            {
              method: "PATCH",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                invoiceId,
                isRecurringActive:
                  false,
              }),
            }
          );

        if (!response.ok) {
          throw new Error(
            "Failed to disable recurring invoice"
          );
        }

        const updatedInvoice =
          await response.json();

        setInvoices((current) =>
          current.map((invoice) =>
            invoice.id === invoiceId
              ? {
                  ...invoice,
                  isRecurringActive:
                    updatedInvoice.isRecurringActive,
                }
              : invoice
          )
        );
      } catch (error) {
        console.error(error);
        alert(
          "Unable to disable recurring invoice"
        );
      } finally {
        setUpdatingInvoiceId(null);
      }
    };

  return (
    <>
      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-8
        "
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Client Invoices
            </h2>

            <p className="mt-2 text-white/50">
              Manage project billing and
              payments.
            </p>
          </div>

          <button
            onClick={() =>
              setOpen(true)
            }
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              bg-[#B5892D]
              px-5
              py-3
              text-sm
              font-medium
              text-[#191814]
              transition
              hover:opacity-90
            "
          >
            <Plus size={16} />
            Create Invoice
          </button>
        </div>

        {loading ? (
          <div
            className="
              rounded-2xl
              border
              border-dashed
              border-white/10
              py-20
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
              rounded-2xl
              border
              border-dashed
              border-white/10
              py-20
              text-center
            "
          >
            <p className="text-white/40">
              No invoices found.
            </p>
          </div>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Invoice
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Project
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Service
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Billing Type
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Billing Interval
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Next Billing
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Recurring Status
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Total
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Paid
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Remaining
                  </th>

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Status
                  </th>
                </tr>
              </thead>

              <tbody>
                {invoices.map(
                  (invoice) => (
                    <tr
                      key={invoice.id}
                      className="border-b border-white/5"
                    >
                      <td className="px-6 py-4 text-white">
                        {
                          invoice.invoiceNumber
                        }
                      </td>

                      <td className="px-6 py-4 text-white">
                        {
                          invoice.projectName
                        }
                      </td>

                      <td className="px-6 py-4 text-white">
                        {
                          invoice.serviceType
                        }
                      </td>

                      <td className="px-6 py-4 text-white">
                        {invoice.billingType ===
                        "RECURRING"
                          ? "Recurring"
                          : "One-Time"}
                      </td>

                      <td className="px-6 py-4 text-white">
                        {invoice.billingInterval
                          ? billingIntervalLabels[
                              invoice
                                .billingInterval
                            ]
                          : "N/A"}
                      </td>

                      <td className="px-6 py-4 text-white">
                        {formatDate(
                          invoice.nextBillingDate
                        )}
                      </td>

                      <td className="px-6 py-4">
                        {invoice.billingType ===
                        "RECURRING" ? (
                          <div className="flex flex-col gap-2">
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
                              {invoice.isRecurringActive
                                ? "Active"
                                : "Inactive"}
                            </span>

                            {invoice.isRecurringActive && (
                              <button
                                onClick={() =>
                                  handleDisableRecurring(
                                    invoice.id
                                  )
                                }
                                disabled={
                                  updatingInvoiceId ===
                                  invoice.id
                                }
                                className="
                                  rounded-full
                                  border
                                  border-white/10
                                  px-3
                                  py-1
                                  text-xs
                                  text-white
                                  transition
                                  hover:bg-white/5
                                "
                              >
                                {updatingInvoiceId ===
                                invoice.id
                                  ? "Disabling..."
                                  : "Disable"}
                              </button>
                            )}
                          </div>
                        ) : (
                          <span className="text-white/40">
                            N/A
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-4 text-white">
                        NZ$
                        {invoice.totalAmount.toLocaleString()}
                      </td>

                      <td className="px-6 py-4 text-white">
                        NZ$
                        {invoice.paidAmount.toLocaleString()}
                      </td>

                      <td className="px-6 py-4 text-white">
                        NZ$
                        {invoice.remainingAmount.toLocaleString()}
                      </td>

                      <td className="px-6 py-4">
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
                          {
                            invoice.status
                          }
                        </span>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {open && (
        <CreateInvoiceModal
          onClose={() =>
            setOpen(false)
          }
        />
      )}
    </>
  );
}
