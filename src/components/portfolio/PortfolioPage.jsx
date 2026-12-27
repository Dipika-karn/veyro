
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { categories, projects } from "@/data/portfolioData";
import PortfolioCTA from "@/components/portfolio/PortfolioCTA";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");

  // Filter projects according to the selected category
  const filteredProjects =
    activeCategory === "All Projects"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        );

  return (
    <main className="min-h-screen overflow-hidden bg-[#020A14] text-white">

      {/* HERO SECTION */}
      <section className="relative px-5 pb-10 pt-16 sm:px-8 sm:pb-14 sm:pt-20 lg:px-12 lg:pt-24">

        {/* Background glow */}
        <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#0077B6]/20 blur-[130px]" />

        <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0077B6]/10 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl text-center">

          <span className="inline-flex items-center rounded-full border border-[#00B4FF]/30 bg-[#00B4FF]/5 px-5 py-2 text-xs font-semibold tracking-[0.18em] text-[#00B4FF]">
            OUR WORK
          </span>

          <h1 className="mt-6 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
            Portfolio{" "}
            <span className="text-[#00B4FF]">
              Our Creative Journey
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#CBD5E1] sm:text-base md:text-lg">
            Explore a collection of our best video editing work,
            where creativity meets precision.
          </p>

          {/* CATEGORY FILTERS */}
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">

            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`rounded-full border px-5 py-3 text-xs font-semibold transition-all duration-300 sm:px-7 sm:text-sm ${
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
      </section>

      {/* PORTFOLIO PROJECTS */}
      <section className="px-5 pb-10 sm:px-8 sm:pb-14 lg:px-12">

        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">

          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#061A2F]/70 transition-all duration-300 hover:-translate-y-2 hover:border-[#00B4FF]/50 hover:shadow-[0_12px_35px_rgba(0,180,255,0.08)]"
            >

              {/* PROJECT THUMBNAIL */}
              <div className="relative aspect-video overflow-hidden bg-[#0B2036]">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-black/10 transition-colors duration-300 group-hover:bg-black/30" />

                {/* Duration */}
                <span className="absolute right-3 top-3 rounded-full bg-[#020A14]/90 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                  ◷ {project.duration}
                </span>

                {/* Play icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/70 bg-black/30 text-xl text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#00B4FF] group-hover:bg-[#00B4FF]/20">
                    ▶
                  </div>
                </div>

              </div>

              {/* PROJECT INFORMATION */}
              <div className="flex min-h-[180px] flex-col p-5">

                <span className="mb-3 w-fit rounded-full border border-[#00B4FF]/30 bg-[#00B4FF]/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#00B4FF]">
                  {project.category}
                </span>

                <h2 className="text-lg font-bold text-white">
                  {project.title}
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#CBD5E1]">
                  {project.description}
                </p>

                <div className="mt-auto flex items-center justify-between pt-5">

                  <Link
                    href="/contact"
                    className="text-sm font-semibold text-[#00B4FF] transition-colors hover:text-white"
                  >
                    Want a Video Like This? →
                  </Link>

                  <span
                    aria-hidden="true"
                    className="text-lg text-white/80"
                  >
                    ↗
                  </span>

                </div>
              </div>

            </article>
          ))}

        </div>

        {/* EMPTY CATEGORY MESSAGE */}
        {filteredProjects.length === 0 && (
          <p className="py-16 text-center text-[#CBD5E1]">
            No projects found in this category.
          </p>
        )}

      </section>

      {/* PORTFOLIO CTA */}
      <PortfolioCTA />

    </main>
  );
}
