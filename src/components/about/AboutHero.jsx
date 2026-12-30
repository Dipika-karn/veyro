
import Image from "next/image";
import Link from "next/link";

/*
  VEYRO - About Hero Section

  Main sections:
  1. Background Image
  2. Dark Gradient Overlays
  3. Blue Glow Effect
  4. Main Content Container
  5. Badge
  6. Main Heading
  7. Description
  8. CTA Buttons
  9. Bottom Accent

  Maintenance:
  - Change background image: Section 1
  - Adjust image position: object-position classes
  - Adjust content position: Section 4
  - Change text: Sections 5, 6 and 7
  - Change button destinations: Section 8
*/

/* ==========================================
   ABOUT HERO COMPONENT
   ========================================== */

export default function AboutHero() {
  return (
    <section className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-[#020A14]">

      {/* ==========================================
          1. BACKGROUND IMAGE
          ========================================== */}

      <Image
        src="/images/about/about-hero.jpg"
        alt="Creative video editor working in the VEYRO studio"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 65vw"
        className="z-0 object-cover object-[65%_center]"
      />


      {/* ==========================================
          2. DARK GRADIENT OVERLAYS
          Keeps the left-side content readable.
          ========================================== */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/95 to-[#020A14]/20 md:via-[#020A14]/80 md:to-transparent" />

      {/* Extra bottom darkness for mobile readability */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14]/70 via-transparent to-[#020A14]/10 md:hidden" />


      {/* ==========================================
          3. BLUE GLOW EFFECT
          ========================================== */}

      <div className="pointer-events-none absolute -left-40 top-1/3 z-10 h-80 w-80 rounded-full bg-[#0077B6]/20 blur-[120px]" />


      {/* ==========================================
          4. MAIN CONTENT CONTAINER

          lg:px-[4vw] moves content closer to the
          left edge on desktop, like the Home Hero.

          max-w-[1100px] controls the content width.
          ========================================== */}

      <div className="relative z-20 flex min-h-[calc(100vh-80px)] w-full items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-[4vw]">

        <div className="flex w-full max-w-[1100px] flex-col items-start">

          {/* ==========================================
              5. HERO BADGE
              ========================================== */}

          <span className="inline-flex items-center rounded-full border border-[#00B4FF]/50 bg-[#00B4FF]/10 px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] text-[#00B4FF] sm:px-4 sm:text-xs">
            ABOUT VEYRO
          </span>


          {/* ==========================================
              6. MAIN HEADING

              Responsive heading sizes:
              Mobile: 32px
              Small screens: 48px
              Medium screens: 60px
              Desktop: 64px
              ========================================== */}

          <h1 className="mt-5 max-w-[1100px] font-[family-name:var(--font-montserrat)] text-[32px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px]">

            More Than Editing.
            <br />

            We Create{" "}
            <span className="whitespace-nowrap text-[#00B4FF]">
              Stories.
            </span>

          </h1>


          {/* ==========================================
              7. DESCRIPTION
              ========================================== */}

          <p className="mt-5 max-w-[560px] text-sm leading-6 text-[#CBD5E1] sm:text-base sm:leading-7 lg:text-lg">
            VEYRO is a creative video editing studio focused on
            transforming raw footage into engaging visual
            experiences for creators, brands and businesses.
          </p>


          {/* ==========================================
              8. CALL-TO-ACTION BUTTONS
              ========================================== */}

          <div className="mt-7 flex w-full flex-col items-start gap-3 min-[420px]:w-auto min-[420px]:flex-row min-[420px]:items-center min-[420px]:gap-4">

            {/* Primary CTA - Portfolio */}

            <Link
              href="/portfolio"
              className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-5 text-xs font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_25px_rgba(0,180,255,0.3)] sm:h-12 sm:w-auto sm:px-6 sm:text-sm"
            >
              Explore Our Work
              <span aria-hidden="true">→</span>
            </Link>


            {/* Secondary CTA - Contact */}

            <Link
              href="/contact"
              className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full border border-white/40 bg-[#020A14]/30 px-5 text-xs font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-[#00B4FF] sm:h-12 sm:w-auto sm:px-6 sm:text-sm"
            >
              Get in Touch
              <span aria-hidden="true">→</span>
            </Link>

          </div>

        </div>
      </div>


      {/* ==========================================
          9. BOTTOM BLUE ACCENT
          ========================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/50 to-transparent" />

    </section>
  );
}
