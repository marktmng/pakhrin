"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function PricingCTA() {
  return (
    <div className="mx-auto mt-28 max-w-7xl px-6 pb-28 md:px-14 lg:px-24">
      <div
        className="
          rounded-[2rem]
          border
          border-[#B5892D]/20
          bg-gradient-to-r
          from-[#B5892D]/10
          to-transparent
          p-12
          text-center
        "
      >
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          CUSTOM PROJECTS
        </p>

        <h2 className="mt-5 text-5xl font-semibold text-white">
          Let's Build Something Exceptional
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-white/50">
          Every engagement begins with a discovery
          conversation to understand objectives,
          requirements and long-term business goals.
        </p>

        <Link
          href="/get-started"
          className="
            mt-8
            inline-flex
            items-center
            gap-3
            rounded-full
            bg-[#B5892D]
            px-8
            py-4
            text-sm
            font-medium
            text-[#191814]
          "
        >
          Request Proposal

          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}