"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Props = {
  links: { href: string; label: string }[];
};

export default function MobileNavbar({ links }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [lightSection, setLightSection] = useState(false);

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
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

      setLightSection(isLight);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="lg:hidden">

      {/* =========================
          Toggle Button
      ========================= */}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-10 h-10 flex items-center justify-center z-[60]"
      >

        {/* Top Line */}
        <motion.span
          animate={{
            rotate: isOpen ? 45 : 0,
            y: isOpen ? 0 : -7,
          }}
          transition={{
            duration: 0.3,
            ease: "easeInOut",
          }}
          className={`
            absolute w-7 h-[2px] rounded-full
            ${
              lightSection
                ? "bg-[#191814]"
                : "bg-[#D4A63F]"
            }
          `}
        />

        {/* Middle Line */}
        <motion.span
          animate={{
            opacity: isOpen ? 0 : 1,
            scaleX: isOpen ? 0 : 1,
          }}
          transition={{
            duration: 0.2,
          }}
          className={`
            absolute w-7 h-[2px] rounded-full
            ${
              lightSection
                ? "bg-[#191814]"
                : "bg-[#D4A63F]"
            }
          `}
        />

        {/* Bottom Line */}
        <motion.span
          animate={{
            rotate: isOpen ? -45 : 0,
            y: isOpen ? 0 : 7,
          }}
          transition={{
            duration: 0.3,
            ease: "easeInOut",
          }}
          className={`
            absolute w-7 h-[2px] rounded-full
            ${
              lightSection
                ? "bg-[#191814]"
                : "bg-[#D4A63F]"
            }
          `}
        />

      </button>

      {/* =========================
          Mobile Menu
      ========================= */}

      <AnimatePresence>

        {isOpen && (
          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`
              fixed top-[85px] left-0 w-full
              backdrop-blur-2xl
              border-t
              z-50
              ${
                lightSection
                  ? "bg-[#C1932E]/95 border-black/10"
                  : "bg-black/90 border-white/10"
              }
            `}
          >

            {/* Menu Container */}
            <div className="flex flex-col items-center py-10 gap-8">

              {links.map((link, index) => {
                const isActive =
                  pathname === link.href;

                return (
                  <motion.div
                    key={link.href}
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: index * 0.08,
                      duration: 0.35,
                    }}
                  >
                    <MobileNavItem
                      link={link}
                      isActive={isActive}
                      lightSection={lightSection}
                      onClick={() =>
                        setIsOpen(false)
                      }
                    />
                  </motion.div>
                );
              })}

            </div>

          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}

/* =========================
   Mobile Nav Item
========================= */

function MobileNavItem({
  link,
  isActive,
  lightSection,
  onClick,
}: {
  link: {
    href: string;
    label: string;
  };
  isActive: boolean;
  lightSection: boolean;
  onClick: () => void;
}) {
  const [pressed, setPressed] =
    useState(false);

  return (
    <Link
      href={link.href}
      onClick={onClick}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className="
        relative
        text-[22px]
        tracking-wide
        font-medium
      "
    >

      {/* Text */}
      <span
        className={`
          transition-colors duration-300
          ${
            isActive
              ? "text-[#D4A63F]"
              : lightSection
              ? "text-[#191814]"
              : "text-white"
          }
        `}
      >
        {link.label}
      </span>

      {/* Active Dot */}
      {isActive && (
        <motion.span
          layoutId="mobileActiveDot"
          className="
            absolute left-1/2 -translate-x-1/2 -bottom-3
            w-1.5 h-1.5 rounded-full
            bg-[#D4A63F]
          "
        />
      )}

      {/* Underline */}
      <motion.span
        initial={{
          scaleX: 0,
        }}
        animate={{
          scaleX:
            pressed || isActive ? 1 : 0,
        }}
        transition={{
          duration: 0.25,
          ease: "easeOut",
        }}
        className="
          absolute left-0 right-0 -bottom-1
          h-[2px] bg-[#D4A63F]
        "
        style={{
          transformOrigin: "left",
        }}
      />

    </Link>
  );
}