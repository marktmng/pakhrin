"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import MobileNavbar from "./MobileNavbar";

const publicLinks = [
  { href: "/what-we-do", label: "What we do" },
  { href: "/who-we-are", label: "Who we are" },
  { href: "/why-pakhreen", label: "Why pakhreen" },
  { href: "/blog", label: "Blog" },
  { href: "/get-started", label: "Get started" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [lightSection, setLightSection] = useState(false);
  const scrolledRef = useRef(false);
  const lightSectionRef = useRef(false);

  useEffect(() => {
    let frame = 0;

    const updateNavState = () => {
      frame = 0;

      const nextScrolled = window.scrollY > 20;

      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      const lightSections = document.querySelectorAll(
        "[data-navbar-theme='light']"
      );

      let isLight = false;

      lightSections.forEach((section) => {
        const rect = section.getBoundingClientRect();

        if (rect.top <= 120 && rect.bottom >= 120) {
          isLight = true;
        }
      });

      if (isLight !== lightSectionRef.current) {
        lightSectionRef.current = isLight;
        setLightSection(isLight);
      }
    };

    const handleScroll = () => {
      if (frame) return;

      frame = window.requestAnimationFrame(updateNavState);
    };

    updateNavState();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }

      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <motion.nav
      initial={{ y: -120, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        fixed top-0 left-0 z-50 w-full
        transition-all duration-500
        ${
          scrolled
            ? `
              h-[85px]
              backdrop-blur-xl
              border-b
              shadow-[0_8px_30px_rgba(0,0,0,0.15)]
              ${
                lightSection
                  ? "bg-[#C1932E]/80 border-black/10"
                  : "bg-black/30 border-white/10"
              }
            `
            : "h-[110px] bg-transparent"
        }
      `}
    >
      <div className="w-full h-full flex items-center px-7 md:px-20 relative">

        {/* =========================
            Logo
        ========================= */}

        <div className="flex-shrink-0 lg:pr-10 flex items-center h-full">
          <Link
            href="/"
            className="group relative flex items-center justify-center h-full"
          >
            <motion.div
              whileHover={{
                scale: 1.04,
              }}
              transition={{
                duration: 0.35,
                ease: "easeOut",
              }}
              className="
                relative
                w-[210px]
                h-[70px]
                px-4
                overflow-hidden
                flex
                items-center
                justify-center
              "
            >

              {/* Dark Logo */}
              <Image
                src="/assets/darkLogo.png"
                alt="Pakhrin Logo"
                width={170}
                height={55}
                sizes="170px"
                priority
                className="
                  absolute inset-0
                  w-[85%]
                  h-[85%]
                  mx-auto
                  my-auto
                  object-contain
                  object-center
                "
              />

              {/* Gold Blend */}
              <motion.div
                animate={{
                  opacity: [0.2, 0.85, 0.2],
                  scale: [1, 1.01, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute inset-0"
              >
                <Image
                  src="/assets/goldLogo.png"
                  alt="Pakhrin Gold Logo"
                  width={170}
                  height={55}
                  sizes="170px"
                  priority
                  className="
                    absolute inset-0
                    w-[85%]
                    h-[85%]
                    mx-auto
                    my-auto
                    object-contain
                    object-center
                    mix-blend-screen
                  "
                />
              </motion.div>

              {/* Shine Sweep */}
              <motion.div
                animate={{
                  x: ["-180%", "250%"],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute
                  top-0
                  left-0
                  h-full
                  w-[35%]
                  bg-gradient-to-r
                  from-transparent
                  via-white/20
                  to-transparent
                  skew-x-[-20deg]
                "
              />

              {/* Hover Glow */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{
                  opacity: 1,
                }}
                transition={{
                  duration: 0.3,
                }}
                className="
                  absolute
                  inset-0
                  rounded-full
                  shadow-[0_0_35px_rgba(182,138,45,0.35)]
                "
              />

              {/* Magnetic Light */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{
                  opacity: 1,
                  scale: 1.15,
                }}
                transition={{
                  duration: 0.4,
                  ease: "easeOut",
                }}
                className="
                  absolute
                  inset-0
                  bg-[radial-gradient(circle_at_center,rgba(182,138,45,0.18),transparent_70%)]
                "
              />

            </motion.div>
          </Link>
        </div>

        {/* =========================
            Desktop Nav
        ========================= */}

        <div className="hidden lg:flex flex-1 justify-center">
          <div className="flex items-center gap-10 xl:gap-14 max-w-[800px] w-full justify-center">
            {publicLinks.map((link) => {
              const isActive = pathname === link.href;

              return (
                <NavItem
                  key={link.href}
                  link={link}
                  isActive={isActive}
                  lightSection={lightSection}
                />
              );
            })}
          </div>
        </div>
        <div className="hidden lg:flex items-center gap-3 ml-10">
  <Link
    href="/sign-in"
    className="
      rounded-full
      border
      border-white/10
      px-5
      py-2.5
      text-sm
      text-white
      hover:border-[#D4A63F]
    "
  >
    Sign In
  </Link>

  <Link
    href="/sign-up"
    className="
      rounded-full
      bg-[#D4A63F]
      px-5
      py-2.5
      text-sm
      font-medium
      text-[#191814]
    "
  >
    Sign Up
  </Link>
</div>

        {/* =========================
            Mobile Nav
        ========================= */}

        <div className="flex-shrink-0 lg:pl-10 ml-auto">
          <MobileNavbar
            links={publicLinks}
            lightSection={lightSection}
          />
        </div>

      </div>
    </motion.nav>
  );
}

/* =========================
   Nav Item
========================= */

function NavItem({
  link,
  isActive,
  lightSection,
}: {
  link: {
    href: string;
    label: string;
  };
  isActive: boolean;
  lightSection: boolean;
}) {
  const [direction, setDirection] =
    useState<"left" | "right">("left");

  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={link.href}
      className="
        relative
        text-sm lg:text-base
        tracking-wide
        whitespace-nowrap
      "
      onMouseEnter={(e) => {
        const rect =
          e.currentTarget.getBoundingClientRect();

        const fromRight =
          e.clientX > rect.left + rect.width / 2;

        setDirection(
          fromRight ? "right" : "left"
        );

        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
    >

      {/* Nav Text */}
      <span
        className={`
          transition-colors duration-300
          font-medium
          ${
            isActive
              ? "text-[#D4A63F]"
              : lightSection
              ? "text-[#191814] hover:text-[#D4A63F]"
              : "text-white hover:text-[#D4A63F]"
          }
        `}
      >
        {link.label}
      </span>

      {/* Active Dot */}
      {isActive && (
        <motion.span
          layoutId="activeDot"
          className="
            absolute left-1/2 -translate-x-1/2 -bottom-2
            w-1.5 h-1.5 rounded-full
            bg-[#D4A63F]
          "
        />
      )}

      {/* Hover Underline */}
      {!isActive && (
        <motion.span
          initial={{
            scaleX: 0,
          }}
          animate={{
            scaleX: hovered ? 1 : 0,
          }}
          transition={{
            duration: 0.3,
            ease: "easeOut",
          }}
          className="
            absolute left-0 right-0 -bottom-1
            h-[2px] bg-[#D4A63F]
          "
          style={{
            transformOrigin:
              direction === "left"
                ? "left"
                : "right",
          }}
        />
      )}

    </Link>
  );
}
