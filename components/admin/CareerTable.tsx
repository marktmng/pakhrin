"use client";

import {
    Briefcase,
    Pencil,
    Search,
    Trash2,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";

type Career = {
  id: string;
  position: string;
  location: string;
  jobType: string;
  isActive: boolean;
  createdAt: Date;
};

export default function CareerTable({
  careers,
}: {
  careers: Career[];
}) {
  const [query, setQuery] =
    useState("");

  async function handleDelete(
    careerId: string
  ) {
    const confirmed =
      window.confirm(
        "Delete this job permanently?"
      );

    if (!confirmed) return;

    try {
      const response =
        await fetch(
          `/api/careers/${careerId}`,
          {
            method: "DELETE",
          }
        );

      if (!response.ok) {
        throw new Error();
      }

      window.location.reload();
    } catch {
      alert(
        "Failed to delete job."
      );
    }
  }

  const filteredCareers =
    useMemo(() => {
      if (!query.trim())
        return careers;

      return careers.filter(
        (career) =>
          [
            career.position,
            career.location,
            career.jobType,
          ]
            .join(" ")
            .toLowerCase()
            .includes(
              query.toLowerCase()
            )
      );
    }, [careers, query]);

  return (
    <>
      <div className="relative mb-8">

        <Search
          size={18}
          className="
            absolute
            left-5
            top-1/2
            -translate-y-1/2
            text-white/40
          "
        />

        <input
          value={query}
          onChange={(e) =>
            setQuery(e.target.value)
          }
          placeholder="Search jobs..."
          className="
            w-full
            bg-white/[0.03]
            border
            border-white/10
            rounded-2xl
            pl-14
            pr-5
            py-4
            outline-none
            focus:border-[#b88a2f]
          "
        />

      </div>

      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/[0.02]
        "
      >

        <div
          className="
            grid
            grid-cols-[90px_1fr_180px_250px]
            px-6
            py-5
            border-b
            border-white/10
            text-white/50
            uppercase
            tracking-[0.15em]
            text-xs
          "
        >
          <div>Role</div>
          <div>Position</div>
          <div>Type</div>
          <div>Actions</div>
        </div>

        {filteredCareers.map(
          (career) => (
            <div
              key={career.id}
              className="
                grid
                grid-cols-[90px_1fr_180px_250px]
                px-6
                py-5
                border-b
                border-white/5
                items-center
                hover:bg-white/[0.04]
              "
            >

              <div>
                <div
                  className="
                    w-14
                    h-14
                    rounded-xl
                    bg-white/[0.03]
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Briefcase
                    size={20}
                    className="text-white/40"
                  />
                </div>
              </div>

              <div>
                <h2 className="font-semibold text-lg">
                  {career.position}
                </h2>

                <p className="text-white/50 text-sm">
                  {career.location}
                </p>
              </div>

              <div className="text-white/60">
                {career.jobType}
              </div>

              <div className="flex gap-2">

                <Link
                  href={`/admin/careers/${career.id}`}
                  className="
                    flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-xl
                    bg-[#b88a2f]
                    text-black
                    font-semibold
                  "
                >
                  <Pencil size={16} />
                  Edit
                </Link>

                <button
                  onClick={() =>
                    handleDelete(
                      career.id
                    )
                  }
                  className="
                    flex
                    items-center
                    gap-2
                    px-4
                    py-2
                    rounded-xl
                    border
                    border-red-500/20
                    bg-red-500/10
                    text-red-400
                  "
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>

            </div>
          )
        )}

      </div>
    </>
  );
}