"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-[#0f0f0f] px-6 py-24 md:px-14 lg:px-24">
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(184,138,47,0.05),transparent_50%)]" />
      
      <div className="relative z-10 mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2rem] border border-[#B5892D]/20 bg-gradient-to-br from-[#B5892D]/10 to-transparent p-12 text-center"
        >
          <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[#B5892D]/10 blur-3xl" />
          <div className="absolute -left-20 -bottom-20 h-60 w-60 rounded-full bg-[#B5892D]/5 blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-4xl font-semibold text-white md:text-5xl">
              Ready to Build Your
              <br />
              <span className="bg-gradient-to-r from-[#B5892D] to-[#f4d27d] bg-clip-text text-transparent">
                Digital Future?
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-base text-white/50">
              Let&apos;s create something exceptional together. Get in touch today
              and start your journey.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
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
        </motion.div>
      </div>
    </section>
  );
}
