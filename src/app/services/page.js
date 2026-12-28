
import Image from "next/image";
import Link from "next/link";

import { services, processSteps } from "@/data/servicesData";

/*
  VEYRO - Services Page

  Sections:
  1. Hero Section
  2. Services Overview
  3. Our Process
  4. Portfolio CTA

  Maintenance:
  - Change service content: @/data/servicesData
  - Change hero image: Hero Section
  - Change section spacing: py-, px-, mt-, mb- classes
  - Change typography: text-, font-, leading- classes
  - Change button destinations: href properties
*/

export default function ServicesPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#020A14] text-white">

      {/* ==========================================
          1. HERO SECTION
          ========================================== */}

      <section className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-[#020A14] sm:min-h-[650px] lg:min-h-[700px]">

        {/* Hero Background Image */}

        <Image
          src="/images/hero-studio.png"
          alt="Professional video editing studio"
          fill
          priority
          sizes="100vw"
          className="z-0 object-cover object-center"
        />

        {/* Dark Gradient Overlay */}

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/90 to-[#020A14]/25" />

        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14] via-transparent to-[#020A14]/20" />

        {/* Blue Glow */}

        <div className="pointer-events-none absolute -left-40 top-1/4 z-10 h-96 w-96 rounded-full bg-[#0077B6]/20 blur-[140px]" />

        {/* Hero Content */}

        <div className="relative z-20 mx-auto w-full max-w-7xl px-5 py-20 sm:px-8 lg:px-12">

          <div className="max-w-2xl">

            {/* Badge */}

            <span className="inline-flex rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/10 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:text-xs">
              OUR SERVICES
            </span>

            {/* Heading */}

            <h1 className="mt-6 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">

              We Turn Your Vision
              <br />

              Into Powerful
              <br />

              <span className="text-[#00B4FF]">
                Visual Stories.
              </span>

            </h1>

            {/* Description */}

            <p className="mt-6 max-w-xl text-sm leading-7 text-[#CBD5E1] sm:text-base lg:text-lg">
              Professional video editing solutions for creators,
              businesses and brands.
            </p>

            {/* CTA Buttons */}

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:gap-4">

              {/* Primary Button */}

              <Link
                href="#services"
                className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-6 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_25px_rgba(0,180,255,0.3)] sm:h-12 sm:w-auto"
              >
                Explore Our Services
                <span>↓</span>
              </Link>

              {/* Secondary Button */}

              <Link
                href="/portfolio"
                className="inline-flex h-11 w-full max-w-[230px] items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF]/10 hover:text-[#00B4FF] sm:h-12 sm:w-auto"
              >
                See Our Portfolio
                <span>→</span>
              </Link>

            </div>

            {/* Scroll Indicator */}

            <a
              href="#services"
              className="mt-10 inline-flex items-center gap-3 text-sm text-[#CBD5E1] transition-colors hover:text-[#00B4FF]"
            >
              <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/70 p-1">
                <span className="h-2 w-1 rounded-full bg-[#00B4FF]" />
              </span>

              Scroll to explore
            </a>

          </div>
        </div>

        {/* Bottom Accent */}

        <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/60 to-transparent" />

      </section>


      {/* ==========================================
          2. SERVICES OVERVIEW
          Service content comes from servicesData.js
          ========================================== */}

      <section
        id="services"
        className="relative scroll-mt-20 px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
      >

        {/* Background Glow */}

        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0077B6]/10 blur-[140px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section Heading */}

          <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">

            <span className="text-xs font-bold tracking-[0.25em] text-[#00B4FF] sm:text-sm">
              WHAT WE OFFER
            </span>

            <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
              Our <span className="text-[#00B4FF]">Services</span>
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#CBD5E1] sm:text-base">
              From short clips to full-length stories, we help
              bring your ideas to life through creative video editing.
            </p>

          </div>

          {/* Service Cards */}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-7">

            {services.map((service) => (

              <article
                key={service.id}
                className="group relative isolate min-h-[245px] overflow-hidden rounded-2xl border border-white/10 bg-[#061A2F] transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4FF]/50 hover:shadow-[0_12px_40px_rgba(0,180,255,0.10)] sm:min-h-[270px] lg:min-h-[290px]"
              >

                {/* Card Background Image */}

                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                  className="z-0 object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}

                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14]/95 via-[#020A14]/80 to-[#020A14]/20" />

                <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14]/50 to-transparent" />

                {/* Card Content */}

                <div className="relative z-20 flex min-h-[245px] max-w-[75%] flex-col items-start p-6 sm:min-h-[270px] sm:p-7 lg:min-h-[290px] lg:p-8">

                  {/* Icon */}

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00B4FF]/40 bg-[#00B4FF]/15 text-xl text-[#00B4FF] shadow-[0_0_20px_rgba(0,180,255,0.15)]">
                    {service.icon}
                  </div>

                  {/* Title */}

                  <h3 className="mt-5 font-[family-name:var(--font-montserrat)] text-xl font-bold text-white sm:text-2xl">
                    {service.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-3 max-w-sm text-sm leading-6 text-[#CBD5E1]">
                    {service.description}
                  </p>

                  {/* Learn More */}

                  <Link
                    href={service.href}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#00B4FF] transition-all duration-300 group-hover:gap-3 group-hover:text-white"
                  >
                    Learn More
                    <span>→</span>
                  </Link>

                </div>

              </article>

            ))}

          </div>

        </div>
      </section>


      {/* ==========================================
          3. OUR PROCESS
          Process content comes from servicesData.js
          ========================================== */}

      <section className="relative overflow-hidden border-y border-white/5 bg-[#040F1D] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">

        {/* Decorative Glow */}

        <div className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-[#0077B6]/15 blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#0077B6]/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl">

          {/* Section Heading */}

          <div className="mb-14 text-center">

            <span className="text-xs font-bold tracking-[0.25em] text-[#00B4FF] sm:text-sm">
              OUR PROCESS
            </span>

            <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold sm:text-4xl md:text-5xl">
              How It <span className="text-[#00B4FF]">Works</span>
            </h2>

            <p className="mt-4 text-sm text-[#CBD5E1] sm:text-base">
              A simple and straightforward workflow.
            </p>

          </div>

          {/* Process Steps */}

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">

            {processSteps.map((step) => (

              <div
                key={step.id}
                className="relative flex flex-col items-center text-center"
              >

                {/* Step Icon */}

                <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#00B4FF]/50 bg-[#00B4FF]/10 text-2xl font-bold text-[#00B4FF] shadow-[0_0_25px_rgba(0,180,255,0.12)] transition-all duration-300 hover:bg-[#00B4FF]/20">
                  {step.icon}
                </div>

                {/* Step Number */}

                <span className="mt-5 text-xs font-bold tracking-widest text-[#00B4FF]">
                  STEP {step.number}
                </span>

                {/* Title */}

                <h3 className="mt-2 text-lg font-bold text-white sm:text-xl">
                  {step.title}
                </h3>

                {/* Description */}

                <p className="mt-3 max-w-xs text-sm leading-6 text-[#CBD5E1]">
                  {step.description}
                </p>

              </div>

            ))}

          </div>

        </div>
      </section>


      {/* ==========================================
          4. PORTFOLIO CTA
          Takes visitors to the Portfolio page.
          ========================================== */}

      <section className="relative overflow-hidden px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#00B4FF]/40 bg-[#061A2F] shadow-[0_0_30px_rgba(0,180,255,0.08)]">

          {/* Decorative Blue Glow */}

          <div className="pointer-events-none absolute -right-20 -top-40 h-96 w-96 rounded-full bg-[#0077B6]/30 blur-[100px]" />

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

    </main>
  );
}
