
"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { services } from "@/data/servicesData";

export default function ServicesSection() {
  // Currently visible service card on mobile
  const [activeIndex, setActiveIndex] = useState(0);

  // Stores the starting X position of a swipe
  const touchStartX = useRef(0);

  // Move to the next card
  const nextService = () => {
    setActiveIndex((current) => (current + 1) % services.length);
  };

  // Move to the previous card
  const previousService = () => {
    setActiveIndex(
      (current) => (current - 1 + services.length) % services.length
    );
  };

  // Detect where the swipe starts
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX;
  };

  // Detect swipe direction
  const handleTouchEnd = (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const difference = touchStartX.current - touchEndX;

    // Ignore small movements
    if (Math.abs(difference) < 50) return;

    if (difference > 0) {
      nextService();
    } else {
      previousService();
    }
  };

  return (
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


        {/* ==========================================
            DESKTOP AND TABLET GRID
            ========================================== */}

        <div className="hidden grid-cols-2 gap-5 sm:grid sm:gap-6 lg:gap-7">

          {services.map((service) => (

            <article
              key={service.id}
              className="group relative isolate min-h-[270px] overflow-hidden rounded-2xl border border-white/10 bg-[#061A2F] transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4FF]/50 hover:shadow-[0_12px_40px_rgba(0,180,255,0.10)] lg:min-h-[290px]"
            >

              {/* Background Image */}

              <Image
                src={service.image}
                alt={service.title}
                fill
                sizes="(max-width: 1024px) 50vw, 600px"
                className="z-0 object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Image Overlay */}

              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14]/95 via-[#020A14]/80 to-[#020A14]/20" />

              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14]/50 to-transparent" />

              {/* Card Content */}

              <div className="relative z-20 flex min-h-[270px] max-w-[85%] flex-col items-start p-6 lg:min-h-[290px] lg:max-w-[75%] lg:p-8">

                {/* Icon */}

                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00B4FF]/40 bg-[#00B4FF]/15 text-xl text-[#00B4FF] shadow-[0_0_20px_rgba(0,180,255,0.15)]">
                  {service.icon}
                </div>

                {/* Title */}

                <h3 className="mt-5 font-[family-name:var(--font-montserrat)] text-xl font-bold text-white lg:text-2xl">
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


        {/* ==========================================
            MOBILE SWIPE CAROUSEL
            ========================================== */}

        <div className="sm:hidden">

          {/* Carousel Viewport */}

          <div
            className="touch-pan-y overflow-hidden"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >

            {/* Carousel Track */}

            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{
                width: `${services.length * 100}%`,
                transform: `translateX(-${activeIndex * (100 / services.length)}%)`,
              }}
            >

              {services.map((service) => (

                <div
                  key={service.id}
                  className="shrink-0 px-1"
                  style={{
                    width: `${100 / services.length}%`,
                  }}
                >

                  {/* Service Card */}

                  <article className="group relative isolate min-h-[270px] overflow-hidden rounded-2xl border border-white/10 bg-[#061A2F]">

                    {/* Background Image */}

                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      sizes="90vw"
                      className="z-0 object-cover"
                    />

                    {/* Image Overlay */}

                    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14]/95 via-[#020A14]/80 to-[#020A14]/20" />

                    <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14]/50 to-transparent" />

                    {/* Card Content */}

                    <div className="relative z-20 flex min-h-[270px] max-w-[85%] flex-col items-start p-6">

                      {/* Icon */}

                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#00B4FF]/40 bg-[#00B4FF]/15 text-xl text-[#00B4FF] shadow-[0_0_20px_rgba(0,180,255,0.15)]">
                        {service.icon}
                      </div>

                      {/* Title */}

                      <h3 className="mt-5 font-[family-name:var(--font-montserrat)] text-xl font-bold text-white">
                        {service.title}
                      </h3>

                      {/* Description */}

                      <p className="mt-3 max-w-sm text-sm leading-6 text-[#CBD5E1]">
                        {service.description}
                      </p>

                      {/* Learn More */}

                      <Link
                        href={service.href}
                        className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#00B4FF]"
                      >
                        Learn More
                        <span>→</span>
                      </Link>

                    </div>
                  </article>

                </div>

              ))}

            </div>
          </div>


          {/* Carousel Controls */}

          <div className="mt-6 flex items-center justify-between">

            {/* Previous Button */}

            <button
              type="button"
              onClick={previousService}
              aria-label="Previous service"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-[#00B4FF] hover:text-[#00B4FF]"
            >
              ←
            </button>


            {/* Indicator Dots */}

            <div className="flex items-center gap-2">

              {services.map((service, index) => (

                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${service.title}`}
                  aria-current={activeIndex === index ? "true" : undefined}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-7 bg-[#00B4FF] shadow-[0_0_12px_rgba(0,180,255,0.6)]"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />

              ))}

            </div>


            {/* Next Button */}

            <button
              type="button"
              onClick={nextService}
              aria-label="Next service"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all hover:border-[#00B4FF] hover:text-[#00B4FF]"
            >
              →
            </button>

          </div>


          {/* Swipe Hint */}

          <p className="mt-4 text-center text-xs tracking-wide text-[#CBD5E1]/60">
            Swipe to explore our services
          </p>

        </div>

      </div>
    </section>
  );
}
