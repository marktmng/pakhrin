"use client";

import { motion } from "framer-motion";
import { Service } from "../data/Services";

interface ProcessProps {
  service: Service;
}

export default function Process({ service }: ProcessProps) {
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
              Development Process
            </span>
          </div>

          <h2 className="mt-6 text-3xl font-semibold text-white md:text-4xl lg:text-5xl">
            How We Build
          </h2>

          <p className="mt-4 text-base text-white/50 md:text-lg">
            A proven process for delivering exceptional results
          </p>
        </motion.div>

        <div className="relative mt-12">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 hidden h-full w-px bg-[#B5892D]/20 md:block" />

          <div className="space-y-8">
            {service.process.map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * idx, duration: 0.6 }}
                className="relative flex flex-col md:flex-row md:items-start md:gap-8"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-6 z-10 h-4 w-4 rounded-full border-2 border-[#B5892D] bg-[#0f0f0f] md:relative md:left-0 md:top-0 md:h-6 md:w-6 md:min-h-[24px] md:min-w-[24px]" />

                <div className="ml-14 md:ml-0 flex-1">
                  <div className="group relative overflow-hidden rounded-2xl border border-[#B5892D]/10 bg-white/[0.03] p-6 transition-all duration-500 hover:border-[#B5892D]/30 hover:bg-[#B5892D]/5">
                    <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(184,138,47,0.06),transparent_60%)]" />
                    
                    <div className="relative z-10">
                      <div className="flex items-center gap-4">
                        <span className="text-sm font-semibold text-[#B5892D]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                        <h3 className="text-lg font-semibold text-white">
                          {step.step}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm text-white/50">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}