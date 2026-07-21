"use client";

import { motion } from "framer-motion";
import { Service } from "../data/Services";

interface TechnologiesProps {
  service: Service;
}

export default function Technologies({ service }: TechnologiesProps) {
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
              Technologies
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            Modern Tech Stack
          </h2>

          <p className="mt-4 text-base text-white/50 md:text-lg">
            Cutting-edge technologies for exceptional results
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="mt-12 flex flex-wrap justify-center gap-3"
        >
          {service.technologies.map((tech, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.03 * idx, duration: 0.4 }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="group relative overflow-hidden rounded-full border border-[#B5892D]/20 bg-[#B5892D]/5 px-6 py-3 transition-all duration-300 hover:border-[#B5892D]/40 hover:bg-[#B5892D]/10"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(184,138,47,0.1),transparent_70%)]" />
              <span className="relative z-10 text-sm text-white/80">
                {tech}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}