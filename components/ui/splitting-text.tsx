"use client";

import {
  motion,
  useInView,
  type HTMLMotionProps,
  type Transition,
  type Variants,
} from "framer-motion";
import * as React from "react";

const WORD_TOKEN_PATTERN = /\S+\s*/g;

// ✅ FIXED
type MarginType = `${number}px` | `${number}%` | "0px";

type DefaultSplittingTextProps = {
  motionVariants?: {
    initial?: Record<string, unknown>;
    animate?: Record<string, unknown>;
    transition?: Transition;
    stagger?: number;
  };
  inView?: boolean;
  inViewMargin?: MarginType;
  inViewOnce?: boolean;
  delay?: number;
} & HTMLMotionProps<"div">;

type CharsOrWordsSplittingTextProps = DefaultSplittingTextProps & {
  type?: "chars" | "words";
  text: string;
};

type LinesSplittingTextProps = DefaultSplittingTextProps & {
  type: "lines";
  text: string[];
};

type SplittingTextProps =
  | CharsOrWordsSplittingTextProps
  | LinesSplittingTextProps;

const baseTransition: Transition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1],
};

const defaultItemVariant: Variants = {
  hidden: {
    x: 120,
    opacity: 0,
    filter: "blur(10px)",
  },
  visible: {
    x: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: baseTransition,
  },
};

const SplittingText: React.FC<SplittingTextProps> = ({
  text,
  type = "chars",
  motionVariants = {},
  inView = false,
  inViewMargin = "0px",
  inViewOnce = true,
  delay = 0,
  ...props
}) => {
  const items = React.useMemo<React.ReactNode[]>(() => {
    if (Array.isArray(text)) {
      return text.flatMap((line, i) => [
        <React.Fragment key={`line-${i}`}>{line}</React.Fragment>,
        i < text.length - 1 ? <br key={`br-${i}`} /> : null,
      ]);
    }

    if (type === "words") {
      const tokens = text.match(WORD_TOKEN_PATTERN) || [];
      return tokens.map((token, i) => (
        <React.Fragment key={i}>{token}</React.Fragment>
      ));
    }

    return text.split("").map((char, i) => (
      <React.Fragment key={i}>{char}</React.Fragment>
    ));
  }, [text, type]);

  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay / 1000,
        staggerChildren:
          motionVariants.stagger ??
          (type === "chars" ? 0.05 : type === "words" ? 0.15 : 0.25),
      },
    },
  };

  const itemVariants: Variants = {
    hidden: {
      ...defaultItemVariant.hidden,
      ...(motionVariants.initial || {}),
    },
    visible: {
      ...defaultItemVariant.visible,
      ...(motionVariants.animate || {}),
      transition: {
        ...baseTransition,
        ...(motionVariants.transition || {}),
      },
    },
  };

  const ref = React.useRef<HTMLSpanElement>(null);

  const isInViewDetected = useInView(ref, {
    once: inViewOnce,
    margin: inViewMargin,
  });

  const isVisible = !inView || isInViewDetected;

  return (
    <motion.span
      ref={ref}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={containerVariants}
      {...props}
    >
      {items.map(
        (item, index) =>
          item && (
            <motion.span
              key={index}
              className="blur-entrance-span"
              style={{
                display: "inline-block",
                whiteSpace: "pre",
              }}
              variants={itemVariants}
            >
              {item}
            </motion.span>
          )
      )}
    </motion.span>
  );
};

export default SplittingText;