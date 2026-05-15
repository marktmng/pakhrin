"use client";

import SplittingText from "@/components/ui/splitting-text";
import {
  motion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";
import { useRef, useState } from "react";

export default function Home() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.6]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const scrollToValues = () => {
    const section = document.getElementById("values");
    section?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleEnter = () => {
    setHovered(true);

    if (videoRef.current) {
      videoRef.current.muted = false;
      videoRef.current.controls = true;
    }
  };

  const handleLeave = () => {
    setHovered(false);

    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.controls = false;
    }
  };
    // Toggle play/pause on video click, but only if not clicking on controls
    const handleVideoClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video) return;

    const rect = video.getBoundingClientRect();
    const clickY = e.clientY - rect.top;

    const controlsArea = rect.height - 80;

    if (hovered && clickY >= controlsArea) {
      return;
    }

    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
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
      {/* HERO SECTION */}
      <motion.section
        ref={heroRef}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="w-full min-h-screen flex flex-col justify-center px-7 md:px-20 relative text-[#B68A2D]"
      >
        <div className="w-full flex flex-col md:flex-row justify-between items-center gap-10">
          <motion.div
            style={{ scale, opacity, y }}
            className="max-w-5xl"
          >
            {/* MAIN TITLE */}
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

            {/* SUB TEXT */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="mt-8 max-w-2xl text-base md:text-xl leading-relaxed text-gray-300"
            >
              Engineering modern digital experiences through precision
              software development and forward-thinking design.
            </motion.p>

            {/* TAGLINE */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-6"
            >
              <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-[#B68A2D]/70">
                Engineering the Digital Future.
              </p>
            </motion.div>
          </motion.div>

          {/* CTA */}
          <motion.a
            href="/get-started"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.7 }}
            className="group mt-10 md:mt-0"
          >
            <div className="border border-[#B68A2D] px-8 py-4 hover:bg-[#B68A2D] hover:text-black transition-all duration-300">
              <span className="text-lg font-semibold flex items-center gap-3">
                Get Started
                <span className="group-hover:translate-x-1 transition-transform">
                  ▶
                </span>
              </span>
            </div>
          </motion.a>
        </div>

        {/* SCROLL BUTTON */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <button
            onClick={scrollToValues}
            className="border border-[#B68A2D] p-3 hover:bg-[#B68A2D]/10 transition-all duration-300"
          >
            ↓
          </button>
        </div>
      </motion.section>

      {/* VIDEO SECTION */}
        <section className="w-full bg-[#A8902A] py-20 flex justify-center">
          <div className="w-full max-w-[1400px] px-4 flex justify-center items-center">
            <motion.div
              className="w-full max-w-5xl lg:max-w-6xl overflow-hidden relative rounded-2xl"
              onMouseEnter={handleEnter}
              onMouseLeave={handleLeave}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();

                setMousePos({
                  x: e.clientX - rect.left,
                  y: e.clientY - rect.top,
                });
              }}
            >
              {/* FLOATING PLAY / PAUSE ICON */}
              {hovered && (
                <motion.div
                  animate={{
                    x: mousePos.x - 40,
                    y: mousePos.y - 40,
                    scale: 1,
                    opacity: 1,
                  }}
                  initial={{
                    scale: 0.5,
                    opacity: 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 20,
                  }}
                  className="absolute pointer-events-none z-20"
                >
                  <div className="w-20 h-20 rounded-full bg-black/70 backdrop-blur-md flex items-center justify-center border border-white/20">
                    <span className="text-white text-xl">
                      {isPlaying ? "❚❚" : "▶"}
                    </span>
                  </div>
                </motion.div>
              )}

              {/* VIDEO */}
              <video
                ref={videoRef}
                src="/videos/pakhrin-video.mp4"
                autoPlay
                muted
                loop
                playsInline
                controls={hovered}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onClick={(e) => {
                  e.stopPropagation();

                  const video = videoRef.current;
                  if (!video) return;

                  if (video.paused) {
                    video.play();
                    setIsPlaying(true);
                  } else {
                    video.pause();
                    setIsPlaying(false);
                  }
                }}
                className={`w-full h-full object-cover transition-all duration-500 cursor-pointer ${
                  hovered
                    ? "opacity-100 blur-0 scale-100"
                    : "opacity-50 blur-md scale-105"
                }`}
              >
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </div>
        </section>

      {/* VALUES SECTION */}
      <motion.section
        id="values"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="w-full text-[#B68A2D] py-24 px-6 md:px-20"
      >
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            Pakhreen Core Values
          </h2>

          <p className="mt-6 text-sm md:text-base max-w-2xl mx-auto text-gray-400 leading-relaxed">
            Built on purpose, guided by integrity, strengthened through
            collaboration, and driven by excellence.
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
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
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
