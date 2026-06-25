"use client";

import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  Variants,
} from "framer-motion";

import {
  ArrowRight,
  Clock,
  Layers,
  Rocket,
  Shield,
  Sparkles,
  Users,
} from "lucide-react";

import { useRef, useState } from "react";

const features = [
  {
    icon: Rocket,
    title: "Built for Real-World Scale",
    desc: "We engineer systems designed to perform under growth and operational pressure.",

    full:
      "Modern businesses require systems that remain stable under increasing complexity, traffic, and operational demands. At Pakhreen, we architect scalable digital infrastructures designed to support long-term product evolution without compromising performance or maintainability. From database structures to frontend rendering and cloud deployment strategies, every layer is engineered for real-world scalability.",

    bullets: [
      "Scalable architecture planning",
      "Performance-focused engineering",
      "Modern infrastructure systems",
      "Cloud-ready deployment strategy",
    ],
  },

  {
    icon: Shield,
    title: "Long-Term Engineering Quality",
    desc: "Maintainable architecture and scalable foundations built from the start.",

    full:
      "We prioritize clean engineering standards, maintainable codebases, and structured system design to ensure products remain adaptable over time. Instead of quick short-term fixes, we focus on long-term reliability, scalability, and clarity across every layer of development.",

    bullets: [
      "Clean architecture principles",
      "Maintainable development systems",
      "Structured code standards",
      "Long-term scalability focus",
    ],
  },

  {
    icon: Layers,
    title: "Structured Product Development",
    desc: "Strategic planning and controlled execution across every phase.",

    full:
      "Every successful product requires a clear process. We combine strategic planning, modern engineering workflows, and iterative execution to ensure development remains focused, organized, and aligned with business objectives throughout the entire lifecycle.",

    bullets: [
      "Strategic planning workflows",
      "Clear development structure",
      "Iterative sprint execution",
      "Transparent delivery process",
    ],
  },

  {
    icon: Sparkles,
    title: "Design-Driven Thinking",
    desc: "Modern interfaces engineered with usability and visual refinement.",

    full:
      "We believe digital experiences should feel as refined as they are functional. Our design approach combines usability, visual hierarchy, motion, and interaction design to create premium interfaces that improve user engagement and product clarity.",

    bullets: [
      "Premium UI/UX systems",
      "Interaction-focused experiences",
      "Modern motion design",
      "Strong visual identity",
    ],
  },

  {
    icon: Clock,
    title: "Reliable Delivery Workflow",
    desc: "Transparent communication and focused iteration throughout development.",

    full:
      "Reliable execution is critical for modern product development. We maintain clear communication, organized workflows, and consistent iteration cycles to ensure projects move efficiently while maintaining engineering quality and delivery transparency.",

    bullets: [
      "Consistent delivery cycles",
      "Transparent communication",
      "Focused iteration process",
      "Reliable project management",
    ],
  },

  {
    icon: Users,
    title: "Strategic Product Partnership",
    desc: "We help shape scalable systems aligned with long-term business growth.",

    full:
      "Beyond development, we work as a strategic technology partner focused on helping businesses evolve their digital ecosystem. We align engineering decisions with operational goals, growth strategy, and long-term product direction.",

    bullets: [
      "Strategic product guidance",
      "Business-aligned engineering",
      "Long-term partnership approach",
      "Growth-focused technology systems",
    ],
  },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    filter: "blur(10px)",
  },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

