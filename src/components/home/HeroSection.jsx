
import Image from "next/image";
import Link from "next/link";

/*
  VEYRO - Hero Section

  Main sections:
  1. Background Image
  2. Dark Gradient Overlay
  3. Left Blue Glow
  4. Hero Content
  5. Badge
  6. Heading
  7. Description
  8. CTA Buttons
  9. Scroll Indicator
  10. Bottom Accent

  Maintenance:
  - Change image: Background Image section
  - Change text: Badge, Heading, Description
  - Change button links: CTA Buttons
  - Adjust spacing: Tailwind mt-, mb-, px-, py- classes
  - Adjust typography: text-, font-, leading-, tracking- classes
*/

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-[#020A14]">

      {/* ==========================================
          1. BACKGROUND IMAGE
          ========================================== */}

      <Image
        src="/images/hero-studio.png"
        alt="Video editor working in a professional video editing studio"
        fill
        priority
        sizes="(max-width: 768px) 100vw, 65vw"
        className="z-0 object-contain md:object-cover md:object-[center_center]"
      />


      {/* ==========================================
          2. DARK GRADIENT OVERLAY
          Keeps the left-side text readable.
          ========================================== */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/95 to-[#020A14]/10 md:via-[#020A14]/80 md:to-transparent" />


      {/* ==========================================
          3. LEFT BLUE GLOW EFFECT
          ========================================== */}

      <div className="pointer-events-none absolute -left-40 top-1/4 z-10 h-[450px] w-[450px] rounded-full bg-[#00B4FF]/10 blur-[140px]" />


      {/* ==========================================
          4. MAIN HERO CONTENT CONTAINER
          Controls overall content position and spacing.
          ========================================== */}

      <div className="relative z-20 flex min-h-[calc(100vh-80px)] w-full items-center px-5 pb-10 pt-8 sm:px-8 sm:py-14 lg:px-[4vw]">

        <div className="flex w-full max-w-[1100px] flex-col items-start">


          {/* ==========================================
              5. HERO BADGE
              Small label above the main heading.
              ========================================== */}

          <span className="mb-5 rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/5 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:mb-6 sm:text-sm">
            CREATIVE VIDEO EDITING STUDIO
          </span>


          {/* ==========================================
              6. MAIN HERO HEADING
              Controls heading size, weight and hierarchy.
              ========================================== */}

          <h1 className="max-w-[1100px] font-[family-name:var(--font-montserrat)] text-[32px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px]">
            Your Vision.
            <br />
            Our Edits.{" "}
            <span className="whitespace-nowrap text-[#00B4FF]">
              Global Reach.
            </span>
          </h1>


          {/* ==========================================
              7. HERO DESCRIPTION
              Controls description width and readability.
              ========================================== */}

          <p className="mt-5 max-w-[560px] text-sm leading-6 text-[#CBD5E1] sm:text-base sm:leading-7 lg:text-lg">
            We transform raw footage into engaging visual stories
            that help creators and brands stand out.
          </p>


          {/* ==========================================
              8. CALL-TO-ACTION BUTTONS
              Update href to change destination pages.
              ========================================== */}

          <div className="mt-7 flex w-full flex-col items-start gap-3 sm:w-auto sm:flex-row sm:gap-4">

            {/* Primary CTA - Contact Page */}

            <Link
              href="/contact"
              className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-5 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_25px_rgba(0,180,255,0.3)] sm:h-12 sm:w-auto sm:px-7"
            >
              Start a Project
              <span>↗</span>
            </Link>


            {/* Secondary CTA - Portfolio Page */}

            <Link
              href="/portfolio"
              className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-[#00B4FF] sm:h-12 sm:w-auto sm:px-7"
            >
              Explore Our Work
              <span>↓</span>
            </Link>

          </div>


          {/* ==========================================
              9. SCROLL INDICATOR
              Links visitors to the portfolio section.
              ========================================== */}

          <a
            href="#portfolio"
            className="mt-8 inline-flex items-center gap-3 text-sm text-[#CBD5E1] transition-colors hover:text-[#00B4FF] sm:mt-10"
          >
            <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/70 p-1">
              <span className="h-2 w-1 rounded-full bg-[#00B4FF]" />
            </span>

            Scroll to explore
          </a>

        </div>
      </div>


      {/* ==========================================
          10. BOTTOM BLUE ACCENT
          ========================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/50 to-transparent" />

    </section>
  );
}
