
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, ChevronLeft, ChevronRight } from "lucide-react";

// ========================================
// PORTFOLIO PROJECT DATA
// ========================================

const projects = [
  {
    title: "Cinematic Brand Film",
    category: "Promotional",
    image: "/images/portfolio/cinematic-brand-film.png",
    href: "/portfolio",
  },
  {
    title: "Fitness Reel",
    category: "Short-form",
    image: "/images/portfolio/fitness-reel.png",
    href: "/portfolio",
  },
  {
    title: "Podcast Edit",
    category: "Podcast",
    image: "/images/portfolio/podcast-edit.png",
    href: "/portfolio",
  },
  {
    title: "Product Video",
    category: "Brand & Promotional",
    image: "/images/portfolio/product-video.png",
    href: "/portfolio",
  },
];

export default function PortfolioSection() {

  // ========================================
  // MOBILE CAROUSEL STATE
  // ========================================

  // Stores the currently active project index.
  const [activeIndex, setActiveIndex] = useState(0);

  // Stores the starting horizontal touch position.
  const touchStartX = useRef(null);

  // Move to the next project.
  const nextProject = () => {
    setActiveIndex((current) => (current + 1) % projects.length);
  };

  // Move to the previous project.
  const previousProject = () => {
    setActiveIndex(
      (current) => (current - 1 + projects.length) % projects.length
    );
  };

  // Record where the user's finger starts.
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  // Detect swipe direction when the finger is released.
  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return;

    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    // Ignore small movements that are not intentional swipes.
    if (Math.abs(difference) > 50) {
      if (difference > 0) {
        nextProject();
      } else {
        previousProject();
      }
    }

    // Reset touch position.
    touchStartX.current = null;
  };

  return (
    <section
      id="portfolio"
      className="relative isolate overflow-hidden bg-[#020A14] px-5 py-20 sm:px-8 lg:px-12 lg:py-24"
    >

      {/* ========================================
          BACKGROUND BLUE GLOWS
      ======================================== */}

      {/* Top-right blue glow */}
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[400px] w-[400px] rounded-full bg-[#0077B6]/15 blur-[130px]" />

      {/* Bottom-left blue glow */}
      <div className="pointer-events-none absolute -bottom-40 -left-40 -z-10 h-[350px] w-[350px] rounded-full bg-[#00B4FF]/10 blur-[120px]" />


      {/* ========================================
          MAIN CONTAINER
      ======================================== */}

      <div className="mx-auto max-w-7xl">

        {/* ========================================
            DESKTOP SECTION HEADING
        ======================================== */}

        <div className="mb-10 hidden flex-col items-center text-center md:flex">

          <span className="mb-3 text-xs font-bold tracking-[0.25em] text-[#00B4FF]">
            OUR PORTFOLIO
          </span>

          <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-extrabold text-white lg:text-4xl">
            Our Work Speaks.
          </h2>

          <p className="mt-3 text-sm text-[#CBD5E1] sm:text-base">
            A glimpse of stories we've brought to life.
          </p>

        </div>


        {/* ========================================
            MOBILE SECTION HEADING
        ======================================== */}

        <div className="mb-8 md:hidden">

          <span className="mb-3 block text-xs font-bold tracking-[0.2em] text-[#00B4FF]">
            OUR PORTFOLIO
          </span>

          <h2 className="max-w-sm font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight text-white sm:text-4xl">
            A Glimpse of What We Create
          </h2>

          <p className="mt-3 max-w-sm text-sm leading-6 text-[#CBD5E1]">
            From short-form reels to cinematic videos, explore our best work.
          </p>

        </div>


        {/* ========================================
            DESKTOP PROJECT GRID
        ======================================== */}

        <div className="hidden grid-cols-2 gap-5 md:grid lg:grid-cols-4">

          {projects.map((project) => (
            <Link
              key={project.title}
              href={project.href}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#061A2F] transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4FF]/60 hover:shadow-[0_0_25px_rgba(0,180,255,0.12)]"
            >

              {/* Project thumbnail */}
              <div className="relative aspect-[16/9] overflow-hidden">

                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Dark image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#00B4FF] bg-black/50 text-[#00B4FF] backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:bg-[#00B4FF] group-hover:text-[#020A14]">
                    <Play size={20} fill="currentColor" />
                  </div>
                </div>

                {/* Project title and category */}
                <div className="absolute bottom-0 left-0 w-full p-4">

                  <h3 className="text-sm font-bold text-white lg:text-base">
                    {project.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#CBD5E1]">
                    {project.category}
                  </p>

                </div>

              </div>

            </Link>
          ))}

        </div>


        {/* ========================================
            MOBILE SWIPE CAROUSEL
        ======================================== */}

        <div className="md:hidden">

          {/* Carousel viewport */}
          <div
            className="overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >

            {/* Sliding track */}
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                width: `${projects.length * 100}%`,
                transform: `translateX(-${activeIndex * (100 / projects.length)}%)`,
              }}
            >

              {projects.map((project) => (
                <div
                  key={project.title}
                  className="shrink-0"
                  style={{
                    width: `${100 / projects.length}%`,
                  }}
                >

                  {/* Individual project card */}
                  <Link
                    href={project.href}
                    className="group relative block overflow-hidden rounded-xl border border-[#00B4FF]/40 bg-[#061A2F]"
                  >

                    {/* Project image */}
                    <div className="relative aspect-[16/9] overflow-hidden">

                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        sizes="100vw"
                        className="object-cover"
                      />

                      {/* Dark overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                      {/* Play button */}
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#00B4FF] bg-black/50 text-[#00B4FF] backdrop-blur-sm">
                          <Play size={23} fill="currentColor" />
                        </div>
                      </div>

                      {/* Quality badge */}
                      <span className="absolute right-3 top-3 rounded-md border border-white/20 bg-black/50 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-sm">
                        4K
                      </span>

                      {/* Project information */}
                      <div className="absolute bottom-0 left-0 p-4">

                        <h3 className="text-base font-bold text-white">
                          {project.title}
                        </h3>

                        <p className="mt-1 text-xs text-[#CBD5E1]">
                          {project.category}
                        </p>

                      </div>

                    </div>

                  </Link>

                </div>
              ))}

            </div>

          </div>


          {/* ========================================
              CAROUSEL CONTROLS
          ======================================== */}

          <div className="mt-5 flex items-center justify-center gap-5">

            {/* Previous project */}
            <button
              type="button"
              onClick={previousProject}
              aria-label="Previous project"
              className="text-[#CBD5E1] transition-colors hover:text-[#00B4FF]"
            >
              <ChevronLeft size={20} />
            </button>


            {/* Active indicators */}
            <div className="flex items-center gap-2">

              {projects.map((project, index) => (
                <button
                  key={project.title}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${project.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-[#00B4FF] shadow-[0_0_12px_rgba(0,180,255,0.8)]"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />

              ))}

            </div>


            {/* Next project */}
            <button
              type="button"
              onClick={nextProject}
              aria-label="Next project"
              className="text-[#CBD5E1] transition-colors hover:text-[#00B4FF]"
            >
              <ChevronRight size={20} />
            </button>

          </div>


          {/* View all projects button */}
          <Link
            href="/portfolio"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#00B4FF] px-6 py-3 text-sm font-bold text-[#020A14] transition-colors duration-300 hover:bg-white"
          >
            View All Projects
            <span>→</span>
          </Link>

        </div>


        {/* ========================================
            DESKTOP VIEW ALL LINK
        ======================================== */}

        <div className="mt-8 hidden justify-center md:flex">

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#00B4FF] transition-all duration-300 hover:gap-4 hover:text-white"
          >
            View All Projects
            <span>→</span>
          </Link>

        </div>

      </div>


      {/* ========================================
          BOTTOM BLUE ACCENT
      ======================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/40 to-transparent" />

    </section>
  );
}
