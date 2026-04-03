"use client";

import SplittingText from "@/components/ui/splitting-text";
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
  FaCamera,
  FaCss3,
  FaDatabase,
  FaFigma,
  FaFilm,
  FaGithub,
  FaJs,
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

// 🔥 READING EFFECT COMPONENT
const ReadingText = ({ children }: { children: string }) => {
  return (
    <motion.p
      initial={{ backgroundSize: "0% 100%" }}
      whileInView={{ backgroundSize: "100% 100%" }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      className="leading-relaxed bg-gradient-to-r from-[#b88a2f] to-[#b88a2f] bg-no-repeat bg-[length:0%_100%] bg-clip-text text-transparent"
    >
      {children}
    </motion.p>
  );
};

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
      { icon: <SiTailwindcss />, name: "Tailwind" },
      { icon: <SiMui />, name: "Material UI" },
      { icon: <FaFigma />, name: "Figma" },
      { icon: <FaPenNib />, name: "Illustration" },
      { icon: <FaPhotoVideo />, name: "Media Design" },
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
      { icon: <FaFilm />, name: "After Effects" },
      { icon: <FaCamera />, name: "Lightroom" },
    ],
  },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 60 },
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
      className="bg-[#191814] text-[#b88a2f] min-h-screen px-6 md:px-20 py-24"
    >
      {/* HEADER */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-24 max-w-5xl"
        style={{ scale, opacity }}
      >
        <h1 className="text-4xl md:text-6xl font-bold overflow-hidden">
          <SplittingText
            text={["Who we are"]}
            type="lines"
            inView
            delay={200}
          />
        </h1>
      </motion.div>

      {/* MAIN */}
      <div className="grid md:grid-cols-2 gap-20 items-start">
        {/* LEFT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          className="space-y-6"
        >
          <h2 className="text-2xl md:text-3xl text-white font-semibold">
            We build systems that perform — not just products that launch.
          </h2>

          {/* 🔥 READING EFFECT TEXT */}
          <div className="space-y-6 text-sm md:text-base">
            <ReadingText>
              At Pakhrin, we don’t just write code — we engineer scalable,
              production-ready systems designed to handle real-world demands.
              From early-stage concepts to fully deployed platforms, we bring
              structure, clarity, and reliability into every stage of development.
            </ReadingText>

            <ReadingText>
              Whether you are facing technical gaps, scaling challenges, or
              unclear architecture, we step in with the right tools, the right
              thinking, and the right execution to move your product forward.
              You bring the vision — we deliver the system behind it.
            </ReadingText>

            <ReadingText>
              We focus on long-term value, not short-term fixes — building
              solutions that are maintainable, adaptable, and ready to grow
              with your business.
            </ReadingText>
          </div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
        >
          <div className="rounded-2xl border border-[#b88a2f]/20 bg-gradient-to-br from-[#b88a2f]/10 to-transparent p-6 space-y-10">
            {techGroups.map((group, i) => (
              <div key={i}>
                <h3 className="text-sm uppercase tracking-wide text-white/50 mb-4">
                  {group.title}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {group.items.map((tech, idx) => (
                    <motion.div
                      key={idx}
                      whileHover={{ scale: 1.08, y: -3 }}
                      className="flex items-center gap-3 text-white/70 hover:text-white transition"
                    >
                      <div className="text-xl">{tech.icon}</div>
                      <span className="text-xs">{tech.name}</span>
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
        className="mt-32 grid md:grid-cols-3 gap-10"
      >
        {[
          {
            title: "Precision",
            desc: "Clean, maintainable code with strong engineering discipline.",
          },
          {
            title: "Scalability",
            desc: "Architectures designed to grow from startup to enterprise.",
          },
          {
            title: "Execution",
            desc: "We close the gap between idea and delivery with structured execution.",
          },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.2 }}
            className="border-l border-[#b88a2f]/30 pl-6"
          >
            <h3 className="text-lg font-semibold text-white mb-2">
              {item.title}
            </h3>
            <p className="text-sm text-white/60 leading-relaxed">
              {item.desc}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
