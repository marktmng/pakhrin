"use client";

import { Calculator } from "lucide-react";
import { useState } from "react";

const pricing = {
  software: 8000,
  cloud: 1500,
  ecommerce: 4000,
  design: 1500,
  custom: 0,
};

export default function ProjectCostCalculator() {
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
        return "Custom Project";

      default:
        return "";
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

      <div className="absolute right-0 top-0 h-56 w-56 rounded-full bg-[#B5892D]/10 blur-3xl" />

      <div className="relative">
        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-[#B5892D]/15
            "
          >
            <Calculator
              size={24}
              className="text-[#B5892D]"
            />
          </div>

          <div>
            <h2 className="text-3xl font-semibold text-white">
              Project Cost Calculator
            </h2>

            <p className="mt-1 text-white/50">
              Estimate project costs and
              expected deposit requirements.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-white/60">
              Service Type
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
                Custom Project
              </option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-white/60">
              Payment Scenario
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
                50% Deposit Estimate
              </option>

              <option value="full">
                Full Project Cost
              </option>
            </select>
          </div>
        </div>

        <div
          className="
            mt-8
            rounded-3xl
            border
            border-white/10
            bg-black/20
            p-8
          "
        >
          <p className="text-sm uppercase tracking-[0.25em] text-white/40">
            Estimated Cost
          </p>

          <h3 className="mt-4 text-5xl font-semibold text-[#B5892D]">
            {service === "custom"
              ? "Quote Required"
              : `NZ$${getAmount().toLocaleString()}`}
          </h3>

          <p className="mt-4 text-white/50">
            {service === "custom"
              ? "Custom projects require consultation and a tailored invoice from the Pakhreen team."
              : `${getServiceName()} • ${
                  paymentType ===
                  "deposit"
                    ? "Estimated 50% Deposit"
                    : "Estimated Full Project Cost"
                }`}
          </p>
        </div>

        <div
          className="
            mt-6
            rounded-2xl
            border
            border-[#B5892D]/20
            bg-[#B5892D]/5
            p-5
          "
        >
          <p className="text-sm text-white/60">
            These figures are estimates
            only. Final pricing may vary
            based on project scope,
            integrations, complexity,
            hosting requirements and
            ongoing support needs.
          </p>
        </div>
      </div>
    </div>
  );
}