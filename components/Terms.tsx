"use client";

import {
    motion,
    useScroll,
    useTransform,
} from "framer-motion";

import {
    Ban,
    Cpu,
    Globe,
    Layers3,
    Lock,
    Scale,
    Shield,
    Workflow,
} from "lucide-react";

import { useRef } from "react";

const sections = [
  {
    number: "01",
    icon: Workflow,
    label: "Platform Usage",
    title: "Professional Use of Services",
    description:
      "Pakhreen provides software engineering, digital infrastructure, AI-powered systems, cloud technologies, and modern digital experiences intended for professional, ethical, and lawful use.",
  },

  {
    number: "02",
    icon: Shield,
    label: "Integrity",
    title: "Protection of Systems",
    description:
      "Users may not exploit, abuse, interfere with, reverse engineer, or intentionally disrupt any infrastructure, software, services, APIs, or digital systems operated by Pakhreen.",
  },

  {
    number: "03",
    icon: Layers3,
    label: "Ownership",
    title: "Intellectual Property",
    description:
      "All branding, visual systems, interfaces, animations, infrastructure, codebases, design assets, and proprietary technologies created by Pakhreen remain protected intellectual property unless otherwise agreed in writing.",
  },

  {
    number: "04",
    icon: Cpu,
    label: "Infrastructure",
    title: "Evolving Technologies",
    description:
      "Pakhreen continuously evolves its systems, services, technologies, operational frameworks, and infrastructure architecture.",
  },

  {
    number: "05",
    icon: Lock,
    label: "Security",
    title: "Operational Security",
    description:
      "We maintain modern infrastructure practices designed to support platform stability, digital integrity, operational security, and responsible system management.",
  },

  {
    number: "06",
    icon: Globe,
    label: "Third Parties",
    title: "External Services",
    description:
      "Some systems or experiences may rely on trusted third-party providers, cloud services, deployment infrastructure, analytics systems, or external integrations.",
  },

  {
    number: "07",
    icon: Ban,
    label: "Restrictions",
    title: "Unauthorized Activities",
    description:
      "Unauthorized copying, impersonation, automated abuse, malicious activity, unlawful distribution, or misuse of Pakhreen systems and services is prohibited.",
  },

  {
    number: "08",
    icon: Scale,
    label: "Agreement",
    title: "Acceptance of Terms",
    description:
      "By accessing or interacting with Pakhreen platforms, systems, or services, users acknowledge and agree to these operational terms and future platform updates.",
  },
];

