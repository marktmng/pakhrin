import Image from "next/image";
import Link from "next/link";
import MobileNavbar from "./MobileNavbar";

export default function Navbar() {
  const publicLinks = [
    { href: "/what-we-do", label: "What we do" },
    { href: "/who-we-are", label: "Who we are" },
    { href: "/get-started", label: "Get started" },
    { href: "/blog", label: "Blog" },
    { href: "/collaboration", label: "Collaboration" },
    { href: "/career", label: "Career" },
  ];

  return (
   <nav className="w-full h-[150px] flex items-center justify-between px-7 md:px-20 relative">
  
  {/* Logo */}
  <Link href="/" className="flex items-center z-10">
    <Image
  src="/assets/gold-logo.png"
  alt="Pakhrin Logo"
  width={150}
  height={50}
  priority
  className="w-auto h-auto object-contain hover:shadow-md transition-shadow"
/>
  </Link>

  {/* Centered Desktop Links */}
  <div className="hidden md:flex items-center gap-4 lg:gap-6 absolute left-1/2 -translate-x-1/2">
  {publicLinks.map((link) => (
    <Link
      key={link.href}
      href={link.href}
      className="text-sm lg:text-base text-[#191814] hover:text-[#B68A2D] transition-colors whitespace-nowrap"
    >
      {link.label}
    </Link>
  ))}
</div>

  {/* Mobile Navbar */}
  <div className="z-10">
    <MobileNavbar links={publicLinks} />
  </div>

</nav>
  );
}