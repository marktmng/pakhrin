"use client";

import {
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
  Settings,
} from "lucide-react";
import { useRef } from "react";

const services = [
  {
    title: "Software Development",
    icon: Code2,
    description:
      "End-to-end development of web, mobile, and desktop applications tailored to business requirements. Built with a focus on clean architecture, performance, and scalability.",
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    description:
      "Cloud-based solutions with CI/CD pipelines, deployments, and scalable infrastructure for modern applications.",
  },
  {
    title: "IT Services",
    icon: Settings,
    description:
      "Reliable IT support including troubleshooting, setup, and system optimization for smooth operations.",
  },
  {
    title: "Web & Graphic Design",
    icon: Palette,
    description:
      "User-focused design including UI/UX, branding, and digital assets aligned with your business identity.",
  },
];

// 🔥 SAME EFFECT (RIGHT → LEFT + BLUR)
const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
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

export default function WhatWeDo() {
  const sectionRef = useRef(null);

  // 👇 Scroll-based zoom out effect
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#b88a2f] min-h-screen px-6 md:px-16 py-24 text-[#191814]"
    >
      {/* HEADER */}
      <motion.div
        style={{ scale, opacity }}
        className="max-w-2xl mb-16"
      >
        <motion.h1
          initial={{ x: 120, opacity: 0, filter: "blur(10px)" }}
          whileInView={{ x: 0, opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4 overflow-hidden"
        >
          What We Do
        </motion.h1>

        <motion.p
          initial={{ x: 120, opacity: 0, filter: "blur(10px)" }}
          whileInView={{ x: 0, opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="text-lg leading-relaxed text-[#191814]/75"
        >
          We deliver refined digital solutions that combine engineering,
          design, and strategy to help businesses scale with confidence.
        </motion.p>
      </motion.div>

      {/* GRID */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        style={{ scale, opacity }}
        className="grid md:grid-cols-2 gap-12 md:gap-16"
      >
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={index}
              variants={item}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group p-8 rounded-2xl bg-white/10 backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:shadow-2xl"
            >
              {/* ICON */}
              <div className="mb-5">
                <Icon
                  size={36}
                  className="text-[#191814] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                />
              </div>

              {/* TITLE */}
              <h2 className="text-xl font-semibold mb-3">
                {service.title}
              </h2>

              {/* DESCRIPTION */}
              <p className="text-sm leading-relaxed text-[#191814]/75 max-w-md">
                {service.description}
              </p>

              {/* CTA */}
              <div className="mt-6 flex items-center gap-2 text-sm font-medium">
                <span className="opacity-80 group-hover:opacity-100 transition">
                  View Services
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}