"use client";

import {
    motion,
    useScroll,
    useSpring,
    useTransform,
    Variants,
} from "framer-motion";
import {
    CheckCircle2,
    Clock,
    Layers,
    Rocket,
    Shield,
    Users,
} from "lucide-react";
import { useRef } from "react";

// 🔥 Animations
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

const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariant: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const sentence = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.03,
    },
  },
};

const word = {
  hidden: { opacity: 0, filter: "blur(8px)", y: 10 },
  show: { opacity: 1, filter: "blur(0px)", y: 0 },
};

export default function WhyPakhrin() {
  const sectionRef = useRef(null);

  // 🌍 GLOBAL SCROLL
  const { scrollYProgress } = useScroll();

  const rawX = useTransform(scrollYProgress, [0, 1], [-200, 200]);
  const rawY = useTransform(scrollYProgress, [0, 1], [100, -300]);

  const x = useSpring(rawX, { stiffness: 50, damping: 20 });
  const y = useSpring(rawY, { stiffness: 50, damping: 20 });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
  const scaleQ = useTransform(scrollYProgress, [0, 1], [1, 1.5]);

  // 📦 Section scroll
  const { scrollYProgress: sectionProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(sectionProgress, [0, 1], [1, 0.9]);
  const opacity = useTransform(sectionProgress, [0, 1], [1, 0.4]);

  const paragraph =
    "Choosing the right development partner defines whether your product simply launches — or actually succeeds. At Pakhrin, we engineer systems that perform under real-world pressure, scale with your business, and remain maintainable long after launch.";

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#b88a2f] text-[#191814] min-h-screen px-6 md:px-20 py-24 overflow-hidden"
    >
      {/* FLOATING ? */}
      <motion.div
        style={{ x, y, rotate, scale: scaleQ }}
        className="fixed top-1/2 left-1/2 z-0 pointer-events-none"
      >
        <span className="text-[100px] md:text-[160px] font-bold opacity-10">
          ?
        </span>
      </motion.div>

      {/* HEADER */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        style={{ scale, opacity }}
        className="relative z-10 max-w-4xl mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          Why Pakhrin
        </h1>

        <motion.p
          variants={sentence}
          initial="hidden"
          animate="show"
          className="text-lg text-[#191814]/75 leading-relaxed flex flex-wrap"
        >
          {paragraph.split(" ").map((w, i) => (
            <motion.span key={i} variants={word} className="mr-1">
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
        className="relative z-10 grid md:grid-cols-2 gap-12 mb-28"
      >
        {[
          {
            icon: Rocket,
            title: "We Build for Reality, Not Just Launch",
            desc: "Systems engineered for real users, real scale, and real business impact.",
          },
          {
            icon: Clock,
            title: "Reliable, On-Time Delivery",
            desc: "Structured sprint execution ensures predictable delivery.",
          },
          {
            icon: Layers,
            title: "Full SDLC Approach",
            desc: "From planning to deployment, every phase is structured and controlled.",
          },
          {
            icon: Shield,
            title: "Engineering Quality First",
            desc: "Clean, maintainable, and optimized systems from day one.",
          },
        ].map((feature, i) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -8, scale: 1.02 }}
              className="bg-white/10 backdrop-blur-md p-8 rounded-2xl transition hover:bg-white/20 hover:shadow-xl"
            >
              <Icon className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-semibold mb-3">
                {feature.title}
              </h3>
              <p className="text-sm text-[#191814]/70">
                {feature.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* CREATIVE SECTION */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        className="relative z-10 mb-28 max-w-6xl"
      >
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Creativity Meets Engineering
        </h2>

        <p className="text-[#191814]/80 mb-10 max-w-3xl leading-relaxed">
          Most software fails not because of bad code — but because of poor thinking.
          At Pakhrin, we combine design thinking with engineering precision to build
          products that are not only functional, but intuitive, engaging, and memorable.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "User-Centered Thinking",
              desc: "We design around real user behavior to create intuitive experiences.",
            },
            {
              title: "Design + Development Together",
              desc: "No disconnect — design and engineering move as one system.",
            },
            {
              title: "From Idea to Experience",
              desc: "We transform raw ideas into refined, production-ready products.",
            },
          ].map((item, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -6, scale: 1.02 }}
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl transition hover:bg-white/20"
            >
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-[#191814]/70">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AGILE & SCRUM */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        className="relative z-10 mb-28 max-w-5xl"
      >
        <h2 className="text-3xl font-bold mb-6">
          Agile & Scrum — How We Deliver
        </h2>

        <p className="mb-4 text-[#191814]/80">
          We use Agile to adapt quickly, gather feedback early, and continuously improve.
          Instead of building everything at once, we deliver value step by step.
        </p>

        <p className="mb-6 text-[#191814]/80">
          Scrum structures our work into short sprints — each delivering working features,
          ensuring transparency, speed, and consistent progress.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              title: "Sprint Planning",
              desc: "Define clear goals and priorities.",
            },
            {
              title: "Daily Standups",
              desc: "Stay aligned and remove blockers fast.",
            },
            {
              title: "Sprint Review",
              desc: "Deliver, test, and improve continuously.",
            },
          ].map((step, i) => (
            <motion.div
              key={i}
              variants={cardVariant}
              whileHover={{ y: -6, scale: 1.02 }} // ✅ FIXED
              className="bg-white/10 backdrop-blur-md p-6 rounded-xl transition hover:bg-white/20 hover:shadow-lg"
            >
              <h4 className="font-semibold mb-2">{step.title}</h4>
              <p className="text-sm text-[#191814]/70">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* FINAL TRUST */}
      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        className="relative z-10 grid md:grid-cols-3 gap-10"
      >
        {[
          {
            icon: Users,
            title: "Business-Aligned",
            desc: "We build solutions aligned with your goals.",
          },
          {
            icon: CheckCircle2,
            title: "Transparent Process",
            desc: "Full visibility into progress and decisions.",
          },
          {
            icon: Rocket,
            title: "Built to Scale",
            desc: "Ready for growth from day one.",
          },
        ].map((feature, i) => {
          const Icon = feature.icon;

          return (
            <motion.div
              key={i}
              variants={cardVariant}
              className="border-l border-[#191814]/30 pl-6"
            >
              <Icon className="w-6 h-6 mb-3" />
              <h3 className="text-lg font-semibold mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-[#191814]/70">
                {feature.desc}
              </p>
            </motion.div>
          );
        })}
      </motion.div>
    </section>
  );
}