export default function Terms() {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -260]
  );

  const rotateGlow = useTransform(
    scrollYProgress,
    [0, 1],
    [0, 20]
  );

  return (
    <section
      ref={container}
      className="relative overflow-hidden bg-[#191814] text-white"
    >
      {/* MASSIVE BACKGROUND GLOWS */}
      <motion.div
        style={{
          y: glowY,
          rotate: rotateGlow,
        }}
        className="absolute left-[-24rem] top-[-18rem] h-[65rem] w-[65rem] rounded-full bg-[#B5892D]/10 blur-[260px]"
      />

      <motion.div
        style={{
          y: glowY,
          rotate: rotateGlow,
        }}
        className="absolute bottom-[-28rem] right-[-22rem] h-[70rem] w-[70rem] rounded-full bg-[#B5892D]/10 blur-[300px]"
      />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(181,137,45,0.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(181,137,45,0.15) 1px, transparent 1px)
            `,
            backgroundSize: "90px 90px",
          }}
        />
      </div>

      {/* NOISE */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-soft-light bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

      {/* DARK VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,0.8))]" />

      <div className="relative z-10 px-6 py-32 md:px-12 lg:px-24">
        <div className="mx-auto max-w-[1600px]">
          {/* HERO */}
          <motion.div
            initial={{
              opacity: 0,
              y: 120,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* SMALL LABEL */}
            <div className="mb-10 flex items-center gap-4">
              <div className="h-[1px] w-20 bg-[#B5892D]" />

              <span className="text-[11px] uppercase tracking-[0.5em] text-[#B5892D]/80">
                Pakhreen Legal Infrastructure
              </span>
            </div>

            {/* HUGE TYPOGRAPHY */}
            <div className="relative">
              <div className="absolute left-0 top-[-5rem] text-[12rem] font-semibold tracking-[-0.08em] text-white/[0.02] md:text-[18rem] lg:text-[24rem]">
                TERMS
              </div>

              <h1 className="relative z-10 max-w-7xl text-6xl font-semibold leading-[0.78] tracking-[-0.07em] md:text-8xl lg:text-[11rem]">
                Terms &
                <span className="block text-[#B5892D]">
                  Conditions
                </span>
              </h1>
            </div>

            <p className="mt-14 max-w-2xl text-sm leading-relaxed text-white/50 md:text-lg">
              These terms establish the operational framework,
              infrastructure expectations, platform conditions,
              and digital responsibilities associated with
              Pakhreen systems and services.
            </p>
          </motion.div>

          {/* DIVIDER STATEMENT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 100,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
            }}
            className="relative mt-48"
          >
            <div className="absolute left-0 top-0 h-full w-[2px] bg-gradient-to-b from-[#B5892D] to-transparent" />

            <div className="pl-10">
              <p className="max-w-6xl text-4xl font-medium leading-[1.1] tracking-tight text-white/90 md:text-6xl lg:text-7xl">
                Modern digital infrastructure requires
                transparency, operational trust,
                and responsible systems.
              </p>

              <p className="mt-10 text-[11px] uppercase tracking-[0.45em] text-[#B5892D]/70">
                Pakhreen Operational Standards
              </p>
            </div>
          </motion.div>

          {/* SECTIONS */}
          <div className="mt-52 space-y-48">
            {sections.map((section, index) => {
              const Icon = section.icon;

              const isReverse = index % 2 !== 0;

              return (
                <motion.div
                  key={section.title}
                  initial={{
                    opacity: 0,
                    y: 140,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 1.1,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`grid items-center gap-16 lg:grid-cols-2 ${
                    isReverse ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  {/* CONTENT */}
                  <div className="relative">
                    <p className="text-[11px] uppercase tracking-[0.45em] text-[#B5892D]/70">
                      {section.label}
                    </p>

                    <h2 className="mt-8 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
                      {section.title}
                    </h2>

                    <p className="mt-10 max-w-xl text-sm leading-relaxed text-white/50 md:text-lg">
                      {section.description}
                    </p>
                  </div>

                  {/* VISUAL PANEL */}
                  <div className="group relative overflow-hidden rounded-[3rem] border border-white/[0.06] bg-white/[0.03] p-12 backdrop-blur-2xl">
                    {/* GLOW */}
                    <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(181,137,45,0.18),transparent_45%)]" />

                    {/* HUGE NUMBER */}
                    <div className="absolute right-6 top-0 text-[10rem] font-semibold tracking-[-0.08em] text-white/[0.03] md:text-[14rem]">
                      {section.number}
                    </div>

                    {/* ICON */}
                    <div className="relative z-10 flex h-28 w-28 items-center justify-center rounded-full border border-[#B5892D]/30 bg-[#B5892D]/10">
                      <Icon
                        size={38}
                        className="text-[#B5892D]"
                      />

                      <div className="absolute inset-0 rounded-full bg-[#B5892D]/20 blur-2xl" />
                    </div>

                    {/* STATEMENT */}
                    <div className="relative z-10 mt-20">
                      <div className="h-[1px] w-full bg-gradient-to-r from-[#B5892D]/50 to-transparent" />

                      <p className="mt-10 text-2xl font-medium leading-relaxed tracking-tight text-white/85 md:text-3xl">
                        {section.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* MASSIVE CLOSING */}
          <motion.div
            initial={{
              opacity: 0,
              y: 100,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
            }}
            className="relative mt-56 border-t border-white/[0.08] pt-20"
          >
            {/* BACKGROUND TEXT */}
            <div className="absolute left-0 top-[-8rem] text-[10rem] font-semibold tracking-[-0.08em] text-white/[0.02] md:text-[16rem]">
              PAKHREEN
            </div>

            <div className="relative z-10 flex flex-col gap-14 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.45em] text-[#B5892D]/70">
                  Pakhreen Legal Framework
                </p>

                <h3 className="mt-8 max-w-5xl text-5xl font-semibold leading-[0.92] tracking-[-0.05em] md:text-7xl lg:text-8xl">
                  Engineered for the future
                  <span className="block text-[#B5892D]">
                    of digital infrastructure.
                  </span>
                </h3>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-white/45 md:text-base">
                Continued access to Pakhreen
                platforms, services, and systems
                constitutes acceptance of these
                operational terms and future
                infrastructure updates.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}