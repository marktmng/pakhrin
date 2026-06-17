import Link from "next/link";

import {
  CreditCard,
  LogOut,
  UserCog,
} from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <div>
        <p className="text-xs uppercase tracking-[0.45em] text-[#B5892D]/70">
          Client Portal
        </p>

        <h1 className="mt-4 text-5xl font-semibold text-white">
          Settings
        </h1>

        <p className="mt-4 max-w-2xl text-white/50">
          Manage your account and billing
          information from one place.
        </p>
      </div>

      {/* Settings Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Manage Account */}
        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            p-8
          "
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
            <UserCog
              size={24}
              className="text-[#B5892D]"
            />
          </div>

          <h2 className="mt-5 text-xl font-semibold text-white">
            Manage Account
          </h2>

          <p className="mt-3 text-white/50">
            Update your profile,
            email address, password,
            profile photo and account
            information.
          </p>

          <Link
            href="/user-profile"
            className="
              mt-6
              inline-flex
              rounded-2xl
              bg-[#B5892D]
              px-5
              py-3
              text-sm
              font-medium
              text-black
              transition
              hover:opacity-90
            "
          >
            Open Account
          </Link>
        </div>

        {/* Billing */}
        <div
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/[0.03]
            p-8
          "
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#B5892D]/15">
            <CreditCard
              size={24}
              className="text-[#B5892D]"
            />
          </div>

          <h2 className="mt-5 text-xl font-semibold text-white">
            Billing
          </h2>

          <p className="mt-3 text-white/50">
            View subscriptions,
            invoices and payment
            history.
          </p>

          <Link
            href="/dashboard/billing"
            className="
              mt-6
              inline-flex
              rounded-2xl
              border
              border-white/10
              bg-white/[0.03]
              px-5
              py-3
              text-sm
              font-medium
              text-white
              transition
              hover:bg-white/[0.06]
            "
          >
            Open Billing
          </Link>
        </div>
      </div>

      {/* Sign Out */}
      <div
        className="
          rounded-3xl
          border
          border-red-500/20
          bg-red-500/5
          p-8
        "
      >
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/10">
            <LogOut
              size={22}
              className="text-red-300"
            />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">
              Sign Out
            </h2>

            <p className="mt-1 text-white/50">
              End your current session and
              securely sign out of your
              account.
            </p>
          </div>
        </div>

        <div className="mt-6">
          <Link
            href="/"
            className="
              inline-flex
              rounded-2xl
              bg-red-500/20
              px-5
              py-3
              text-sm
              font-medium
              text-red-300
              transition
              hover:bg-red-500/30
            "
          >
            Sign Out
          </Link>
        </div>
      </div>
    </div>
  );
}