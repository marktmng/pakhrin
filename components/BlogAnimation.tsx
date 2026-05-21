"use client";

import {
    motion,
    useScroll,
} from "framer-motion";

/* =========================
   READING PROGRESS BAR
========================= */
export function ReadingProgress() {
  const { scrollYProgress } =
    useScroll();

  return (
    <motion.div
      className="
        fixed
        top-0
        left-0
        right-0
        h-[3px]
        bg-[#b88a2f]
        origin-left
        z-[9999]
      "
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}

/* =========================
   FADE UP ANIMATION
========================= */
export function FadeUp({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}

      whileInView={{
        opacity: 1,
        y: 0,
      }}

      viewport={{
        once: true,
      }}

      transition={{
        duration: 0.9,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}