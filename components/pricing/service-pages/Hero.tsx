"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Service } from "../data/Services";
import { ServiceIcon } from "../service-icons";

interface HeroProps {
  service: Service;
}

export default function Hero({ service }: HeroProps) {
  return (
    <section className="relative min-h-[70vh] overflow-hidden bg-[#0a0a0a] px-6 py-28 md:px-14 lg:px-24">
      {/* Premium Gold Lighting */}
      <div className="absolute left-[-10%] top-[-20%] h-[800px] w-[800px] rounded-full bg-[#B5892D]/20 blur-[180px]" />
      <div className="absolute bottom-[-20%] right-[-10%] h-[600px] w-[600px] rounded-full bg-[#B5892D]/10 blur-[150px]" />
      
      {/* Metallic Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(184,138,47,0.05),transparent_35%,rgba(0,0,0,0.2))]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(184,138,47,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(184,138,47,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.3))]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#B5892D]/20 bg-[#B5892D]/10 px-6 py-2 backdrop-blur-xl"
            >
              <Sparkles className="h-4 w-4 text-[#B5892D]" />
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#B5892D]/70 md:text-xs">
                Service Overview
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-6 flex items-center gap-4"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#B5892D]/20 bg-[#B5892D]/10">
                <ServiceIcon
                  icon={service.icon}
                  className="h-8 w-8 text-[#B5892D]"
                />
              </div>
              <span className="text-sm tracking-[0.3em] text-[#B5892D]/50 uppercase">
                {service.id}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
              className="text-4xl font-semibold leading-[0.92] tracking-tight text-white md:text-6xl lg:text-[6rem]"
            >
              {service.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-8 max-w-2xl text-base leading-relaxed text-white/60 md:text-lg"
            >
              {service.longDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-10 flex flex-wrap items-center gap-6"
            >
              <div>
                <p className="text-sm text-white/40">Starting Investment</p>
                <p className="text-3xl font-semibold text-[#B5892D]">
                  {service.price}
                </p>
                {service.priceRange && (
                  <p className="text-xs text-white/30 mt-1">
                    {service.priceRange}
                  </p>
                )}
              </div>

              <div className="h-12 w-px bg-[#B5892D]/20" />

              <div>
                <p className="text-sm text-white/40">Ideal Timeline</p>
                <p className="text-lg font-medium text-white">
                  {service.timeline}
                </p>
              </div>

              <div className="flex-1" />

              <Link href="/get-started">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="group inline-flex items-center gap-3 rounded-full bg-[#B5892D] px-8 py-4 text-sm font-medium text-[#0a0a0a] transition-all duration-300 hover:bg-[#f4d27d]"
                >
                  Start Your Project
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
