"use client";

import { useState } from "react";

type Props = {
  onClose: () => void;
  onSaved?: () => void | Promise<void>;
  invoice?: InvoiceFormInvoice | null;
};

type BillingType =
  | "ONE_TIME"
  | "RECURRING";

type BillingInterval =
  | "MONTHLY"
  | "QUARTERLY"
  | "YEARLY";

type InvoiceFormInvoice = {
  id: string;
  projectName: string;
  serviceType: string;
  totalAmount: number;
  billingType: BillingType;
  billingInterval:
    | BillingInterval
    | null;
  nextBillingDate: string | null;
  dueDate: string | null;
  user: {
    email: string;
  };
};

function getTodayInputValue() {
  return new Date()
    .toISOString()
    .slice(0, 10);
}

function getDateInputValue(
  value: string | null
) {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return date
    .toISOString()
    .slice(0, 10);
}

function getInitialForm(
  invoice?: InvoiceFormInvoice | null
) {
  if (!invoice) {
    return {
      email: "",
      projectName: "",
      serviceType: "",
      totalAmount: "",
      billingType:
        "ONE_TIME" as BillingType,
      billingInterval:
        "MONTHLY" as BillingInterval,
      nextBillingDate:
        getTodayInputValue(),
      dueDate: "",
    };
  }

  return {
    email: invoice.user.email,
    projectName: invoice.projectName,
    serviceType: invoice.serviceType,
    totalAmount: String(
      invoice.totalAmount
    ),
    billingType: invoice.billingType,
    billingInterval:
      invoice.billingInterval ??
      "MONTHLY",
    nextBillingDate:
      getDateInputValue(
        invoice.nextBillingDate
      ) || getTodayInputValue(),
    dueDate: getDateInputValue(
      invoice.dueDate
    ),
  };
}

export default function CreateInvoiceModal({
  onClose,
  onSaved,
  invoice,
}: Props) {
  const isEditing = Boolean(invoice);

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState(
    getInitialForm(invoice)
  );

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "/api/admin/invoices",
        {
          method: isEditing
            ? "PATCH"
            : "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            invoiceId: invoice?.id,
            ...form,
            billingInterval:
              form.billingType ===
              "RECURRING"
                ? form.billingInterval
                : null,
            nextBillingDate:
              form.billingType ===
              "RECURRING"
                ? form.nextBillingDate
                : null,
            dueDate:
              form.billingType ===
                "RECURRING" &&
              form.dueDate
                ? form.dueDate
                : null,
          }),
        }
      );

      if (!response.ok) {
        const data =
          await response.json();

        throw new Error(
          data.error ||
            `Failed to ${
              isEditing
                ? "update"
                : "create"
            } invoice`
        );
      }

      await onSaved?.();

      alert(
        isEditing
          ? "Invoice updated successfully."
          : "Invoice created successfully."
      );

      onClose();
    } catch (error) {
      console.error(error);
      alert(
        error instanceof Error
          ? error.message
          : `Unable to ${
              isEditing
                ? "update"
                : "create"
            } invoice`
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="
        fixed
        inset-0
        z-50
        flex
        items-center
        justify-center
        bg-black/70
        backdrop-blur-sm
      "
    >
      <div
        className="
          w-full
          max-w-2xl
          rounded-3xl
          border
          border-white/10
          bg-[#191814]
          p-8
        "
      >
        <h2 className="text-3xl font-semibold text-white">
          {isEditing
            ? "Edit Invoice"
            : "Create Invoice"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >
          <input
            placeholder="Client Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email:
                  e.target.value,
              })
            }
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-black/30
              px-4
              py-3
              text-white
            "
          />

          <input
            placeholder="Project Name"
            value={form.projectName}
            onChange={(e) =>
              setForm({
                ...form,
                projectName:
                  e.target.value,
              })
            }
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-black/30
              px-4
              py-3
              text-white
            "
          />

          <input
            placeholder="Service Type"
            value={form.serviceType}
            onChange={(e) =>
              setForm({
                ...form,
                serviceType:
                  e.target.value,
              })
            }
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-black/30
              px-4
              py-3
              text-white
            "
          />

          <input
            type="number"
            placeholder="Total Amount"
            value={form.totalAmount}
            onChange={(e) =>
              setForm({
                ...form,
                totalAmount:
                  e.target.value,
              })
            }
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-black/30
              px-4
              py-3
              text-white
            "
          />

          <select
            value={form.billingType}
            onChange={(e) =>
              setForm({
                ...form,
                billingType:
                  e.target
                    .value as BillingType,
              })
            }
            className="
              w-full
              rounded-2xl
              border
              border-white/10
              bg-black/30
              px-4
              py-3
              text-white
            "
          >
            <option value="ONE_TIME">
              One-Time
            </option>

            <option value="RECURRING">
              Recurring
            </option>
          </select>

          {form.billingType ===
            "RECURRING" && (
            <>
              <select
                value={
                  form.billingInterval
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    billingInterval:
                      e.target
                        .value as BillingInterval,
                  })
                }
                className="
                  w-full
                  rounded-2xl
                  border
                  border-white/10
                  bg-black/30
                  px-4
                  py-3
                  text-white
                "
              >
                <option value="MONTHLY">
                  Monthly
                </option>

                <option value="QUARTERLY">
                  Quarterly
                </option>

                <option value="YEARLY">
                  Yearly
                </option>
              </select>

              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/30">
                  Next Billing Date
                </p>

                <input
                  type="date"
                  value={
                    form.nextBillingDate
                  }
                  onChange={(e) =>
                    setForm({
                      ...form,
                      nextBillingDate:
                        e.target.value,
                    })
                  }
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/30
                    px-4
                    py-3
                    text-white
                  "
                />
              </div>

              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/30">
                  Due Date (Optional)
                </p>

                <input
                  type="date"
                  value={form.dueDate}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      dueDate:
                        e.target.value,
                    })
                  }
                  className="
                    w-full
                    rounded-2xl
                    border
                    border-white/10
                    bg-black/30
                    px-4
                    py-3
                    text-white
                  "
                />
              </div>
            </>
          )}

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="
                rounded-full
                bg-[#B5892D]
                px-6
                py-3
                font-medium
                text-[#191814]
              "
            >
              {loading
                ? isEditing
                  ? "Updating..."
                  : "Creating..."
                : isEditing
                  ? "Update Invoice"
                  : "Create Invoice"}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="
                rounded-full
                border
                border-white/10
                px-6
                py-3
                text-white
              "
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
