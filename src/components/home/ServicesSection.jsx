
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Play,
  MonitorPlay,
  Mic2,
  Megaphone,
  ArrowUpRight,
} from "lucide-react";

// ==========================================
// SERVICES DATA
// ==========================================

const services = [
  {
    id: "01",
    title: "Short-Form Editing",
    description:
      "Attention-grabbing Reels, Shorts, and social media videos designed to keep your audience watching.",
    features: ["Instagram Reels", "YouTube Shorts", "TikTok Videos"],
    image: "/images/services/short-form.png",
    visualLabel: "SHORT-FORM CONTENT",
    icon: Play,
    href: "/packages/short-form",
  },
  {
    id: "02",
    title: "Long-Form Editing",
    description:
      "Professional YouTube videos with engaging storytelling, smooth transitions, and cinematic visuals.",
    features: ["YouTube Videos", "Documentaries", "Storytelling"],
    image: "/images/services/long-form.png",
    visualLabel: "CINEMATIC STORYTELLING",
    icon: MonitorPlay,
    href: "/packages/long-form",
  },
  {
    id: "03",
    title: "Podcast Editing",
    description:
      "Turn your conversations into polished podcast episodes and engaging short-form clips.",
    features: ["Multi-Camera Editing", "Audio Cleanup", "Podcast Clips"],
    image: "/images/services/podcast.png",
    visualLabel: "PODCAST PRODUCTION",
    icon: Mic2,
    href: "/packages/podcast",
  },
  {
    id: "04",
    title: "Brand & Promotional Videos",
    description:
      "Build a stronger brand identity through compelling promotional videos and creative storytelling.",
    features: ["Brand Films", "Product Videos", "Promotional Ads"],
    image: "/images/services/brand.png",
    visualLabel: "BRAND VISUALS",
    icon: Megaphone,
    href: "/packages/brand",
  },
];

// ==========================================
// SERVICE CARD COMPONENT
// ==========================================

