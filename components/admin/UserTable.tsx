"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type User = {
  id: string;
  clerkId: string;
  email: string;
  name: string | null;
  role: string;
  createdAt: Date;
};

interface UserTableProps {
  users: User[];
}

export default function UserTable({
  users,
}: UserTableProps) {
  const router = useRouter();

  const [search, setSearch] =
    useState("");

  const [loadingUserId, setLoadingUserId] =
    useState<string | null>(null);

  const [deletingUserId, setDeletingUserId] =
    useState<string | null>(null);

  const filteredUsers =
    useMemo(() => {
      return users.filter((user) => {
        const value =
          search.toLowerCase();

        return (
          user.email
            .toLowerCase()
            .includes(value) ||
          (user.name ?? "")
            .toLowerCase()
            .includes(value)
        );
      });
    }, [users, search]);

  async function updateRole(
    userId: string,
    role: "ADMIN" | "USER"
  ) {
    const confirmed = window.confirm(
      `Change user role to ${role}?`
    );

    if (!confirmed) return;

    try {
      setLoadingUserId(userId);

      const response =
        await fetch(
          "/api/admin/users/role",
          {
            method: "PATCH",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              userId,
              role,
            }),
          }
        );

      if (!response.ok) {
        const data =
          await response.json();

        alert(
          data.error ||
            "Failed to update role."
        );

        return;
      }

      router.refresh();
    } catch {
      alert(
        "Something went wrong."
      );
    } finally {
      setLoadingUserId(null);
    }
  }

  async function deleteUser(
    userId: string,
    email: string
  ) {
    const confirmed = window.confirm(
      `Delete ${email}? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingUserId(userId);

      const response =
        await fetch(
          "/api/admin/users/delete",
          {
            method: "DELETE",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              userId,
            }),
          }
        );

      if (!response.ok) {
        const data =
          await response.json();

        alert(
          data.error ||
            "Failed to delete user."
        );

        return;
      }

      router.refresh();
    } catch {
      alert(
        "Something went wrong."
      );
    } finally {
      setDeletingUserId(null);
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs uppercase tracking-[0.45em] text-[#B5892D]/70">
          Administration
        </p>

        <h1 className="mt-4 text-5xl font-semibold text-white">
          Users
        </h1>

        <p className="mt-4 text-white/50">
          Manage registered users and
          roles.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30"
        />

        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            py-3
            pl-12
            pr-4
            text-white
            outline-none
          "
        />
      </div>

      <div
        className="
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/[0.03]
        "
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="px-6 py-4 text-left text-white/50">
                Name
              </th>

              <th className="px-6 py-4 text-left text-white/50">
                Email
              </th>

              <th className="px-6 py-4 text-left text-white/50">
                Role
              </th>

              <th className="px-6 py-4 text-left text-white/50">
                Joined
              </th>

              <th className="px-6 py-4 text-left text-white/50">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {filteredUsers.map(
              (user) => (
                <tr
                  key={user.id}
                  className="border-b border-white/5"
                >
                  <td className="px-6 py-4 text-white">
                    {user.name ||
                      "No Name"}
                  </td>

                  <td className="px-6 py-4 text-white/70">
                    {user.email}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`
                        rounded-full
                        px-3
                        py-1
                        text-xs
                        font-medium

                        ${
                          user.role ===
                          "OWNER"
                            ? "bg-[#B5892D]/20 text-[#B5892D]"
                            : user.role ===
                                "ADMIN"
                              ? "bg-blue-500/20 text-blue-300"
                              : "bg-white/10 text-white/70"
                        }
                      `}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-white/50">
                    {new Date(
                      user.createdAt
                    ).toLocaleDateString(
                      "en-NZ"
                    )}
                  </td>

                  <td className="px-6 py-4">
                    {user.role ===
                    "OWNER" ? (
                      <span className="text-white/30">
                        —
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        {user.role ===
                        "USER" ? (
                          <button
                            disabled={
                              loadingUserId ===
                              user.id
                            }
                            onClick={() =>
                              updateRole(
                                user.id,
                                "ADMIN"
                              )
                            }
                            className="
                              rounded-xl
                              bg-[#B5892D]/20
                              px-4
                              py-2
                              text-sm
                              text-[#B5892D]
                              transition
                              hover:bg-[#B5892D]/30
                            "
                          >
                            Make Admin
                          </button>
                        ) : (
                          <button
                            disabled={
                              loadingUserId ===
                              user.id
                            }
                            onClick={() =>
                              updateRole(
                                user.id,
                                "USER"
                              )
                            }
                            className="
                              rounded-xl
                              bg-blue-500/20
                              px-4
                              py-2
                              text-sm
                              text-blue-300
                              transition
                              hover:bg-blue-500/30
                            "
                          >
                            Make User
                          </button>
                        )}

                        <button
                          disabled={
                            deletingUserId ===
                            user.id
                          }
                          onClick={() =>
                            deleteUser(
                              user.id,
                              user.email
                            )
                          }
                          className="
                            rounded-xl
                            bg-red-500/20
                            px-4
                            py-2
                            text-sm
                            text-red-300
                            transition
                            hover:bg-red-500/30
                          "
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>

        {filteredUsers.length ===
          0 && (
          <div className="p-10 text-center text-white/40">
            No users found.
          </div>
        )}
      </div>
    </div>
  );
}