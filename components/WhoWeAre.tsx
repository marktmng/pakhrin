"use client";

import SplittingText from "@/components/ui/splitting-text";
import TextGenerateEffect from "@/components/ui/text-generate-effect";

import {
  motion,
  useScroll,
  useTransform,
  Variants,
} from "framer-motion";

import { useRef } from "react";

// ICONS
import {
  FaAws,
  FaBootstrap,
  FaCss3,
  FaDatabase,
  FaFigma,
  FaGithub,
  FaJs,
  FaLayerGroup,
  FaNodeJs,
  FaPenNib,
  FaPhotoVideo,
  FaPython,
  FaReact,
} from "react-icons/fa";

import {
  SiCircleci,
  SiCloudflare,
  SiDotnet,
  SiKotlin,
  SiMui,
  SiNextdotjs,
  SiPrisma,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";

import { AiOutlineDatabase } from "react-icons/ai";
import { TbBrandReactNative } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";

// TECH GROUPS
const techGroups = [
  {
    title: "Interface Layer",
    items: [
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <FaReact />, name: "React" },
      { icon: <TbBrandReactNative />, name: "React Native" },
      { icon: <FaJs />, name: "JavaScript" },
      { icon: <FaCss3 />, name: "CSS" },
      { icon: <FaBootstrap />, name: "Bootstrap" },
      { icon: <SiTailwindcss />, name: "Tailwind CSS" },
      { icon: <SiMui />, name: "Material UI" },
      { icon: <FaLayerGroup />, name: "shadcn/ui" },
      { icon: <FaFigma />, name: "Figma" },
      { icon: <FaLayerGroup />, name: "Shopify" },
    ],
  },

  {
    title: "Application Layer",
    items: [
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiDotnet />, name: ".NET" },
      { icon: <FaPython />, name: "Python" },
      { icon: <SiKotlin />, name: "Kotlin" },
      { icon: <SiPrisma />, name: "Prisma ORM" },
      { icon: <FaDatabase />, name: "SQL Server" },
      { icon: <AiOutlineDatabase />, name: "Azure Data Studio" },
    ],
  },

  {
    title: "Infrastructure",
    items: [
      { icon: <FaAws />, name: "AWS" },
      { icon: <VscAzure />, name: "Azure" },
      { icon: <SiVercel />, name: "Vercel" },
      { icon: <SiCloudflare />, name: "Cloudflare" },
      { icon: <SiCircleci />, name: "CI/CD" },
      { icon: <FaGithub />, name: "GitHub" },
    ],
  },

  {
    title: "Creative Systems",
    items: [
      { icon: <FaPenNib />, name: "Illustration" },
      { icon: <FaPhotoVideo />, name: "Media Design" },
      { icon: <FaFigma />, name: "Product Design" },
      { icon: <FaLayerGroup />, name: "Design Systems" },
    ],
  },
];

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhoWeAre() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);

  const yGlow = useTransform(scrollYProgress, [0, 1], [0, -100]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#191814] text-[#b88a2f]"
    >
      {/* BACKGROUND LIGHTING */}
      <motion.div
        style={{ y: yGlow }}
        className="absolute top-[-10rem] left-[-10rem] h-[28rem] w-[28rem] rounded-full bg-[#b88a2f]/10 blur-[140px]"
      />

      <motion.div
        style={{ y: yGlow }}
        className="absolute bottom-[-12rem] right-[-8rem] h-[30rem] w-[30rem] rounded-full bg-[#b88a2f]/10 blur-[160px]"
      />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(184,138,47,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(184,138,47,0.2) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="relative z-10 px-6 md:px-14 lg:px-24 py-28 md:py-36">
        {/* HERO */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          style={{ scale }}
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#b88a2f]/20 bg-[#b88a2f]/5 px-5 py-2 backdrop-blur-xl">
                <div className="h-2 w-2 rounded-full bg-[#b88a2f] animate-pulse" />

                <span className="text-[10px] md:text-xs uppercase tracking-[0.35em] text-[#b88a2f]/80">
                  Digital Engineering Studio
                </span>
              </div>

              <h1 className="overflow-hidden text-5xl leading-[0.95] tracking-tight text-white md:text-7xl lg:text-[7rem] font-semibold">
                <SplittingText
                  text={["Who We Are"]}
                  type="lines"
                  inView
                  delay={150}
                />
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="max-w-md"
            >
              <p className="text-sm md:text-base leading-relaxed text-white/55">
                We create modern systems engineered for scalability,
                usability, and long-term evolution — combining software,
                infrastructure, and visual identity into one cohesive experience.
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* MAIN */}
        <div className="mx-auto mt-24 grid max-w-7xl gap-16 lg:grid-cols-[1.05fr_0.95fr]">
          {/* LEFT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-4 top-0 h-full w-[1px] bg-gradient-to-b from-transparent via-[#b88a2f]/30 to-transparent" />

            <div className="space-y-10">
              <div className="space-y-6">
                <motion.h2
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1 }}
                  className="max-w-3xl text-3xl font-semibold leading-tight tracking-tight text-white md:text-5xl"
                >
                  We engineer systems that solve problems — not just products
                  that launch.
                </motion.h2>

                <div className="flex flex-wrap gap-3">
                  {[
                    "Software",
                    "Design",
                    "Infrastructure",
                    "Strategy",
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      whileHover={{
                        y: -3,
                        scale: 1.04,
                      }}
                      className="rounded-full border border-[#b88a2f]/20 bg-[#b88a2f]/5 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[#b88a2f]/80 backdrop-blur-xl"
                    >
                      {item}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* TEXT */}
              <div className="space-y-8 max-w-2xl">
                <div className="rounded-[2rem] border border-white/5 bg-white/[0.02] p-7 backdrop-blur-xl">
                  <TextGenerateEffect
                    words="At Pakhreen, we combine engineering precision with design-driven thinking to create digital experiences built for longevity. Our approach focuses on building systems that remain scalable, maintainable, and adaptable as businesses evolve."
                  />
                </div>

                <div className="rounded-[2rem] border border-white/5 bg-white/[0.02] p-7 backdrop-blur-xl">
                  <TextGenerateEffect
                    words="From early-stage ideas to production-ready platforms, we bring structure, clarity, and reliability into every phase of development. We design technology that performs under real-world demands — not just controlled environments."
                  />
                </div>

                <div className="rounded-[2rem] border border-white/5 bg-white/[0.02] p-7 backdrop-blur-xl">
                  <TextGenerateEffect
                    words="Whether you're facing technical limitations, scaling challenges, inefficient workflows, or unclear architecture, we step in with strategic thinking and modern engineering solutions designed to move your product forward with confidence."
                  />
                </div>

                <div className="rounded-[2rem] border border-white/5 bg-white/[0.02] p-7 backdrop-blur-xl">
                  <TextGenerateEffect
                    words="We believe modern digital products should feel as refined as they are functional — balancing performance, usability, and visual identity into a seamless experience."
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative"
          >
            {/* OUTER CARD */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#b88a2f]/15 bg-gradient-to-br from-[#201d18] via-[#1a1916] to-[#12110f] p-6 md:p-8 backdrop-blur-2xl shadow-[0_30px_120px_rgba(0,0,0,0.45)]">
              {/* INNER GLOW */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(184,138,47,0.16),transparent_55%)]" />

              {/* FLOATING BORDER */}
              <motion.div
                animate={{
                  opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                }}
                className="absolute inset-0 rounded-[2.5rem] border border-[#b88a2f]/10"
              />

              <div className="relative z-10 space-y-10">
                {techGroups.map((group, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className="mb-5 flex items-center justify-between">
                      <h3 className="text-xs uppercase tracking-[0.3em] text-white/40">
                        {group.title}
                      </h3>

                      <div className="h-[1px] flex-1 ml-4 bg-gradient-to-r from-[#b88a2f]/20 to-transparent" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      {group.items.map((tech, idx) => (
                        <motion.div
                          key={idx}
                          whileHover={{
                            y: -6,
                            scale: 1.03,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                          }}
                          className="group relative overflow-hidden rounded-2xl border border-white/5 bg-white/[0.03] p-4 transition-all duration-500 hover:border-[#b88a2f]/30 hover:bg-[#b88a2f]/[0.06]"
                        >
                          {/* HOVER GLOW */}
                          <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_left,rgba(184,138,47,0.18),transparent_60%)]" />

                          <div className="relative z-10 flex items-center gap-3">
                            <motion.div
                              whileHover={{ rotate: 6 }}
                              className="text-xl text-[#b88a2f]"
                            >
                              {tech.icon}
                            </motion.div>

                            <span className="text-sm tracking-wide text-white/75 group-hover:text-white transition-colors duration-300">
                              {tech.name}
                            </span>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* VALUES */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto mt-32 grid max-w-7xl gap-8 md:grid-cols-3"
        >
          {[
            {
              title: "Precision",
              desc: "Structured engineering with clean, maintainable systems designed for long-term reliability.",
              number: "01",
            },
            {
              title: "Scalability",
              desc: "Digital architectures built to evolve from startup foundations to enterprise-level growth.",
              number: "02",
            },
            {
              title: "Execution",
              desc: "We transform ideas into deployable systems through strategic planning and focused delivery.",
              number: "03",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{
                y: -8,
              }}
              transition={{
                delay: i * 0.15,
                duration: 0.8,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-white/[0.03] p-8 backdrop-blur-xl"
            >
              {/* CARD GLOW */}
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,rgba(184,138,47,0.14),transparent_65%)]" />

              <div className="relative z-10">
                <span className="mb-6 block text-xs tracking-[0.35em] text-[#b88a2f]/50">
                  {item.number}
                </span>

                <h3 className="mb-4 text-2xl font-semibold tracking-tight text-white">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-white/60 md:text-base">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}