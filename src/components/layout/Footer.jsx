
import Link from "next/link";

import {
  FaInstagram,
  FaYoutube,
  FaLinkedin,
} from "react-icons/fa";

// ==========================================
// FOOTER NAVIGATION DATA
// ==========================================

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

// ==========================================
// SOCIAL MEDIA DATA
// ==========================================

// Replace these URLs with your actual social profiles.

const socialLinks = [
  {
    name: "YouTube",
    href: "https://youtube.com/",
    icon: FaYoutube,
  },
  {
    name: "Instagram",
    href: "https://instagram.com/",
    icon: FaInstagram,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/",
    icon: FaLinkedin,
  },
];

// ==========================================
// FOOTER COMPONENT
// ==========================================

export default function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/10 bg-[#020A14]"
    >

      {/* ================================= */}
      {/* MAIN FOOTER CONTENT */}
      {/* ================================= */}

      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 lg:px-12">

        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row">

          {/* ================================= */}
          {/* BRAND LOGO AND TAGLINE */}
          {/* ================================= */}

          <div className="flex flex-col items-center gap-2 lg:items-start">

            <Link href="/" className="inline-block">

              <span className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold tracking-wide text-white">
                VEYRO<span className="text-[#00B4FF]">.</span>
              </span>

            </Link>

            <p className="text-xs text-[#CBD5E1]">
              Your Vision. Our Edits.
            </p>

          </div>

          {/* ================================= */}
          {/* QUICK NAVIGATION */}
          {/* ================================= */}

          <nav aria-label="Footer navigation">

            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">

              {quickLinks.map((link) => (
                <li key={link.name}>

                  <Link
                    href={link.href}
                    className="text-sm text-[#CBD5E1] transition-colors duration-200 hover:text-[#00B4FF]"
                  >
                    {link.name}
                  </Link>

                </li>
              ))}

            </ul>

          </nav>

          {/* ================================= */}
          {/* SOCIAL LINKS AND EMAIL */}
          {/* ================================= */}

          <div className="flex flex-col items-center gap-5 sm:flex-row">

            {/* Social media icons */}

            <div className="flex items-center gap-5">

              {socialLinks.map((social) => {

                const Icon = social.icon;

                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="text-white transition-all duration-300 hover:-translate-y-1 hover:text-[#00B4FF]"
                  >

                    <Icon size={19} />

                  </a>
                );

              })}

            </div>

            {/* Vertical divider */}

            <div className="hidden h-6 w-px bg-white/15 sm:block" />

            {/* Email address */}

            <a
              href="mailto:hello@veyro.com"
              className="text-sm text-[#CBD5E1] transition-colors duration-200 hover:text-[#00B4FF]"
            >
              hello@veyro.com
            </a>

          </div>

        </div>

        {/* ================================= */}
        {/* FOOTER DIVIDER */}
        {/* ================================= */}

        <div className="my-8 h-px w-full bg-white/10" />

        {/* ================================= */}
        {/* BOTTOM FOOTER */}
        {/* ================================= */}

        <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">

          {/* Copyright */}

          <p className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} VEYRO. All rights reserved.
          </p>

          {/* Legal links */}

          <div className="flex items-center gap-5">

            <Link
              href="/privacy-policy"
              className="text-xs text-[#94A3B8] transition-colors duration-200 hover:text-[#00B4FF]"
            >
              Privacy Policy
            </Link>

            <span className="h-3 w-px bg-white/20" />

            <Link
              href="/terms"
              className="text-xs text-[#94A3B8] transition-colors duration-200 hover:text-[#00B4FF]"
            >
              Terms of Service
            </Link>

          </div>

        </div>

      </div>

    </footer>
  );
}
