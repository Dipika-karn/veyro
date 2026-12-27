"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "Packages", href: "/packages" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full  bg-[#020A14]/70 backdrop-blur-xl">

      {/* MOBILE NAVBAR */}
      <div className="relative flex items-center justify-between px-5 py-3 md:hidden">

        {/* Logo */}

        <Link
          href="/"
          className="font-[family-name:var(--font-montserrat)] text-xl font-extrabold tracking-wide text-white"
        >
          VEYRO<span className="text-[#00B4FF]">.</span>
        </Link>

        <div className="flex items-center gap-3">
          {/* Contact Button */}
          <Link
            href="/contact"
            className="rounded-full bg-[#00B4FF] px-4 py-2 text-sm font-bold text-[#020A14] transition-colors duration-200 hover:bg-white"
          >
            Let's Talk ↗
          </Link>

          {/* Hamburger Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            className="rounded-lg border border-white/10 p-2 text-white transition-colors duration-200 hover:bg-white/10"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Animated Dropdown Menu */}
        <nav
          aria-label="Mobile navigation"
          aria-hidden={!isMenuOpen}
          className={`
            absolute left-4 right-4 top-full z-50 mt-2
            rounded-2xl border border-white/10
            bg-[#061A2F]/95 p-2 shadow-2xl
            backdrop-blur-xl
            transition-all duration-200 ease-out
            ${
              isMenuOpen
                ? "visible translate-y-0 opacity-100"
                : "invisible -translate-y-2 opacity-0 pointer-events-none"
            }
          `}
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => setIsMenuOpen(false)}
              className="
                block rounded-xl px-4 py-3
                text-sm font-medium text-[#CBD5E1]
                transition-colors duration-150
                hover:bg-[#00B4FF]/10
                hover:text-[#00B4FF]
              "
            >
              {link.name}
            </Link>
          ))}
        </nav>
      </div>

      {/* =========================
          DESKTOP NAVBAR
      ========================== */}

      <div className="mx-auto hidden max-w-9xl items-center justify-between px-5 py-6 md:flex lg:px-10">
        {/* Logo */}

        <Link
          href="/"
          className="font-[family-name:var(--font-montserrat)] text-xl font-extrabold tracking-wide text-white"
        >
          VEYRO<span className="text-[#00B4FF]">.</span>
        </Link>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main navigation"
          className="
                 flex items-center gap-6
                 rounded-full
                 border border-white/10
                 bg-white/5
                 p-1.5
                 backdrop-blur-md
               "
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="
                   rounded-full
                   px-3 py-2
                   text-sm font-medium
                   text-[#CBD5E1]
                   transition-all duration-300
                   hover:bg-[#00B4FF]/10
                  hover:text-[#00B4FF]
                 "
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* CTA Button */}

        <Link
          href="/contact"
          className="flex items-center gap-2 rounded-full bg-[#00B4FF] px-6 py-3 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-0.5 hover:bg-white"
        >
          Start a Project <span>↗</span>
        </Link>
      </div>
    </header>
  );
}
