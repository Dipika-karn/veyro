
import Link from "next/link";

export default function PortfolioCTA() {
  return (
    <section className="px-5 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-12">

      <div className="relative mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl border border-[#00B4FF]/50 bg-[#061A2F] px-6 py-10 sm:px-10 lg:flex-row lg:px-14 lg:py-12">

        {/* Decorative glow */}
        <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-[#0077B6]/30 blur-[100px]" />

        <div className="relative z-10 flex flex-col items-center gap-6 sm:flex-row sm:text-left">

          {/* Decorative icon */}
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#00B4FF]/50 bg-[#00B4FF]/10 text-3xl text-[#00B4FF]">
            ▶
          </div>

          <div className="hidden h-16 w-px bg-[#00B4FF]/40 sm:block" />

          <div className="text-center sm:text-left">
            <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-white sm:text-3xl">
              Ready to Start Your Project?
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#CBD5E1] sm:text-base">
              Let's turn your ideas into stunning visual stories.
            </p>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="relative z-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-7 py-4 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Start Project <span>→</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-[#00B4FF] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#00B4FF]/10 hover:text-[#00B4FF]"
          >
            Explore Our Services <span>→</span>
          </Link>

        </div>
      </div>
    </section>
  );
}
