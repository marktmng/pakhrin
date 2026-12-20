"use client";

import { motion } from "framer-motion";

export default function PricingHero() {
  return (
    <div className="relative overflow-hidden px-6 py-28 md:px-14 lg:px-24">
      <div className="pointer-events-none absolute left-0 top-0 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(181,137,45,0.14)_0%,transparent_70%)]" />

      <div className="pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(181,137,45,0.08)_0%,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center rounded-full border border-[#B5892D]/20 bg-[#B5892D]/10 px-5 py-2">
            <span className="text-[11px] uppercase tracking-[0.35em] text-[#B5892D]">
              Pricing
            </span>
          </div>

          <h1 className="mt-8 text-5xl font-semibold tracking-tight text-white md:text-7xl">
            Transparent Pricing
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-relaxed text-white/50">
            Premium digital solutions designed for startups,
            growing businesses and enterprise organizations.
          </p>
        </motion.div>
      </div>
    </div>
  );
}