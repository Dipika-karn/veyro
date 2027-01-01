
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
      className="relative overflow-hidden bg-[#020A14] px-5 pb-20 pt-10 text-white sm:px-8 sm:pb-24 lg:px-12 lg:pt-14"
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
        <div className="mb-12 flex justify-center">

          <div className="flex max-w-full gap-3 overflow-x-auto px-1 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">

            {packageCategories.map((category) => {
              const isActive = activeCategory === category.id;

              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setActiveCategory(category.id)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full border px-5 py-3 text-xs font-semibold transition-all duration-300 sm:px-7 sm:text-sm ${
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
        <div className="mx-auto mb-10 max-w-2xl text-center">

          <h2 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            {selectedData.heading}
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#94A3B8] sm:text-base">
            {selectedData.description}
          </p>

          {/* Small accent line */}
          <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#00B4FF]" />

        </div>

        {/* ==========================================
            5. PACKAGE CARDS
            ========================================== */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">

          {selectedData.packages.map((item) => (

            <article
              key={`${activeCategory}-${item.id}`}
              className={`group relative flex flex-col rounded-2xl border bg-gradient-to-br from-[#071D35] to-[#041225] p-6 transition-all duration-300 hover:-translate-y-1 sm:p-7 ${
                item.popular
                  ? "border-[#00B4FF] shadow-[0_0_25px_rgba(0,180,255,0.12)]"
                  : "border-[#1F4261] hover:border-[#00B4FF]/60"
              }`}
            >

              {/* Most Popular badge */}
              {item.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#0077FF] to-[#00B4FF] px-5 py-2 text-[11px] font-bold text-white shadow-lg shadow-[#00B4FF]/20">
                  Most Popular
                </div>
              )}

              {/* ==================================
                  PACKAGE NAME
                  ================================== */}
              <div className="mt-2">

                <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold">
                  {item.name}
                </h3>

                <p className="mt-2 text-sm text-[#94A3B8]">
                  {item.subtitle}
                </p>

              </div>

              {/* ==================================
                  PACKAGE PRICE
                  ================================== */}
              <div className="mt-7 flex items-baseline gap-2">

                <span className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {item.price}
                </span>

                <span className="text-xs text-[#94A3B8]">
                  {item.period}
                </span>

              </div>

              {/* Divider */}
              <div className="my-6 h-px w-full bg-white/10" />

              {/* ==================================
                  PACKAGE FEATURES
                  ================================== */}
              <ul className="flex-1 space-y-4">

                {item.features.map((feature, index) => (

                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm text-[#E2E8F0]"
                  >

                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00B4FF]/15 text-[#00B4FF]">
                      <FaCheck size={10} />
                    </span>

                    <span className="leading-6">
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
                className={`mt-8 flex w-full items-center justify-center gap-3 rounded-full border px-5 py-3.5 text-sm font-bold transition-all duration-300 ${
                  item.popular
                    ? "border-[#00B4FF] bg-gradient-to-r from-[#0077FF] to-[#00B4FF] text-white shadow-lg shadow-[#0077FF]/15 hover:shadow-[#00B4FF]/30"
                    : "border-[#00B4FF]/70 bg-transparent text-white hover:bg-[#00B4FF]/10"
                }`}
              >
                Choose Package

                <HiArrowRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </a>

            </article>

          ))}

        </div>
      </div>
    </section>
  );
}
