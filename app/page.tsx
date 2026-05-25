"use client";

import SplittingText from "@/components/ui/splitting-text";
import {
  motion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);

  const [hovered, setHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  const heroRef = useRef(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();

    window.addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const y = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const [mousePos, setMousePos] = useState({
    x: 0,
    y: 0,
  });

  const scrollToValues = () => {
    const section = document.getElementById("values");

    section?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleEnter = () => {
    if (isMobile) return;

    setHovered(true);

    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.controls = true;
    }
  };

  const handleLeave = () => {
    if (isMobile) return;

    setHovered(false);

    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.controls = false;
    }
  };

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
        <div className="w-full flex flex-col lg:flex-row justify-between lg:items-center gap-16">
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
            className="flex lg:justify-end"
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
          </motion.div>
        </div>

        {/* SCROLL */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <button
            onClick={scrollToValues}
            className="border border-[#B68A2D] w-16 h-16 flex items-center justify-center hover:bg-[#B68A2D]/10 transition-all duration-300"
          >
            ↓
          </button>
        </div>
      </motion.section>

      {/* VIDEO BANNER */}
          <section className="relative w-full h-[72vh] md:h-[92vh] overflow-hidden bg-[#0E120E]">

            {/* VIDEO */}
            <video
              src="/videos/pakhrin-video.mp4"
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
                object-contain
                md:object-cover
                bg-[#0E120E]
              "
            />

            {/* OVERLAY */}
            <div
              className="
                absolute
                inset-0
                bg-[#0E120E]/20
              "
            />

            {/* CINEMATIC GRADIENT */}
            <div
              className="
                absolute
                inset-0
                bg-[linear-gradient(to_bottom,rgba(14,18,14,0.1),rgba(14,18,14,0.55))]
              "
            />

            {/* TOP GLOW */}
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

            {/* SIDE GLOW */}
            <div
              className="
                absolute
                bottom-[-10%]
                right-[-10%]
                w-[500px]
                h-[500px]
                bg-[#0E120E]/30
                blur-[160px]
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

            {/* GRID TEXTURE */}
            <div
              className="
                absolute inset-0 opacity-[0.04]
                bg-[linear-gradient(to_right,#EFDAAD_1px,transparent_1px),linear-gradient(to_bottom,#EFDAAD_1px,transparent_1px)]
                bg-[size:80px_80px]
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

                <p
                  className="
                    mt-6
                    max-w-xl
                    text-sm
                    md:text-lg
                    leading-relaxed
                    text-[#EFDAAD]/75
                  "
                >
                  Combining technology, design,
                  and innovation to craft modern
                  digital experiences with purpose.
                </p>
              </div>
            </div>
          </section>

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
          {[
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
          ].map((item, i) => (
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