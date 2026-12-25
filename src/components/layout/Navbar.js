
import Link from "next/link";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "Packages", href: "/packages" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#020A14]/95 backdrop-blur-xl">

      {/* =========================
          MOBILE NAVBAR
      ========================== */}

      <div className="block md:hidden">

        {/* Logo and Contact Button */}

        <div className="flex items-center justify-between px-5 py-4">

          <Link
            href="/"
            className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold tracking-widest text-white"
          >
            VEYRO<span className="text-[#00B4FF]">.</span>
          </Link>

          <Link
            href="/contact"
            className="rounded-full bg-[#00B4FF] px-4 py-2 text-sm font-bold text-[#020A14] transition-colors duration-300 hover:bg-white"
          >
            Let's Talk ↗
          </Link>

        </div>

        {/* Scrollable Navigation Links */}

        <nav
          aria-label="Mobile navigation"
          className="flex gap-2 overflow-x-auto px-5 pb-3 whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="shrink-0 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-[#CBD5E1] transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-white"
            >
              {link.name}
            </Link>
          ))}

        </nav>

      </div>

      {/* =========================
          DESKTOP NAVBAR
      ========================== */}

      <div className="mx-auto hidden max-w-7xl items-center justify-between px-8 py-5 md:flex lg:px-12">

        {/* Logo */}

        <Link
          href="/"
          className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-widest text-white"
        >
          VEYRO<span className="text-[#00B4FF]">.</span>
        </Link>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-6 lg:gap-8"
        >

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[#CBD5E1] transition-colors duration-300 hover:text-[#00B4FF]"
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