function ServiceCard({ service }) {
  const Icon = service.icon;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#020A14] transition-all duration-500 hover:-translate-y-2 hover:border-[#00B4FF]/50 hover:shadow-[0_15px_45px_rgba(0,180,255,0.12)]">

      {/* ================================= */}
      {/* IMAGE AREA */}
      {/* ================================= */}

      <div className="relative h-44 overflow-hidden sm:h-48">

        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(max-width: 640px) 88vw, (max-width: 1024px) 65vw, 50vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#020A14] via-[#020A14]/20 to-transparent" />

        {/* Cyan glow overlay */}
        <div className="absolute inset-0 bg-[#00B4FF]/5 transition-colors duration-500 group-hover:bg-[#00B4FF]/15" />

        {/* Service number */}
        <span className="absolute right-5 top-4 text-xs font-bold tracking-widest text-white">
          {service.id}
        </span>

        {/* Image label */}
        <span className="absolute bottom-4 left-5 text-[10px] font-bold tracking-[0.2em] text-white">
          {service.visualLabel}
        </span>

      </div>

      {/* ================================= */}
      {/* CARD CONTENT */}
      {/* ================================= */}

      <div className="relative flex flex-1 flex-col p-5 sm:p-7">

        {/* Title and icon */}
        <div className="flex items-start justify-between gap-3">

          <h3 className="font-[family-name:var(--font-montserrat)] text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#00B4FF] sm:text-xl">
            {service.title}
          </h3>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#00B4FF]/30 bg-[#00B4FF]/10 text-[#00B4FF] transition-all duration-300 group-hover:bg-[#00B4FF] group-hover:text-[#020A14]">
            <Icon size={19} />
          </div>

        </div>

        {/* Description */}
        <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">
          {service.description}
        </p>

        {/* Features */}
        <div className="mt-5 flex flex-wrap gap-2">

          {service.features.map((feature) => (
            <span
              key={feature}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[11px] text-[#CBD5E1]"
            >
              {feature}
            </span>
          ))}

        </div>

        {/* Explore service link */}
        <Link
          href={service.href}
          className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-bold text-[#00B4FF] transition-all duration-300 hover:gap-4"
        >
          Explore Service
          <ArrowUpRight size={17} />
        </Link>

      </div>

    </article>
  );
}

// ==========================================
// SERVICES SECTION
// ==========================================

export default function ServicesSection() {
  const carouselRef = useRef(null);

  const pauseRef = useRef(false);
  const resumeTimerRef = useRef(null);

  // ========================================
  // MOBILE INFINITE CAROUSEL
  // ========================================

  useEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    // Respect reduced-motion preferences.
    const motionPreference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (motionPreference.matches) return;

    let animationFrame;
    let previousTime = 0;

    // Carousel movement speed.
    const speed = 35;

    const animate = (currentTime) => {
      if (previousTime === 0) {
        previousTime = currentTime;
      }

      const deltaTime = Math.min(currentTime - previousTime, 40);

      previousTime = currentTime;

      if (!pauseRef.current) {
        carousel.scrollLeft += (speed * deltaTime) / 1000;

        // Reset scroll position halfway through.
        // This creates the continuous loop.
        const halfwayPoint = carousel.scrollWidth / 2;

        if (carousel.scrollLeft >= halfwayPoint) {
          carousel.scrollLeft -= halfwayPoint;
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);

      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }
    };
  }, []);

  // ========================================
  // PAUSE CAROUSEL
  // ========================================

  const pauseCarousel = () => {
    pauseRef.current = true;

    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }
  };

  // ========================================
  // RESUME CAROUSEL
  // ========================================

  const resumeCarousel = () => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
    }

    resumeTimerRef.current = setTimeout(() => {
      pauseRef.current = false;
    }, 1500);
  };

  // ========================================
  // MAIN RENDER
  // ========================================

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#061A2F] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >

      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0077B6]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* ================================= */}
        {/* SECTION HEADING */}
        {/* ================================= */}

        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">

          <span className="inline-block rounded-full border border-[#00B4FF]/30 bg-[#00B4FF]/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#00B4FF]">
            WHAT WE DO
          </span>

          <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Creative Services.
            <span className="block text-[#00B4FF]">
              Powerful Results.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#CBD5E1] sm:text-base">
            From short-form content to cinematic brand videos,
            we turn your raw footage into powerful visual stories.
          </p>

        </div>

        {/* ================================= */}
        {/* DESKTOP SERVICES GRID */}
        {/* ================================= */}

        <div className="hidden grid-cols-2 gap-6 lg:grid">

          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}

        </div>

        {/* ================================= */}
        {/* MOBILE SERVICES CAROUSEL */}
        {/* ================================= */}

        <div
          ref={carouselRef}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-5 lg:hidden [&::-webkit-scrollbar]:hidden"
          style={{
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
          }}
          onTouchStart={pauseCarousel}
          onTouchEnd={resumeCarousel}
          onMouseEnter={pauseCarousel}
          onMouseLeave={resumeCarousel}
          onFocus={pauseCarousel}
          onBlur={resumeCarousel}
        >

          {/* Original service cards */}
          {services.map((service) => (
            <div
              key={`first-${service.id}`}
              className="w-[88%] shrink-0 snap-center sm:w-[65%]"
            >
              <ServiceCard service={service} />
            </div>
          ))}

          {/* Duplicate cards for infinite loop */}
          {services.map((service) => (
            <div
              key={`second-${service.id}`}
              aria-hidden="true"
              className="w-[88%] shrink-0 snap-center sm:w-[65%]"
            >
              <ServiceCard service={service} />
            </div>
          ))}

        </div>

        {/* Mobile carousel hint */}
        <p className="mt-2 text-center text-xs tracking-wide text-[#CBD5E1]/50 lg:hidden">
          Swipe to explore our services
        </p>

        {/* ================================= */}
        {/* BOTTOM CTA */}
        {/* ================================= */}

        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center sm:flex-row sm:p-8 sm:text-left">

          <div>
            <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-white">
              Have a different project in mind?
            </h3>

            <p className="mt-2 text-sm text-[#CBD5E1]">
              Let's discuss how we can bring your vision to life.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-6 py-3 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white"
          >
            Let's Talk
            <ArrowUpRight size={17} />
          </Link>

        </div>

      </div>
    </section>
  );
}
