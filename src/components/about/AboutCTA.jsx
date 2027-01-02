
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutCTA() {
  return (
    <section className="relative overflow-hidden bg-[#061A2F] px-4 py-12 text-white sm:px-8 sm:py-14 lg:px-12">

      {/* ==========================================
          1. BACKGROUND GLOW
          ========================================== */}
      <div className="pointer-events-none absolute -right-20 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#0077B6]/20 blur-[100px]" />

      {/* ==========================================
          2. MAIN CTA BANNER
          ========================================== */}
      <div className="relative mx-auto max-w-6xl">

        <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl border border-[#00B4FF]/40 bg-gradient-to-r from-[#020A14] via-[#04182D] to-[#062344] px-6 py-7 shadow-[0_0_30px_rgba(0,180,255,0.08)] sm:px-8 md:flex-row md:items-center md:gap-8 lg:px-10">

          {/* ==========================================
              3. DECORATIVE BLUE LIGHTING
              ========================================== */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,rgba(0,119,255,0.18),transparent_55%)]" />

          {/* ==========================================
              4. VIDEO EDITING DECORATION
              ========================================== */}
          <div className="pointer-events-none absolute -right-5 top-1/2 hidden -translate-y-1/2 opacity-20 md:block lg:opacity-30">
            <div className="h-40 w-40 rounded-full border-[12px] border-[#00B4FF]/40 p-3">
              <div className="flex h-full w-full items-center justify-center rounded-full border-4 border-[#00B4FF]/50">
                <span className="text-5xl text-[#00B4FF]">▶</span>
              </div>
            </div>
          </div>

          {/* ==========================================
              5. CTA TEXT
              ========================================== */}
          <div className="relative z-10 max-w-2xl">

            <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-extrabold leading-tight sm:text-2xl lg:text-3xl">
              Have a Vision? Let's Bring It To Life.
            </h2>

            <p className="mt-2 max-w-xl text-xs leading-6 text-[#CBD5E1] sm:text-sm">
              Whether you're a creator, brand or business,
              let's work together to turn your ideas into
              engaging visual experiences.
            </p>

          </div>

          {/* ==========================================
              6. PRIMARY CTA BUTTON
              ========================================== */}
          <Link
            href="/contact"
            className="group relative z-10 inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0077FF] to-[#00B4FF] px-6 text-xs font-bold text-white shadow-lg shadow-[#0077FF]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(0,180,255,0.35)] sm:w-auto sm:text-sm"
          >
            Start a Project

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>

        </div>
      </div>

      {/* ==========================================
          7. BOTTOM ACCENT
          ========================================== */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/40 to-transparent" />

    </section>
  );
}
