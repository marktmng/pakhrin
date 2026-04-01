"use client";

import Link from "next/link";
import { useState } from "react";

type Props = {
  links: { href: string; label: string }[];
};

export default function MobileNavbar({ links }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-2xl text-[#B68A2D] hover:text-[#B68A2D]/50 transition-colors"
      >
        ☰
      </button>

      {/* Menu */}
      {isOpen && (
        <div className="absolute bg-[#EFDAAD] top-16 left-0 w-full flex flex-col items-center py-7 pt-20 gap-4 z-50">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-[#191814] hover:text-[#B68A2D] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}