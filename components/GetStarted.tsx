"use client";

import { motion, Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";

/* =========================
   Types
========================= */

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  description: string;
};

/* =========================
   Animations
========================= */

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const stagger: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export default function GetStarted() {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    console.log(form);
  };

  const fields: {
    label: string;
    name: keyof FormData;
    type?: string;
  }[] = [
    {
      label: "First Name",
      name: "firstName",
    },
    {
      label: "Last Name",
      name: "lastName",
    },
    {
      label: "Phone Number",
      name: "phone",
    },
    {
      label: "Email Address",
      name: "email",
      type: "email",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#070707] text-white min-h-screen px-6 md:px-20 py-28">

      {/* =========================
          Background Glow
      ========================= */}

      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#B88A2F]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#B88A2F]/10 blur-[140px] rounded-full pointer-events-none" />

      {/* =========================
          Heading
      ========================= */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="max-w-4xl mb-20 relative z-10"
      >

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.1,
            duration: 0.7,
          }}
          className="
            text-[#D4A63F]
            uppercase
            tracking-[0.3em]
            text-xs
            mb-5
          "
        >
          Let&apos;s Build Something Great
        </motion.p>

        <h1
          className="
            text-5xl
            md:text-7xl
            xl:text-[92px]
            font-semibold
            leading-[0.95]
            tracking-[-0.04em]
          "
        >
          Start your
          <span className="block text-[#D4A63F]">
            next project.
          </span>
        </h1>

        <p
          className="
            mt-8
            text-white/60
            max-w-2xl
            text-sm
            md:text-lg
            leading-relaxed
          "
        >
          Tell us about your vision, goals, and
          requirements. We design and build modern
          digital experiences crafted for scale,
          performance, and long-term growth.
        </p>

      </motion.div>

      {/* =========================
          Form Wrapper
      ========================= */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="
          relative z-10
          max-w-6xl
          mx-auto
          rounded-[32px]
          border border-white/10
          bg-white/[0.03]
          backdrop-blur-2xl
          overflow-hidden
          shadow-[0_20px_80px_rgba(0,0,0,0.45)]
        "
      >

        {/* Gold Gradient Border */}
        <div
          className="
            absolute inset-0
            rounded-[32px]
            p-[1px]
            bg-gradient-to-br
            from-[#D4A63F]/40
            via-transparent
            to-[#D4A63F]/10
            pointer-events-none
          "
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">

          {/* =========================
              Left Content
          ========================= */}

          <div
            className="
              border-b lg:border-b-0 lg:border-r
              border-white/10
              p-10 md:p-14
              flex flex-col justify-between
            "
          >

            <div>

              <p
                className="
                  text-[#D4A63F]
                  uppercase
                  tracking-[0.25em]
                  text-xs
                  mb-6
                "
              >
                Why Work With Us
              </p>

              <h2
                className="
                  text-3xl md:text-5xl
                  font-semibold
                  leading-tight
                  tracking-[-0.03em]
                "
              >
                We create
                premium digital
                experiences.
              </h2>

              <p
                className="
                  mt-6
                  text-white/60
                  leading-relaxed
                  text-sm md:text-base
                "
              >
                From design systems and scalable
                platforms to high-converting user
                experiences — we help ambitious
                brands stand out digitally.
              </p>

            </div>

            {/* Stats */}
            <div className="mt-14 space-y-6">

              {[
                "Modern scalable architecture",
                "Luxury-focused UI/UX systems",
                "Fast communication & delivery",
              ].map((item) => (
                <div
                  key={item}
                  className="
                    flex items-center gap-4
                    text-white/80
                  "
                >
                  <div className="w-2 h-2 rounded-full bg-[#D4A63F]" />

                  <span>{item}</span>
                </div>
              ))}

            </div>

          </div>

          {/* =========================
              Form
          ========================= */}

          <motion.form
            onSubmit={handleSubmit}
            variants={stagger}
            initial="hidden"
            animate="show"
            className="p-10 md:p-14 space-y-8"
          >

            {/* Input Fields */}
            {fields.map((field) => (
              <motion.div
                key={field.name}
                variants={fadeUp}
                className="space-y-3"
              >

                <label
                  className="
                    text-sm
                    text-white/70
                    tracking-wide
                  "
                >
                  {field.label}
                </label>

                <div
                  className="
                    relative
                    group
                  "
                >

                  <input
                    type={field.type || "text"}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    placeholder={`Enter your ${field.label.toLowerCase()}`}
                    className="
                      w-full
                      bg-white/[0.03]
                      border border-white/10
                      text-white
                      px-5
                      py-4
                      rounded-2xl
                      outline-none
                      transition-all duration-300
                      placeholder:text-white/30
                      focus:border-[#D4A63F]
                      focus:bg-white/[0.05]
                      focus:shadow-[0_0_30px_rgba(212,166,63,0.12)]
                    "
                  />

                  {/* Animated Border Glow */}
                  <div
                    className="
                      absolute inset-0 rounded-2xl
                      opacity-0 group-focus-within:opacity-100
                      transition-opacity duration-300
                      pointer-events-none
                      bg-[linear-gradient(90deg,transparent,rgba(212,166,63,0.12),transparent)]
                    "
                  />

                </div>

              </motion.div>
            ))}

            {/* Textarea */}
            <motion.div
              variants={fadeUp}
              className="space-y-3"
            >

              <label
                className="
                  text-sm
                  text-white/70
                  tracking-wide
                "
              >
                Project Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={7}
                placeholder="Tell us about your project, vision, timeline, and any specific requirements..."
                className="
                  w-full
                  bg-white/[0.03]
                  border border-white/10
                  text-white
                  px-5
                  py-4
                  rounded-2xl
                  outline-none
                  resize-none
                  transition-all duration-300
                  placeholder:text-white/30
                  focus:border-[#D4A63F]
                  focus:bg-white/[0.05]
                  focus:shadow-[0_0_30px_rgba(212,166,63,0.12)]
                "
              />

            </motion.div>

            {/* Button */}
            <motion.div
              variants={fadeUp}
              className="pt-4"
            >

              <motion.button
                whileHover={{
                  scale: 1.03,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                type="submit"
                className="
                  group
                  relative
                  overflow-hidden
                  inline-flex
                  items-center
                  gap-3
                  bg-[#D4A63F]
                  text-black
                  px-8
                  py-4
                  rounded-full
                  font-medium
                  tracking-wide
                  transition-all duration-300
                  hover:shadow-[0_10px_40px_rgba(212,166,63,0.35)]
                "
              >

                <span className="relative z-10">
                  Send Message
                </span>

                <motion.div
                  whileHover={{
                    x: 4,
                    y: -4,
                  }}
                  className="relative z-10"
                >
                  <ArrowUpRight size={18} />
                </motion.div>

                {/* Shine */}
                <div
                  className="
                    absolute inset-0
                    translate-x-[-120%]
                    group-hover:translate-x-[120%]
                    transition-transform duration-1000
                    bg-gradient-to-r
                    from-transparent
                    via-white/30
                    to-transparent
                    skew-x-[-20deg]
                  "
                />

              </motion.button>

            </motion.div>

          </motion.form>

        </div>

      </motion.div>

    </section>
  );
}