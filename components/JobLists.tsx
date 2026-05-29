"use client";

import { motion, Variants } from "framer-motion";
import JobCard from "./JobCard";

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

// 🔥 TEMP DATA (later from DB)
const careers = [
  {
    title: "Frontend Developer",
    location: "Auckland, NZ",
    type: "Full-Time",
    slug: "frontend-developer",
  },
  {
    title: "Backend Engineer",
    location: "Remote",
    type: "Contract",
    slug: "backend-engineer",
  },
  {
    title: "UI/UX Designer",
    location: "Auckland, NZ",
    type: "Part-Time",
    slug: "ui-ux-designer",
  },
];

export default function JobLists() {
  return (
    <section className="bg-[#b88a2f] text-[#191814] min-h-screen px-6 md:px-20 py-24">
      
      {/* HEADER */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="max-w-3xl mb-16"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Open Positions
        </h1>

        <p className="text-[#191814]/70">
          Join Pakhrin and work on meaningful, scalable digital
          products with a focus on quality, creativity, and impact.
        </p>
      </motion.div>

      {/* JOB GRID */}
      <div className="grid md:grid-cols-3 gap-8">
        {careers.map((career, i) => (
          <JobCard key={i} job={career} />
        ))}
      </div>
    </section>
  );
}