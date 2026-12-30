
import Image from "next/image";
import Link from "next/link";

/*
  VEYRO - Hero Section

  Improvements:
  - Full viewport width, even if the parent has a max-width container.
  - Content aligned towards the left on desktop.
  - Background image covers the complete hero.
  - Better image positioning on mobile and desktop.
  - Responsive heading and CTA buttons.
*/

export default function HeroSection() {
  return (
    <section className="relative isolate left-1/2 w-screen -translate-x-1/2 overflow-hidden bg-[#020A14]">

      {/* 1. Background Image */}

      <Image
        src="/images/hero-studio.png"
        alt="Video editor working in a professional video editing studio"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-[65%_center] md:object-[center_45%]"
      />


      {/* 2. Dark Overlay */}

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/90 to-[#020A14]/35 md:via-[#020A14]/75 md:to-transparent" />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14] via-transparent to-[#020A14]/25" />


      {/* 3. Blue Glow */}

      <div className="pointer-events-none absolute -left-40 top-1/4 z-10 h-[450px] w-[450px] rounded-full bg-[#00B4FF]/10 blur-[140px]" />


      {/* 4. Main Content */}

      <div className="relative z-20 flex min-h-[calc(100svh-80px)] w-full items-center px-5 py-20 sm:px-8 lg:px-12 xl:px-16">

        <div className="w-full max-w-[850px]">

          {/* Badge */}

          <span className="inline-flex rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/10 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:text-xs">
            CREATIVE VIDEO EDITING STUDIO
          </span>


          {/* Heading */}

          <h1 className="mt-5 max-w-[800px] font-[family-name:var(--font-montserrat)] text-[34px] font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px] xl:text-[68px]">

            Your Vision.
            <br />

            Our Edits.{" "}

            <span className="text-[#00B4FF]">
              Global Reach.
            </span>

          </h1>


          {/* Description */}

          <p className="mt-5 max-w-[560px] text-sm leading-6 text-[#CBD5E1] sm:text-base sm:leading-7 lg:text-lg">
            We transform raw footage into engaging visual stories
            that help creators and brands stand out.
          </p>


          {/* CTA Buttons */}

          <div className="mt-7 flex w-full flex-col items-start gap-3 sm:w-auto sm:flex-row sm:gap-4">

            {/* Primary CTA */}

            <Link
              href="/contact"
              className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-5 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_25px_rgba(0,180,255,0.3)] sm:h-12 sm:w-auto sm:px-7"
            >
              Start a Project
              <span>↗</span>
            </Link>


            {/* Secondary CTA */}

            <Link
              href="/portfolio"
              className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full border border-white/30 px-5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-[#00B4FF] sm:h-12 sm:w-auto sm:px-7"
            >
              Explore Our Work
              <span>↓</span>
            </Link>

          </div>


          {/* Scroll Indicator */}

          <a
            href="#services"
            className="mt-8 inline-flex items-center gap-3 text-sm text-[#CBD5E1] transition-colors hover:text-[#00B4FF] sm:mt-10"
          >
            <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/70 p-1">
              <span className="h-2 w-1 rounded-full bg-[#00B4FF]" />
            </span>

            Scroll to explore
          </a>

        </div>
      </div>


      {/* 5. Bottom Blue Accent */}

      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/50 to-transparent" />

    </section>
  );
}
