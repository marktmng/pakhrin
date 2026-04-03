"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import MobileNavbar from "./MobileNavbar";

export default function Navbar() {
  const pathname = usePathname();

  const publicLinks = [
    { href: "/what-we-do", label: "What we do" },
    { href: "/who-we-are", label: "Who we are" },
    { href: "/blog", label: "Blog" },
    { href: "/get-started", label: "Get started" },
    { href: "/collaboration", label: "Collaboration" },
    { href: "/career", label: "Career" },
  ];

  return (
    <nav className="w-full h-[150px] flex items-center justify-between px-7 md:px-20 relative">
      
      {/* Logo */}
      <Link href="/" className="flex items-center z-10 group">
        <Image
          src="/assets/gold-logo.png"
          alt="Pakhrin Logo"
          width={150}
          height={50}
          priority
          className="w-auto h-auto object-contain transition-all duration-300 group-hover:scale-105 group-hover:drop-shadow-[0_4px_10px_rgba(182,138,45,0.4)]"
        />
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-6 lg:gap-8 absolute left-1/2 -translate-x-1/2">
        {publicLinks.map((link) => {
          const isActive = pathname === link.href;

          return (
            <NavItem key={link.href} link={link} isActive={isActive} />
          );
        })}
      </div>

      {/* Mobile Navbar */}
      <div className="z-10">
        <MobileNavbar links={publicLinks} />
      </div>
    </nav>
  );
}

/* =========================
   Nav Item Component
========================= */

function NavItem({
  link,
  isActive,
}: {
  link: { href: string; label: string };
  isActive: boolean;
}) {
  const [direction, setDirection] = useState<"left" | "right">("left");
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={link.href}
      className="relative text-sm lg:text-base tracking-wide whitespace-nowrap"
      onMouseEnter={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const fromRight = e.clientX > rect.left + rect.width / 2;
        setDirection(fromRight ? "right" : "left");
        setHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Text */}
      <span
        className={`transition-colors duration-300 ${
          isActive
            ? "text-[#B68A2D]"
            : "text-[#191814] hover:text-[#B68A2D]"
        }`}
      >
        {link.label}
      </span>

      {/* Active Dot */}
      {isActive && (
        <span className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-1.5 h-1.5 rounded-full bg-[#B68A2D]" />
      )}

      {/* Animated Underline */}
      {!isActive && (
        <motion.span
          initial={{ scaleX: 0 }}
          animate={{
            scaleX: hovered ? 1 : 0,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#B68A2D]"
          style={{
            transformOrigin: direction === "left" ? "left" : "right",
          }}
        />
      )}
    </Link>
  );
}