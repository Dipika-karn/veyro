
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { categories, projects } from "@/data/portfolioData";
import PortfolioCTA from "@/components/portfolio/PortfolioCTA";

// ==========================================
// PORTFOLIO PAGE
// ==========================================

export default function PortfolioPage() {

  // ==========================================
  // STATE MANAGEMENT
  // ==========================================

  const [activeCategory, setActiveCategory] = useState("All Projects");

  // Number of projects initially displayed
  const [visibleCount, setVisibleCount] = useState(8);

  // ==========================================
  // FILTER PROJECTS
  // ==========================================

  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  // Display only the required number of projects
  const visibleProjects = filteredProjects.slice(0, visibleCount);

  // ==========================================
  // CATEGORY HANDLER
  // ==========================================

  const handleCategoryChange = (category) => {
    setActiveCategory(category);

    // Reset displayed projects when category changes
    setVisibleCount(8);
  };

  // ==========================================
  // LOAD MORE HANDLER
  // ==========================================

  const handleLoadMore = () => {
    setVisibleCount((previousCount) => previousCount + 8);
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#020A14] text-white">

      {/* ================================= */}
      {/* HERO SECTION */}
      {/* ================================= */}

      <section className="relative px-5 pb-10 pt-16 sm:px-8 sm:pb-12 sm:pt-20 lg:px-12 lg:pt-24">

        {/* Background glow */}

        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#0077B6]/20 blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0077B6]/10 blur-[130px]" />

        {/* Decorative background curves */}

        <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full border border-[#00B4FF]/10" />

        <div className="pointer-events-none absolute -right-40 top-40 h-80 w-80 rounded-full border border-[#00B4FF]/10" />

        <div className="relative mx-auto max-w-[1540px] text-center">

          {/* Section label */}

          <div className="flex items-center justify-center gap-3">

            <span className="hidden h-px w-12 bg-[#00B4FF]/50 sm:block" />

            <span className="inline-flex items-center rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/5 px-5 py-2 text-xs font-semibold tracking-[0.18em] text-[#00B4FF]">
              OUR WORK
            </span>

            <span className="hidden h-px w-12 bg-[#00B4FF]/50 sm:block" />

          </div>

          {/* Main heading */}

          <h1 className="mt-6 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">

            Portfolio{" "}

            <span className="text-[#00B4FF]">
              Our Creative Journey
            </span>

          </h1>

          {/* Description */}

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#CBD5E1] sm:text-base md:text-lg">

            Explore a collection of our best video editing work,
            where creativity meets precision.

          </p>

          {/* ================================= */}
          {/* CATEGORY FILTERS */}
          {/* ================================= */}

          <div className="mt-9 -mx-5 overflow-x-auto px-5 scrollbar-hide sm:mx-0 sm:overflow-visible sm:px-0">

            <div className="flex w-max min-w-full items-center justify-start gap-3 sm:w-auto sm:justify-center sm:gap-4">

              {categories.map((category) => (

                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  aria-pressed={activeCategory === category}
                  className={`shrink-0 rounded-full border px-5 py-3 text-xs font-semibold transition-all duration-300 sm:px-7 sm:text-sm ${
                    activeCategory === category
                      ? "border-[#00B4FF] bg-[#00B4FF] text-[#020A14] shadow-[0_0_25px_rgba(0,180,255,0.3)]"
                      : "border-white/15 bg-white/[0.02] text-white hover:border-[#00B4FF] hover:text-[#00B4FF]"
                  }`}
                >
                  {category}
                </button>

              ))}

            </div>

          </div>

        </div>

      </section>

      {/* ================================= */}
      {/* PORTFOLIO PROJECTS */}
      {/* ================================= */}

      <section className="px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12">

        <div className="mx-auto max-w-[1540px]">

          {/* Project heading and count */}

          <div className="mb-6 flex items-center justify-between gap-3">

            <h2 className="font-[family-name:var(--font-montserrat)] text-lg font-bold sm:text-xl">

              {activeCategory}

            </h2>

            <p className="shrink-0 text-xs text-[#94A3B8] sm:text-sm">

              Showing{" "}

              <span className="font-semibold text-[#00B4FF]">
                {visibleProjects.length}
              </span>

              {" "}of{" "}

              <span className="font-semibold text-[#00B4FF]">
                {filteredProjects.length}
              </span>

            </p>

          </div>

          {/* Project grid */}

          {visibleProjects.length > 0 ? (

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4 xl:gap-6">

              {visibleProjects.map((project) => (

                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#061A2F]/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4FF]/50 hover:shadow-[0_12px_35px_rgba(0,180,255,0.08)] sm:rounded-2xl"
                >

                  {/* PROJECT THUMBNAIL */}

                  <div className="relative aspect-video overflow-hidden bg-[#0B2036]">

                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Image overlay */}

                    <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/30" />

                    {/* Duration */}

                    <span className="absolute right-1.5 top-1.5 flex items-center gap-1 rounded-full bg-[#020A14]/90 px-2 py-1 text-[10px] font-semibold text-white backdrop-blur-sm sm:right-3 sm:top-3 sm:px-3 sm:py-1.5 sm:text-xs">

                      <span aria-hidden="true">◷</span>

                      {project.duration}

                    </span>

                    {/* Play icon */}

                    <div className="absolute inset-0 flex items-center justify-center">

                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/70 bg-black/30 text-sm text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#00B4FF] group-hover:bg-[#00B4FF]/20 sm:h-14 sm:w-14 sm:text-xl">

                        ▶

                      </div>

                    </div>

                  </div>

                  {/* PROJECT INFORMATION */}

                  <div className="flex flex-1 flex-col p-3 sm:p-5">

                    {/* Category */}

                    <span className="mb-2 w-fit rounded-full border border-[#00B4FF]/30 bg-[#00B4FF]/5 px-2 py-1 text-[8px] font-semibold uppercase tracking-wider text-[#00B4FF] sm:mb-3 sm:px-3 sm:text-[10px]">

                      {project.category}

                    </span>

                    {/* Project title */}

                    <h3 className="text-sm font-bold leading-snug text-white sm:text-lg">

                      {project.title}

                    </h3>

                    {/* Project description */}

                    <p className="mt-2 text-[11px] leading-5 text-[#CBD5E1] sm:text-sm sm:leading-6">

                      {project.description}

                    </p>

                    {/* Project link */}

                    <div className="mt-auto flex items-end justify-between gap-1 pt-4">

                      <Link
                        href="/contact"
                        className="text-[10px] font-semibold text-[#00B4FF] transition-colors hover:text-white sm:text-sm"
                      >

                        Want a Video Like This? →

                      </Link>

                      <span
                        aria-hidden="true"
                        className="shrink-0 text-sm text-white/80 sm:text-lg"
                      >
                        ↗
                      </span>

                    </div>

                  </div>

                </article>

              ))}

            </div>

          ) : (

            /* EMPTY CATEGORY MESSAGE */

            <p className="py-16 text-center text-sm text-[#CBD5E1]">

              No projects found in this category.

            </p>

          )}

          {/* ================================= */}
          {/* LOAD MORE BUTTON */}
          {/* ================================= */}

          {visibleProjects.length < filteredProjects.length && (

            <div className="mt-10 flex flex-col items-center gap-3">

              <button
                type="button"
                onClick={handleLoadMore}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#00B4FF] px-8 py-3.5 text-sm font-semibold text-[#00B4FF] transition-all duration-300 hover:-translate-y-1 hover:bg-[#00B4FF] hover:text-[#020A14] hover:shadow-[0_0_25px_rgba(0,180,255,0.25)]"
              >

                Load More Projects

                <span aria-hidden="true">
                  ↓
                </span>

              </button>

              <p className="text-xs text-[#94A3B8]">

                Showing {visibleProjects.length} of {filteredProjects.length} projects

              </p>

            </div>

          )}

        </div>

      </section>

      {/* ================================= */}
      {/* PORTFOLIO CTA */}
      {/* ================================= */}

      <PortfolioCTA />

    </main>
  );
}
