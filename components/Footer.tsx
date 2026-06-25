"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { useEffect, useState } from "react";

type PublicSettings = {
  linkedin?: string | null;
  instagram?: string | null;
  facebook?: string | null;
  youtube?: string | null;
};

function Footer() {

  const [settings, setSettings] =
  useState<PublicSettings | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadSettings() {
      try {
        const response =
    await fetch(
      "/api/settings/public",
      {
        signal: controller.signal,
      }
      );

        if (!response.ok) {
          console.error(
            `Settings API failed: ${response.status}`
            );

              return;
            }

            const data =
              await response.json();

              if (!controller.signal.aborted) {
                setSettings(data);
              }
            } catch (error) {
            if (
              error instanceof DOMException &&
              error.name === "AbortError"
            ) {
              return;
            }

            console.error(error);
      }
    }

    loadSettings();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <footer className="relative w-full overflow-hidden bg-[#EFDAAD] text-[#0E120E]">

      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,18,14,0.22),transparent_35%)] pointer-events-none" />

      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] bg-[#0E120E]/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="absolute bottom-[-10%] right-[-5%] w-[450px] h-[450px] bg-[#0E120E]/20 blur-[160px] rounded-full pointer-events-none" />

      {/* GRID */}
      <div
        className="
          absolute inset-0 opacity-[0.04]
          bg-[linear-gradient(to_right,#0E120E_1px,transparent_1px),linear-gradient(to_bottom,#0E120E_1px,transparent_1px)]
          bg-[size:80px_80px]
          pointer-events-none
        "
      />

      <div className="relative z-10 px-6 md:px-20 py-20 md:py-28">

        {/* HERO */}
        <div className="flex flex-col lg:flex-row justify-between gap-14">

          <div className="max-w-4xl">

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              viewport={{ once: true }}
              className="
                uppercase
                tracking-[0.3em]
                text-xs
                text-[#0E120E]/60
                mb-6
              "
            >
              Engineering The Digital Future
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="
                text-5xl
                md:text-7xl
                xl:text-[92px]
                font-semibold
                leading-[0.92]
                tracking-[-0.05em]
              "
            >
              Building
              <span className="block text-[#EFDAAD] [text-shadow:0_0_25px_rgba(14,18,14,0.25)]">
                refined digital
              </span>
              experiences.
            </motion.h2>

            <p
              className="
                mt-8
                max-w-2xl
                text-sm
                md:text-lg
                leading-relaxed
                text-[#0E120E]/70
              "
            >
              Pakhreen combines software engineering,
              modern interface design, cloud systems,
              and scalable infrastructure to create
              elegant digital products for the future.
            </p>
          </div>

          {/* CTA */}
          <div className="flex items-start lg:items-end">

            <Link
              href="/get-started"
              className="
                group
                relative
                overflow-hidden
                rounded-2xl
                border border-[#0E120E]/15
                bg-[#0E120E]
                px-8
                py-5
                text-[#EFDAAD]
                transition-all
                duration-500
                hover:scale-[1.03]
                hover:shadow-[0_20px_60px_rgba(14,18,14,0.28)]
              "
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#B68A2D]/0 via-[#B68A2D]/20 to-[#B68A2D]/0 translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-1000" />

              <span className="relative z-10 flex items-center gap-3 font-medium text-lg">
                Start a Project

                <ArrowUpRight
                  size={20}
                  className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </span>
            </Link>
          </div>
        </div>

        {/* GLASS PANEL */}
        <div
          className="
            relative
            mt-20
            rounded-[32px]
            border border-[#0E120E]/10
            bg-white/10
            backdrop-blur-2xl
            overflow-hidden
            shadow-[0_20px_80px_rgba(14,18,14,0.12)]
          "
        >

          <div
            className="
              absolute inset-0
              bg-gradient-to-br
              from-white/20
              via-transparent
              to-[#0E120E]/10
              pointer-events-none
            "
          />

          <div className="grid md:grid-cols-3 gap-12 p-10 md:p-14">

            {/* SOCIAL */}
            <div>

              <h3
                className="
                  text-sm
                  uppercase
                  tracking-[0.25em]
                  text-[#0E120E]/50
                  mb-8
                "
              >
                Social
              </h3>

              <div className="space-y-4">

                {[
                    {
                      name: "LinkedIn",
                      href: settings?.linkedin || "#",
                    },

                    {
                      name: "Instagram",
                      href: settings?.instagram || "#",
                    },

                    {
                      name: "Facebook",
                      href: settings?.facebook || "#",
                    },

                    {
                      name: "YouTube",
                      href: settings?.youtube || "#",
                    },

                    // {
                    //   name: "TikTok",
                    //   href: settings?.tiktok || "#",
                    // },
                  ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      group
                      w-full
                      flex
                      items-center
                      justify-between
                      rounded-2xl
                      border border-[#0E120E]/10
                      bg-[#EFDAAD]/20
                      px-5
                      py-4
                      transition-all
                      duration-300
                      hover:bg-[#B68A2D]
                      hover:shadow-[0_12px_30px_rgba(14,18,14,0.12)]
                      hover:-translate-y-1
                    "
                  >
                    <div className="flex items-center gap-4">

                      <div
                        className="
                          w-10
                          h-10
                          rounded-xl
                          bg-[#0E120E]
                          text-[#EFDAAD]
                          flex
                          items-center
                          justify-center
                          font-semibold
                        "
                      >
                        {item.name.charAt(0)}
                      </div>

                      <span className="font-medium">
                        {item.name}
                      </span>
                    </div>

                    <ArrowUpRight
                      size={18}
                      className="
                        transition-transform
                        duration-300
                        group-hover:-translate-y-1
                        group-hover:translate-x-1
                      "
                    />
                  </a>
                ))}
              </div>
            </div>

            {/* COMPANY */}
            <div>

              <h3
                className="
                  text-sm
                  uppercase
                  tracking-[0.25em]
                  text-[#0E120E]/50
                  mb-8
                "
              >
                Company
              </h3>

              <div className="flex flex-col gap-5 text-lg">

                {[
                  {
                    label: "Home",
                    href: "/",
                  },

                  {
                    label: "Blog",
                    href: "/blog",
                  },

                  {
                    label: "Contact",
                    href: "/get-started",
                  },

                  {
                    label: "Careers",
                    href: "/careers",
                  },
                ].map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    className="
                      group
                      flex
                      items-center
                      justify-between
                      border-b border-[#0E120E]/10
                      pb-4
                      transition-all
                      duration-300
                      hover:text-[#B68A2D]
                    "
                  >
                    <span>{item.label}</span>

                    <ArrowUpRight
                      size={18}
                      className="
                        opacity-0
                        -translate-x-2
                        transition-all
                        duration-300
                        group-hover:opacity-100
                        group-hover:translate-x-0
                      "
                    />
                  </Link>
                ))}
              </div>
            </div>

            {/* LEGAL */}
            <div className="flex flex-col justify-between">

              <div>

                <h3
                  className="
                    text-sm
                    uppercase
                    tracking-[0.25em]
                    text-[#0E120E]/50
                    mb-8
                  "
                >
                  Legal
                </h3>

                <div className="flex flex-col gap-5 text-lg">

                  <Link
                    href="/privacy-policy"
                    className="
                      group
                      flex
                      items-center
                      justify-between
                      border-b border-[#0E120E]/10
                      pb-4
                      transition-all
                      duration-300
                      hover:text-[#B68A2D]
                    "
                  >
                    <span>Privacy Policy</span>

                    <ArrowUpRight
                      size={18}
                      className="
                        opacity-0
                        -translate-x-2
                        transition-all
                        duration-300
                        group-hover:opacity-100
                        group-hover:translate-x-0
                      "
                    />
                  </Link>

                  <Link
                    href="/terms-and-conditions"
                    className="
                      group
                      flex
                      items-center
                      justify-between
                      border-b border-[#0E120E]/10
                      pb-4
                      transition-all
                      duration-300
                      hover:text-[#B68A2D]
                    "
                  >
                    <span>Terms & Conditions</span>

                    <ArrowUpRight
                      size={18}
                      className="
                        opacity-0
                        -translate-x-2
                        transition-all
                        duration-300
                        group-hover:opacity-100
                        group-hover:translate-x-0
                      "
                    />
                  </Link>
                </div>
              </div>

              <div className="mt-12">

                <div
                  className="
                    rounded-2xl
                    border border-[#0E120E]/10
                    bg-[#0E120E]
                    px-6
                    py-5
                    shadow-[0_15px_40px_rgba(14,18,14,0.18)]
                  "
                >
                  <p className="text-sm text-[#EFDAAD]/70">
                    PAKHREEN
                  </p>

                  <p className="mt-2 text-[#EFDAAD] text-lg leading-relaxed">
                    Software. Design.
                    Evolution.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div
          className="
            mt-10
            flex
            flex-col
            md:flex-row
            items-start
            md:items-center
            justify-between
            gap-4
            text-sm
          "
        >

          <p className="text-[#0E120E]/60">
            © Pakhreen. Crafted with innovation.
          </p>

          <p className="uppercase tracking-[0.25em] text-[#0E120E]/40">
            Crafted With Precision
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
