"use client";

import Link from "next/link";

function Footer() {
  return (
    <footer className="w-full bg-[#EFDAAD] text-[#191814] px-6 md:px-20 py-16">
      
      <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-16">
        
        {/* LEFT - SOCIAL */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Social</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-[#B68A2D] transition cursor-pointer">LinkedIn</li>
            <li className="hover:text-[#B68A2D] transition cursor-pointer">Facebook</li>
            <li className="hover:text-[#B68A2D] transition cursor-pointer">YouTube</li>
            <li className="hover:text-[#B68A2D] transition cursor-pointer">Instagram</li>
          </ul>
        </div>

        {/* DIVIDER */}
        <div className="hidden md:block w-px bg-black/40" />

        {/* MIDDLE - CONTACT / CAREERS */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Company</h3>
          <div className="space-y-2 text-sm">
            <Link
              href="/get-started"
              className="block hover:text-[#B68A2D] transition"
            >
              Contact
            </Link>

            <Link
              href="/jobs"
              className="block hover:text-[#B68A2D] transition"
            >
              Careers
            </Link>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="hidden md:block w-px bg-black/40" />

        {/* RIGHT - LEGAL */}
        <div className="flex flex-col justify-between text-sm">
          
          <div>
            <p className="hover:text-[#B68A2D] transition cursor-pointer">
              Privacy policy
            </p>
          </div>

          <p className="mt-10 md:mt-20">
            Copyright © 2026 Pakhrin
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;