
import Link from "next/link";

// ==========================================
// PORTFOLIO CTA COMPONENT
// ==========================================

export default function PortfolioCTA() {
  return (

    <section className="px-5 pb-16 pt-4 sm:px-8 sm:pb-20 lg:px-12">

      <div className="relative mx-auto flex max-w-[1540px] flex-col items-center justify-between gap-7 overflow-hidden rounded-2xl border border-[#00B4FF]/50 bg-[#061A2F] px-5 py-8 sm:rounded-3xl sm:px-10 sm:py-10 lg:flex-row lg:gap-8 lg:px-14 lg:py-12">

        {/* ================================= */}
        {/* DECORATIVE BACKGROUND */}
        {/* ================================= */}

        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#0077B6]/30 blur-[100px]" />

        <div className="pointer-events-none absolute -bottom-40 right-20 h-80 w-80 rounded-full border border-[#00B4FF]/20" />

        {/* ================================= */}
        {/* CTA TEXT AND ICON */}
        {/* ================================= */}

        <div className="relative z-10 flex w-full flex-col items-center gap-5 sm:flex-row sm:gap-6 lg:w-auto">

          {/* Play icon */}

          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#00B4FF]/50 bg-[#00B4FF]/10 text-2xl text-[#00B4FF] sm:h-16 sm:w-16">

            ▶

          </div>

          {/* Vertical divider */}

          <div className="hidden h-16 w-px bg-[#00B4FF]/40 sm:block" />

          {/* CTA heading */}

          <div className="text-center sm:text-left">

            <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl">

              Ready to Start Your Project?

            </h2>

            <p className="mt-2 text-xs leading-6 text-[#CBD5E1] sm:text-sm lg:text-base">

              Let's turn your ideas into stunning visual stories.

            </p>

          </div>

        </div>

        {/* ================================= */}
        {/* CTA BUTTONS */}
        {/* ================================= */}

        <div className="relative z-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-4">

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-6 py-3.5 text-xs font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white sm:px-7 sm:py-4 sm:text-sm"
          >

            Start Project <span>→</span>

          </Link>

          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#00B4FF] px-6 py-3.5 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#00B4FF]/10 hover:text-[#00B4FF] sm:px-7 sm:py-4 sm:text-sm"
          >

            Explore Our Services <span>→</span>

          </Link>

        </div>

      </div>

    </section>

  );
}
