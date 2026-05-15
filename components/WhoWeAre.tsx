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
      duration: 0.8,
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

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#191814] text-[#b88a2f] min-h-screen px-6 md:px-20 py-24 overflow-hidden"
    >
      {/* HEADER */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-24 max-w-5xl"
        style={{ scale, opacity }}
      >
        <h1 className="text-5xl md:text-7xl font-bold overflow-hidden tracking-tight leading-tight">
          <SplittingText
            text={["Who We Are"]}
            type="lines"
            inView
            delay={200}
          />
        </h1>
      </motion.div>

      {/* MAIN CONTENT */}
      <div className="grid lg:grid-cols-2 gap-20 items-start">
        {/* LEFT SIDE */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* TITLE */}
          <div className="space-y-5">
            <h2 className="text-3xl md:text-4xl text-white font-semibold leading-tight tracking-tight max-w-2xl">
              We engineer systems that solve problems — not just products that launch.
            </h2>

            <p className="text-[#b88a2f]/80 uppercase tracking-[0.25em] text-xs md:text-sm">
              Software. Design. Evolution.
            </p>
          </div>

          {/* TEXT BLOCKS */}
          <div className="space-y-8 text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
            <TextGenerateEffect
              words="At Pakhreen, we combine engineering precision with design-driven thinking to create digital experiences built for longevity. Our approach focuses on building systems that remain scalable, maintainable, and adaptable as businesses evolve."
            />

            <TextGenerateEffect
              words="From early-stage ideas to production-ready platforms, we bring structure, clarity, and reliability into every phase of development. We design technology that performs under real-world demands — not just controlled environments."
            />

            <TextGenerateEffect
              words="Whether you're facing technical limitations, scaling challenges, inefficient workflows, or unclear architecture, we step in with strategic thinking and modern engineering solutions designed to move your product forward with confidence."
            />

            <TextGenerateEffect
              words="We believe modern digital products should feel as refined as they are functional — balancing performance, usability, and visual identity into a seamless experience." 
            />
          </div>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <div className="rounded-[2rem] border border-[#b88a2f]/15 bg-gradient-to-br from-[#b88a2f]/10 to-transparent p-6 md:p-8 backdrop-blur-md space-y-12 shadow-[0_20px_60px_rgba(0,0,0,0.25)]">
            {techGroups.map((group, i) => (
              <div key={i}>
                <h3 className="text-xs md:text-sm uppercase tracking-[0.2em] text-white/40 mb-5">
                  {group.title}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {group.items.map((tech, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{
                        scale: 1.05,
                        y: -3,
                      }}
                      className="group flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-4 py-3 text-white/70 hover:text-white hover:bg-white/[0.05] transition-all duration-300"
                    >
                      <div className="text-lg text-[#b88a2f] group-hover:scale-110 transition-transform duration-300">
                        {tech.icon}
                      </div>

                      <span className="text-xs md:text-sm tracking-wide">
                        {tech.name}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* VALUES */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="mt-32 grid md:grid-cols-3 gap-10"
      >
        {[
          {
            title: "Precision",
            desc: "Structured engineering with clean, maintainable systems designed for long-term reliability.",
          },
          {
            title: "Scalability",
            desc: "Digital architectures built to evolve from startup foundations to enterprise-level growth.",
          },
          {
            title: "Execution",
            desc: "We transform ideas into deployable systems through strategic planning and focused delivery.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            viewport={{ once: true }}
            className="border-l border-[#b88a2f]/20 pl-6"
          >
            <h3 className="text-xl font-semibold text-white mb-3 tracking-tight">
              {item.title}
            </h3>

            <p className="text-sm md:text-base text-white/60 leading-relaxed max-w-sm">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
