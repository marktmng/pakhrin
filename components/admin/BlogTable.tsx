"use client";

import {
  Eye,
  FileText,
  Pencil,
  Search,
  Trash2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

type Blog = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  coverImage: string | null;
  createdAt: Date;
};

export default function BlogTable({


  blogs,
}: {
  blogs: Blog[];
}) {
  const [query, setQuery] =
    useState("");

  async function handleDelete(
    blogId: string
  ) {
    const confirmed =
      window.confirm(
        "Delete this blog permanently?"
      );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `/api/blog/${blogId}`,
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
        "Failed to delete blog."
      );
    }
  }

  const filteredBlogs =
    useMemo(() => {
      if (!query.trim())
        return blogs;

      return blogs.filter((blog) =>
        [
          blog.title,
          blog.excerpt,
          blog.slug,
        ]
          .join(" ")
          .toLowerCase()
          .includes(
            query.toLowerCase()
          )
      );
    }, [blogs, query]);

  return (
    <>
      {/* SEARCH */}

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
          placeholder="Search blogs..."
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
            transition
          "
        />

      </div>

      {/* TABLE */}

      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/[0.02]
        "
      >

        {/* HEADER */}

        <div
          className="
            grid
            grid-cols-[90px_1fr_180px_340px]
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
          <div>Image</div>
          <div>Blog</div>
          <div>Date</div>
          <div>Actions</div>
        </div>

        {/* ROWS */}

        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            className="
              group
              grid
              grid-cols-[90px_1fr_180px_340px]
              px-6
              py-5
              border-b
              border-white/5
              items-center
              hover:bg-white/[0.04]
              hover:border-[#b88a2f]/20
              transition-all
              duration-300
            "
          >

            {/* IMAGE */}

            <div>
              {blog.coverImage ? (
                <Image
                  src={blog.coverImage}
                  alt={blog.title}
                  width={56}
                  height={56}
                  sizes="56px"
                  className="
                    w-14
                    h-14
                    rounded-xl
                    object-cover
                    transition-all
                    duration-300
                    group-hover:scale-110
                  "
                />
              ) : (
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
                  <FileText
                    size={20}
                    className="text-white/30"
                  />
                </div>
              )}
            </div>

            {/* BLOG */}

            <div>

              <h2 className="font-semibold text-lg">
                {blog.title}
              </h2>

              <p
                className="
                  text-white/50
                  text-sm
                  mt-1
                  line-clamp-1
                "
              >
                {blog.excerpt}
              </p>

            </div>

            {/* DATE */}

            <div className="text-white/60 text-sm">
              {new Intl.DateTimeFormat(
                "en-NZ",
                {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                }
              ).format(
                new Date(blog.createdAt)
              )}
            </div>

            {/* ACTIONS */}

            <div className="flex gap-2">

              <Link
                href={`/blog/${blog.slug}`}
                target="_blank"
                className="
                  group/view
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  hover:bg-white/[0.06]
                  hover:border-white/20
                  hover:-translate-y-0.5
                  transition-all
                  duration-300
                "
              >
                <Eye
                  size={16}
                  className="
                    transition-transform
                    duration-300
                    group-hover/view:scale-110
                  "
                />
                View
              </Link>

              <Link
                href={`/admin/blog/${blog.id}`}
                className="
                  group/edit
                  relative
                  overflow-hidden
                  flex
                  items-center
                  gap-2
                  px-4
                  py-2
                  rounded-xl
                  bg-[#b88a2f]
                  text-black
                  font-semibold
                  hover:scale-105
                  transition-all
                  duration-300
                  hover:shadow-[0_0_25px_rgba(184,138,47,0.35)]
                "
              >
                <span
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-r
                    from-transparent
                    via-white/20
                    to-transparent
                    -translate-x-full
                    group-hover/edit:translate-x-full
                    transition-transform
                    duration-700
                  "
                />

                <Pencil
                  size={16}
                  className="
                    relative
                    z-10
                    transition-transform
                    duration-300
                    group-hover/edit:rotate-12
                  "
                />

                <span className="relative z-10">
                  Edit
                </span>

              </Link>

              <button
                onClick={() =>
                  handleDelete(blog.id)
                }
                className="
                  group/delete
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
                  hover:bg-red-500
                  hover:text-white
                  hover:scale-105
                  transition-all
                  duration-300
                "
              >
                <Trash2
                  size={16}
                  className="
                    transition-transform
                    duration-300
                    group-hover/delete:rotate-12
                  "
                />
                Delete
              </button>

            </div>

          </div>
        ))}

        {filteredBlogs.length === 0 && (
          <div className="py-20 text-center">

            <h3 className="text-2xl font-bold">
              No matching blogs
            </h3>

            <p className="text-white/50 mt-2">
              Try another search.
            </p>

          </div>
        )}

      </div>
    </>
  );
}
