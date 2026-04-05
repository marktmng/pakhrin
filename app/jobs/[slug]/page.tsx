"use client";

import { useParams } from "next/navigation";

const jobData: any = {
  "frontend-developer": {
    title: "Frontend Developer",
    description:
      "We are looking for a frontend developer with strong React and UI skills...",
  },
  "backend-engineer": {
    title: "Backend Engineer",
    description:
      "Build scalable APIs and backend systems using Node.js...",
  },
  "ui-ux-designer": {
    title: "UI/UX Designer",
    description:
      "Design user-centered interfaces and experiences...",
  },
};

export default function JobDetail() {
  const params = useParams();
  const slug = params.slug as string;

  const job = jobData[slug];

  if (!job) {
    return <div className="p-10">Job not found</div>;
  }

  return (
    <section className="bg-[#191814] text-white min-h-screen px-6 md:px-20 py-24">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold mb-6">
          {job.title}
        </h1>

        <p className="text-white/70 leading-relaxed">
          {job.description}
        </p>

        {/* 👉 future: apply form here */}
      </div>
    </section>
  );
}