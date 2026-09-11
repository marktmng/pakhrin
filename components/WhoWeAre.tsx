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
  FaRobot,
  FaBrain,
  FaCogs,
  FaMicrochip,
  FaDocker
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
  SiOpenai
} from "react-icons/si";

import { AiOutlineDatabase } from "react-icons/ai";
import { TbBrandReactNative } from "react-icons/tb";
import { VscAzure } from "react-icons/vsc";

// TECH GROUPS
const techGroups = [
  {
    title: "Frontend Development",
    items: [
      { icon: <SiNextdotjs />, name: "Next.js" },
      { icon: <FaReact />, name: "React" },
      { icon: <TbBrandReactNative />, name: "React Native" },
      { icon: <FaJs />, name: "JavaScript" },
      { icon: <SiTailwindcss />, name: "Tailwind CSS" },
      { icon: <SiMui />, name: "Material UI" },
      { icon: <FaLayerGroup />, name: "shadcn/ui" },
      { icon: <FaBootstrap />, name: "Bootstrap" },
      { icon: <FaCss3 />, name: "CSS" },
    ],
  },

  {
    title: "Backend & Databases",
    items: [
      { icon: <FaNodeJs />, name: "Node.js" },
      { icon: <SiDotnet />, name: ".NET Core" },
      { icon: <FaPython />, name: "Python" },
      { icon: <SiKotlin />, name: "Kotlin" },
      { icon: <FaDatabase />, name: "SQL Server" },
      { icon: <SiPrisma />, name: "Prisma ORM" },
      { icon: <AiOutlineDatabase />, name: "Azure Data" },
    ],
  },

  {
    title: "Cloud & DevOps",
    items: [
      { icon: <FaAws />, name: "AWS" },
      { icon: <VscAzure />, name: "Azure" },
      { icon: <FaDocker />, name: "Docker" },
      { icon: <SiCloudflare />, name: "Cloudflare" },
      { icon: <SiVercel />, name: "Vercel" },
      { icon: <SiCircleci />, name: "CI/CD" },
      { icon: <FaGithub />, name: "GitHub Actions" },
    ],
  },

  {
    title: "AI & Automation",
    items: [
      { icon: <SiOpenai />, name: "OpenAI API" },
      { icon: <FaRobot />, name: "AI Agents" },
      { icon: <FaCogs />, name: "Make.com & n8n" },
      { icon: <FaBrain />, name: "Claude & ChatGPT" },
      { icon: <FaGithub />, name: "Copilot & Codex" },
      { icon: <FaMicrochip />, name: "DeepSeek & Antigravity" },
    ],
  },

  {
    title: "Design & Creative",
    items: [
      { icon: <FaFigma />, name: "Figma" },
      { icon: <FaPenNib />, name: "Illustration" },
      { icon: <FaPhotoVideo />, name: "Media Design" },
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

        {/* MAIN BENTO GRID */}
        <div className="mx-auto mt-24 flex max-w-7xl flex-col gap-8">
          
          {/* TEXT CONTENT - WIDE HERO CARD */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-[2.5rem] border border-[#b88a2f]/15 bg-gradient-to-br from-[#1e1c18] via-[#151412] to-[#0e0d0c] p-10 md:p-16 backdrop-blur-3xl shadow-[0_30px_100px_rgba(0,0,0,0.4)]"
          >
            {/* CARD GLOW */}
            <div className="absolute top-0 right-0 w-[40rem] h-[40rem] -translate-y-1/2 translate-x-1/3 rounded-full bg-[#b88a2f]/5 blur-[120px] pointer-events-none" />

            <div className="relative z-10 flex flex-col lg:flex-row gap-16">
              {/* LEFT: HEADING */}
              <div className="lg:w-1/3 space-y-8">
                <h2 className="text-3xl md:text-5xl font-semibold leading-tight tracking-tight text-white">
                  Engineered for <br />
                  <span className="text-[#b88a2f] italic">Longevity</span>
                </h2>
                
                <div className="h-[1px] w-12 bg-[#b88a2f]/50" />

                <div className="flex flex-wrap gap-2">
                  {["Software", "Design", "Infrastructure", "Strategy"].map((item, i) => (
                    <span
                      key={i}
                      className="rounded-full border border-[#b88a2f]/20 bg-[#b88a2f]/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#b88a2f]/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* RIGHT: PARAGRAPHS */}
              <div className="lg:w-2/3 space-y-8 text-white/70 text-[17px] font-light leading-relaxed">
                <TextGenerateEffect
                  filter={false}
                  className="font-light"
                  words="At Pakhreen, we combine engineering precision with design-driven thinking to create digital experiences built for longevity. Our approach focuses on building systems that remain scalable, maintainable, and adaptable as businesses evolve."
                />
                <TextGenerateEffect
                  filter={false}
                  className="font-light"
                  words="From early-stage ideas to production-ready platforms, we bring structure, clarity, and reliability into every phase of development. We design technology that performs under real-world demands — not just controlled environments."
                />
                <TextGenerateEffect
                  filter={false}
                  className="font-light"
                  words="Whether you're facing technical limitations, scaling challenges, inefficient workflows, or unclear architecture, we step in with strategic thinking and modern engineering solutions designed to move your product forward with confidence."
                />
                <TextGenerateEffect
                  filter={false}
                  className="font-light"
                  words="We believe modern digital products should feel as refined as they are functional — balancing performance, usability, and visual identity into a seamless experience."
                />
              </div>
            </div>
          </motion.div>

          {/* TECH STACK BENTO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {techGroups.map((group, i) => {
              // Make AI & Automation span 2 columns on larger screens for emphasis
              const isWide = group.title === "AI & Automation";

              return (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`group relative overflow-hidden rounded-[2rem] border border-white/5 bg-[#151412] p-8 md:p-10 transition-colors duration-500 hover:border-[#b88a2f]/20 hover:bg-[#1a1815] ${
                    isWide ? "md:col-span-2" : "col-span-1"
                  }`}
                >
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 bg-[radial-gradient(circle_at_top_right,rgba(184,138,47,0.08),transparent_60%)] pointer-events-none" />
                  
                  <div className="relative z-10">
                    <h3 className="mb-8 flex items-center gap-4 text-xs uppercase tracking-[0.25em] text-white/50 group-hover:text-[#b88a2f]/80 transition-colors duration-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#b88a2f]/40 group-hover:bg-[#b88a2f] transition-colors duration-500" />
                      {group.title}
                    </h3>

                    <div className="flex flex-wrap gap-3">
                      {group.items.map((tech, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2.5 rounded-full border border-white/5 bg-white/[0.02] px-4 py-2.5 text-sm text-white/60 transition-all duration-300 hover:border-[#b88a2f]/40 hover:bg-[#b88a2f]/10 hover:text-white cursor-default"
                        >
                          <span className="text-[#b88a2f]/80 text-lg">{tech.icon}</span>
                          <span className="tracking-wide">{tech.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* VALUES SECTION - REFINED */}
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
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -8 }}
              transition={{ delay: i * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-transparent p-10 transition-all duration-500 hover:border-[#b88a2f]/20 hover:bg-white/[0.02]"
            >
              <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_bottom_left,rgba(184,138,47,0.08),transparent_70%)] pointer-events-none" />

              <div className="relative z-10 flex flex-col h-full">
                <span className="mb-8 block text-xs tracking-[0.4em] text-[#b88a2f]/40 group-hover:text-[#b88a2f]/80 transition-colors duration-500">
                  {item.number}
                </span>

                <h3 className="mb-4 text-2xl font-medium tracking-tight text-white/90 group-hover:text-white transition-colors duration-500">
                  {item.title}
                </h3>

                <p className="text-sm leading-relaxed text-white/50 group-hover:text-white/70 transition-colors duration-500">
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