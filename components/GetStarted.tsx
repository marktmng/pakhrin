"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { useState } from "react";

type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  description: string;
};

type FormErrors = {
  phone?: string;
  email?: string;
};

export default function GetStarted() {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    description: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  // International phone number regex - supports country codes and various formats
  // Matches: +1 234 567 8900, 123-456-7890, (123) 456-7890, +44 20 7946 0958, etc.
  const phoneRegex = /^(\+\d{1,3}[-.\s]?)?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;

  // Email regex
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  // Character validation regexes - prevent invalid characters during typing
  const phoneCharRegex = /^[\+\d\s\(\)\-\.]*$/;
  const emailCharRegex = /^[a-zA-Z0-9._%+-@]*$/;

  const validateField = (name: string, value: string): string | undefined => {
    if (name === "phone" && value) {
      // Remove all whitespace and check if it's empty
      const trimmed = value.replace(/\s/g, '');
      if (trimmed === '') {
        return "Please enter a valid phone number";
      }
      if (!phoneRegex.test(value)) {
        return "Please enter a valid phone number (e.g., +1 234 567 8900)";
      }
    }
    if (name === "email" && value) {
      if (!emailRegex.test(value)) {
        return "Please enter a valid email address";
      }
    }
    return undefined;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    // Prevent invalid characters from being typed
    if (name === "phone") {
      // Only allow valid phone characters
      if (!phoneCharRegex.test(value) && value !== "") {
        return;
      }
      // Limit phone number length to prevent excessive input
      if (value.length > 20) {
        return;
      }
    }

    if (name === "email") {
      // Only allow valid email characters
      if (!emailCharRegex.test(value) && value !== "") {
        return;
      }
      // Limit email length
      if (value.length > 100) {
        return;
      }
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "phone" || name === "email") {
      const error = validateField(name, value);
      if (error) {
        setErrors((prev) => ({
          ...prev,
          [name]: error,
        }));
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields before submission
    const newErrors: FormErrors = {};
    const phoneError = validateField("phone", form.phone);
    const emailError = validateField("email", form.email);

    if (phoneError) newErrors.phone = phoneError;
    if (emailError) newErrors.email = emailError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setLoading(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error();
      }

      setSuccess(true);

      setForm({
        firstName: "",
        lastName: "",
        phone: "",
        email: "",
        description: "",
      });

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSuccess(false);
      }, 5000);
    } catch (error) {
      console.error(error);
      alert("Unable to submit inquiry.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#b88a2f] px-6 py-24 text-[#191814] md:px-10 lg:px-20 lg:py-32">
      {/* ATMOSPHERE */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.05),transparent_35%,rgba(0,0,0,0.06))]" />

      <div className="absolute left-[-12rem] top-[-10rem] h-[34rem] w-[34rem] rounded-full bg-[#f4d27d]/15 blur-[160px]" />

      <div className="absolute bottom-[-12rem] right-[-10rem] h-[32rem] w-[32rem] rounded-full bg-[#7d5a14]/10 blur-[180px]" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.04]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(25,24,20,0.14) 1px, transparent 1px),
              linear-gradient(90deg, rgba(25,24,20,0.14) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />
      </div>

      {/* FLOATING ORBIT */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="pointer-events-none fixed right-[-10rem] top-1/2 z-0 -translate-y-1/2"
      >
        <div className="relative flex h-[24rem] w-[24rem] items-center justify-center rounded-full border border-[#191814]/[0.06] md:h-[34rem] md:w-[34rem] lg:h-[42rem] lg:w-[42rem]">
          <div className="absolute h-[70%] w-[70%] rounded-full border border-[#191814]/[0.05]" />

          <div className="absolute h-[40%] w-[40%] rounded-full border border-[#191814]/[0.04]" />

          <motion.div
            animate={{
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-6 w-6 rounded-full bg-[#191814]/20 blur-[1px] md:h-10 md:w-10"
          />
        </div>
      </motion.div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-20 lg:grid-cols-[1fr_0.8fr] lg:gap-28">
          {/* LEFT */}
          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              ease: "easeOut",
            }}
            className="max-w-4xl"
          >
            {/* LABEL */}
            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#191814]/10 bg-white/10 px-5 py-2 backdrop-blur-xl">
              <Sparkles className="h-4 w-4" />

              <span className="text-[10px] uppercase tracking-[0.35em] text-[#191814]/70 md:text-xs">
                START A PROJECT
              </span>
            </div>

            {/* TITLE */}
            <h1 className="text-5xl font-semibold leading-[0.88] tracking-[-0.05em] md:text-7xl lg:text-[7.5rem]">
              Build
              <br />
              Something
              <br />
              Meaningful.
            </h1>

            {/* DESCRIPTION */}
            <p className="mt-10 max-w-2xl text-base leading-relaxed text-[#191814]/72 md:text-xl">
              We design and engineer modern digital systems focused on clarity,
              scalability, and long-term product quality.
            </p>

            {/* MINIMAL DETAILS */}
            <div className="mt-16 space-y-5 border-l border-[#191814]/10 pl-6">
              {[
                "Scalable modern architecture",
                "Premium user experiences",
                "Thoughtful engineering systems",
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4"
                >
                  <div className="h-2 w-2 rounded-full bg-[#191814]" />

                  <p className="text-sm tracking-wide text-[#191814]/75 md:text-base">
                    {item}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{
              opacity: 0,
              y: 50,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.1,
            }}
            className="relative"
          >
            {/* FORM CONTAINER */}
            <div className="relative overflow-hidden rounded-[2.5rem] border border-[#191814]/10 bg-white/[0.08] p-6 shadow-[0_20px_80px_rgba(0,0,0,0.12)] backdrop-blur-2xl md:p-10">
              {/* LIGHT */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_45%)]" />

              <div className="relative z-10">
                <div className="mb-10">
                  <p className="mb-4 text-xs uppercase tracking-[0.35em] text-[#191814]/45">
                    PROJECT DETAILS
                  </p>

                  <h2 className="text-3xl font-semibold leading-tight md:text-4xl">
                    Tell us what you&apos;re building.
                  </h2>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  {/* INPUTS */}
                  <div className="grid gap-5 md:grid-cols-2">
                    <input
                      type="text"
                      name="firstName"
                      placeholder="First Name"
                      value={form.firstName}
                      onChange={handleChange}
                      required
                      className="h-14 rounded-2xl border border-[#191814]/10 bg-white/[0.06] px-5 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/35 focus:border-[#191814]/20 focus:bg-white/[0.10]"
                    />

                    <input
                      type="text"
                      name="lastName"
                      placeholder="Last Name"
                      value={form.lastName}
                      onChange={handleChange}
                      required
                      className="h-14 rounded-2xl border border-[#191814]/10 bg-white/[0.06] px-5 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/35 focus:border-[#191814]/20 focus:bg-white/[0.10]"
                    />

                    <div className="relative">
                      <input
                        type="text"
                        name="phone"
                        placeholder="Phone Number (e.g., +1 234 567 8900)"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        className={`h-14 w-full rounded-2xl border px-5 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/35 focus:bg-white/[0.10] ${
                          errors.phone
                            ? "border-red-500/50 bg-red-500/5 focus:border-red-500/50"
                            : "border-[#191814]/10 bg-white/[0.06] focus:border-[#191814]/20"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        className={`h-14 w-full rounded-2xl border px-5 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/35 focus:bg-white/[0.10] ${
                          errors.email
                            ? "border-red-500/50 bg-red-500/5 focus:border-red-500/50"
                            : "border-[#191814]/10 bg-white/[0.06] focus:border-[#191814]/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-500">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* TEXTAREA */}
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={7}
                    required
                    placeholder="Tell us about your project, goals, or ideas..."
                    className="w-full rounded-[2rem] border border-[#191814]/10 bg-white/[0.06] px-5 py-5 text-sm leading-relaxed outline-none transition-all duration-300 placeholder:text-[#191814]/35 focus:border-[#191814]/20 focus:bg-white/[0.10]"
                  />

                  {/* BUTTON */}
                  <motion.button
                    whileHover={{
                      scale: 1.02,
                    }}
                    whileTap={{
                      scale: 0.98,
                    }}
                    type="submit"
                    className="group relative inline-flex w-full items-center justify-center gap-4 overflow-hidden rounded-full border border-[#191814]/10 bg-[#191814] px-8 py-5 text-sm uppercase tracking-[0.28em] text-[#b88a2f] transition-all duration-300 hover:bg-[#c08f31] hover:text-[#191814] hover:shadow-[0_0_50px_rgba(184,138,47,0.25)]"
                  >
                    {/* SHINE */}
                    <motion.div
                      initial={{ x: "-120%" }}
                      whileHover={{ x: "120%" }}
                      transition={{
                        duration: 1.1,
                        ease: "easeOut",
                      }}
                      className="absolute inset-y-0 w-[35%] rotate-12 bg-gradient-to-r from-transparent via-white/20 to-transparent blur-xl"
                    />

                    <span className="relative z-10">
                      {loading
                        ? "Submitting..."
                        : "Start Your Project"}
                    </span>

                    <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                  </motion.button>

                  {/* SUCCESS MESSAGE */}
                  {success && (
                    <div className="rounded-2xl border border-green-600/20 bg-green-600/10 p-4 text-sm text-green-800">
                      Inquiry submitted successfully. Our team will contact you soon.
                    </div>
                  )}
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}