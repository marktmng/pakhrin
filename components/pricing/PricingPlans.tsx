"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Starter",
    price: "From NZD $1,500",
    description:
      "Ideal for startups, local businesses and professionals launching their online presence.",
    features: [
      "Up to 5 Pages",
      "Responsive Design",
      "Contact Form",
      "Basic SEO Setup",
      "Website Deployment",
    ],
  },

  {
    name: "Growth",
    price: "From NZD $4,000",
    featured: true,
    description:
      "Designed for growing businesses requiring custom functionality and stronger digital presence.",
    features: [
      "Custom Website Design",
      "CMS Integration",
      "Advanced Animations",
      "SEO Optimization",
      "Analytics Setup",
      "Third-Party Integrations",
    ],
  },

  {
    name: "Enterprise",
    price: "Custom Quote",
    description:
      "Tailored software systems, cloud infrastructure and enterprise-grade digital solutions.",
    features: [
      "Custom Software Development",
      "Client Portals",
      "Cloud Infrastructure",
      "Automation Systems",
      "API Integrations",
      "Ongoing Support",
    ],
  },
];

export default function PricingPlans() {
  return (
    <div className="mx-auto max-w-7xl px-6 md:px-14 lg:px-24">
      <div className="grid gap-8 lg:grid-cols-3">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.1,
            }}
            className={`
              relative
              overflow-hidden
              rounded-[2rem]
              border
              p-8
              backdrop-blur-md
              md:backdrop-blur-xl
              transition-all
              duration-500

              ${
                plan.featured
                  ? "border-[#B5892D]/40 bg-[#B5892D]/10 lg:scale-105"
                  : "border-white/10 bg-white/[0.03]"
              }
            `}
          >
            {plan.featured && (
              <div className="mb-6 inline-flex rounded-full border border-[#B5892D]/20 bg-[#B5892D]/15 px-4 py-2">
                <span className="text-xs uppercase tracking-[0.25em] text-[#B5892D]">
                  Most Popular
                </span>
              </div>
            )}

            <h3 className="text-3xl font-semibold text-white">
              {plan.name}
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
                  <Check
                    size={18}
                    className="text-[#B5892D]"
                  />

                  <span className="text-white/70">
                    {feature}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/get-started"
              className="
                mt-10
                inline-flex
                items-center
                gap-3
                rounded-full
                bg-[#B5892D]
                px-6
                py-3
                text-sm
                font-medium
                text-[#191814]
              "
            >
              Start Project

              <ArrowRight size={16} />
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}