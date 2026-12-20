"use client";

import { motion, stagger, useAnimate, useInView } from "framer-motion";
import * as React from "react";

type TextGenerateEffectProps = Omit<
  React.ComponentProps<"div">,
  "children"
> & {
  words: string;
  filter?: boolean;
  duration?: number;
  staggerDelay?: number;
};

function TextGenerateEffect({
  words,
  className,
  filter = true,
  duration = 0.5,
  staggerDelay = 0.12,
  ...props
}: TextGenerateEffectProps) {
  const [scope, animate] = useAnimate();
  const containerRef = React.useRef<HTMLDivElement>(null);

  // ✅ Detect when component is visible
  const isInView = useInView(containerRef, {
    once: true,
    margin: "-100px",
  });

  const wordsArray = React.useMemo(() => words.split(" "), [words]);

  React.useEffect(() => {
    if (isInView && scope.current) {
      const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
      animate(
        "span",
        {
          opacity: 1,
          filter: filter && !isCoarsePointer ? "blur(0px)" : "none",
          y: 0,
        },
        {
          duration,
          delay: stagger(staggerDelay),
          ease: [0.22, 1, 0.36, 1],
        }
      );
    }
  }, [isInView, animate, duration, filter, staggerDelay, scope]);

  return (
    <div
      ref={containerRef}
      className={`font-medium ${className ?? ""}`}
      {...props}
    >
      <motion.div ref={scope}>
        {wordsArray.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            className="blur-entrance-span inline-block opacity-0"
            style={{
              filter: filter ? "blur(10px)" : "none",
              transform: "translateY(12px)",
            }}
          >
            {word}&nbsp;
          </motion.span>
        ))}
      </motion.div>
    </div>
  );
}

export default TextGenerateEffect;