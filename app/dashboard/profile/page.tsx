import Link from "next/link";
import Image from "next/image";

import { currentUser } from "@clerk/nextjs/server";

import { prisma } from "@/lib/prisma";

export default async function ProfilePage() {
  const clerkUser = await currentUser();

  if (!clerkUser) {
    return null;
  }

  const user = await prisma.user.findUnique({
    where: {
      clerkId: clerkUser.id,
    },
  });

  if (!user) {
    return (
      <div className="text-white">
        User not found.
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div>
        <p className="text-xs uppercase tracking-[0.45em] text-[#B5892D]/70">
          Client Portal
        </p>

        <h1 className="mt-4 text-5xl font-semibold text-white">
          Profile
        </h1>

        <p className="mt-4 max-w-2xl text-white/50">
          View your account details and
          manage your profile settings.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        {/* Profile Card */}
        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            p-8
          "
        >
          <div className="flex flex-col items-center text-center">
            <Image
              src={clerkUser.imageUrl}
              alt="Profile"
              width={120}
              height={120}
              sizes="120px"
              className="
                h-[120px]
                w-[120px]
                rounded-full
                border
                border-white/10
                object-cover
              "
            />

            <h2 className="mt-5 text-2xl font-semibold text-white">
              {user.name || "User"}
            </h2>

            <p className="mt-1 text-white/50">
              {user.email}
            </p>

            <span
              className={`
                mt-5
                rounded-full
                px-4
                py-2
                text-xs
                font-medium

                ${
                  user.role === "OWNER"
                    ? "bg-[#B5892D]/20 text-[#B5892D]"
                    : user.role === "ADMIN"
                    ? "bg-blue-500/20 text-blue-300"
                    : "bg-white/10 text-white/70"
                }
              `}
            >
              {user.role}
            </span>
          </div>
        </div>

        {/* Account Information */}
        <div
          className="
            xl:col-span-2
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            p-8
          "
        >
          <h2 className="text-2xl font-semibold text-white">
            Account Information
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div>
              <p className="text-sm text-white/40">
                Full Name
              </p>

              <p className="mt-2 text-white">
                {user.name || "Not set"}
              </p>
            </div>

            <div>
              <p className="text-sm text-white/40">
                Email Address
              </p>

              <p className="mt-2 text-white">
                {user.email}
              </p>
            </div>

            <div>
              <p className="text-sm text-white/40">
                Role
              </p>

              <p className="mt-2 text-white">
                {user.role}
              </p>
            </div>

            <div>
              <p className="text-sm text-white/40">
                Member Since
              </p>

              <p className="mt-2 text-white">
                {user.createdAt.toLocaleDateString(
                  "en-NZ",
                  {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  }
                )}
              </p>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/dashboard/settings"
              className="
                inline-flex
                items-center
                rounded-2xl
                bg-[#B5892D]
                px-6
                py-3
                text-sm
                font-medium
                text-black
                transition
                hover:opacity-90
              "
            >
              Manage Account
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