export default function WhyPakhreen() {
  const [activeFeature, setActiveFeature] =
    useState<(typeof features)[0] | null>(null);
  const sectionRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    stiffness: 120,
    damping: 20,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 120,
    damping: 20,
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

  const rawX = useTransform(scrollYProgress, [0, 1], [-220, 220]);
  const rawY = useTransform(scrollYProgress, [0, 1], [120, -320]);

  const x = useSpring(rawX, {
    stiffness: 50,
    damping: 20,
  });

  const yQuestion = useSpring(rawY, {
    stiffness: 50,
    damping: 20,
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  const scaleQuestion = useTransform(scrollYProgress, [0, 1], [1, 1.45]);

  const y = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <section
      ref={sectionRef}
      onMouseMove={(e) => {
        mouseX.set(e.clientX - 200);
        mouseY.set(e.clientY - 200);
      }}
      className="relative overflow-hidden bg-[#b88a2f] px-6 py-24 text-[#191814] md:px-12 lg:px-20"
    >
      {/* CURSOR LIGHT */}
      <motion.div
        style={{
          x: smoothX,
          y: smoothY,
        }}
        className="pointer-events-none absolute z-0 h-[420px] w-[420px] rounded-full bg-[#f4d27d]/20 blur-[150px]"
      />

      {/* ATMOSPHERE */}
      <motion.div
        style={{ y }}
        className="absolute left-[-12rem] top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-[#f4d27d]/20 blur-[180px]"
      />

      <motion.div
        style={{ y }}
        className="absolute bottom-[-14rem] right-[-10rem] h-[36rem] w-[36rem] rounded-full bg-[#7d5a14]/20 blur-[200px]"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_30%,rgba(0,0,0,0.08))]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.05]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(25,24,20,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(25,24,20,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      {/* FLOATING QUESTION MARK */}
      <motion.div
        style={{
          x,
          y: yQuestion,
          rotate,
          scale: scaleQuestion,
        }}
        className="pointer-events-none fixed left-1/2 top-1/2 z-0"
      >
        <span className="select-none text-[90px] font-bold opacity-[0.05] md:text-[180px] lg:text-[240px]">
          ?
        </span>
      </motion.div>

      {/* VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.12))]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* HEADER */}
        <motion.div
          style={{ scale }}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="mb-24 max-w-5xl"
        >
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#191814]/10 bg-white/15 px-5 py-2 backdrop-blur-xl">
            <Sparkles className="h-4 w-4 text-[#191814]" />

            <span className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/70 md:text-xs">
              WHY PAKHREEN
            </span>
          </div>

          <h1 className="text-5xl font-semibold leading-[0.88] tracking-tight md:text-7xl lg:text-[7rem]">
            Engineering
            <br />
            Systems Beyond
            <br />
            Launch.
          </h1>

          <p className="mt-8 max-w-4xl text-base leading-relaxed text-[#191814]/72 md:text-xl">
            Choosing the right development partner determines whether your
            product simply launches — or truly scales. At Pakhreen, we build
            modern digital systems engineered for long-term performance,
            scalability, and maintainability.
          </p>
        </motion.div>

        {/* GRID */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-8 md:grid-cols-2"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.button
                key={index}
                onClick={() => setActiveFeature(feature)}
                variants={item}
                whileHover={{
                  y: -10,
                }}
                className="group relative overflow-hidden rounded-[2rem] border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.08))] p-7 text-left cursor-pointer backdrop-blur-xl transition-all duration-700 hover:border-[#191814]/20 hover:shadow-[0_30px_80px_rgba(0,0,0,0.18)] md:p-8"
              >
                {/* LIGHT */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_60%)]" />

                {/* SHINE */}
                <motion.div
                  initial={{ x: "-120%" }}
                  whileHover={{ x: "120%" }}
                  transition={{
                    duration: 1.2,
                    ease: "easeOut",
                  }}
                  className="absolute inset-y-0 w-[40%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-2xl"
                />

                <div className="relative z-10">
                  {/* ICON */}
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#191814]/10 bg-white/20 shadow-[0_10px_30px_rgba(255,255,255,0.08)] backdrop-blur-xl transition-all duration-500 group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="h-7 w-7 text-[#191814]" />
                  </div>

                  {/* TITLE */}
                  <h3 className="mb-4 max-w-sm text-2xl font-semibold leading-snug tracking-tight">
                    {feature.title}
                  </h3>

                  {/* DESC */}
                  <p className="max-w-md text-sm leading-relaxed text-[#191814]/72 md:text-base">
                    {feature.desc}
                  </p>

                  {/* CTA */}
                  <div className="mt-10 inline-flex items-center gap-3 text-sm uppercase tracking-[0.28em] transition-transform duration-300 group-hover:translate-x-1">
                    Learn More

                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
          {/* PHILOSOPHY */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto mt-32 max-w-7xl"
      >
        <div className="relative overflow-hidden rounded-[3rem] border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.14),rgba(255,255,255,0.06))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.16)] backdrop-blur-2xl md:p-14 lg:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_50%)]" />

          <div className="relative z-10 grid gap-14 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.38em] text-[#191814]/55 md:text-sm">
                OUR PHILOSOPHY
              </p>

              <h2 className="max-w-3xl text-4xl font-semibold leading-[0.95] tracking-tight md:text-6xl">
                Great software is not rushed — it&apos;s engineered with intention.
              </h2>
            </div>

            <div className="space-y-8 text-base leading-relaxed text-[#191814]/72 md:text-xl">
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
        </div>
      </motion.div>

      {/* CREATIVITY + ENGINEERING */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto mt-32 max-w-7xl"
      >
        <div className="mb-12 max-w-5xl">
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Creativity Meets Engineering
          </h2>

          <p className="mt-8 text-base leading-relaxed text-[#191814]/78 md:text-xl">
            Technology alone does not create exceptional products. The strongest digital
            experiences happen when thoughtful design, user understanding, and engineering
            precision operate together as one connected system.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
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
              whileHover={{
                y: -8,
                scale: 1.02,
              }}
              className="group relative overflow-hidden rounded-[2rem] border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.08))] p-8 backdrop-blur-xl transition-all duration-500 hover:border-[#191814]/20 hover:bg-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.16)]"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_60%)]" />

              <div className="relative z-10">
                <h3 className="mb-5 text-2xl font-semibold tracking-tight">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#191814]/72 md:text-base">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* DELIVERY PROCESS */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto mt-32 max-w-7xl"
      >
        <div className="mb-14 max-w-5xl">
          <p className="mb-5 text-xs uppercase tracking-[0.38em] text-[#191814]/55 md:text-sm">
            PROCESS & EXECUTION
          </p>

          <h2 className="text-4xl font-semibold leading-[0.95] tracking-tight md:text-6xl">
            Structured Delivery Without Losing Flexibility.
          </h2>

          <div className="mt-10 space-y-6 text-base leading-relaxed text-[#191814]/78 md:text-xl">
            <p>
              We use Agile methodologies to adapt quickly, gather feedback early,
              and continuously improve throughout development.
            </p>

            <p>
              Through sprint-based execution, transparent collaboration, and iterative
              delivery, we ensure every project moves forward with clarity,
              consistency, and measurable progress.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              number: "1",
              title: "Discovery",
              desc: "Understand goals, systems, and business requirements.",
            },
            {
              number: "2",
              title: "Planning",
              desc: "Structure technical architecture and sprint priorities.",
            },
            {
              number: "3",
              title: "Development",
              desc: "Build scalable systems through iterative execution.",
            },
            {
              number: "4",
              title: "Optimization",
              desc: "Refine performance, usability, and long-term maintainability.",
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              whileHover={{
                y: -8,
              }}
              className="group relative overflow-hidden rounded-[2rem] border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.08))] p-8 backdrop-blur-xl transition-all duration-500 hover:border-[#191814]/20 hover:bg-white/20 hover:shadow-[0_20px_50px_rgba(0,0,0,0.16)]"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_60%)]" />

              <div className="relative z-10">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#191814] text-lg font-semibold text-[#b88a2f]">
                  {step.number}
                </div>

                <h3 className="mb-5 text-2xl font-semibold tracking-tight">
                  {step.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#191814]/72 md:text-base">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* QUESTION MARK FOOTER */}
      <motion.footer
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto mt-40 max-w-7xl overflow-hidden rounded-[3rem] border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(255,255,255,0.04))] px-6 py-24 shadow-[0_30px_100px_rgba(0,0,0,0.18)] backdrop-blur-2xl md:px-12 lg:px-20"
      >
        {/* GLOW */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_50%)]" />

        <div className="absolute bottom-[-8rem] right-[-8rem] h-[22rem] w-[22rem] rounded-full bg-[#7d5a14]/20 blur-[120px]" />

        {/* HUGE QUESTION MARK */}
        <motion.div
          style={{
            x,
            y: yQuestion,
            rotate,
            scale: scaleQuestion,
          }}
          animate={{
            y: [0, -12, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 select-none text-[10rem] font-bold leading-none opacity-[0.05] md:right-10 md:text-[16rem] lg:text-[22rem]"
        >
          ?
        </motion.div>

        <div className="relative z-10 max-w-4xl">
          <p className="mb-5 text-xs uppercase tracking-[0.38em] text-[#191814]/50 md:text-sm">
            STILL WONDERING?
          </p>

          <h2 className="max-w-4xl text-4xl font-semibold leading-[0.92] tracking-tight md:text-6xl lg:text-[5.5rem]">
            Why settle for ordinary digital products when you can engineer experiences people remember?
          </h2>

          <p className="mt-8 max-w-3xl text-base leading-relaxed text-[#191814]/72 md:text-xl">
            Pakhreen combines engineering precision, modern digital design,
            scalable architecture, and strategic thinking to create systems
            built for long-term growth — not temporary trends.
          </p>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <a
              href="/get-started"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-[#191814]/15 bg-[#191814] px-8 py-5 text-sm uppercase tracking-[0.28em] text-[#b88a2f] transition-all duration-300 hover:scale-[1.02] hover:bg-[#c08f31] hover:text-[#191814]"
            >
              Start Your Project

              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="/what-we-do"
              className="inline-flex items-center justify-center rounded-full border border-[#191814]/10 bg-white/10 px-8 py-5 text-sm uppercase tracking-[0.28em] text-[#191814] backdrop-blur-xl transition-all duration-300 hover:bg-white/20"
            >
              Explore Services
            </a>
          </div>
        </div>
      </motion.footer>

      {/* MODAL */}
      {activeFeature && (
        <div
          className="fixed inset-0 z-[120] overflow-y-auto bg-black/70 backdrop-blur-xl"
          onClick={() => setActiveFeature(null)}
        >
          <div className="flex min-h-screen items-start justify-center p-4 lg:items-center lg:p-8">
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
              }}
              transition={{
                duration: 0.4,
                ease: "easeOut",
              }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#191814]/10 bg-[#b88a2f] shadow-[0_40px_120px_rgba(0,0,0,0.35)]"
            >
              {/* LIGHTING */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.20),transparent_40%)]" />

              <div className="absolute bottom-[-10rem] right-[-10rem] h-[24rem] w-[24rem] rounded-full bg-[#7d5a14]/20 blur-[120px]" />

              {/* GRID */}
              <div className="absolute inset-0 opacity-[0.05]">
                <div
                  className="h-full w-full"
                  style={{
                    backgroundImage: `
                      linear-gradient(rgba(25,24,20,0.15) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(25,24,20,0.15) 1px, transparent 1px)
                    `,
                    backgroundSize: "60px 60px",
                  }}
                />
              </div>

              <div className="relative z-10 p-5 sm:p-8 lg:p-14">
                {/* CLOSE */}
                <button
                  onClick={() => setActiveFeature(null)}
                  className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-[#191814]/10 bg-white/15 text-xl backdrop-blur-xl transition-all duration-300 hover:rotate-90 hover:bg-white/25"
                >
                  ×
                </button>

                {/* HEADER */}
                <div className="mb-10 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-[#191814]/10 bg-white/15 px-4 py-2 backdrop-blur-xl">
                      <Sparkles className="h-4 w-4 text-[#191814]" />

                      <span className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/70 sm:text-xs">
                        FEATURE OVERVIEW
                      </span>
                    </div>

                    <h2 className="text-4xl font-semibold leading-[0.92] tracking-tight sm:text-5xl md:text-6xl">
                      {activeFeature.title}
                    </h2>
                  </div>

                  <div className="hidden lg:block">
                    <span className="text-sm tracking-[0.45em] text-[#191814]/35">
                      PAKHREEN
                    </span>
                  </div>
                </div>

                {/* DESCRIPTION */}
                <p className="max-w-3xl text-base leading-relaxed text-[#191814]/72 md:text-lg">
                  {activeFeature.full}
                </p>

                {/* FEATURE GRID */}
                <div className="mt-12 grid gap-4 sm:grid-cols-2">
                  {activeFeature.bullets.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{
                        opacity: 0,
                        y: 20,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        delay: index * 0.05,
                      }}
                      whileHover={{
                        y: -4,
                      }}
                      className="group relative overflow-hidden rounded-2xl border border-[#191814]/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.18),rgba(255,255,255,0.08))] p-5 backdrop-blur-xl transition-all duration-500 hover:border-[#191814]/20 hover:bg-white/20"
                    >
                      <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.25),transparent_60%)]" />

                      <div className="relative z-10 flex items-center gap-4">
                        <div className="h-2.5 w-2.5 rounded-full bg-[#191814]" />

                        <span className="text-sm tracking-wide text-[#191814]/80 sm:text-base">
                          {item}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* FOOTER */}
                <div className="mt-14 flex flex-col gap-6 border-t border-[#191814]/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/45 sm:text-xs">
                      ENGINEERED FOR LONG-TERM SCALE
                    </p>

                    <p className="mt-2 max-w-xl text-sm text-[#191814]/65 sm:text-base">
                      Every system is designed with scalability, maintainability,
                      and modern digital performance in mind.
                    </p>
                  </div>

                  <a
                    href="/get-started"
                    className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-[#191814]/15 bg-[#191814] px-7 py-4 text-sm uppercase tracking-[0.28em] text-[#b88a2f] transition-all duration-300 hover:scale-[1.02] hover:bg-black sm:w-auto"
                  >
                    Start Project

                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </section>
  );
}
