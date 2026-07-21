"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Link from "next/link";
import { Service } from "../data/Services";

interface PricingSectionProps {
  service: Service;
}

export default function PricingSection({ service }: PricingSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#0f0f0f] px-6 py-24 md:px-14 lg:px-24">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(184,138,47,0.02),transparent_50%)]" />
      
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="inline-flex items-center rounded-full border border-[#B5892D]/20 bg-[#B5892D]/10 px-4 py-1.5">
            <span className="text-[10px] uppercase tracking-[0.35em] text-[#B5892D]">
              Investment
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            Simple, Transparent Pricing
          </h2>

          <p className="mt-4 text-base text-white/50 md:text-lg">
            Everything included to get your project started
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mx-auto mt-12 max-w-4xl"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-[#B5892D]/20 bg-gradient-to-br from-[#B5892D]/10 to-transparent p-8 md:p-12">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#B5892D]/10 blur-3xl" />

            <div className="relative z-10">
              <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
                <div>
                  <p className="text-sm text-white/40">Starting Investment</p>
                  <p className="text-5xl font-semibold text-[#B5892D] md:text-6xl">
                    {service.price}
                  </p>
                  {service.priceRange && (
                    <p className="mt-2 text-sm text-white/30">
                      {service.priceRange}
                    </p>
                  )}
                </div>

                <div className="text-center md:text-right">
                  <p className="text-sm text-white/40">Typical Timeline</p>
                  <p className="text-2xl font-semibold text-white">
                    {service.timeline}
                  </p>
                </div>
              </div>

              <div className="mt-10 grid gap-3 md:grid-cols-2">
                {service.included.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.03 * idx, duration: 0.4 }}
                    className="flex items-center gap-3"
                  >
                    <Check size={16} className="text-[#B5892D]" />
                    <span className="text-sm text-white/70">{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Link href="/get-started">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-3 rounded-full bg-[#B5892D] px-8 py-4 text-sm font-medium text-[#0a0a0a] transition-all duration-300 hover:bg-[#f4d27d]"
                  >
                    Start Your Project
                  </motion.button>
                </Link>

                <Link href="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-3 rounded-full border border-[#B5892D]/30 bg-transparent px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-[#B5892D]/60 hover:bg-[#B5892D]/10"
                  >
                    Contact Us
                  </motion.button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}