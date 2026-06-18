"use client";

import { CreditCard } from "lucide-react";
import { useState } from "react";

const pricing = {
  software: 8000,
  cloud: 1500,
  ecommerce: 4000,
  design: 1500,
  custom: 0,
};

export default function BillingPaymentCard() {
  const [service, setService] =
    useState("software");

  const [paymentType, setPaymentType] =
    useState("deposit");

  const getAmount = () => {
    const price =
      pricing[
        service as keyof typeof pricing
      ];

    if (service === "custom") {
      return 0;
    }

    if (paymentType === "deposit") {
      return price / 2;
    }

    return price;
  };

  const getServiceName = () => {
    switch (service) {
      case "software":
        return "Software Development";

      case "cloud":
        return "Cloud & DevOps";

      case "ecommerce":
        return "E-Commerce Solutions";

      case "design":
        return "Web & Digital Design";

      case "custom":
        return "Custom Project Invoice";

      default:
        return "";
    }
  };

  const handlePayment = async () => {
    if (service === "custom") {
      alert(
        "Custom project invoices will be available once invoice management is implemented."
      );

      return;
    }

    const response = await fetch(
      "/api/stripe/checkout",
      {
        method: "POST",

        headers: {
          "Content-Type":
            "application/json",
        },

        body: JSON.stringify({
          service: getServiceName(),

          paymentType,

          amount: getAmount(),
        }),
      }
    );

    const data =
      await response.json();

    if (data.url) {
      window.location.href = data.url;
    }
  };

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-[2rem]
        border
        border-[#B5892D]/20
        bg-gradient-to-br
        from-[#B5892D]/10
        via-transparent
        to-transparent
        p-8
      "
    >
      <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-[#B5892D]/20 blur-3xl" />

      <div className="relative">
        <h2 className="text-3xl font-semibold text-white">
          Project Payment
        </h2>

        <p className="mt-3 text-white/50">
          Pay your project deposit,
          full amount or remaining
          balance securely with Stripe.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-white/60">
              Service
            </label>

            <select
              value={service}
              onChange={(e) =>
                setService(e.target.value)
              }
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-[#191814]
                px-5
                py-4
                text-white
                outline-none
              "
            >
              <option value="software">
                Software Development
              </option>

              <option value="cloud">
                Cloud & DevOps
              </option>

              <option value="ecommerce">
                E-Commerce Solutions
              </option>

              <option value="design">
                Web & Digital Design
              </option>

              <option value="custom">
                Custom Project Invoice
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/60">
              Payment Type
            </label>

            <select
              value={paymentType}
              onChange={(e) =>
                setPaymentType(
                  e.target.value
                )
              }
              disabled={service === "custom"}
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-[#191814]
                px-5
                py-4
                text-white
                outline-none
                disabled:opacity-50
              "
            >
              <option value="deposit">
                50% Deposit
              </option>

              <option value="full">
                100% Full Payment
              </option>
            </select>
          </div>
        </div>

        <div
          className="
            mt-8
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            p-6
          "
        >
          <p className="text-sm uppercase tracking-[0.25em] text-white/40">
            Amount Due
          </p>

          <h3 className="mt-3 text-5xl font-semibold text-[#B5892D]">
            {service === "custom"
              ? "Invoice Required"
              : `NZ$${getAmount().toLocaleString()}`}
          </h3>

          <p className="mt-4 text-white/40">
            {service === "custom"
              ? "Custom projects require an invoice created by the Pakhreen team."
              : `${getServiceName()} • ${
                  paymentType ===
                  "deposit"
                    ? "50% Deposit"
                    : "Full Payment"
                }`}
          </p>
        </div>

        <button
          onClick={handlePayment}
          disabled={service === "custom"}
          className="
            mt-8
            inline-flex
            items-center
            gap-3
            rounded-full
            bg-[#B5892D]
            px-8
            py-4
            font-medium
            text-[#191814]
            transition-all
            hover:scale-105
            disabled:cursor-not-allowed
            disabled:opacity-50
          "
        >
          <CreditCard size={18} />

          {service === "custom"
            ? "Invoice Required"
            : "Pay With Stripe"}
        </button>
      </div>
    </div>
  );
}