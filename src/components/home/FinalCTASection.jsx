
import Link from "next/link";

export default function FinalCTASection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#020A14] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0077B6]/20 blur-[130px]" />

      <div className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-3xl border border-[#00B4FF]/20 bg-[#061A2F] px-6 py-14 text-center shadow-[0_0_50px_rgba(0,180,255,0.08)] sm:px-12 sm:py-20">

          {/* Decorative glow */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#00B4FF]/10 blur-[90px]" />

          <div className="relative z-10">
            <span className="inline-block rounded-full border border-[#00B4FF]/30 bg-[#00B4FF]/10 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#00B4FF] sm:text-sm">
              LET'S CREATE SOMETHING
            </span>

            <h2 className="mx-auto mt-7 max-w-3xl font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Ready to Bring Your
              <span className="block text-[#00B4FF]">
                Vision to Life?
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8">
              Have an idea, a story, or a project in mind?
              Let's turn your raw footage into something worth watching.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

              {/* Primary CTA */}
              <Link
                href="/contact"
                className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#00B4FF] px-8 py-4 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_30px_rgba(0,180,255,0.3)] sm:w-auto"
              >
                Start Your Project
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </Link>

              {/* Secondary CTA */}
              <Link
                href="/portfolio"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-[#00B4FF] sm:w-auto"
              >
                Explore Our Work
                <span>→</span>
              </Link>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
