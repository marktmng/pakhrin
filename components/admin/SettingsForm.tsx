"use client";

import { Globe, Mail, Save, Share2 } from "lucide-react";
import { useState } from "react";

interface SettingsFormProps {
  settings: {
    companyName: string;
    email: string | null;
    phone: string | null;

    linkedin: string | null;
    instagram: string | null;
    facebook: string | null;
    youtube: string | null;
    tiktok: string | null;
  } | null;
}

export default function SettingsForm({
  settings,
}: SettingsFormProps) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    companyName:
      settings?.companyName || "Pakhreen",

    email:
      settings?.email || "",

    phone:
      settings?.phone || "",

    linkedin:
      settings?.linkedin || "",

    instagram:
      settings?.instagram || "",

    facebook:
      settings?.facebook || "",

    youtube:
      settings?.youtube || "",

    tiktok:
      settings?.tiktok || "",
  });

  async function handleSave() {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/settings",
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(
            formData
          ),
        }
      );

      if (!response.ok) {
        throw new Error(
          "Failed to save settings"
        );
      }

      alert(
        "Settings updated successfully."
      );
    } catch (error) {
      console.error(error);

      alert(
        "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-12">
        <p className="text-xs uppercase tracking-[0.45em] text-[#B5892D]/70">
          Administration
        </p>

        <h1 className="mt-4 text-5xl font-semibold text-white">
          Site Settings
        </h1>

        <p className="mt-4 max-w-2xl text-white/50">
          Manage company
          information, social
          links and contact
          details used across
          the entire Pakhreen
          platform.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Company */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-6 flex items-center gap-3">
            <Globe
              size={20}
              className="text-[#B5892D]"
            />

            <h2 className="text-xl font-medium">
              Company
            </h2>
          </div>

          <input
            value={
              formData.companyName
            }
            onChange={(e) =>
              setFormData({
                ...formData,
                companyName:
                  e.target.value,
              })
            }
            placeholder="Company Name"
            className="w-full rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
          />
        </div>

        {/* Contact */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <div className="mb-6 flex items-center gap-3">
            <Mail
              size={20}
              className="text-[#B5892D]"
            />

            <h2 className="text-xl font-medium">
              Contact
            </h2>
          </div>

          <div className="space-y-4">
            <input
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email:
                    e.target.value,
                })
              }
              placeholder="Email"
              className="w-full rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
            />

            <input
              value={formData.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  phone:
                    e.target.value,
                })
              }
              placeholder="Phone"
              className="w-full rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
            />
          </div>
        </div>

        {/* Social */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 lg:col-span-2">
          <div className="mb-6 flex items-center gap-3">
            <Share2
              size={20}
              className="text-[#B5892D]"
            />

            <h2 className="text-xl font-medium">
              Social Media
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <input
              value={
                formData.linkedin
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  linkedin:
                    e.target.value,
                })
              }
              placeholder="LinkedIn"
              className="rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
            />

            <input
              value={
                formData.instagram
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  instagram:
                    e.target.value,
                })
              }
              placeholder="Instagram"
              className="rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
            />

            <input
              value={
                formData.facebook
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  facebook:
                    e.target.value,
                })
              }
              placeholder="Facebook"
              className="rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
            />

            <input
              value={
                formData.youtube
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  youtube:
                    e.target.value,
                })
              }
              placeholder="YouTube"
              className="rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
            />

            <input
              value={
                formData.tiktok
              }
              onChange={(e) =>
                setFormData({
                  ...formData,
                  tiktok:
                    e.target.value,
                })
              }
              placeholder="TikTok"
              className="rounded-xl border border-white/10 bg-[#191814] p-4 text-white outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-end">
        <button
          onClick={handleSave}
          disabled={loading}
          className="flex items-center gap-2 rounded-2xl bg-[#B5892D] px-8 py-4 font-medium text-[#191814] transition hover:scale-[1.02]"
        >
          <Save size={18} />

          {loading
            ? "Saving..."
            : "Save Changes"}
        </button>
      </div>
    </div>
  );
}