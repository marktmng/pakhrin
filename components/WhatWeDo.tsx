"use client";

import {
  AnimatePresence,
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  Variants,
} from "framer-motion";

import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  Palette,
  ShoppingBag,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";

import { useRef, useState } from "react";

const services = [
  {
    title: "Software Development",
    icon: Code2,
    description:
      "Custom software, web applications and business systems engineered for performance, security and long term scalability.",
    modalDescription:
      "We build custom software tailored to your business goals using modern technologies and scalable architectures. Whether you need an internal platform, SaaS product or enterprise system, every solution is engineered for performance, security and long term growth.",
    features: [
      "Custom Web Applications",
      "SaaS Platforms",
      "REST API Development",
      "Backend Systems",
      "Database Design",
      "Performance Optimization",
    ],
    price: "From NZ$8,000",
    buttonText: "Request Quote",
    href: "/services/software-development",
  },
  {
    title: "Mobile App Development",
    icon: Smartphone,
    description:
      "Native and cross platform mobile applications for iOS and Android designed for exceptional user experiences.",
    modalDescription:
      "We develop premium mobile applications that help businesses engage customers, streamline operations and launch new digital products. Every application is optimized for performance, security and scalability.",
    features: [
      "iOS Development",
      "Android Development",
      "React Native",
      "Push Notifications",
      "Authentication",
      "App Store Deployment",
    ],
    price: "From NZ$8,000",
    buttonText: "View Mobile Pricing",
    href: "/services/mobile-app-development",
  },
  {
    title: "AI Automation",
    icon: Bot,
    description:
      "AI powered workflow automation that eliminates repetitive work and helps businesses operate more efficiently.",
    modalDescription:
      "Transform repetitive business processes using AI powered automation. We integrate Make.com, n8n, OpenAI and business systems to automate tasks, improve productivity and reduce operational costs.",
    features: [
      "AI Workflow Automation",
      "Make.com",
      "n8n",
      "OpenAI Integration",
      "CRM Automation",
      "API Integration",
    ],
    price: "From NZ$1,500",
    buttonText: "Explore AI Automation",
    href: "/services/ai-automation",
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    description:
      "Reliable cloud infrastructure, deployment pipelines and DevOps solutions for modern applications.",
    modalDescription:
      "Our cloud infrastructure and DevOps services improve scalability, reliability and deployment efficiency using modern cloud platforms and automation tools.",
    features: [
      "Cloud Infrastructure",
      "CI/CD Pipelines",
      "Docker",
      "Deployment Automation",
      "Monitoring",
      "Server Optimization",
    ],
    price: "NZ$120–180/hr",
    buttonText: "Request Quote",
    href: "/services/cloud-devops",
  },
  {
    title: "E-Commerce Solutions",
    icon: ShoppingBag,
    description:
      "Scalable ecommerce platforms designed to increase sales and deliver exceptional customer experiences.",
    modalDescription:
      "We create high performance ecommerce platforms that combine premium design, secure payments and scalable architecture to support business growth.",
    features: [
      "Shopify",
      "Custom Ecommerce",
      "Stripe Integration",
      "Store Optimization",
      "Checkout Experience",
      "Inventory Systems",
    ],
    price: "From NZ$4,000",
    buttonText: "Request Quote",
    href: "/services/ecommerce-solutions",
  },
  {
    title: "Web & Digital Design",
    icon: Palette,
    description:
      "Premium UI/UX design and digital experiences crafted for modern brands.",
    modalDescription:
      "Beautiful digital experiences designed to strengthen your brand, improve usability and create memorable customer interactions across every device.",
    features: [
      "UI/UX Design",
      "Web Design",
      "Brand Identity",
      "Design Systems",
      "Motion Design",
      "Marketing Assets",
    ],
    price: "From NZ$1,500",
    buttonText: "Request Quote",
    href: "/services/web-digital-design",
  },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
    filter: "blur(12px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

export default function WhatWeBuild() {
  const sectionRef = useRef(null);

  const [activeService, setActiveService] =
    useState<(typeof services)[0] | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 22,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 22,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <>
      <section
        ref={sectionRef}
        onMouseMove={(e) => {
          mouseX.set(e.clientX - 180);
          mouseY.set(e.clientY - 180);
        }}
        className="relative overflow-hidden bg-[#b88a2f] px-6 py-28 text-[#191814] md:px-14 lg:px-24"
      >
        {/* PREMIUM GOLD LIGHTING */}
        <motion.div
          style={{
            x: smoothX,
            y: smoothY,
          }}
          className="pointer-events-none absolute z-0 h-[420px] w-[420px] rounded-full bg-[#d8b15b]/30 blur-[150px]"
        />

        {/* TOP LIGHT */}
        <motion.div
          style={{ y }}
          className="absolute left-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#f4d27d]/25 blur-[180px]"
        />

        {/* BOTTOM SHADOW */}
        <motion.div
          style={{ y }}
          className="absolute bottom-[-16rem] right-[-12rem] h-[36rem] w-[36rem] rounded-full bg-[#8a6417]/20 blur-[200px]"
        />

        {/* METALLIC OVERLAY */}
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_35%,rgba(0,0,0,0.08))]" />

        {/* NOISE + GRID */}
        <div className="absolute inset-0 opacity-[0.05]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage: `
                linear-gradient(rgba(25,24,20,0.18) 1px, transparent 1px),
                linear-gradient(90deg, rgba(25,24,20,0.18) 1px, transparent 1px)
              `,
              backgroundSize: "70px 70px",
            }}
          />
        </div>

        {/* VIGNETTE */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.14))]" />

        <div className="relative z-10 mx-auto max-w-7xl">
          {/* HEADER */}
          <motion.div
            style={{ scale }}
            className="mb-24 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
          >
            <div className="max-w-4xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                }}
                className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#191814]/10 bg-white/15 px-5 py-2 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl"
              >
                <Sparkles className="h-4 w-4 text-[#191814]" />

                <span className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/70 md:text-xs">
                  WHAT WE BUILD
                </span>
              </motion.div>

              <motion.h1
                initial={{
                  opacity: 0,
                  y: 60,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
                viewport={{ once: true }}
                className="text-5xl font-semibold leading-[0.92] tracking-tight text-[#191814] md:text-7xl lg:text-[7rem]"
              >
                Modern Digital
                <br />
                Systems.
              </motion.h1>
            </div>

            <motion.p
              initial={{
                opacity: 0,
                x: 40,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                delay: 0.2,
                duration: 1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="max-w-md text-sm leading-relaxed text-[#191814]/75 md:text-base"
            >
              We design and engineer scalable platforms, cloud systems,
              ecommerce experiences, and digital interfaces built for modern
              businesses and evolving products.
            </motion.p>
          </motion.div>

          {/* SERVICES */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid gap-8 md:grid-cols-2"
          >
            {services.map((service, i) => {
              const Icon = service.icon;

              return (
                <motion.button
                  key={i}
                  variants={item}
                  whileHover={{
                    y: -12,
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.99,
                  }}
                  onClick={() => setActiveService(service)}
                  className="group relative overflow-hidden rounded-[2rem] border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.05))] p-8 text-left shadow-[0_25px_60px_rgba(0,0,0,0.12)] backdrop-blur-2xl transition-all duration-700 hover:border-[#191814]/20 hover:shadow-[0_35px_90px_rgba(0,0,0,0.18)]"
                >
                  {/* PREMIUM HOVER LIGHT */}
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.25),transparent_60%)]" />

                  {/* GOLD SHINE */}
                  <motion.div
                    initial={{ x: "-120%" }}
                    whileHover={{ x: "120%" }}
                    transition={{
                      duration: 1.4,
                      ease: "easeOut",
                    }}
                    className="absolute inset-y-0 w-[40%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-2xl"
                  />

                  {/* BORDER */}
                  <motion.div
                    animate={{
                      opacity: [0.3, 0.55, 0.3],
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                    }}
                    className="absolute inset-0 rounded-[2rem] border border-white/10"
                  />

                  <div className="relative z-10 flex h-full flex-col justify-between">
                    <div>
                      {/* TOP */}
                      <div className="mb-8 flex items-center justify-between">
                        <motion.div
                          whileHover={{
                            rotate: 8,
                            scale: 1.08,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                          }}
                          className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#191814]/10 bg-white/20 shadow-[0_10px_30px_rgba(255,255,255,0.08)] backdrop-blur-xl"
                        >
                          <Icon
                            size={28}
                            className="text-[#191814]"
                          />
                        </motion.div>

                        <span className="text-xs tracking-[0.3em] text-[#191814]/45">
                          0{i + 1}
                        </span>
                      </div>

                      {/* TITLE */}
                      <h2 className="mb-4 text-3xl font-semibold tracking-tight text-[#191814]">
                        {service.title}
                      </h2>

                      {/* DESCRIPTION */}
                      <p className="max-w-md text-sm leading-relaxed text-[#191814]/70 md:text-base">
                        {service.description}
                      </p>
                    </div>

                    {/* TAGS */}
                    <div className="mt-10 flex flex-wrap gap-2">
                      {service.features
                        .slice(0, 3)
                        .map((feature, idx) => (
                          <div
                            key={idx}
                            className="rounded-full border border-[#191814]/10 bg-white/15 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-[#191814]/75 backdrop-blur-md"
                          >
                            {feature}
                          </div>
                        ))}
                    </div>

                    {/* CTA */}
                    <motion.div
                      whileHover={{
                        x: 6,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 250,
                      }}
                      className="mt-10 flex items-center gap-3 text-sm uppercase tracking-[0.28em] text-[#191814]"
                    >
                      {service.buttonText}

                      <ArrowRight className="h-4 w-4" />
                    </motion.div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[120] overflow-y-auto bg-black/70 backdrop-blur-xl"
            onClick={() => setActiveService(null)}
          >
            {/* CONTAINER */}
            <div className="flex min-h-screen items-start justify-center p-3 sm:p-6 lg:items-center">
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.94,
                  y: 40,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.94,
                  y: 30,
                }}
                transition={{
                  duration: 0.45,
                  ease: "easeOut",
                }}
                onClick={(e) => e.stopPropagation()}
                className="
            relative
            w-full
            max-w-4xl
            overflow-hidden
            rounded-[2rem]
            border
            border-[#191814]/10
            bg-[#b88a2f]
            shadow-[0_40px_120px_rgba(0,0,0,0.35)]
          "
              >
                {/* PREMIUM LIGHT */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.20),transparent_35%)]" />

                <div className="absolute bottom-[-10rem] right-[-10rem] h-[22rem] w-[22rem] rounded-full bg-[#7d5a14]/20 blur-[120px]" />

                {/* GRID */}
                <div className="absolute inset-0 opacity-[0.05]">
                  <div
                    className="h-full w-full"
                    style={{
                      backgroundImage: `
                  linear-gradient(rgba(25,24,20,0.18) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(25,24,20,0.18) 1px, transparent 1px)
                `,
                      backgroundSize: "60px 60px",
                    }}
                  />
                </div>

                {/* CONTENT */}
                <div className="relative z-10 p-5 sm:p-8 lg:p-14">
                  {/* CLOSE */}
                  <button
                    onClick={() => setActiveService(null)}
                    className="
                absolute
                right-4
                top-4
                z-20
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-[#191814]/10
                bg-white/15
                text-[#191814]
                backdrop-blur-xl
                transition-all
                duration-300
                hover:rotate-90
                hover:bg-white/25
              "
                  >
                    <X size={18} />
                  </button>

                  {/* HEADER */}
                  <div className="mb-8 sm:mb-10">
                    <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#191814]/10 bg-white/15 px-4 py-2 backdrop-blur-xl">
                      <Sparkles className="h-4 w-4 text-[#191814]" />

                      <span className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/70 sm:text-xs">
                        SERVICE OVERVIEW
                      </span>
                    </div>

                    <h2
                      className="
                  pr-10
                  text-4xl
                  font-semibold
                  leading-[0.92]
                  tracking-tight
                  text-[#191814]
                  sm:text-5xl
                  md:text-6xl
                "
                    >
                      {activeService.title}
                    </h2>
                  </div>

                  {/* DESCRIPTION */}
                  <p
                    className="
                max-w-3xl
                text-sm
                leading-relaxed
                text-[#191814]/75
                sm:text-base
                md:text-lg
              "
                  >
                    {activeService.modalDescription}
                  </p>

                  {/* PRICING - PREMIUM GLASS CARD */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mt-8 overflow-hidden rounded-2xl border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.06))] p-6 backdrop-blur-xl"
                  >
                    <p className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/45 sm:text-xs">
                      Starting Investment
                    </p>
                    <p className="mt-1 text-3xl font-semibold tracking-tight text-[#191814] sm:text-4xl">
                      {activeService.price}
                    </p>
                  </motion.div>

                  {/* FEATURES */}
                  <div className="mt-10 grid gap-4 sm:grid-cols-2">
                    {activeService.features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{
                          opacity: 0,
                          y: 20,
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{
                          delay: index * 0.05,
                        }}
                        whileHover={{
                          y: -4,
                        }}
                        className="
                    group
                    relative
                    overflow-hidden
                    rounded-2xl
                    border
                    border-[#191814]/10
                    bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.08))]
                    p-5
                    backdrop-blur-xl
                    transition-all
                    duration-500
                    hover:border-[#191814]/20
                    hover:bg-white/20
                  "
                      >
                        <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.25),transparent_60%)]" />

                        <div className="relative z-10 flex items-center gap-4">
                          <div className="h-2.5 w-2.5 rounded-full bg-[#191814]" />

                          <span className="text-sm tracking-wide text-[#191814]/80 sm:text-base">
                            {feature}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* FOOTER */}
                  <div className="mt-12 border-t border-[#191814]/10 pt-6">
                    <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/45 sm:text-xs">
                          Why Choose Pakhreen
                        </p>

                        <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-[#191814]/65 sm:text-base">
                          <span>• Modern Technologies</span>
                          <span>• Scalable Architecture</span>
                          <span>• Premium Design</span>
                          <span>• Dedicated Support</span>
                        </div>
                      </div>

                      <a
                        href="/get-started"
                        className="
                    group
                    inline-flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-full
                    border
                    border-[#191814]/15
                    bg-[#191814]
                    px-7
                    py-4
                    text-sm
                    uppercase
                    tracking-[0.28em]
                    text-[#b88a2f]
                    transition-all
                    duration-300
                    hover:scale-[1.02]
                    hover:bg-black
                    sm:w-auto
                  "
                      >
                        Start Your Project

                        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}