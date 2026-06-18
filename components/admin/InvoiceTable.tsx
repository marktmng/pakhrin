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
};

export default function InvoiceTable() {
  const [invoices, setInvoices] =
    useState<Invoice[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [open, setOpen] =
    useState(false);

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