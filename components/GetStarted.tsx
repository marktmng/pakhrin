"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";

// ✅ Form type
type FormData = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  description: string;
};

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

export default function GetStarted() {
  const [form, setForm] = useState<FormData>({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    description: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  const fields: { label: string; name: keyof FormData }[] = [
    { label: "First Name", name: "firstName" },
    { label: "Last Name", name: "lastName" },
    { label: "Phone Number", name: "phone" },
    { label: "Email", name: "email" },
  ];

  return (
    <section className="bg-[#0E120E] text-[#b88a2f] min-h-screen px-6 md:px-20 py-24">
      
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-16"
        >
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
            Send your message
        </h1>

        <p className="mt-4 text-[#b88a2f]/70 max-w-xl text-sm md:text-base leading-relaxed">
            Tell us about your project — we’ll help you turn it into a scalable, well-crafted solution.
        </p>
        </motion.div>

      {/* FORM */}
      <motion.form
        onSubmit={handleSubmit}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="max-w-4xl mx-auto w-full space-y-8"
      >
        {/* INPUT FIELDS */}
        {fields.map((field) => (
          <div
            key={field.name}
            className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-10 items-center"
          >
            <label className="text-sm md:text-base">
              {field.label}
            </label>

            <input
              name={field.name}
              value={form[field.name]}
              onChange={handleChange}
              className="w-full bg-[#b88a2f] text-black px-4 py-3 outline-none transition duration-300 focus:scale-[1.02] focus:ring-2 focus:ring-white/20 placeholder:text-black/60"
              placeholder={`Enter your ${field.label.toLowerCase()}`}
            />
          </div>
        ))}

        {/* TEXTAREA */}
        <div className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-10 items-start">
          <label className="text-sm md:text-base mt-2">
            Description
          </label>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={6}
            placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
            className="w-full bg-[#b88a2f] text-black px-4 py-3 outline-none transition duration-300 focus:scale-[1.02] focus:ring-2 focus:ring-white/20 placeholder:text-black/60"
          />
        </div>

        {/* BUTTON */}
        <div className="flex justify-end pt-4">
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-[#b88a2f] text-black px-8 py-2 font-medium tracking-wide hover:opacity-80 transition"
          >
            Send
          </motion.button>
        </div>
      </motion.form>
    </section>
  );
}