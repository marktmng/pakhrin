"use client";

import SplittingText from "@/components/ui/splitting-text";
import {
  motion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

const coreValues = [
  {
    title: "1. Purpose",
    text: "We create digital solutions that deliver meaningful impact and long-term value.",
  },
  {
    title: "2. Principles",
    text: "We work with integrity, transparency, and accountability in every product we build.",
  },
  {
    title: "3. People",
    text: "We value collaboration, creativity, and respect in every partnership.",
  },
  {
    title: "4. Performance",
    text: "We pursue excellence through innovation, precision, and continuous growth.",
  },
];

// Brief service tags for the hero - subtle indicators
const serviceTags = [
  "Software",
  "Mobile",
  "AI",
  "Cloud",
  "E-Commerce",
  "Design"
];

export default function Home() {
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const scrollToValues = () => {
    const section = document.getElementById("values");

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="flex flex-col w-full overflow-hidden bg-[#0E120E]">
      {/* HERO */}
      <motion.section
        ref={heroRef}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="w-full min-h-screen flex flex-col justify-center px-7 md:px-20 relative text-[#B68A2D]"
      >
        <div className="w-full flex flex-col lg:flex-row justify-between lg:items-center gap-12 lg:gap-16">
          {/* LEFT */}
          <motion.div
            style={{
              scale,
              opacity,
              y,
            }}
            className="max-w-5xl"
          >
            <h1 className="text-5xl md:text-8xl font-bold leading-[0.95] tracking-tight overflow-hidden">
              <SplittingText
                text={[
                  "Software.",
                  "Design.",
                  "Evolution.",
                ]}
                type="lines"
                inView
                delay={200}
              />
            </h1>

            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1,
                duration: 0.8,
              }}
              className="mt-8 max-w-2xl text-base md:text-xl leading-relaxed text-gray-300"
            >
              Engineering modern digital experiences through
              precision software development and forward-thinking
              design.
            </motion.p>

            {/* Service Tags - Subtle indicators */}
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 1.2,
                duration: 0.8,
              }}
              className="mt-6 flex flex-wrap gap-2"
            >
              {serviceTags.map((tag, index) => (
                <span
                  key={index}
                  className="text-xs px-3 py-1 border border-[#B68A2D]/20 text-[#B68A2D]/60 tracking-[0.15em] uppercase"
                >
                  {tag}
                </span>
              ))}
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 1.4,
                duration: 0.8,
              }}
              className="mt-6"
            >
              <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-[#B68A2D]/70">
                Engineering the Digital Future.
              </p>
            </motion.div>
          </motion.div>

          {/* BUTTON */}
          <motion.div
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 1.2,
              duration: 0.7,
            }}
            className="flex items-center gap-4 lg:justify-end"
          >
            <Link
              href="/get-started"
              className="group border border-[#B68A2D] px-8 py-5 hover:bg-[#B68A2D] hover:text-black transition-all duration-300"
            >
              <span className="text-lg font-semibold flex items-center gap-3">
                Get Started

                {/* CLEAN ARROW */}
                <span className="group-hover:translate-x-1 transition-transform text-xl">
                  →
                </span>
              </span>
            </Link>

            {/* SCROLL BUTTON (MOBILE) */}
            <button
              onClick={scrollToValues}
              className="border border-[#B68A2D] w-16 h-[68px] flex items-center justify-center hover:bg-[#B68A2D] hover:text-black transition-all duration-300 lg:hidden"
            >
              ↓
            </button>
          </motion.div>
        </div>

        {/* SCROLL BUTTON (DESKTOP) */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden lg:flex">
          <button
            onClick={scrollToValues}
            className="border border-[#B68A2D] w-16 h-16 flex items-center justify-center hover:bg-[#B68A2D] hover:text-black transition-all duration-300"
          >
            ↓
          </button>
        </div>
      </motion.section>

      {/* VIDEO BANNER */}
      <section className="relative w-full h-[70vh] md:h-[92vh] overflow-hidden bg-[#0E120E]">
        {/* VIDEO */}
        <video
          src="https://pub-eab1a46333574948b55182f6d86cdd87.r2.dev/hero-video/pakhreen-video.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
          "
        />

        {/* DARK OVERLAY */}
        <div
          className="
            absolute
            inset-0
            bg-black/25
          "
        />

        {/* CINEMATIC GRADIENT */}
        <div
          className="
            absolute
            inset-0
            bg-[linear-gradient(to_bottom,rgba(14,18,14,0.15),rgba(14,18,14,0.45))]
          "
        />

        {/* GLOW */}
        <div
          className="
            absolute
            top-[-20%]
            left-[-10%]
            w-[600px]
            h-[600px]
            bg-[#B68A2D]/10
            blur-[140px]
            rounded-full
          "
        />

        {/* BOTTOM FADE */}
        <div
          className="
            absolute
            bottom-0
            left-0
            w-full
            h-40
            bg-gradient-to-t
            from-[#0E120E]
            to-transparent
          "
        />

        {/* CONTENT */}
        <div
          className="
            relative
            z-10
            h-full
            flex
            items-end
            px-6
            md:px-20
            pb-14
            md:pb-20
          "
        >
          <div className="max-w-3xl">
            <p
              className="
                uppercase
                tracking-[0.3em]
                text-[#EFDAAD]/70
                text-xs
                mb-5
              "
            >
              Pakhreen Visual Experience
            </p>

            <h2
              className="
                text-[#EFDAAD]
                text-4xl
                md:text-7xl
                font-semibold
                leading-[0.95]
                tracking-[-0.04em]
              "
            >
              Engineering
              cinematic digital
              experiences.
            </h2>
          </div>
        </div>
      </section>

      {/* AI AUTOMATION PROMO */}
      <motion.section
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="w-full px-6 md:px-20 pt-20 pb-4 text-[#B68A2D]"
      >
        <div className="max-w-6xl mx-auto border border-[#B68A2D]/25 bg-gradient-to-br from-[#B68A2D]/[0.09] via-white/[0.02] to-transparent p-8 md:p-12 transition-all duration-300 hover:border-[#B68A2D]/50">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 border border-[#B68A2D]/30 bg-[#B68A2D]/10 px-3.5 py-1.5 text-xs uppercase tracking-[0.25em] text-[#EFDAAD]">
                <Sparkles className="h-3.5 w-3.5 text-[#B68A2D]" />
                <span>AI Business Automation</span>
              </div>

              <h2 className="mt-5 text-3xl md:text-4xl font-bold tracking-tight text-[#EFDAAD]">
                Discover What You Can Automate Today
              </h2>

              <p className="mt-4 text-sm md:text-base leading-relaxed text-gray-300">
                Enter your business website and receive three tailored AI automation
                opportunities designed to streamline operations and save valuable hours.
              </p>
            </div>

            <div className="flex shrink-0 items-center">
              <Link
                href="/automation-finder"
                className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-3 overflow-hidden border border-[#B68A2D] bg-[#B68A2D] px-7 py-4 text-sm md:text-base font-semibold text-[#0E120E] transition-all duration-300 hover:bg-[#EFDAAD] hover:border-[#EFDAAD] hover:-translate-y-0.5 hover:shadow-[0_14px_40px_rgba(182,138,45,0.28)]"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative z-10">
                  Try Business Automation Demo
                </span>
                <ArrowRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* VALUES */}
      <motion.section
        id="values"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{
          once: true,
        }}
        className="w-full text-[#B68A2D] py-24 px-6 md:px-20"
      >
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Pakhreen Core Values
          </h2>

          <p className="mt-6 text-sm md:text-base max-w-2xl mx-auto text-gray-400 leading-relaxed">
            Built on purpose, guided by integrity,
            strengthened through collaboration, and driven
            by excellence.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {coreValues.map((item, i) => (
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: i * 0.2,
                duration: 0.6,
              }}
              viewport={{
                once: true,
              }}
              className="border border-[#B68A2D]/20 p-8 hover:border-[#B68A2D]/50 transition-all duration-300"
            >
              <h3 className="font-semibold text-2xl mb-4 tracking-tight">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-relaxed text-base">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}