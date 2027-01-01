
import Image from "next/image";
import Link from "next/link";

export default function PackagesHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#020A14] text-white">

      {/* ==========================================
          1. BACKGROUND IMAGE
          ========================================== */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/packages/packages-hero.png"
          alt="Professional video editing workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* ==========================================
          2. DARK OVERLAY
          ========================================== */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/95 to-[#020A14]/35" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#020A14]/80 via-transparent to-[#020A14]/20" />

      {/* ==========================================
          3. HERO CONTENT
          ========================================== */}
      <div className="mx-auto flex min-h-[390px] max-w-7xl items-center px-5 py-20 sm:min-h-[440px] sm:px-8 lg:min-h-[490px] lg:px-12">

        <div className="max-w-2xl">

          {/* Badge */}
          <span className="inline-flex rounded-full border border-[#00B4FF]/50 bg-[#00B4FF]/10 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:text-xs">
            OUR PACKAGES
          </span>

          {/* Heading */}
          <h1 className="mt-6 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-7xl">
            Choose Your
            <br />
            Perfect{" "}
            <span className="text-[#00B4FF]">
              Package.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-lg text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8 lg:text-lg">
            Flexible packages for every need —
            from creators to growing brands.
          </p>

          {/* CTA */}
          <Link
            href="/contact#project-inquiry"
            className="group mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#0077FF] to-[#00B4FF] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#0077FF]/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-[#00B4FF]/30"
          >
            Contact Us

            <span className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>

        </div>
      </div>
    </section>
  );
}
