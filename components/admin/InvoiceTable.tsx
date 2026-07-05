"use client";

import {
  Edit,
  Plus,
  Trash2,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useState,
} from "react";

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
  dueDate: string | null;
  isRecurringActive: boolean;
  user: {
    email: string;
  };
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
    selectedInvoice,
    setSelectedInvoice,
  ] = useState<Invoice | null>(
    null
  );

  const [
    updatingInvoiceId,
    setUpdatingInvoiceId,
  ] = useState<string | null>(
    null
  );

  const [
    deletingInvoiceId,
    setDeletingInvoiceId,
  ] = useState<string | null>(
    null
  );

  const fetchInvoices =
    useCallback(async () => {
      try {
        setLoading(true);

        const response =
          await fetch(
            "/api/admin/invoices"
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.error ||
              "Failed to load invoices"
          );
        }

        setInvoices(data);
      } catch (error) {
        console.error(error);
        alert(
          error instanceof Error
            ? error.message
            : "Unable to load invoices"
        );
      } finally {
        setLoading(false);
      }
    }, []);

  useEffect(() => {
    fetchInvoices();
  }, [fetchInvoices]);

  const handleOpenCreate = () => {
    setSelectedInvoice(null);
    setOpen(true);
  };

  const handleCloseModal = () => {
    setOpen(false);
    setSelectedInvoice(null);
  };

  const handleEditInvoice = (
    invoice: Invoice
  ) => {
    setSelectedInvoice(invoice);
    setOpen(true);
  };

  const handleRecurringStatusChange =
    async (
      invoiceId: string,
      isRecurringActive: boolean
    ) => {
      const action =
        isRecurringActive
          ? "resume"
          : "disable";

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
                  isRecurringActive,
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.error ||
              `Failed to ${action} recurring invoice`
          );
        }

        setInvoices((current) =>
          current.map((invoice) =>
            invoice.id === invoiceId
              ? {
                  ...invoice,
                  isRecurringActive:
                    data.isRecurringActive,
                  nextBillingDate:
                    data.nextBillingDate ??
                    invoice.nextBillingDate,
                }
              : invoice
          )
        );
      } catch (error) {
        console.error(error);
        alert(
          error instanceof Error
            ? error.message
            : `Unable to ${action} recurring invoice`
        );
      } finally {
        setUpdatingInvoiceId(null);
      }
    };

  const handleDeleteInvoice =
    async (invoice: Invoice) => {
      const confirmed =
        window.confirm(
          `Delete ${invoice.invoiceNumber}? This action cannot be undone.`
        );

      if (!confirmed) {
        return;
      }

      try {
        setDeletingInvoiceId(
          invoice.id
        );

        const response =
          await fetch(
            "/api/admin/invoices",
            {
              method: "DELETE",

              headers: {
                "Content-Type":
                  "application/json",
              },

              body: JSON.stringify({
                invoiceId:
                  invoice.id,
              }),
            }
          );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data.error ||
              "Failed to delete invoice"
          );
        }

        await fetchInvoices();

        alert(
          "Invoice deleted successfully."
        );
      } catch (error) {
        console.error(error);
        alert(
          error instanceof Error
            ? error.message
            : "Unable to delete invoice"
        );
      } finally {
        setDeletingInvoiceId(null);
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
          p-5
          md:p-8
          min-w-0
        "
      >
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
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
            onClick={handleOpenCreate}
            className="
              inline-flex
              items-center
              justify-center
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
              sm:shrink-0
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
          <>
            <div className="space-y-4 2xl:hidden">
              {invoices.map(
                (invoice) => (
                  <div
                    key={invoice.id}
                    className="
                      rounded-2xl
                      border
                      border-white/10
                      bg-black/20
                      p-5
                    "
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-sm text-[#B5892D]">
                          {
                            invoice.invoiceNumber
                          }
                        </p>

                        <h3 className="mt-2 text-xl font-semibold text-white">
                          {
                            invoice.projectName
                          }
                        </h3>

                        <p className="mt-1 text-white/50">
                          {
                            invoice.serviceType
                          }
                        </p>
                      </div>

                      <span
                        className="
                          w-fit
                          rounded-full
                          bg-[#B5892D]/15
                          px-3
                          py-1
                          text-xs
                          text-[#B5892D]
                        "
                      >
                        {invoice.status}
                      </span>
                    </div>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                          Billing Type
                        </p>

                        <p className="mt-1 text-white">
                          {invoice.billingType ===
                          "RECURRING"
                            ? "Recurring"
                            : "One-Time"}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                          Billing Interval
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
                          NZ$
                          {invoice.remainingAmount.toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/30">
                          Recurring Status
                        </p>

                        {invoice.billingType ===
                        "RECURRING" ? (
                          <div className="mt-2 flex flex-wrap items-center gap-2">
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

                            <button
                              onClick={() =>
                                handleRecurringStatusChange(
                                  invoice.id,
                                  !invoice.isRecurringActive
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
                                disabled:opacity-50
                              "
                            >
                              {updatingInvoiceId ===
                              invoice.id
                                ? invoice.isRecurringActive
                                  ? "Disabling..."
                                  : "Resuming..."
                                : invoice.isRecurringActive
                                  ? "Disable"
                                  : "Resume"}
                            </button>
                          </div>
                        ) : (
                          <p className="mt-1 text-white/40">
                            N/A
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:justify-end">
                      <button
                        type="button"
                        onClick={() =>
                          handleEditInvoice(
                            invoice
                          )
                        }
                        className="
                          inline-flex
                          items-center
                          justify-center
                          gap-2
                          rounded-full
                          border
                          border-white/10
                          px-4
                          py-2
                          text-sm
                          text-white
                          transition
                          hover:bg-white/5
                        "
                      >
                        <Edit size={16} />
                        Edit
                      </button>

                      <button
                        type="button"
                        disabled={
                          deletingInvoiceId ===
                          invoice.id
                        }
                        onClick={() =>
                          handleDeleteInvoice(
                            invoice
                          )
                        }
                        className="
                          inline-flex
                          items-center
                          justify-center
                          gap-2
                          rounded-full
                          border
                          border-red-500/30
                          px-4
                          py-2
                          text-sm
                          text-red-300
                          transition
                          hover:bg-red-500/10
                          disabled:opacity-50
                        "
                      >
                        <Trash2 size={16} />
                        {deletingInvoiceId ===
                        invoice.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>
                    </div>
                  </div>
                )
              )}
            </div>

            <div className="hidden overflow-x-auto rounded-2xl border border-white/10 2xl:block">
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

                  <th className="px-6 py-4 text-left text-sm font-medium text-white/60">
                    Actions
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

                            <button
                              onClick={() =>
                                handleRecurringStatusChange(
                                  invoice.id,
                                  !invoice.isRecurringActive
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
                                disabled:opacity-50
                              "
                            >
                              {updatingInvoiceId ===
                              invoice.id
                                ? invoice.isRecurringActive
                                  ? "Disabling..."
                                  : "Resuming..."
                                : invoice.isRecurringActive
                                  ? "Disable"
                                  : "Resume"}
                            </button>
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

                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              handleEditInvoice(
                                invoice
                              )
                            }
                            className="
                              inline-flex
                              items-center
                              gap-2
                              rounded-full
                              border
                              border-white/10
                              px-3
                              py-2
                              text-xs
                              text-white
                              transition
                              hover:bg-white/5
                            "
                          >
                            <Edit size={14} />
                            Edit
                          </button>

                          <button
                            type="button"
                            disabled={
                              deletingInvoiceId ===
                              invoice.id
                            }
                            onClick={() =>
                              handleDeleteInvoice(
                                invoice
                              )
                            }
                            className="
                              inline-flex
                              items-center
                              gap-2
                              rounded-full
                              border
                              border-red-500/30
                              px-3
                              py-2
                              text-xs
                              text-red-300
                              transition
                              hover:bg-red-500/10
                              disabled:opacity-50
                            "
                          >
                            <Trash2 size={14} />
                            {deletingInvoiceId ===
                            invoice.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
          </>
        )}
      </div>

      {open && (
        <CreateInvoiceModal
          invoice={selectedInvoice}
          onClose={handleCloseModal}
          onSaved={fetchInvoices}
        />
      )}
    </>
  );
}
