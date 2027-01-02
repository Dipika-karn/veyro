
"use client";

import { useState } from "react";
import { FaCheck } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi2";

import {
  packageCategories,
  packagesData,
} from "@/data/packagesData";

export default function PricingSection() {
  const [activeCategory, setActiveCategory] = useState("short-form");

  // Get packages for the selected category
  const selectedData = packagesData[activeCategory];

  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#020A14] px-5 pb-16 pt-8 text-white sm:px-8 sm:pb-20 sm:pt-12 lg:px-12 lg:pt-14"
    >

      {/* ==========================================
          1. BACKGROUND GLOW
          ========================================== */}

      <div className="pointer-events-none absolute -left-48 top-32 h-96 w-96 rounded-full bg-[#0077B6]/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-48 bottom-0 h-96 w-96 rounded-full bg-[#00B4FF]/10 blur-[140px]" />


      {/* ==========================================
          2. MAIN CONTAINER
          ========================================== */}

      <div className="relative mx-auto max-w-7xl">

        {/* ==========================================
            3. CATEGORY TABS
            ========================================== */}

        <div className="mb-8 flex justify-center sm:mb-10">

          <div className="flex max-w-full gap-2 overflow-x-auto px-1 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

            {packageCategories.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full border px-4 py-2.5 text-[11px] font-semibold transition-all duration-300 sm:px-6 sm:text-xs ${
                    isActive
                      ? "border-[#00B4FF] bg-gradient-to-r from-[#0077FF] to-[#00B4FF] text-white shadow-[0_0_20px_rgba(0,180,255,0.3)]"
                      : "border-[#294563] bg-[#061A2F]/70 text-[#CBD5E1] hover:border-[#00B4FF]/60 hover:text-white"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}

          </div>
        </div>


        {/* ==========================================
            4. SECTION HEADING
            ========================================== */}

        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">

          <h2 className="font-[family-name:var(--font-montserrat)] text-xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            {selectedData.heading}
          </h2>

          <p className="mt-2 text-xs leading-6 text-[#94A3B8] sm:mt-3 sm:text-sm sm:leading-7">
            {selectedData.description}
          </p>

          <div className="mx-auto mt-4 h-1 w-14 rounded-full bg-[#00B4FF]" />

        </div>


        {/* ==========================================
            5. PACKAGE CARDS

            Mobile: Horizontal swipe carousel
            Tablet: 2-column grid
            Desktop: 3-column grid
            ========================================== */}

        <div
          className="
            -mx-5 flex snap-x snap-mandatory gap-4
            overflow-x-auto px-5 pb-5
            [scrollbar-width:none]
            [&::-webkit-scrollbar]:hidden

            sm:mx-0 sm:grid sm:grid-cols-2
            sm:gap-5 sm:overflow-visible sm:px-0

            xl:grid-cols-3 xl:gap-5
          "
        >

          {selectedData.packages.map((item) => (

            <article
              key={`${activeCategory}-${item.id}`}
              className={`group relative flex min-w-[85%] snap-center flex-col rounded-2xl border bg-gradient-to-br from-[#071D35] to-[#041225] p-5 transition-all duration-300 hover:-translate-y-1 sm:min-w-0 sm:p-5 lg:p-6 ${
                item.popular
                  ? "border-[#00B4FF] shadow-[0_0_25px_rgba(0,180,255,0.12)]"
                  : "border-[#1F4261] hover:border-[#00B4FF]/60"
              }`}
            >

              {/* Most Popular Badge */}
              {item.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0077FF] to-[#00B4FF] px-4 py-1.5 text-[10px] font-bold text-white shadow-lg shadow-[#00B4FF]/20">
                  Most Popular
                </div>
              )}


              {/* ==================================
                  PACKAGE NAME
                  ================================== */}

              <div className="mt-1">

                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold sm:text-xl">
                  {item.name}
                </h3>

                <p className="mt-1.5 text-xs text-[#94A3B8] sm:text-sm">
                  {item.subtitle}
                </p>

              </div>


              {/* ==================================
                  PACKAGE PRICE
                  ================================== */}

              <div className="mt-5 flex items-baseline gap-2">

                <span className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {item.price}
                </span>

                <span className="text-[11px] text-[#94A3B8]">
                  {item.period}
                </span>

              </div>


              {/* Divider */}

              <div className="my-5 h-px w-full bg-white/10" />


              {/* ==================================
                  PACKAGE FEATURES
                  ================================== */}

              <ul className="flex-1 space-y-3">

                {item.features.map((feature, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-2.5 text-xs text-[#E2E8F0] sm:text-sm"
                  >

                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00B4FF]/15 text-[#00B4FF]">
                      <FaCheck size={9} />
                    </span>

                    <span className="leading-5">
                      {feature}
                    </span>

                  </li>

                ))}

              </ul>


              {/* ==================================
                  CHOOSE PACKAGE BUTTON
                  ================================== */}

              <a
                href={`/contact?package=${encodeURIComponent(item.name)}&category=${encodeURIComponent(activeCategory)}#project-inquiry`}
                className={`mt-6 flex h-11 w-full items-center justify-center gap-2 rounded-full border px-4 text-xs font-bold transition-all duration-300 sm:text-sm ${
                  item.popular
                    ? "border-[#00B4FF] bg-gradient-to-r from-[#0077FF] to-[#00B4FF] text-white shadow-lg shadow-[#0077FF]/15 hover:shadow-[#00B4FF]/30"
                    : "border-[#00B4FF]/70 bg-transparent text-white hover:bg-[#00B4FF]/10"
                }`}
              >

                Choose Package

                <HiArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </a>

            </article>

          ))}

        </div>


        {/* ==========================================
            6. MOBILE SWIPE HINT
            ========================================== */}

        <p className="mt-2 text-center text-[11px] text-[#64748B] sm:hidden">
          Swipe to explore more packages
          <span className="ml-1 text-[#00B4FF]">→</span>
        </p>

      </div>
    </section>
  );
}
