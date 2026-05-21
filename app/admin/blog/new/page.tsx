"use client";

import { motion, Variants } from "framer-motion";
import { useState } from "react";

type FormData = {
  title: string;
  excerpt: string;
  content: string;
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },

  show: {
    opacity: 1,
    y: 0,

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function NewBlogPage() {

  const [form, setForm] =
    useState<FormData>({
      title: "",
      excerpt: "",
      content: "",
    });

  const [coverImage, setCoverImage] =
    useState<File | null>(null);

  const [loading, setLoading] =
    useState(false);

  const handleChange = (
    e:
      | React.ChangeEvent<HTMLInputElement>
      | React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      let imageUrl = "";

      // upload image first
      if (coverImage) {

        const formData =
          new FormData();

        formData.append(
          "file",
          coverImage
        );

        const uploadRes =
          await fetch(
            "/api/upload",
            {
              method: "POST",
              body: formData,
            }
          );

        const uploadData =
          await uploadRes.json();

        imageUrl =
          uploadData.url;
      }

      // create blog
      const response =
        await fetch(
          "/api/blog",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              title: form.title,

              excerpt:
                form.excerpt,

              content:
                form.content,

              coverImage:
                imageUrl,
            }),
          }
        );

      const data =
        await response.json();

      console.log(data);

      alert(
        "Blog created successfully"
      );

      setForm({
        title: "",
        excerpt: "",
        content: "",
      });

      setCoverImage(null);

    } catch (error) {

      console.log(error);

      alert(
        "Something went wrong"
      );

    } finally {

      setLoading(false);
    }
  }

  const fields: {
    label: string;
    name: keyof FormData;
  }[] = [
    {
      label: "Blog Title",
      name: "title",
    },

    {
      label: "Excerpt",
      name: "excerpt",
    },
  ];

  return (
    <section className="bg-[#0E120E] text-[#b88a2f] min-h-screen px-6 md:px-20 py-24">

      {/* HEADER */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="mb-16"
      >
        <h1 className="text-4xl md:text-7xl font-bold tracking-tight">
          Create Blog
        </h1>

        <p className="mt-4 text-[#b88a2f]/70 max-w-xl text-sm md:text-base leading-relaxed">
          Write and publish new blog content for Pakhreen.
        </p>
      </motion.div>

      {/* FORM */}
      <motion.form
        onSubmit={handleSubmit}
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="max-w-5xl mx-auto w-full space-y-8"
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

              value={
                form[field.name]
              }

              onChange={
                handleChange
              }

              className="w-full bg-[#b88a2f] text-black px-4 py-3 outline-none transition duration-300 focus:scale-[1.02] focus:ring-2 focus:ring-white/20 placeholder:text-black/60"

              placeholder={`Enter ${field.label.toLowerCase()}`}
            />
          </div>
        ))}

        {/* IMAGE */}
        <div className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-10 items-center">

          <label className="text-sm md:text-base">
            Cover Image
          </label>

          <input
            type="file"

            onChange={(e) => {
              if (
                e.target.files?.[0]
              ) {
                setCoverImage(
                  e.target.files[0]
                );
              }
            }}

            className="w-full bg-[#b88a2f] text-black px-4 py-3"
          />
        </div>

        {/* CONTENT */}
        <div className="grid md:grid-cols-[180px_1fr] gap-4 md:gap-10 items-start">

          <label className="text-sm md:text-base mt-2">
            Content
          </label>

          <textarea
            name="content"

            value={form.content}

            onChange={
              handleChange
            }

            rows={14}

            placeholder="Write your blog content here..."

            className="w-full bg-[#b88a2f] text-black px-4 py-3 outline-none transition duration-300 focus:scale-[1.02] focus:ring-2 focus:ring-white/20 placeholder:text-black/60"
          />
        </div>

        {/* BUTTON */}
        <div className="flex justify-end pt-4">

          <motion.button
            whileHover={{
              scale: 1.08,
            }}

            whileTap={{
              scale: 0.95,
            }}

            type="submit"

            disabled={loading}

            className="bg-[#b88a2f] text-black px-8 py-2 font-medium tracking-wide hover:opacity-80 transition disabled:opacity-50"
          >
            {loading
              ? "Publishing..."
              : "Publish"}
          </motion.button>

        </div>
      </motion.form>
    </section>
  );
}