"use client";

import { useState } from "react";

type Props = {
  onClose: () => void;
};

export default function CreateInvoiceModal({
  onClose,
}: Props) {
  const [loading, setLoading] =
    useState(false);

  const [form, setForm] = useState({
    email: "",
    projectName: "",
    serviceType: "",
    totalAmount: "",
  });

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch(
        "/api/admin/invoices",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(form),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to create invoice"
        );
      }

      window.location.reload();
    } catch (error) {
      console.error(error);
      alert(
        "Unable to create invoice"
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
          Create Invoice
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
                ? "Creating..."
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