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
    <section className="relative overflow-hidden bg-[#B68A2D] text-[#0E120E] min-h-screen px-6 md:px-20 py-28">

      {/* =========================
          DARK CINEMATIC GRADIENTS
      ========================= */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,18,14,0.28),transparent_35%)] pointer-events-none" />

      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#0E120E]/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-[#0E120E]/20 blur-[160px] rounded-full pointer-events-none" />

      {/* =========================
          GRID TEXTURE
      ========================= */}

      <div
        className="
          absolute inset-0 opacity-[0.04]
          bg-[linear-gradient(to_right,#0E120E_1px,transparent_1px),linear-gradient(to_bottom,#0E120E_1px,transparent_1px)]
          bg-[size:80px_80px]
          pointer-events-none
        "
      />

      {/* =========================
          HEADING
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
            text-[#0E120E]/70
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
          <span className="block text-[#EFDAAD]">
            next project.
          </span>
        </h1>

        <p
          className="
            mt-8
            text-[#0E120E]/75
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
          FORM WRAPPER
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
          border border-[#0E120E]/10
          bg-white/10
          backdrop-blur-2xl
          overflow-hidden
          shadow-[0_20px_80px_rgba(14,18,14,0.18)]
        "
      >

        {/* GLOW BORDER */}
        <div
          className="
            absolute inset-0
            rounded-[32px]
            p-[1px]
            bg-gradient-to-br
            from-[#EFDAAD]/20
            via-transparent
            to-[#0E120E]/20
            pointer-events-none
          "
        />

        <div className="grid lg:grid-cols-[0.9fr_1.1fr]">

          {/* =========================
              LEFT SIDE
          ========================= */}

          <div
            className="
              border-b lg:border-b-0 lg:border-r
              border-[#0E120E]/10
              p-10 md:p-14
              flex flex-col justify-between
            "
          >

            <div>

              <p
                className="
                  text-[#0E120E]/60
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
                  text-[#0E120E]/70
                  leading-relaxed
                  text-sm
                  md:text-base
                  max-w-md
                "
              >
                Combining software engineering,
                modern UI/UX, cloud infrastructure,
                and scalable systems to build
                refined digital products.
              </p>
            </div>

            {/* FEATURES */}
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="mt-14 space-y-4"
            >
              {[
                "Custom Software Development",
                "Modern UI/UX Design",
                "Cloud & DevOps Solutions",
                "Scalable Digital Infrastructure",
              ].map((item, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 rounded-full bg-[#0E120E]" />

                  <p className="text-sm md:text-base text-[#0E120E]/80">
                    {item}
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* =========================
              FORM
          ========================= */}

          <form
            onSubmit={handleSubmit}
            className="p-10 md:p-14"
          >

            <div className="grid md:grid-cols-2 gap-6">

              {fields.map((field, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  initial="hidden"
                  animate="show"
                >
                  <label
                    htmlFor={field.name}
                    className="
                      block
                      text-sm
                      mb-3
                      text-[#0E120E]/70
                    "
                  >
                    {field.label}
                  </label>

                  <input
                    id={field.name}
                    type={field.type || "text"}
                    name={field.name}
                    value={form[field.name]}
                    onChange={handleChange}
                    className="
                      w-full
                      bg-[#EFDAAD]/30
                      border border-[#0E120E]/10
                      rounded-2xl
                      px-5
                      py-4
                      outline-none
                      transition-all
                      duration-300
                      placeholder:text-[#0E120E]/30
                      focus:border-[#0E120E]/30
                      focus:bg-[#EFDAAD]/45
                    "
                  />
                </motion.div>
              ))}
            </div>

            {/* TEXTAREA */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              className="mt-6"
            >
              <label
                htmlFor="description"
                className="
                  block
                  text-sm
                  mb-3
                  text-[#0E120E]/70
                "
              >
                Project Details
              </label>

              <textarea
                id="description"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={6}
                placeholder="Tell us about your project..."
                className="
                  w-full
                  resize-none
                  bg-[#EFDAAD]/30
                  border border-[#0E120E]/10
                  rounded-2xl
                  px-5
                  py-4
                  outline-none
                  transition-all
                  duration-300
                  placeholder:text-[#0E120E]/30
                  focus:border-[#0E120E]/30
                  focus:bg-[#EFDAAD]/45
                "
              />
            </motion.div>

            {/* BUTTON */}
            <motion.button
              variants={fadeUp}
              initial="hidden"
              animate="show"
              whileHover={{
                scale: 1.02,
              }}
              whileTap={{
                scale: 0.98,
              }}
              type="submit"
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-3
                rounded-2xl
                bg-[#0E120E]
                text-[#EFDAAD]
                px-7
                py-4
                font-medium
                transition-all
                duration-300
                hover:bg-[#141914]
              "
            >
              Send Inquiry

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </motion.button>

          </form>
        </div>
      </motion.div>
    </section>
  );
}