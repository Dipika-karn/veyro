
import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-[#020A14]">

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[500px] w-[500px] rounded-full bg-[#0077B6]/20 blur-[150px]" />

      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl grid-cols-1 items-center gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:gap-6 md:py-16 lg:px-12">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex flex-col items-start">

          {/* Badge */}
          <span className="mb-6 rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#00B4FF] sm:text-sm">
            CREATIVE VIDEO EDITING STUDIO
          </span>

          {/* Heading */}
          <h1 className="max-w-2xl font-[family-name:var(--font-montserrat)] text-4xl font-extrabold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Your Vision.
            <br />
            Our Edits.
            <br />
            <span className="text-[#00B4FF]">
              Global Reach.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-lg text-base leading-7 text-[#CBD5E1] sm:text-lg">
            We transform raw footage into engaging visual
            stories that help creators and brands stand out.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">

            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-7 py-3.5 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_25px_rgba(0,180,255,0.3)]"
            >
              Start a Project
              <span>↗</span>
            </Link>

            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-[#00B4FF]"
            >
              Explore Our Work
              <span>↓</span>
            </Link>

          </div>

          {/* Scroll indicator */}
          <a
            href="#portfolio"
            className="mt-12 inline-flex items-center gap-3 text-sm text-[#CBD5E1] transition-colors hover:text-[#00B4FF]"
          >
            <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/70 p-1">
              <span className="h-2 w-1 rounded-full bg-[#00B4FF]" />
            </span>
            Scroll to explore
          </a>

        </div>

        {/* RIGHT IMAGE */}
        <div className="relative mx-auto flex w-full max-w-2xl items-center justify-center md:mx-0 md:max-w-none">

          {/* Blue glow behind image */}
          <div className="absolute inset-10 rounded-full bg-[#0077B6]/20 blur-[100px]" />

          <Image
            src="/images/hero-studio.png"
            alt="Video editor working in a professional video editing studio"
            width={1200}
            height={1000}
            priority
            className="relative z-10 h-auto w-full object-contain drop-shadow-[0_0_35px_rgba(0,119,182,0.2)]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />

        </div>

      </div>

      {/* Bottom blue accent */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/50 to-transparent" />

    </section>
  );
}
