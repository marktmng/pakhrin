"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Globe, Shield, Sparkles, Zap } from "lucide-react";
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

  const phoneRegex = /^(\+\d{1,3}[-.\s]?)?\(?\d{1,4}\)?[-.\s]?\d{1,4}[-.\s]?\d{1,9}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneCharRegex = /^[\+\d\s\(\)\-\.]*$/;
  const emailCharRegex = /^[a-zA-Z0-9._%+-@]*$/;

  const validateField = (name: string, value: string): string | undefined => {
    if (name === "phone" && value) {
      const trimmed = value.replace(/\s/g, '');
      if (trimmed === '') {
        return "Please enter a valid phone number";
      }
      if (!phoneRegex.test(value)) {
        return "Please enter a valid phone number";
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

    if (name === "phone") {
      if (!phoneCharRegex.test(value) && value !== "") return;
      if (value.length > 20) return;
    }

    if (name === "email") {
      if (!emailCharRegex.test(value) && value !== "") return;
      if (value.length > 100) return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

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

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#b88a2f] px-4 py-20 text-[#191814] md:px-8 lg:px-16 lg:py-28">
      {/* AMBIENT BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.08),transparent_60%)]" />
      
      <div className="absolute left-[-20%] top-[-20%] h-[60%] w-[60%] rounded-full bg-[#f4d27d]/10 blur-[120px] md:blur-[160px]" />
      
      <div className="absolute bottom-[-20%] right-[-20%] h-[50%] w-[50%] rounded-full bg-[#7d5a14]/8 blur-[120px] md:blur-[160px]" />

      {/* SUBTLE GRID */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(25,24,20,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(25,24,20,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          {/* LEFT - Content */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="flex flex-col justify-center"
          >
            {/* BADGE */}
            <motion.div
              variants={fadeInUp}
              className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#191814]/8 bg-white/10 px-5 py-2 backdrop-blur-sm md:mb-10"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#191814]/60" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#191814]/50 md:text-xs">
                Start Your Digital Journey
              </span>
            </motion.div>

            {/* HEADLINE - Made bigger */}
            <motion.h1
              variants={fadeInUp}
              className="text-5xl font-light leading-[1.05] tracking-[-0.02em] md:text-6xl lg:text-7xl"
            >
              <span className="font-medium">Digital Products</span>
              <br />
              <span className="text-[#191814]/70">Designed for</span>
              <br />
              <span className="relative">
                <span className="relative z-10 font-medium">Growth</span>
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="absolute bottom-0 left-0 h-[2px] bg-[#191814]/20"
                />
              </span>
            </motion.h1>

            {/* DESCRIPTION - Made bigger */}
            <motion.p
              variants={fadeInUp}
              className="mt-8 max-w-md text-base leading-relaxed text-[#191814]/60 md:text-lg"
            >
              Websites, ecommerce platforms, cloud solutions and custom software 
              designed to scale your business. Share your vision and we&apos;ll respond
              within 24 hours.
            </motion.p>

            {/* FEATURES */}
            <motion.div
              variants={fadeInUp}
              className="mt-12 grid grid-cols-2 gap-3 md:gap-4"
            >
              {[
                { icon: Shield, label: "Free Consultation" },
                { icon: Clock, label: "24hr Response" },
                { icon: Globe, label: "Global Expertise" },
                { icon: Zap, label: "No Obligation" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.08 }}
                  className="flex items-center gap-3 rounded-xl border border-[#191814]/6 bg-white/5 px-4 py-3 backdrop-blur-sm"
                >
                  <item.icon className="h-4 w-4 text-[#191814]/40" />
                  <span className="text-xs font-medium tracking-wide text-[#191814]/60 md:text-sm">
                    {item.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>

            {/* TRUST LINE */}
            <motion.div
              variants={fadeInUp}
              className="mt-10 flex items-center gap-5 border-t border-[#191814]/6 pt-8"
            >
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-[#b88a2f] bg-[#191814]/10"
                  />
                ))}
              </div>
              <span className="text-xs text-[#191814]/40 md:text-sm">
                Trusted by businesses worldwide
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT - Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* GLASS CARD */}
            <div className="relative overflow-hidden rounded-3xl border border-[#191814]/8 bg-white/[0.06] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.08)] backdrop-blur-2xl md:p-10">
              {/* LIGHT REFLECTION */}
              <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/5 blur-2xl" />
              <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-white/5 blur-2xl" />

              <div className="relative z-10">
                {/* FORM HEADER */}
                <div className="mb-8 md:mb-10">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-[#191814]/30 md:text-xs">
                    Project Details
                  </p>
                  <h2 className="mt-2 text-2xl font-semibold md:text-3xl">
                    Let&apos;s create something <br className="hidden sm:block" />
                    <span className="text-[#191814]/60">remarkable together</span>
                  </h2>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                  {/* NAME ROW */}
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div>
                      <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                        className="h-12 w-full rounded-xl border border-[#191814]/8 bg-white/[0.04] px-4 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/25 focus:border-[#191814]/20 focus:bg-white/[0.08] md:h-14"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                        className="h-12 w-full rounded-xl border border-[#191814]/8 bg-white/[0.04] px-4 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/25 focus:border-[#191814]/20 focus:bg-white/[0.08] md:h-14"
                      />
                    </div>
                  </div>

                  {/* CONTACT ROW */}
                  <div className="grid grid-cols-2 gap-3 md:gap-4">
                    <div className="relative">
                      <input
                        type="text"
                        name="phone"
                        placeholder="Phone"
                        value={form.phone}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/25 focus:bg-white/[0.08] md:h-14 ${
                          errors.phone
                            ? "border-red-500/30 bg-red-500/5 focus:border-red-500/40"
                            : "border-[#191814]/8 bg-white/[0.04] focus:border-[#191814]/20"
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[10px] text-red-500">{errors.phone}</p>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        required
                        className={`h-12 w-full rounded-xl border px-4 text-sm outline-none transition-all duration-300 placeholder:text-[#191814]/25 focus:bg-white/[0.08] md:h-14 ${
                          errors.email
                            ? "border-red-500/30 bg-red-500/5 focus:border-red-500/40"
                            : "border-[#191814]/8 bg-white/[0.04] focus:border-[#191814]/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[10px] text-red-500">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* TEXTAREA */}
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={4}
                    required
                    placeholder="Tell us about your business, project goals, timeline, or any ideas you already have..."
                    className="h-28 w-full rounded-xl border border-[#191814]/8 bg-white/[0.04] px-4 py-3.5 text-sm leading-relaxed outline-none transition-all duration-300 placeholder:text-[#191814]/25 focus:border-[#191814]/20 focus:bg-white/[0.08] md:h-32"
                  />

                  {/* SUBMIT */}
                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-[#191814] py-4 text-sm font-medium uppercase tracking-[0.2em] text-[#b88a2f] transition-all duration-300 hover:bg-[#c08f31] hover:text-[#191814] hover:shadow-[0_0_60px_rgba(184,138,47,0.15)] md:py-5"
                  >
                    <motion.div
                      initial={{ x: "-120%" }}
                      whileHover={{ x: "120%" }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="absolute inset-y-0 w-[30%] rotate-12 bg-gradient-to-r from-transparent via-white/15 to-transparent blur-xl"
                    />
                    <span className="relative z-10">
                      {loading ? "Submitting..." : "Send Inquiry"}
                    </span>
                    <ArrowUpRight className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                  </motion.button>

                  {/* SUCCESS */}
                  {success && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-xl border border-green-600/15 bg-green-600/8 p-3.5 text-center text-sm text-green-700"
                    >
                      Thank you for contacting Pakhreen. We&apos;ll respond within 24 hours.
                    </motion.div>
                  )}
                </form>
              </div>
            </div>

            {/* DECORATIVE ELEMENT */}
            <motion.div
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 40,
                repeat: Infinity,
                ease: "linear",
              }}
              className="pointer-events-none absolute -right-28 -top-28 h-56 w-56 rounded-full border border-[#191814]/5 md:-right-36 md:-top-36 md:h-72 md:w-72"
            >
              <div className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#191814]/10" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
