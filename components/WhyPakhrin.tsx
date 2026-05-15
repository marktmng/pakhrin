"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  Variants,
} from "framer-motion";

import {
  Clock,
  Layers,
  Rocket,
  Shield,
  Sparkles,
  Users
} from "lucide-react";

import { useRef } from "react";

// ANIMATIONS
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
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const cardVariant: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

const sentence = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.025,
    },
  },
};

const word = {
  hidden: {
    opacity: 0,
    filter: "blur(8px)",
    y: 10,
  },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
  },
};

export default function WhyPakhreen() {
  const sectionRef = useRef(null);

  // GLOBAL SCROLL EFFECTS
  const { scrollYProgress } = useScroll();

  const rawX = useTransform(scrollYProgress, [0, 1], [-220, 220]);
  const rawY = useTransform(scrollYProgress, [0, 1], [120, -320]);

  const x = useSpring(rawX, {
    stiffness: 50,
    damping: 20,
  });

  const y = useSpring(rawY, {
    stiffness: 50,
    damping: 20,
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const scaleQuestion = useTransform(
    scrollYProgress,
    [0, 1],
    [1, 1.5]
  );

  // SECTION SCROLL
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(sectionProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(sectionProgress, [0, 1], [1, 0.45]);

  const paragraph =
    "Choosing the right development partner determines whether your product simply launches — or truly succeeds. At Pakhreen, we engineer scalable digital systems designed for long-term performance, maintainability, and real-world business growth.";

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#b88a2f] text-[#191814] min-h-screen px-6 md:px-20 py-24 overflow-hidden"
    >
      {/* FLOATING QUESTION MARK */}
      <motion.div
        style={{
          x,
          y,
          rotate,
          scale: scaleQuestion,
        }}
        className="fixed top-1/2 left-1/2 z-0 pointer-events-none"
      >
        <span className="text-[90px] md:text-[180px] font-bold opacity-[0.06] select-none">
          ?
        </span>
      </motion.div>

      {/* HEADER */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        style={{ scale, opacity }}
        className="relative z-10 max-w-5xl mb-24"
      >
        <p className="uppercase tracking-[0.35em] text-xs md:text-sm mb-5 text-[#191814]/60">
          Why Pakhreen
        </p>

        <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.95] mb-8 max-w-5xl">
          Engineering Digital Systems Built Beyond Launch.
        </h1>

        <motion.p
          variants={sentence}
          initial="hidden"
          animate="show"
          className="text-base md:text-xl text-[#191814]/75 leading-relaxed flex flex-wrap max-w-4xl"
        >
          {paragraph.split(" ").map((w, i) => (
            <motion.span
              key={i}
              variants={word}
              className="mr-1.5"
            >
              {w}
            </motion.span>
          ))}
        </motion.p>
      </motion.div>

      {/* CORE DIFFERENCE */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 grid md:grid-cols-2 gap-8 md:gap-10 mb-32"
      >
        {[
          {
            icon: Rocket,
            title: "Built for Real-World Scale",
            desc: "We engineer systems designed to perform under growth, complexity, and real operational demands.",
          },
          {
            icon: Shield,
            title: "Long-Term Engineering Quality",
            desc: "Maintainable architecture, clean systems, and scalable foundations built from the start.",
          },
          {
            icon: Layers,
            title: "Structured Product Development",
            desc: "From planning to deployment, every phase follows a strategic and controlled delivery process.",
          },
          {
            icon: Sparkles,
            title: "Design-Driven Thinking",
            desc: "We combine engineering with modern digital design to create experiences that feel intuitive and refined.",
          },
          {
            icon: Clock,
            title: "Reliable Delivery Workflow",
            desc: "Clear sprint execution, transparent communication, and focused iteration throughout development.",
          },
          {
            icon: Users,
            title: "Strategic Product Partnership",
            desc: "We don't simply build features — we help shape scalable systems aligned with business growth.",
          },
        ].map((feature, i) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="group bg-white/10 backdrop-blur-md border border-[#191814]/10 p-7 md:p-8 rounded-[2rem] transition-all duration-500 hover:bg-white/20 hover:border-[#191814]/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.16)]"
            >
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <Icon className="w-7 h-7" />
              </div>

              <h3 className="text-2xl font-semibold mb-4 tracking-tight leading-snug max-w-sm">
                {feature.title}
              </h3>

              <p className="text-sm md:text-base text-[#191814]/70 leading-relaxed max-w-md">
                {feature.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* PHILOSOPHY */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mb-32 max-w-6xl"
      >
        <div className="border border-[#191814]/10 rounded-[2rem] bg-white/10 backdrop-blur-md p-8 md:p-12">
          <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-[#191814]/60 mb-6">
            Our Philosophy
          </p>

          <h2 className="text-3xl md:text-5xl font-bold leading-tight tracking-tight max-w-4xl mb-8">
            Great software is not rushed — it's engineered with intention.
          </h2>

          <div className="space-y-6 max-w-4xl text-[#191814]/75 leading-relaxed text-sm md:text-lg">
            <p>
              Many digital products fail because they prioritize speed over structure.
              At Pakhreen, we believe scalable software begins with thoughtful systems,
              strong architecture, and user-focused design.
            </p>

            <p>
              Our process balances engineering precision with creative problem-solving
              to deliver products that remain maintainable, adaptable, and valuable
              long after launch.
            </p>
          </div>
        </div>
      </motion.div>

      {/* CREATIVITY + ENGINEERING */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mb-32"
      >
        <div className="max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
            Creativity Meets Engineering
          </h2>

          <p className="text-[#191814]/80 mb-12 max-w-4xl leading-relaxed text-base md:text-lg">
            Technology alone does not create exceptional products. The strongest digital
            experiences happen when thoughtful design, user understanding, and engineering
            precision operate together as one connected system.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "User-Centered Thinking",
                desc: "We design around real user behavior to create intuitive and engaging experiences.",
              },
              {
                title: "Unified Design & Development",
                desc: "Design and engineering move together to eliminate disconnects between vision and execution.",
              },
              {
                title: "From Concept to Product",
                desc: "We transform raw ideas into scalable digital products built for real-world performance.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={cardVariant}
                whileHover={{
                  y: -6,
                  scale: 1.02,
                }}
                className="bg-white/10 backdrop-blur-md border border-[#191814]/10 p-7 rounded-2xl transition-all duration-300 hover:bg-white/20"
              >
                <h3 className="text-xl font-semibold mb-4 tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm md:text-base text-[#191814]/70 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* AGILE */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 max-w-6xl"
      >
        <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-[#191814]/60 mb-5">
          Agile Workflow
        </p>

        <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 max-w-4xl">
          Structured Delivery Without Losing Flexibility.
        </h2>

        <div className="space-y-6 text-[#191814]/80 leading-relaxed max-w-4xl text-base md:text-lg">
          <p>
            We use Agile methodologies to adapt quickly, gather feedback early,
            and continuously improve throughout development.
          </p>

          <p>
            Through sprint-based execution, transparent collaboration, and iterative delivery,
            we ensure every project moves forward with clarity, consistency, and measurable progress.
          </p>
        </div>

        {/* STEPS */}
        <div className="grid md:grid-cols-4 gap-6 mt-14">
          {[
            {
              title: "Discovery",
              desc: "Understand goals, systems, and business requirements.",
            },
            {
              title: "Planning",
              desc: "Structure technical architecture and sprint priorities.",
            },
            {
              title: "Development",
              desc: "Build scalable systems through iterative execution.",
            },
            {
              title: "Optimization",
              desc: "Refine performance, usability, and long-term maintainability.",
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              whileHover={{
                y: -5,
              }}
              className="bg-white/10 backdrop-blur-md border border-[#191814]/10 p-6 rounded-2xl"
            >
              <div className="w-10 h-10 rounded-full bg-[#191814] text-[#b88a2f] flex items-center justify-center mb-5 text-sm font-bold">
                {i + 1}
              </div>

              <h3 className="font-semibold text-lg mb-3 tracking-tight">
                {step.title}
              </h3>

              <p className="text-sm text-[#191814]/70 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
