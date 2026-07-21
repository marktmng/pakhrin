"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

import {
  ImagePlus,
  LoaderCircle,
} from "lucide-react";

const RichTextEditor = dynamic(
  () => import("@/components/RichTextEditor"),
  {
    ssr: false,
    loading: () => (
      <div className="min-h-[350px] rounded-[28px] border border-white/10 bg-white/[0.03] p-6 text-sm text-white/50 md:min-h-[500px]">
        Loading editor...
      </div>
    ),
  }
);

type FormData = {
  title: string;
  excerpt: string;
  content: string;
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

  const previewImage = useMemo(() => {
    if (!coverImage) return null;

    return URL.createObjectURL(
      coverImage
    );
  }, [coverImage]);

  useEffect(() => {
    return () => {
      if (previewImage) {
        URL.revokeObjectURL(
          previewImage
        );
      }
    };
  }, [previewImage]);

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

      if (coverImage) {
        const formData =
          new FormData();

        formData.append(
          "file",
          coverImage
        );

        const uploadRes =
          await fetch("/api/upload", {
            method: "POST",
            body: formData,
          });

        if (!uploadRes.ok) {
          throw new Error(
            "Image upload failed"
          );
        }

        const uploadData =
          await uploadRes.json();

        imageUrl = uploadData.url;
      }

      const response =
        await fetch("/api/blog", {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            title: form.title,
            excerpt: form.excerpt,
            content: form.content,
            coverImage: imageUrl,
          }),
        });

      if (!response.ok) {
        throw new Error(
          "Failed to publish blog"
        );
      }

      alert(
        "Blog published successfully"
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

  return (
    <section
      className="
        min-h-screen
        bg-[#0d0d0b]
        text-white
        px-5 md:px-10
        py-16
      "
    >
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="mb-14">
          <h1
            className="
              text-4xl
              md:text-6xl
              font-bold
            "
          >
            Create Blog
          </h1>

          <p className="text-white/60 mt-4">
            Create cinematic blogs for
            Pakhreen.
          </p>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className="grid xl:grid-cols-[1fr_350px] gap-8"
        >
          {/* LEFT */}
          <div className="space-y-8">
            {/* TITLE */}
            <div className="space-y-3">
              <label className="text-sm uppercase tracking-[0.2em] text-white/50">
                Title
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Blog title"
                className="
                  w-full
                  bg-white/[0.03]
                  border border-white/10
                  rounded-2xl
                  px-5 py-4
                  outline-none
                  focus:border-[#b88a2f]
                "
                required
              />
            </div>

            {/* EXCERPT */}
            <div className="space-y-3">
              <label className="text-sm uppercase tracking-[0.2em] text-white/50">
                Excerpt
              </label>

              <textarea
                name="excerpt"
                value={form.excerpt}
                onChange={handleChange}
                rows={5}
                placeholder="Short summary..."
                className="
                  w-full
                  resize-none
                  bg-white/[0.03]
                  border border-white/10
                  rounded-2xl
                  px-5 py-4
                  outline-none
                  focus:border-[#b88a2f]
                "
                required
              />
            </div>

            {/* CONTENT */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold">
                Blog Content
              </h2>

              <RichTextEditor
                value={form.content}
                onChange={(value) =>
                  setForm((prev) => ({
                    ...prev,
                    content: value,
                  }))
                }
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* COVER IMAGE */}
            <div
              className="
                rounded-3xl
                border border-white/10
                bg-white/[0.03]
                p-6
              "
            >
              <div className="flex items-center gap-3 mb-5">
                <ImagePlus />

                <h3 className="font-semibold">
                  Cover Image
                </h3>
              </div>

              <label
                className="
                  relative
                  flex
                  items-center
                  justify-center
                  border-2 border-dashed
                  border-white/10
                  rounded-3xl
                  overflow-hidden
                  min-h-[280px]
                  cursor-pointer
                "
              >
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    setCoverImage(
                      e.target.files?.[0] ||
                        null
                    )
                  }
                />

                {previewImage ? (
                  <Image
                    src={previewImage}
                    alt="Preview"
                    fill
                    sizes="350px"
                    unoptimized
                    className="
                      absolute inset-0
                      w-full h-full
                      object-cover
                    "
                  />
                ) : (
                  <div className="text-center px-6">
                    <ImagePlus
                      size={42}
                      className="mx-auto mb-4"
                    />

                    <p>
                      Upload cover image
                    </p>
                  </div>
                )}
              </label>
            </div>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="
                w-full
                h-[60px]
                rounded-2xl
                bg-[#b88a2f]
                text-black
                font-semibold
                transition-all
                hover:scale-[1.02]
                disabled:opacity-60
                flex items-center
                justify-center
                gap-3
              "
            >
              {loading ? (
                <>
                  <LoaderCircle className="animate-spin" />
                  Publishing...
                </>
              ) : (
                "Publish Blog"
              )}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
