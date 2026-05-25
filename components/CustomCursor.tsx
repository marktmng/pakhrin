"use client";

import {
    motion,
    useMotionValue,
    useSpring,
} from "framer-motion";

import {
    useEffect,
    useState,
} from "react";

export default function CustomCursor() {

  const [mounted, setMounted] =
    useState(false);

  const [isDesktop, setIsDesktop] =
    useState(false);

  const [isDarkSection, setIsDarkSection] =
    useState(true);

  const [isPointer, setIsPointer] =
    useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, {
    damping: 30,
    stiffness: 350,
    mass: 0.5,
  });

  const smoothY = useSpring(mouseY, {
    damping: 30,
    stiffness: 350,
    mass: 0.5,
  });

  useEffect(() => {
    setMounted(true);

    const mediaQuery =
      window.matchMedia("(pointer:fine)");

    setIsDesktop(mediaQuery.matches);

    const handleChange = (
      e: MediaQueryListEvent
    ) => {
      setIsDesktop(e.matches);
    };

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  useEffect(() => {

    if (!isDesktop) return;

    const moveCursor = (
      e: MouseEvent
    ) => {

      mouseX.set(e.clientX - 10);
      mouseY.set(e.clientY - 10);

      const element =
        document.elementFromPoint(
          e.clientX,
          e.clientY
        ) as HTMLElement | null;

      if (!element) return;

      /* =========================
         DARK / LIGHT DETECTION
      ========================= */

      const bg =
        window.getComputedStyle(element)
          .backgroundColor;

      if (
        bg.includes("14, 18, 14") ||
        bg.includes("0, 0, 0")
      ) {
        setIsDarkSection(true);
      } else {
        setIsDarkSection(false);
      }

      /* =========================
         INTERACTIVE ELEMENTS
      ========================= */

      const clickable =
        element.closest(
          "a, button, input, textarea"
        );

      setIsPointer(!!clickable);
    };

    window.addEventListener(
      "mousemove",
      moveCursor
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        moveCursor
      );
    };

  }, [
    isDesktop,
    mouseX,
    mouseY,
  ]);

  /* =========================
     HIDE ON MOBILE
  ========================= */

  if (!mounted || !isDesktop) {
    return null;
  }

  return (
    <motion.div
      className="
        fixed
        top-0
        left-0
        z-[999999]
        pointer-events-none
      "
      style={{
        x: smoothX,
        y: smoothY,
      }}
    >

      {/* OUTER */}
      <motion.div
        animate={{
          width: isPointer ? 42 : 22,
          height: isPointer ? 42 : 22,

          borderColor: isDarkSection
            ? "#B68A2D"
            : "#0E120E",

          rotate: isPointer ? 45 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 250,
          damping: 18,
        }}
        className="
          absolute
          top-[-11px]
          left-[-11px]
          border
          rounded-[6px]
        "
      />

      {/* INNER */}
      <motion.div
        animate={{
          backgroundColor: isDarkSection
            ? "#B68A2D"
            : "#0E120E",

          width: isPointer ? 10 : 18,
          height: isPointer ? 10 : 18,

          rotate: isPointer ? -45 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        className="
          rounded-[4px]
          shadow-[0_0_30px_rgba(14,18,14,0.18)]
        "
      />
    </motion.div>
  );
}