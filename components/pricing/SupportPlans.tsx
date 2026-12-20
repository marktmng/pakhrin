"use client";

import { motion } from "framer-motion";
import {
    ArrowRight,
    Briefcase,
    Server,
    ShieldCheck,
} from "lucide-react";
import Link from "next/link";

const plans = [
  {
    title: "Essential Care",
    price: "From NZD $99/mo",
    icon: ShieldCheck,
    description:
      "Perfect for businesses that need reliable hosting, maintenance and security after launch.",
    features: [
      "Hosting Management",
      "Domain & SSL Management",
      "Automated Backups",
      "Security Updates",
      "Uptime Monitoring",
      "Email Support",
    ],
  },

  {
    title: "Business Care",
    price: "From NZD $249/mo",
    featured: true,
    icon: Briefcase,
    description:
      "Ideal for growing businesses requiring ongoing improvements and priority support.",
    features: [
      "Everything in Essential",
      "Priority Support",
      "Content Updates",
      "Performance Optimisation",
      "Monthly Health Check",
      "Up to 2 Hours of Minor Changes",
    ],
  },

  {
    title: "Enterprise Support",
    price: "Custom Quote",
    icon: Server,
    description:
      "Comprehensive support for custom software, cloud infrastructure and enterprise systems.",
    features: [
      "Dedicated Technical Support",
      "Cloud Infrastructure Management",
      "Database Monitoring",
      "Server Maintenance",
      "Security Patching",
      "Feature Enhancements Available",
    ],
  },
];

export default function SupportPlans() {
  return (
    <section className="mx-auto mt-28 max-w-7xl px-6 md:px-14 lg:px-24">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          ONGOING SUPPORT
        </p>

        <h2 className="mt-5 text-5xl font-semibold text-white">
          Support & Maintenance
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-white/50">
          Keep your website, software and cloud infrastructure secure,
          updated and performing at its best after launch.
        </p>
      </div>

      <div className="mt-16 grid gap-8 lg:grid-cols-3">
        {plans.map((plan, index) => {
          const Icon = plan.icon;

          return (
            <motion.div
              key={plan.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative overflow-hidden rounded-[2rem] border p-8 backdrop-blur-md md:backdrop-blur-xl transition-all duration-500 ${
                plan.featured
                  ? "border-[#B5892D]/40 bg-[#B5892D]/10 lg:scale-105"
                  : "border-white/10 bg-white/[0.03]"
              }`}
            >
              {plan.featured && (
                <div className="mb-6 inline-flex rounded-full border border-[#B5892D]/20 bg-[#B5892D]/15 px-4 py-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#B5892D]">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B5892D]/10">
                <Icon
                  size={30}
                  className="text-[#B5892D]"
                />
              </div>

              <h3 className="mt-8 text-3xl font-semibold text-white">
                {plan.title}
              </h3>

              <p className="mt-4 text-2xl font-medium text-[#B5892D]">
                {plan.price}
              </p>

              <p className="mt-5 text-white/50">
                {plan.description}
              </p>

              <div className="mt-8 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3"
                  >
                    <div className="h-2 w-2 rounded-full bg-[#B5892D]" />

                    <span className="text-white/70">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/get-started"
                className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#B5892D] px-6 py-3 text-sm font-medium text-[#191814]"
              >
                Discuss Support

                <ArrowRight size={16} />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <div className="mt-16 rounded-[2rem] border border-[#B5892D]/10 bg-gradient-to-r from-[#B5892D]/10 to-transparent p-8">
        <p className="text-white/60 leading-8">
          <span className="font-semibold text-white">
            Important:
          </span>{" "}
          Support plans include hosting management, maintenance,
          monitoring, backups, security updates and technical support.
          New features, redesigns and major functionality are quoted
          separately based on project requirements.
        </p>
      </div>
    </section>
  );
}