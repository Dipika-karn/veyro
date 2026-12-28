
import Image from "next/image";
import Link from "next/link";

export default function AboutHero() {
  return (
    <section className="relative isolate flex min-h-[560px] items-center overflow-hidden bg-[#020A14] sm:min-h-[600px] lg:min-h-[620px]">

      {/* ==========================================
          1. BACKGROUND IMAGE
          ========================================== */}

      <Image
        src="/images/about/about-hero.jpg"
        alt="Creative video editor working in the VEYRO studio"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-[65%_center]"
      />

      {/* ==========================================
          2. DARK GRADIENT OVERLAY
          Makes the text readable.
          ========================================== */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/90 to-[#020A14]/20" />

      {/* Additional mobile overlay */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14]/80 via-transparent to-[#020A14]/20 md:hidden" />

      {/* ==========================================
          3. BLUE GLOW EFFECT
          ========================================== */}

      <div className="pointer-events-none absolute -left-40 top-1/3 z-10 h-80 w-80 rounded-full bg-[#0077B6]/20 blur-[120px]" />

      {/* ==========================================
          4. HERO CONTENT
          ========================================== */}

      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">

        <div className="max-w-2xl">

          {/* ==========================================
              5. BADGE
              ========================================== */}

          <span className="inline-flex items-center rounded-full border border-[#00B4FF]/50 bg-[#00B4FF]/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#00B4FF] sm:px-4 sm:text-xs">
            ABOUT VEYRO
          </span>

          {/* ==========================================
              6. MAIN HEADING
              ========================================== */}

          <h1 className="mt-5 max-w-xl font-[family-name:var(--font-montserrat)] text-[clamp(2rem,7vw,3.5rem)] font-extrabold leading-[1.12] tracking-tight text-white lg:text-6xl">
            More Than Editing.
            <br />
            We Create{" "}
            <span className="text-[#00B4FF]">
              Stories.
            </span>
          </h1>

          {/* ==========================================
              7. DESCRIPTION
              ========================================== */}

          <p className="mt-5 max-w-lg text-sm leading-7 text-[#CBD5E1] sm:text-base lg:text-lg">
            VEYRO is a creative video editing studio focused on
            transforming raw footage into engaging visual
            experiences for creators, brands and businesses.
          </p>

          {/* ==========================================
              8. CALL-TO-ACTION BUTTONS
              ========================================== */}

          <div className="mt-7 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center">

            {/* Explore Portfolio */}

            <Link
              href="/portfolio"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-5 py-3 text-xs font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_25px_rgba(0,180,255,0.3)] sm:px-6 sm:text-sm"
            >
              Explore Our Work
              <span aria-hidden="true">→</span>
            </Link>

            {/* Contact */}

            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/40 bg-[#020A14]/30 px-5 py-3 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-[#00B4FF] sm:px-6 sm:text-sm"
            >
              Get in Touch
              <span aria-hidden="true">→</span>
            </Link>

          </div>

        </div>
      </div>

      {/* ==========================================
          9. BOTTOM ACCENT
          ========================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/50 to-transparent" />

    </section>
  );
}
