"use client";

import {
  CreditCard,
  FileText,
  Receipt,
} from "lucide-react";
import { useEffect, useState } from "react";

type Overview = {
  totalInvoices: number;
  totalPaid: number;
  totalOutstanding: number;
};

export default function BillingOverview() {
  const [overview, setOverview] =
    useState<Overview>({
      totalInvoices: 0,
      totalPaid: 0,
      totalOutstanding: 0,
    });

  useEffect(() => {
    const loadOverview =
      async () => {
        try {
          const response =
            await fetch(
              "/api/dashboard/billing-overview"
            );

          const data =
            await response.json();

          setOverview(data);
        } catch (error) {
          console.error(error);
        }
      };

    loadOverview();
  }, []);

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-8
        "
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
          <CreditCard
            size={24}
            className="text-[#B5892D]"
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Outstanding Balance
        </h2>

        <p className="mt-4 text-4xl font-semibold text-[#B5892D]">
          NZ$
          {overview.totalOutstanding.toLocaleString()}
        </p>

        <p className="mt-4 text-white/50">
          Remaining balance across all
          active invoices.
        </p>
      </div>

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-8
        "
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
          <Receipt
            size={24}
            className="text-[#B5892D]"
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Total Paid
        </h2>

        <p className="mt-4 text-4xl font-semibold text-[#B5892D]">
          NZ$
          {overview.totalPaid.toLocaleString()}
        </p>

        <p className="mt-4 text-white/50">
          Successful payments recorded
          across your projects.
        </p>
      </div>

      <div
        className="
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
          p-8
        "
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
          <FileText
            size={24}
            className="text-[#B5892D]"
          />
        </div>

        <h2 className="mt-5 text-xl font-semibold text-white">
          Total Invoices
        </h2>

        <p className="mt-4 text-4xl font-semibold text-[#B5892D]">
          {overview.totalInvoices}
        </p>

        <p className="mt-4 text-white/50">
          Project invoices currently
          assigned to your account.
        </p>
      </div>
    </div>
  );
}