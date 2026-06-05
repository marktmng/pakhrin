"use client";

import { motion } from "framer-motion";
import Link from "next/link";

type Job = {
  id: string;
  title: string;
  location: string;
  type: string;
};

export default function JobCard({
  job,
}: {
  job: Job;
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="
        bg-white/10
        backdrop-blur-md
        p-6
        rounded-2xl
        transition
        hover:bg-white/20
      "
    >
      <Link
        href={`/careers/${job.id}`}
      >
        <h2 className="text-xl font-semibold mb-2">
          {job.title}
        </h2>

        <p className="text-sm text-[#191814]/70 mb-2">
          {job.location}
        </p>

        <span className="text-xs text-[#191814]/60">
          {job.type}
        </span>
      </Link>
    </motion.div>
  );
}