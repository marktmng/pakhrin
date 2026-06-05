"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CareerApplicationForm({
  careerId,
}: {
  careerId: string;
}) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [resume, setResume] =
    useState<File | null>(null);

  const [form, setForm] =
    useState({
      fullName: "",
      email: "",
      phone: "",
      coverLetter: "",
    });

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      let resumeKey = "";

      if (resume) {
        const formData =
          new FormData();

        formData.append(
          "file",
          resume
        );

        const upload =
          await fetch(
            "/api/upload-cv",
            {
              method: "POST",
              body: formData,
            }
          );

        const uploadData =
          await upload.json();

        resumeKey =
          uploadData.key;
      }

      const response =
        await fetch(
          "/api/applications",
          {
            method: "POST",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              careerId,
              ...form,
              resumeKey,
            }),
          }
        );

      if (!response.ok) {
        throw new Error();
      }

      alert(
        "Application submitted successfully."
      );

      router.push(
        "/careers"
      );
    } catch {
      alert(
        "Failed to submit application."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <input
        placeholder="Full Name"
        value={form.fullName}
        onChange={(e) =>
          setForm({
            ...form,
            fullName:
              e.target.value,
          })
        }
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
        required
      />

      <input
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({
            ...form,
            email:
              e.target.value,
          })
        }
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
        required
      />

      <input
        placeholder="Phone"
        value={form.phone}
        onChange={(e) =>
          setForm({
            ...form,
            phone:
              e.target.value,
          })
        }
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
      />

      <textarea
        rows={8}
        placeholder="Cover Letter"
        value={
          form.coverLetter
        }
        onChange={(e) =>
          setForm({
            ...form,
            coverLetter:
              e.target.value,
          })
        }
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10"
      />

      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) =>
          setResume(
            e.target
              .files?.[0] ??
              null
          )
        }
        required
      />

      <button
        type="submit"
        disabled={loading}
        className="
          px-8
          py-4
          rounded-2xl
          bg-[#b88a2f]
          text-black
          font-semibold
        "
      >
        {loading
          ? "Submitting..."
          : "Submit Application"}
      </button>
    </form>
  );
}