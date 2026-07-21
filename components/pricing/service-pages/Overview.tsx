"use client";

import { motion } from "framer-motion";
import { Service } from "../data/Services";

interface OverviewProps {
  service: Service;
}

export default function Overview({ service }: OverviewProps) {
  return (
    <section className="relative overflow-hidden bg-[#0f0f0f] px-6 py-24 md:px-14 lg:px-24">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(184,138,47,0.03),transparent_50%)]" />
      
      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid gap-12 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="inline-flex items-center rounded-full border border-[#B5892D]/20 bg-[#B5892D]/10 px-4 py-1.5"
            >
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#B5892D]">
                Why Choose {service.title}
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mt-6 text-3xl font-semibold text-white md:text-4xl lg:text-5xl"
            >
              Built for{" "}
              <span className="bg-gradient-to-r from-[#B5892D] to-[#f4d27d] bg-clip-text text-transparent">
                Excellence
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="mt-6 text-base text-white/60 leading-relaxed md:text-lg"
            >
              {service.longDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              {service.idealFor.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-full border border-[#B5892D]/20 bg-[#B5892D]/5 px-4 py-2 text-sm text-white/70"
                >
                  {item}
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="space-y-6"
          >
            {service.benefits.map((benefit, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx + 0.4, duration: 0.6 }}
                className="group relative overflow-hidden rounded-2xl border border-[#B5892D]/10 bg-white/[0.03] p-6 transition-all duration-500 hover:border-[#B5892D]/30 hover:bg-[#B5892D]/5"
              >
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(184,138,47,0.08),transparent_60%)]" />
                
                <div className="relative z-10">
                  <h3 className="text-lg font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm text-white/50">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}