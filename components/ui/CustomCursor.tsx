"use client";

import {
  motion,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

function subscribeToFinePointer(
  onStoreChange: () => void
) {
  const mediaQuery =
    window.matchMedia("(pointer:fine)");

  mediaQuery.addEventListener(
    "change",
    onStoreChange
  );

  return () => {
    mediaQuery.removeEventListener(
      "change",
      onStoreChange
    );
  };
}

function getFinePointerSnapshot() {
  return window.matchMedia(
    "(pointer:fine)"
  ).matches;
}

function getServerFinePointerSnapshot() {
  return false;
}

export default function CustomCursor() {
  const isDesktop = useSyncExternalStore(
    subscribeToFinePointer,
    getFinePointerSnapshot,
    getServerFinePointerSnapshot
  );

  const [isLightBackground, setIsLightBackground] =
    useState(false);

  const [isPointer, setIsPointer] =
    useState(false);

  const isLightBackgroundRef =
    useRef(false);

  const isPointerRef =
    useRef(false);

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
    if (!isDesktop) return;

    const getBrightness = (
      rgbString: string
    ) => {
      const match =
        rgbString.match(/\d+/g);

      if (!match) return 0;

      const [r, g, b] = match.map(Number);

      return (
        (r * 299 +
          g * 587 +
          b * 114) /
        1000
      );
    };

    let inspectFrame = 0;
    let latestX = -100;
    let latestY = -100;

    const inspectElementUnderCursor = () => {
      inspectFrame = 0;

      const element =
        document.elementFromPoint(
          latestX,
          latestY
        ) as HTMLElement | null;

      if (!element) return;

      /* =========================
         BACKGROUND DETECTION
      ========================= */

      let current: HTMLElement | null =
        element;

      let background =
        "rgb(14,18,14)";

      while (current) {
        const styles =
          window.getComputedStyle(
            current
          );

        const bg =
          styles.backgroundColor;

        if (
          bg &&
          bg !== "transparent" &&
          bg !== "rgba(0, 0, 0, 0)"
        ) {
          background = bg;
          break;
        }

        current =
          current.parentElement;
      }

      const brightness =
        getBrightness(background);

      /* 
        > 140 = LIGHT BG
        <= 140 = DARK BG
      */

      const nextIsLightBackground =
        brightness > 140;

      if (
        nextIsLightBackground !==
        isLightBackgroundRef.current
      ) {
        isLightBackgroundRef.current =
          nextIsLightBackground;

        setIsLightBackground(
          nextIsLightBackground
        );
      }

      /* =========================
         INTERACTIVE ELEMENTS
      ========================= */

      const clickable =
        element.closest(
          `
          a,
          button,
          input,
          textarea,
          [role="button"]
          `
        );

      const nextIsPointer =
        !!clickable;

      if (
        nextIsPointer !==
        isPointerRef.current
      ) {
        isPointerRef.current =
          nextIsPointer;

        setIsPointer(nextIsPointer);
      }
    };

    const moveCursor = (
      e: MouseEvent
    ) => {
      latestX = e.clientX;
      latestY = e.clientY;
      mouseX.set(e.clientX - 10);
      mouseY.set(e.clientY - 10);

      if (!inspectFrame) {
        inspectFrame = window.requestAnimationFrame(
          inspectElementUnderCursor
        );
      }
    };

    window.addEventListener(
      "mousemove",
      moveCursor,
      { passive: true }
    );

    return () => {
      if (inspectFrame) {
        window.cancelAnimationFrame(inspectFrame);
      }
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

  if (!isDesktop) {
    return null;
  }

  const cursorColor =
    isLightBackground
      ? "#0E120E"
      : "#B68A2D";

  return (
    <motion.div
      className="
        fixed
        top-0
        left-0
        z-[999999]
        pointer-events-none
        mix-blend-normal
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

          borderColor: cursorColor,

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
          backdrop-blur-[1px]
        "
      />

      {/* INNER */}
      <motion.div
        animate={{
          backgroundColor:
            cursorColor,

          width: isPointer ? 10 : 18,
          height: isPointer ? 10 : 18,

          rotate: isPointer
            ? -45
            : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 300,
          damping: 20,
        }}
        className="
          rounded-[4px]
          shadow-[0_0_24px_rgba(0,0,0,0.15)]
        "
      />
    </motion.div>
  );
}
