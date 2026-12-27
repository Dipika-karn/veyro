
import Link from "next/link";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Services", href: "/services" },
  { name: "Packages", href: "/packages" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const services = [
  { name: "Short-Form Editing", href: "/packages/short-form" },
  { name: "Long-Form Editing", href: "/packages/long-form" },
  { name: "Podcast Editing", href: "/packages/podcast" },
  { name: "Brand Videos", href: "/packages/brand" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#020A14]">

      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-12">

        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-wider text-white">
                VEYRO<span className="text-[#00B4FF]">.</span>
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-7 text-[#CBD5E1]">
              Your Vision. Our Edits. Global Reach.
              <br />
              Transforming raw footage into engaging visual stories
              for creators, brands, and businesses.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#00B4FF] transition-colors hover:text-white"
            >
              Let's work together
              <span>↗</span>
            </Link>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Quick Links
            </h3>

            <ul className="space-y-4">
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
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-sm font-bold uppercase tracking-widest text-white">
              Our Services
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li key={service.name}>
                  <Link
                    href={service.href}
                    className="text-sm text-[#CBD5E1] transition-colors duration-200 hover:text-[#00B4FF]"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="my-10 h-px w-full bg-white/10" />

        {/* Bottom footer */}
        <div className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
{/* 
          <p className="text-xs text-[#94A3B8]">
            © {new Date().getFullYear()} VEYRO. All rights reserved.
          </p> */}

          <a
            href="#"
            className="text-xs text-[#94A3B8] transition-colors hover:text-[#00B4FF]"
          >
            Back to top ↑
          </a>

        </div>

      </div>
    </footer>
  );
}
