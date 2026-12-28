
import Image from "next/image";

export default function AboutStory() {
  return (
    <section className="relative overflow-hidden bg-[#020A14] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24">

      {/* ==========================================
          1. BACKGROUND GLOW
          ========================================== */}

      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-[#0077B6]/10 blur-[130px]" />

      {/* ==========================================
          2. MAIN CONTENT CONTAINER
          ========================================== */}

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">

        {/* ==========================================
            3. STORY IMAGE
            ========================================== */}

        <div className="relative mx-auto w-full max-w-xl">

          <div className="absolute -inset-2 rounded-2xl bg-[#00B4FF]/10 blur-xl" />

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#00B4FF]/40 bg-[#061A2F]">

            <Image
              src="/images/about/about-story.png"
              alt="VEYRO creative video editing studio workspace"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />

            {/* Image overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#020A14]/30 to-transparent" />

          </div>
        </div>

        {/* ==========================================
            4. STORY CONTENT
            ========================================== */}

        <div className="flex flex-col items-start">

          {/* Section badge */}
          <span className="mb-4 inline-flex rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/5 px-4 py-2 text-xs font-semibold tracking-[0.16em] text-[#00B4FF]">
            OUR STORY
          </span>

          {/* Heading */}
          <h2 className="max-w-xl font-[family-name:var(--font-montserrat)] text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            The Story Behind{" "}
            <span className="text-[#00B4FF]">VEYRO.</span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8">
            VEYRO was born from a simple idea: every video has a
            story worth telling.
          </p>

          <p className="mt-4 max-w-xl text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8">
            We bring together creative thinking, editing skills
            and visual storytelling to help creators and brands
            communicate their ideas through video.
          </p>

          {/* Brand tagline */}
          <div className="mt-8 flex w-full max-w-md items-center gap-3 sm:gap-5">

            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#00B4FF]/70" />

            <p className="whitespace-nowrap text-xs font-semibold tracking-wide text-[#00B4FF] sm:text-sm">
              Create <span className="mx-1">·</span>
              Edit <span className="mx-1">·</span>
              Inspire
            </p>

            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#00B4FF]/70" />

          </div>

        </div>
      </div>

    </section>
  );
}
