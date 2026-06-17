"use client";

import { motion } from "framer-motion";
import {
    ArrowRight,
    Cloud,
    Code2,
    Palette,
    ShoppingBag,
} from "lucide-react";
import Link from "next/link";

const services = [
  {
    title: "Software Development",
    label: "SOFTWARE",
    price: "$8,000+",
    icon: Code2,
    description:
      "Custom web applications, portals and business systems built for scale.",
  },

  {
    title: "Cloud & DevOps",
    label: "CLOUD",
    price: "$120–180/hr",
    icon: Cloud,
    description:
      "Cloud infrastructure, CI/CD pipelines and deployment automation.",
  },

  {
    title: "E-Commerce Solutions",
    label: "ECOMMERCE",
    price: "$4,000+",
    icon: ShoppingBag,
    description:
      "Shopify stores and ecommerce platforms focused on growth and conversions.",
  },

  {
    title: "Web & Digital Design",
    label: "DESIGN",
    price: "$1,500+",
    icon: Palette,
    description:
      "Premium UI/UX, branding systems and digital experiences.",
  },
];

export default function ServicePricing() {
  return (
    <div className="mx-auto mt-28 max-w-7xl px-6 md:px-14 lg:px-24">
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-[#B5892D]/70">
          SERVICE INVESTMENT
        </p>

        <h2 className="mt-5 text-5xl font-semibold text-white">
          Service Pricing
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg text-white/50">
          Flexible pricing designed for
          businesses, startups and enterprise
          organizations.
        </p>
      </div>

      <div className="mt-16 grid gap-8 md:grid-cols-2">
        {services.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.div
              key={service.title}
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
              className="
                group
                relative
                overflow-hidden
                rounded-[2rem]
                border
                border-[#B5892D]/10
                bg-white/[0.03]
                p-10
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-[#B5892D]/40
              "
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#B5892D]/10 blur-3xl" />

              <div className="relative">
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#B5892D]/10">
                    <Icon
                      size={28}
                      className="text-[#B5892D]"
                    />
                  </div>

                  <span className="text-[11px] tracking-[0.35em] text-[#B5892D]/60">
                    {service.label}
                  </span>
                </div>

                <h3 className="text-3xl font-semibold text-white">
                  {service.title}
                </h3>

                <p className="mt-4 text-white/50">
                  {service.description}
                </p>

                <div className="mt-10">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/30">
                    Starting Investment
                  </p>

                  <h4 className="mt-2 text-5xl font-semibold text-[#B5892D]">
                    {service.price}
                  </h4>
                </div>

                <Link
                  href="/get-started"
                  className="mt-8 inline-flex items-center gap-3 text-sm uppercase tracking-[0.25em] text-[#B5892D]"
                >
                  Request Quote

                  <ArrowRight size={15} />
                </Link>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}