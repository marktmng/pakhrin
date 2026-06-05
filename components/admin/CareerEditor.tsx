"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import RichTextEditor from "@/components/RichTextEditor";

type CareerEditorProps = {
  career?: {
    id: string;
    position: string;
    location: string;
    companyType: string;
    jobType: string;
    salary: string | null;
    description: string;
    expiresAt: Date;
    isActive: boolean;
  };
};

export default function CareerEditor({
  career,
}: CareerEditorProps) {
  const router = useRouter();

  const [loading, setLoading] =
    useState(false);

  const [form, setForm] =
    useState({
      position:
        career?.position ?? "",
      location:
        career?.location ?? "",
      companyType:
        career?.companyType ?? "",
      jobType:
        career?.jobType ?? "",
      salary:
        career?.salary ?? "",
      description:
        career?.description ?? "",
      expiresAt: career
        ? new Date(
            career.expiresAt
          )
            .toISOString()
            .split("T")[0]
        : "",
      isActive:
        career?.isActive ?? true,
    });

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]:
        e.target.type ===
        "checkbox"
          ? (
              e.target as HTMLInputElement
            ).checked
          : e.target.value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      setLoading(true);

      const url = career
        ? `/api/careers/${career.id}`
        : "/api/careers";

      const method = career
        ? "PUT"
        : "POST";

      const response =
        await fetch(url, {
          method,
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            form
          ),
        });

      if (!response.ok) {
        throw new Error();
      }

      router.push(
        "/admin/careers"
      );

      router.refresh();
    } catch {
      alert(
        "Failed to save job"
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
        name="position"
        placeholder="Position"
        value={form.position}
        onChange={handleChange}
        className="w-full p-4 rounded-xl bg-black text-white"
        required
      />

      <input
        name="location"
        placeholder="Location"
        value={form.location}
        onChange={handleChange}
        className="w-full p-4 rounded-xl bg-black text-white"
        required
      />

      <input
        name="companyType"
        placeholder="Company Type"
        value={form.companyType}
        onChange={handleChange}
        className="w-full p-4 rounded-xl bg-black text-white"
        required
      />

      <input
        name="jobType"
        placeholder="Job Type"
        value={form.jobType}
        onChange={handleChange}
        className="w-full p-4 rounded-xl bg-black text-white"
        required
      />

      <input
        name="salary"
        placeholder="Salary"
        value={form.salary}
        onChange={handleChange}
        className="w-full p-4 rounded-xl bg-black text-white"
      />

      <div className="space-y-3">
        <h3 className="text-lg font-semibold">
          Job Description
        </h3>

        <RichTextEditor
          value={
            form.description
          }
          onChange={(
            value
          ) =>
            setForm(
              (
                prev
              ) => ({
                ...prev,
                description:
                  value,
              })
            )
          }
        />
      </div>

      <input
        type="date"
        name="expiresAt"
        value={form.expiresAt}
        onChange={handleChange}
        className="w-full p-4 rounded-xl bg-black text-white"
        required
      />

      <label className="flex items-center gap-3">
        <input
          type="checkbox"
          name="isActive"
          checked={
            form.isActive
          }
          onChange={handleChange}
        />

        <span>
          Active Job
        </span>
      </label>

      <button
        type="submit"
        disabled={loading}
        className="bg-[#b88a2f] text-black px-8 py-4 rounded-xl"
      >
        {loading
          ? "Saving..."
          : career
          ? "Update Job"
          : "Create Job"}
      </button>
    </form>
  );
}