"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";
import {
  ArrowRight,
  Cloud,
  Code2,
  Palette,
  ShoppingBag,
  X,
} from "lucide-react";
import { useRef, useState } from "react";

const services = [
  {
    title: "Software Development",
    icon: Code2,
    description:
      "Custom software solutions engineered for scalability, performance, and long-term growth.",

    modalDescription:
      "We design and develop modern software systems tailored to business operations, digital products, and customer experiences. Every solution is built with performance, scalability, and maintainability in mind.",

    features: [
      "Custom Web Applications",
      "Frontend & Backend Engineering",
      "SaaS Product Development",
      "API Integrations",
      "Database Architecture",
      "Performance Optimization",
    ],
  },

  {
    title: "Cloud & DevOps",
    icon: Cloud,
    description:
      "Scalable cloud infrastructure and deployment systems for modern digital operations.",

    modalDescription:
      "Our cloud and DevOps solutions are designed to improve reliability, deployment efficiency, scalability, and infrastructure management for growing businesses and digital platforms.",

    features: [
      "Cloud Infrastructure Setup",
      "CI/CD Pipelines",
      "Docker & Containerization",
      "Deployment Automation",
      "Server Optimization",
      "Monitoring & Maintenance",
    ],
  },

  {
    title: "E-Commerce Solutions",
    icon: ShoppingBag,
    description:
      "High-performing ecommerce experiences focused on growth, branding, and conversions.",

    modalDescription:
      "We create ecommerce platforms and digital storefronts that combine seamless user experiences with modern design and scalable functionality to support long-term business growth.",

    features: [
      "Shopify Development",
      "Custom Ecommerce Systems",
      "Store Optimization",
      "Payment Integrations",
      "Conversion-Focused Design",
      "Mobile Commerce Experience",
    ],
  },

  {
    title: "Web & Digital Design",
    icon: Palette,
    description:
      "Premium UI/UX and digital design systems crafted for modern brands.",

    modalDescription:
      "Our design process focuses on creating visually refined and intuitive digital experiences that strengthen brand identity and improve user engagement across every interaction.",

    features: [
      "UI/UX Design",
      "Brand Identity Systems",
      "Web Design",
      "Design Systems",
      "Motion & Interaction Design",
      "Digital Asset Creation",
    ],
  },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item: Variants = {
  hidden: {
    x: 120,
    opacity: 0,
    filter: "blur(10px)",
  },
  show: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhatWeBuild() {
  const sectionRef = useRef(null);

  const [activeService, setActiveService] = useState<any | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <>
      <section
        ref={sectionRef}
        className="bg-[#b88a2f] min-h-screen px-6 md:px-16 py-28 text-[#191814] overflow-hidden"
      >
        {/* HEADER */}
        <motion.div
          style={{ scale, opacity }}
          className="max-w-3xl mb-20"
        >
          <motion.h1
            initial={{
              x: 120,
              opacity: 0,
              filter: "blur(10px)",
            }}
            whileInView={{
              x: 0,
              opacity: 1,
              filter: "blur(0px)",
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-5xl md:text-6xl font-bold tracking-tight mb-6 overflow-hidden leading-tight"
          >
            What We Build
          </motion.h1>

          <motion.p
            initial={{
              x: 120,
              opacity: 0,
              filter: "blur(10px)",
            }}
            whileInView={{
              x: 0,
              opacity: 1,
              filter: "blur(0px)",
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-lg md:text-xl leading-relaxed text-[#191814]/75 max-w-2xl"
          >
            We craft modern digital products through software engineering,
            ecommerce innovation, cloud infrastructure, and design-driven
            experiences.
          </motion.p>
        </motion.div>

        {/* SERVICES GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          style={{ scale, opacity }}
          className="grid md:grid-cols-2 gap-10 md:gap-14"
        >
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.button
                key={index}
                variants={item}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                whileTap={{
                  scale: 0.99,
                }}
                onClick={() => setActiveService(service)}
                className="group relative overflow-hidden rounded-3xl border border-[#191814]/10 bg-white/10 backdrop-blur-md p-9 transition-all duration-500 hover:bg-white/20 hover:border-[#191814]/20 hover:shadow-[0_25px_60px_rgba(0,0,0,0.18)] text-left"
              >
                {/* GLOW */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />

                {/* ICON */}
                <div className="mb-6 relative z-10">
                  <div className="w-16 h-16 rounded-2xl border border-[#191814]/10 bg-white/20 flex items-center justify-center backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                    <Icon
                      size={30}
                      className="text-[#191814]"
                    />
                  </div>
                </div>

                {/* TITLE */}
                <h2 className="relative z-10 text-2xl font-semibold tracking-tight mb-4">
                  {service.title}
                </h2>

                {/* DESCRIPTION */}
                <p className="relative z-10 text-sm md:text-base leading-relaxed text-[#191814]/75 max-w-md">
                  {service.description}
                </p>

                {/* CTA */}
                <div className="relative z-10 mt-8 flex items-center gap-2 text-sm font-medium tracking-wide">
                  <span className="opacity-80 group-hover:opacity-100 transition-opacity duration-300">
                    Explore Service
                  </span>

                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </div>

                {/* FULL CARD CLICK OVERLAY */}
                <div className="absolute inset-0 rounded-3xl ring-0 group-hover:ring-1 ring-[#191814]/10 transition-all duration-300" />
              </motion.button>
            );
          })}
        </motion.div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center px-6"
            onClick={() => setActiveService(null)}
          >
            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.95 }}
              transition={{
                duration: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#111111] border border-white/10 p-6 md:p-10 text-white overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.45)]"
            >
              {/* CLOSE */}
              <button
                onClick={() => setActiveService(null)}
                className="absolute top-6 right-6 text-white/60 hover:text-white transition"
              >
                <X size={22} />
              </button>

              {/* CONTENT */}
              <div className="max-w-2xl w-full">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-5 md:mb-6 text-[#B68A2D] leading-tight pr-10">
                  {activeService.title}
                </h2>

                <p className="text-white/70 leading-relaxed text-sm md:text-lg mb-8 md:mb-10">
                  {activeService.modalDescription}
                </p>

                {/* FEATURES */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                  {activeService.features.map(
                    (feature: string, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.06 }}
                        className="border border-white/10 rounded-2xl p-4 md:p-5 bg-white/5 backdrop-blur-sm hover:bg-white/[0.07] transition-all duration-300"
                      >
                        <p className="text-sm md:text-base text-white/85 tracking-wide leading-relaxed">
                          {feature}
                        </p>
                      </motion.div>
                    )
                  )}
                </div>

                {/* FOOTER */}
                <div className="mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                  <p className="text-xs md:text-sm text-[#B68A2D] uppercase tracking-[0.25em] text-center md:text-left">
                    Pakhreen
                  </p>

                  <a
                    href="/get-started"
                    className="group inline-flex w-full md:w-auto justify-center items-center gap-3 border border-[#B68A2D]/40 px-6 py-4 rounded-full hover:bg-[#B68A2D] hover:text-black transition-all duration-300"
                  >
                    <span className="text-sm font-medium tracking-wide">
                      Start a Project
                    </span>

                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}