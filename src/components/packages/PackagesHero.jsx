
import Image from "next/image";
import Link from "next/link";

/*
  VEYRO - Packages Hero Section

  Main sections:
  1. Background Image
  2. Dark Gradient Overlay
  3. Blue Glow Effect
  4. Hero Content
  5. Badge
  6. Heading
  7. Description
  8. Contact CTA
  9. Bottom Accent

  Maintenance:
  - Change image: Background Image section
  - Change text: Badge, Heading, Description
  - Change button link: Contact CTA
  - Adjust spacing: px-, py-, mt- classes
  - Adjust image position: object-position classes
*/

export default function PackagesHero() {
  return (
    <section className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-[#020A14] text-white">

      {/* ==========================================
          1. BACKGROUND IMAGE
          ========================================== */}

      <Image
        src="/images/packages/packages-hero.png"
        alt="Professional video editor working in a creative studio"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-[65%_center]"
      />

      {/* ==========================================
          2. DARK GRADIENT OVERLAY
          Keeps the left-side text readable.
          ========================================== */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/85 to-[#020A14]/25 md:via-[#020A14]/75 md:to-transparent" />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14]/80 via-transparent to-[#020A14]/30" />

      {/* ==========================================
          3. BLUE GLOW EFFECT
          ========================================== */}

      <div className="pointer-events-none absolute -left-40 top-1/4 z-10 h-[450px] w-[450px] rounded-full bg-[#00B4FF]/10 blur-[140px]" />

      {/* ==========================================
          4. MAIN HERO CONTENT
          ========================================== */}

      <div className="relative z-20 flex min-h-[calc(100vh-80px)] w-full items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-[4vw]">

        <div className="flex w-full max-w-[1100px] flex-col items-start">

          {/* ==========================================
              5. HERO BADGE
              ========================================== */}

          <span className="mb-5 rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/10 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:mb-6 sm:text-xs">
            OUR PACKAGES
          </span>

          {/* ==========================================
              6. MAIN HEADING
              ========================================== */}

          <h1 className="max-w-[750px] font-[family-name:var(--font-montserrat)] text-[34px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-[64px]">
            Choose Your
            <br />
            Perfect{" "}
            <span className="text-[#00B4FF]">
              Package.
            </span>
          </h1>

          {/* ==========================================
              7. DESCRIPTION
              ========================================== */}

          <p className="mt-5 max-w-[560px] text-sm leading-6 text-[#CBD5E1] sm:text-base sm:leading-7 lg:text-lg">
            Flexible packages for every need — from creators
            to growing brands.
          </p>

          {/* ==========================================
              8. CONTACT CTA
              ========================================== */}

          <div className="mt-7">

            <Link
              href="/contact#project-inquiry"
              className="group inline-flex h-11 items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#0077FF] to-[#00B4FF] px-6 text-sm font-bold text-white shadow-[0_8px_25px_rgba(0,119,255,0.2)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,180,255,0.3)] sm:h-12 sm:px-7"
            >
              Contact Us

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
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
