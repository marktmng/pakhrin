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

  // ✅ NEW: playback state
  const [isPlaying, setIsPlaying] = useState(true);

  // 👇 Track scroll relative to HERO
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
      videoRef.current.controls = true; // kept (your original behavior)
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.muted = true;
      videoRef.current.controls = false; // kept (your original behavior)
    }
  };

  // ✅ NEW: safe toggle (won’t break fullscreen/control clicks)
  const handleVideoClick = (e: React.MouseEvent) => {
    const video = videoRef.current;
    if (!video) return;

    const rect = video.getBoundingClientRect();
    const clickY = e.clientY - rect.top;

    // ignore bottom area (controls zone)
    if (clickY > rect.height - 80) return;

    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  };

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 60 },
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
    <div className="flex flex-col w-full">

      {/* HERO */}
      <motion.section
        ref={heroRef}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="w-full bg-[#0E120E] text-[#B68A2D] min-h-screen flex flex-col justify-center px-7 md:px-20 relative"
      >
        <div className="w-full flex flex-col md:flex-row justify-between items-center">
          
          <motion.div
            style={{ scale, opacity, y }}
            className="max-w-4xl"
          >
            <h1 className="text-4xl md:text-7xl font-bold leading-tight overflow-hidden">
              <SplittingText
                text={[
                  "Precision Software",
                  "& Designs.",
                  "Leading the",
                  "digital Charge",
                ]}
                type="lines"
                inView
                delay={200}
              />
            </h1>
          </motion.div>

          <a
            href="/get-started"
            className="mt-10 md:mt-0 text-lg font-semibold hover:translate-x-1 transition"
          >
            Get Started ▶
          </a>
        </div>

        {/* SCROLL BUTTON */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <button
            onClick={scrollToValues}
            className="border border-[#B68A2D] p-3 hover:bg-[#B68A2D]/10 transition"
          >
            ↓
          </button>
        </div>
      </motion.section>

      {/* VIDEO SECTION */}
      <section className="w-full bg-[#A8902A] py-20 flex justify-center">
        <div className="w-full max-w-[1400px] px-4 flex justify-center items-center">
          
          <motion.div
            className="w-full max-w-5xl lg:max-w-6xl overflow-hidden cursor-pointer relative"
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            onClick={handleVideoClick} // ✅ NEW
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              setMousePos({
                x: e.clientX - rect.left,
                y: e.clientY - rect.top,
              });
            }}
          >

            {/* 🎯 Cursor Follow Button */}
            {hovered && (
              <motion.div
                animate={{
                  x: mousePos.x - 40,
                  y: mousePos.y - 40,
                  scale: 1,
                  opacity: 1,
                }}
                initial={{ scale: 0.5, opacity: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 300,
                  damping: 20,
                }}
                className="absolute pointer-events-none z-10"
              >
                <div className="w-20 h-20 rounded-full bg-black/70 backdrop-blur-md flex items-center justify-center border border-white/20">
                  
                  {/* ✅ UPDATED ICON */}
                  <span className="text-white text-xl">
                    {isPlaying ? "❚❚" : "▶"}
                  </span>

                </div>
              </motion.div>
            )}

            {/* 🎥 Video */}
            <video
              ref={videoRef}
              src="/videos/pakhrin-video.mp4"
              autoPlay
              loop
              muted
              playsInline
              controls // ✅ ensures fullscreen always available
              onPlay={() => setIsPlaying(true)}   // ✅ NEW
              onPause={() => setIsPlaying(false)} // ✅ NEW
              className={`w-full h-full object-cover transition-all duration-500 ${
                hovered
                  ? "opacity-100 blur-0 scale-100"
                  : "opacity-50 blur-md scale-105"
              }`}
            />

          </motion.div>
        </div>
      </section>

      {/* VALUES */}
      <motion.section
        id="values"
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="w-full bg-[#0E120E] text-[#B68A2D] py-20 px-6 md:px-20"
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">
            Pakhrin Core Values (4P Model)
          </h2>
          <p className="mt-4 text-sm max-w-xl mx-auto text-gray-400">
            Purpose, Principles, People, Performance grounded in integrity,
            driven by excellence, and strengthened through love and cooperation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {[
            {
              title: "1. Purpose",
              text: "We build technology that creates meaningful impact.",
            },
            {
              title: "2. Principles",
              text: "We act with integrity, honesty, and accountability.",
            },
            {
              title: "3. People",
              text: "We value respect, compassion, and cooperation.",
            },
            {
              title: "4. Performance",
              text: "We pursue excellence and continuous improvement.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-sm text-gray-400 mt-2">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

    </div>
  );
}