"use client";

import { motion } from "framer-motion";
import { Service } from "../data/Services";

interface FeaturesProps {
  service: Service;
}

export default function Features({ service }: FeaturesProps) {
  return (
    <section className="relative overflow-hidden bg-[#0a0a0a] px-6 py-24 md:px-14 lg:px-24">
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
              Features
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            Everything You Need
          </h2>

          <p className="mt-4 text-base text-white/50 md:text-lg">
            Comprehensive features designed for modern businesses
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {service.features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 * idx, duration: 0.6 }}
              className="group relative overflow-hidden rounded-2xl border border-[#B5892D]/10 bg-white/[0.03] p-6 transition-all duration-500 hover:border-[#B5892D]/30 hover:bg-[#B5892D]/5"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(184,138,47,0.06),transparent_60%)]" />
              
              <div className="relative z-10 flex items-start gap-4">
                <div className="mt-1 h-2 w-2 min-h-[8px] min-w-[8px] rounded-full bg-[#B5892D]" />
                <span className="text-sm text-white/80 md:text-base">
                  {feature}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}