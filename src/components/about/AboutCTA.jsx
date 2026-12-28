
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";

export default function AboutCTA() {
  return (
    <section
      className="relative overflow-hidden bg-[#061A2F] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* ==========================================
          1. BACKGROUND GLOW
          ========================================== */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0077B6]/15 blur-[140px]" />

      {/* ==========================================
          2. MAIN CONTAINER
          ========================================== */}
      <div className="relative mx-auto max-w-5xl">

        <div className="overflow-hidden rounded-3xl border border-[#00B4FF]/20 bg-[#020A14]/80 px-6 py-14 text-center shadow-2xl shadow-black/20 sm:px-12 sm:py-16 lg:px-20 lg:py-20">

          {/* Top badge */}
          <span className="inline-flex rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/5 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:text-xs">
            LET'S CREATE SOMETHING GREAT
          </span>

          {/* Heading */}
          <h2 className="mx-auto mt-6 max-w-3xl font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Have A Vision?
            <span className="block text-[#00B4FF]">
              Let's Bring It To Life.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8">
            Whether you're a creator, brand or business,
            let's work together to turn your ideas into
            engaging visual experiences.
          </p>

          {/* ==========================================
              3. CTA BUTTONS
              ========================================== */}
          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

            {/* Primary CTA */}
            <Link
              href="/contact"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-7 py-3.5 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-lg hover:shadow-[#00B4FF]/20 sm:w-auto"
            >
              Start A Project

              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            {/* Secondary CTA */}
            <Link
              href="/portfolio"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00B4FF]/60 hover:bg-[#00B4FF]/10 sm:w-auto"
            >
              Explore Our Work

              <MessageCircle
                size={17}
                className="text-[#00B4FF] transition-transform duration-300 group-hover:scale-110"
              />
            </Link>
          </div>

          {/* Bottom tagline */}
          <p className="mt-10 text-xs font-medium tracking-[0.15em] text-[#64748B]">
            YOUR VISION. OUR EDITS. GLOBAL REACH.
          </p>

        </div>
      </div>

      {/* ==========================================
          4. BOTTOM ACCENT
          ========================================== */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/40 to-transparent" />
    </section>
  );
}
