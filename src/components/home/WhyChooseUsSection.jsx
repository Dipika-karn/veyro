"use client";

import Link from "next/link";

import {
  Gem,
  Settings,
  Handshake,
  Zap,
  Film,
  ArrowRight,
} from "lucide-react";

// ==========================================
// WHY CHOOSE US DATA
// ==========================================

const benefits = [
  {
    id: "01",
    title: "Story-focused editing",
    icon: Gem,
  },
  {
    id: "02",
    title: "Attention to detail",
    icon: Settings,
  },
  {
    id: "03",
    title: "Clear communication",
    icon: Handshake,
  },
  {
    id: "04",
    title: "On-time delivery",
    icon: Zap,
  },
];

// ==========================================
// WHY CHOOSE US SECTION
// ==========================================

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative isolate overflow-hidden bg-[#020A14] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* ================================= */}
      {/* BACKGROUND GLOW EFFECTS */}
      {/* ================================= */}

      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full bg-[#0077B6]/15 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#00B4FF]/10 blur-[130px]" />

      {/* ================================= */}
      {/* MAIN CONTENT CONTAINER */}
      {/* ================================= */}

      <div className="relative mx-auto max-w-7xl">

        {/* ================================= */}
        {/* SECTION HEADING */}
        {/* ================================= */}

        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">

          {/* Decorative heading label */}

          <div className="mb-3 flex items-center justify-center gap-4">

            <span className="hidden h-px w-16 bg-gradient-to-r from-transparent to-[#00B4FF]/70 sm:block" />

            <span className="text-xs font-bold tracking-[0.25em] text-[#00B4FF]">
              WHY VEYRO?
            </span>

            <span className="hidden h-px w-16 bg-gradient-to-l from-transparent to-[#00B4FF]/70 sm:block" />

          </div>

          {/* Main heading */}

          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">

            Why Work{" "}
            <span className="text-[#00B4FF]">
              With Us?
            </span>

          </h2>

          {/* Description */}

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#CBD5E1] sm:text-base">
            Creative vision, consistent quality and a collaborative approach.
          </p>

        </div>

        {/* ================================= */}
        {/* BENEFITS ROW */}
        {/* ================================= */}

        <div className="grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-y-0">

          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.id}
                className={`group flex items-center justify-center gap-3 px-2 sm:gap-4 sm:px-5 lg:px-7 ${
                  index % 2 === 1
                    ? "border-l border-white/10"
                    : ""
                } ${
                  index >= 2
                    ? "border-t border-white/10 pt-7 md:border-t-0 md:pt-0"
                    : ""
                } ${
                  index > 0
                    ? "md:border-l md:border-white/20"
                    : ""
                }`}
              >

                {/* Benefit icon */}

                <div className="flex shrink-0 items-center justify-center text-[#00B4FF] transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(0,180,255,0.7)]">

                  <Icon
                    size={34}
                    strokeWidth={1.8}
                    className="sm:h-10 sm:w-10"
                  />

                </div>

                {/* Benefit title */}

                <h3 className="max-w-[120px] font-[family-name:var(--font-inter)] text-xs font-medium leading-5 text-white sm:text-sm sm:leading-6">

                  {benefit.title}

                </h3>

              </div>
            );
          })}

        </div>

        {/* ================================= */}
        {/* BOTTOM CTA BANNER */}
        {/* ================================= */}

        <div className="group relative mt-14 overflow-hidden rounded-2xl border border-[#00B4FF]/40 bg-[#061A2F] sm:mt-16">

          {/* Background gradient */}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061A2F] via-[#05213B] to-[#020A14]" />

          {/* Decorative blue glow */}

          <div className="pointer-events-none absolute -right-20 -top-32 h-72 w-72 rounded-full bg-[#00B4FF]/15 blur-[90px] transition-all duration-700 group-hover:bg-[#00B4FF]/25" />

          {/* Decorative light line */}

          <div className="pointer-events-none absolute -right-10 bottom-0 h-px w-[65%] rotate-[-18deg] bg-gradient-to-r from-transparent via-[#00B4FF]/80 to-transparent shadow-[0_0_15px_#00B4FF]" />

          {/* CTA content */}

          <div className="relative flex flex-col items-center justify-between gap-8 px-6 py-10 text-center sm:px-10 sm:py-12 md:flex-row md:text-left lg:px-12">

            {/* Left content */}

            <div className="relative z-10 max-w-xl">

              <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-extrabold leading-tight text-white sm:text-3xl">

                Ready to Start Your Project?

              </h3>

              <p className="mt-3 text-sm leading-7 text-[#CBD5E1] sm:text-base">

                Let's bring your vision to life.

              </p>

            </div>

            {/* Right CTA and film visual */}

            <div className="relative flex shrink-0 items-center justify-center gap-5">

              {/* Film reel decoration */}

              <div className="pointer-events-none absolute -right-8 -top-10 text-[#00B4FF]/10 transition-all duration-500 group-hover:text-[#00B4FF]/20">

                <Film
                  size={125}
                  strokeWidth={1}
                />

              </div>

              {/* CTA button */}

              <Link
                href="/contact"
                className="relative z-10 inline-flex items-center justify-center gap-3 rounded-full bg-[#00B4FF] px-7 py-4 text-sm font-bold text-[#020A14] shadow-[0_0_20px_rgba(0,180,255,0.15)] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_30px_rgba(0,180,255,0.35)]"
              >

                Start Your Project

                <ArrowRight size={18} />

              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}