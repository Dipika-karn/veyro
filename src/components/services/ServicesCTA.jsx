
import Link from "next/link";

export default function ServicesCTA() {
  return (
    <section className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#00B4FF]/40 bg-[#061A2F] shadow-[0_0_30px_rgba(0,180,255,0.08)]">

        {/* Decorative Blue Glow */}

        <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#0077B6]/30 blur-[100px]" />

        {/* CTA Content */}

        <div className="relative z-10 flex flex-col items-start gap-8 p-7 sm:p-10 md:flex-row md:items-center md:justify-between lg:p-12">

          {/* CTA Text */}

          <div className="max-w-xl">

            <span className="text-xs font-bold tracking-[0.2em] text-[#00B4FF]">
              EXPLORE OUR WORK
            </span>

            <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold sm:text-3xl lg:text-4xl">
              Want to See Our Work?
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#CBD5E1] sm:text-base">
              Explore our portfolio and discover the creative
              possibilities for your next project.
            </p>

          </div>

          {/* CTA Button */}

          <Link
            href="/portfolio"
            className="inline-flex h-12 w-full max-w-[220px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#00B4FF] px-6 text-sm font-bold text-white transition-all duration-300 hover:bg-[#00B4FF] hover:text-[#020A14] hover:shadow-[0_0_25px_rgba(0,180,255,0.25)] sm:w-auto"
          >
            View Portfolio
            <span>→</span>
          </Link>

        </div>
      </div>
    </section>
  );
}
