import Link from "next/link";

export default function SuccessPage() {
  return (
    <div className="mx-auto max-w-3xl py-24 text-center">
      <h1 className="text-5xl font-semibold text-white">
        Payment Successful
      </h1>

      <p className="mt-6 text-white/50">
        Thank you for your payment.
        Your transaction has been
        received successfully.
      </p>

      <Link
        href="/dashboard/billing"
        className="
          mt-10
          inline-flex
          rounded-full
          bg-[#B5892D]
          px-6
          py-3
          text-[#191814]
        "
      >
        Back to Billing
      </Link>
    </div>
  );
}