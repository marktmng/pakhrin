"use client";

import {
    motion,
    useScroll,
    useTransform,
} from "framer-motion";

import {
    Database,
    Globe,
    LockKeyhole,
    Shield,
} from "lucide-react";

import { useRef } from "react";

const policies = [
  {
    number: "01",
    icon: Shield,
    title: "Trust Driven Infrastructure",
    text: "Pakhreen is built around modern infrastructure, secure engineering practices, and responsible digital operations designed to protect platform integrity.",
  },

  {
    number: "02",
    icon: Database,
    title: "Responsible Data Handling",
    text: "Information shared through our platforms, collaborations, or project inquiries is handled with operational responsibility and used only where necessary.",
  },

  {
    number: "03",
    icon: LockKeyhole,
    title: "Security First Systems",
    text: "We continuously improve our systems, cloud architecture, and development workflows to reduce unauthorized access and maintain secure digital experiences.",
  },

  {
    number: "04",
    icon: Globe,
    title: "Transparent Digital Practices",
    text: "Pakhreen does not engage in invasive tracking, manipulative systems, or the selling of personal information to third parties.",
  },
];

export default function PrivacyPolicy() {
  const container = useRef(null);

  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const glowY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -180]
  );

  return (
    <section
      ref={container}
      className="relative overflow-hidden bg-[#191814] text-white"
    >
      {/* MASSIVE GLOW */}
      <motion.div
        style={{ y: glowY }}
        className="absolute left-[-15rem] top-[-10rem] h-[45rem] w-[45rem] rounded-full bg-[#B5892D]/10 blur-[180px]"
      />

      <motion.div
        style={{ y: glowY }}
        className="absolute bottom-[-20rem] right-[-15rem] h-[50rem] w-[50rem] rounded-full bg-[#B5892D]/10 blur-[220px]"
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

      {/* VIGNETTE */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.65))]" />

      <div className="relative z-10 px-6 py-32 md:px-12 lg:px-24">
        <div className="mx-auto max-w-7xl">
          {/* HERO */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <div className="mb-10 flex items-center gap-4">
              <div className="h-[1px] w-16 bg-[#B5892D]" />

              <span className="text-[11px] uppercase tracking-[0.45em] text-[#B5892D]/80">
                Privacy Framework
              </span>
            </div>

            <h1 className="max-w-6xl text-6xl font-semibold leading-[0.88] tracking-[-0.04em] md:text-8xl lg:text-[10rem]">
              Built on
              <span className="block text-[#B5892D]">
                Digital Trust
              </span>
            </h1>

            <p className="mt-12 max-w-2xl text-sm leading-relaxed text-white/50 md:text-base">
              Pakhreen develops modern digital systems with a strong
              focus on security, infrastructure integrity, operational
              transparency, and responsible data practices.
            </p>
          </motion.div>

          {/* MASSIVE TIMELINE */}
          <div className="relative mt-32">
            {/* LINE */}
            <div className="absolute left-[28px] top-0 hidden h-full w-px bg-gradient-to-b from-[#B5892D] via-[#B5892D]/30 to-transparent md:block" />

            <div className="space-y-32">
              {policies.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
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
                      delay: index * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative grid gap-10 md:grid-cols-[120px_1fr]"
                  >
                    {/* LEFT */}
                    <div className="relative flex items-start md:justify-center">
                      <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-[#B5892D]/30 bg-[#B5892D]/10 backdrop-blur-xl">
                        <Icon
                          size={22}
                          className="text-[#B5892D]"
                        />

                        <div className="absolute inset-0 rounded-full bg-[#B5892D]/20 blur-xl" />
                      </div>
                    </div>

                    {/* RIGHT */}
                    <div className="group relative overflow-hidden rounded-[2.5rem] border border-white/[0.06] bg-white/[0.03] p-10 md:p-14 backdrop-blur-2xl">
                      {/* HOVER */}
                      <div className="absolute inset-0 opacity-0 transition duration-700 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(181,137,45,0.18),transparent_45%)]" />

                      {/* NUMBER */}
                      <div className="absolute right-8 top-6 text-6xl font-semibold tracking-[-0.05em] text-white/[0.04] md:text-8xl">
                        {item.number}
                      </div>

                      <div className="relative z-10">
                        <p className="text-[11px] uppercase tracking-[0.35em] text-[#B5892D]/70">
                          Pakhreen Systems
                        </p>

                        <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-5xl">
                          {item.title}
                        </h2>

                        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-white/50 md:text-lg">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* FOOTER */}
          <motion.div
            initial={{
              opacity: 0,
              y: 60,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
            }}
            className="mt-40 border-t border-white/[0.08] pt-12"
          >
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.4em] text-[#B5892D]/70">
                  Pakhreen Privacy Standards
                </p>

                <h3 className="mt-5 text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
                  Secure infrastructure for
                  <span className="text-[#B5892D]">
                    {" "}
                    modern digital experiences.
                  </span>
                </h3>
              </div>

              <p className="max-w-md text-sm leading-relaxed text-white/45">
                This privacy policy may evolve alongside our systems,
                technologies, and operational infrastructure.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}