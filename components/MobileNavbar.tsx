"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type Props = {
  links: { href: string; label: string }[];
};

export default function MobileNavbar({ links }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      {/* Toggle Button */}
      <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-8 h-8 flex items-center justify-center text-[#B68A2D]"
        >
          <motion.span
            animate={{
              rotate: isOpen ? 45 : 0,
              y: isOpen ? 0 : -6,
            }}
            transition={{ duration: 0.3 }}
            className="absolute w-7 h-[2px] bg-[#B68A2D] rounded-full"
          />

          <motion.span
            animate={{
              opacity: isOpen ? 0 : 1,
            }}
            transition={{ duration: 0.2 }}
            className="absolute w-7 h-[2px] bg-[#B68A2D] rounded-full"
          />

          <motion.span
            animate={{
              rotate: isOpen ? -45 : 0,
              y: isOpen ? 0 : 6,
            }}
            transition={{ duration: 0.3 }}
            className="absolute w-7 h-[2px] bg-[#B68A2D] rounded-full"
          />
        </button>

      {/* Menu */}
      {isOpen && (
        <div className="absolute top-[110px] left-0 w-full bg-[#EFDAAD] flex flex-col items-center py-6 gap-6 z-50 shadow-md">
          
          {links.map((link) => {
            const isActive = pathname === link.href;

            return (
              <MobileNavItem
                key={link.href}
                link={link}
                isActive={isActive}
                onClick={() => setIsOpen(false)}
              />
            );
          })}

        </div>
      )}
    </div>
  );
}

/* =========================
   Mobile Nav Item (Same UI)
========================= */

function MobileNavItem({
  link,
  isActive,
  onClick,
}: {
  link: { href: string; label: string };
  isActive: boolean;
  onClick: () => void;
}) {
  const [pressed, setPressed] = useState(false);

  return (
    <Link
      href={link.href}
      onClick={onClick}
      onTouchStart={() => setPressed(true)}
      onTouchEnd={() => setPressed(false)}
      className="relative text-lg tracking-wide"
    >
      {/* Text */}
      <span
        className={`transition-colors duration-300 ${
          isActive
            ? "text-[#B68A2D]"
            : "text-[#191814]"
        }`}
      >
        {link.label}
      </span>

      {/* Active Dot */}
      {isActive && (
        <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-1.5 h-1.5 rounded-full bg-[#B68A2D]" />
      )}

      {/* Underline */}
      <motion.span
        initial={{ scaleX: 0 }}
        animate={{
          scaleX: pressed || isActive ? 1 : 0,
        }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B68A2D]"
        style={{
          transformOrigin: "left",
        }}
      />
    </Link>
  );
}