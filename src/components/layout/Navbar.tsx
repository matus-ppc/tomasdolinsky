"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Leaf } from "lucide-react";
import clsx from "clsx";

const navLinks = [
  { name: "Domov", href: "/" },
  { name: "Služby", href: "/sluzby" },
  { name: "Realizácie", href: "/realizacie" },
  { name: "Proces", href: "/proces" },
  { name: "Kontakt", href: "/kontakt" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={clsx(
        "fixed w-full z-50 transition-all duration-500",
        isScrolled
          ? "bg-off-white/95 backdrop-blur-md shadow-sm py-4"
          : "bg-gradient-to-b from-black/40 to-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          {/* Inline SVG Logo - TD monogram with leaf */}
          <svg
            width="36" height="36" viewBox="0 0 36 36" fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="transition-all duration-300 flex-shrink-0"
          >
            {/* Leaf shape */}
            <path
              d="M18 4 C12 4, 6 10, 6 18 C6 24, 10 30, 18 32 C26 30, 30 24, 30 18 C30 10, 24 4, 18 4 Z"
              className={clsx("transition-colors duration-300", isScrolled ? "fill-hunter" : "fill-off-white")}
              opacity="0.15"
            />
            {/* T letter */}
            <text
              x="8" y="25"
              fontFamily="Georgia, serif"
              fontSize="20"
              fontWeight="bold"
              className={clsx("transition-colors duration-300", isScrolled ? "fill-hunter" : "fill-off-white")}
            >T</text>
            {/* D letter */}
            <text
              x="19" y="25"
              fontFamily="Georgia, serif"
              fontSize="20"
              fontWeight="bold"
              fill="#C4874A"
            >D</text>
          </svg>
          <span className={clsx(
            "font-serif text-2xl font-bold tracking-wide transition-colors duration-300 group-hover:text-terracotta",
            isScrolled ? "text-hunter" : "text-off-white drop-shadow-md"
          )}>
            Tomáš Dolinský
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                "text-sm font-medium transition-colors hover:text-terracotta",
                pathname === link.href
                  ? "text-terracotta font-semibold"
                  : isScrolled ? "text-hunter" : "text-off-white drop-shadow-sm"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="/kontakt"
            className={clsx(
              "px-6 py-2 rounded-full text-sm font-medium transition-colors shadow-sm",
              isScrolled
                ? "bg-hunter text-off-white hover:bg-terracotta"
                : "bg-off-white/20 backdrop-blur-sm border border-off-white/50 text-off-white hover:bg-off-white hover:text-hunter"
            )}
          >
            Mám záujem
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={clsx("md:hidden focus:outline-none transition-colors", isScrolled ? "text-hunter" : "text-off-white drop-shadow-sm")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <div
        className={clsx(
          "md:hidden absolute top-full left-0 w-full bg-off-white shadow-md transition-all duration-300 overflow-hidden",
          isOpen ? "max-h-96 py-4" : "max-h-0 py-0"
        )}
      >
        <div className="flex flex-col px-6 gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={clsx(
                "text-lg font-medium transition-colors hover:text-terracotta",
                pathname === link.href ? "text-terracotta font-semibold" : "text-hunter"
              )}
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
