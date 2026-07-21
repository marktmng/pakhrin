"use client";

import { motion, type Variants } from "framer-motion";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { services } from "./data/Services";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
};

export default function ServicePricing() {
  return (
    <div className="mx-auto mt-28 max-w-7xl px-6 md:px-14 lg:px-24">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          SERVICE INVESTMENT
        </p>

        <h2 className="mt-5 text-5xl font-semibold text-white">
          Service Pricing
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-white/50">
          Flexible pricing designed for businesses, startups and enterprise
          organizations.
        </p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3"
      >
        {services.map((service, index) => {
          const IconComponent = (Icons as any)[service.icon] || Icons.Code2;

          return (
            <Link href={service.href} key={service.id}>
              <motion.div
                variants={cardVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[2rem]
                  border
                  border-[#B5892D]/10
                  bg-white/[0.03]
                  p-8
                  backdrop-blur-xl
                  transition-all
                  duration-500
                  hover:border-[#B5892D]/40
                  hover:shadow-[0_20px_60px_rgba(184,138,47,0.08)]
                  cursor-pointer
                "
              >
                {/* Premium Glow */}
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#B5892D]/10 blur-3xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(184,138,47,0.08),transparent_60%)]" />

                <div className="relative z-10">
                  <div className="mb-6 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/10 border border-[#B5892D]/20">
                      <IconComponent
                        size={26}
                        className="text-[#B5892D]"
                      />
                    </div>

                    <span className="text-[10px] tracking-[0.35em] text-[#B5892D]/50 uppercase">
                      {service.id.split('-')[0]}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm text-white/50 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-6">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/30">
                      Starting Investment
                    </p>

                    <h4 className="mt-1.5 text-3xl font-semibold text-[#B5892D]">
                      {service.price}
                    </h4>
                    
                    {service.priceRange && (
                      <p className="text-xs text-white/30 mt-1">
                        {service.priceRange}
                      </p>
                    )}
                  </div>

                  {/* Features Preview */}
                  <div className="mt-6 space-y-1.5">
                    {service.features.slice(0, 3).map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-xs text-white/40">
                        <div className="h-1 w-1 rounded-full bg-[#B5892D]" />
                        {feature}
                      </div>
                    ))}
                    {service.features.length > 3 && (
                      <div className="text-xs text-white/30">
                        +{service.features.length - 3} more features
                      </div>
                    )}
                  </div>

                  <motion.div
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 250 }}
                    className="mt-6 inline-flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-[#B5892D] transition-all duration-300 group-hover:text-[#f4d27d]"
                  >
                    {service.buttonText}

                    <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </motion.div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </motion.div>
    </div>
  );
}
