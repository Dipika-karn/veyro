
import Image from "next/image";
import { teamMembers } from "@/data/teamData";

export default function AboutTeam() {
  return (
    <section
      id="our-team"
      className="relative overflow-hidden bg-[#020A14] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* ==========================================
          1. BACKGROUND GLOW
          ========================================== */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#0077B6]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#00B4FF]/10 blur-[130px]" />

      {/* ==========================================
          2. MAIN CONTAINER
          ========================================== */}
      <div className="relative mx-auto max-w-7xl">

        {/* ==========================================
            3. SECTION HEADING
            ========================================== */}
        <div className="mx-auto max-w-2xl text-center">

          <span className="inline-flex rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/5 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:text-xs">
            THE PEOPLE BEHIND VEYRO
          </span>

          <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            Meet The Minds
            <span className="block text-[#00B4FF]">
              Behind The Vision.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8">
            Great videos come from creative minds working
            together. Meet the people who bring ideas to life.
          </p>
        </div>

        {/* ==========================================
            4. TEAM MEMBER CARDS
            Mobile: Horizontal swipe
            Desktop: Two-column grid
            ========================================== */}
        <div
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          sm:mt-14 lg:grid lg:grid-cols-2 lg:gap-8 lg:overflow-visible lg:pb-0"
        >
          {teamMembers.map((member) => (
            <article
              key={member.id}
              className="group w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#061A2F]/70 transition-all duration-300 hover:-translate-y-2 hover:border-[#00B4FF]/40 sm:w-[65%] lg:w-full"
            >
              {/* ==================================
                  TEAM MEMBER IMAGE
                  ================================== */}
              <div className="relative aspect-[5/4] overflow-hidden bg-[#061A2F]">

                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  fill
                  sizes="(max-width: 768px) 85vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020A14]/80 via-transparent to-transparent" />

                {/* Team member number */}
                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-[#020A14]/60 px-3 py-1.5 text-[10px] font-semibold tracking-widest text-[#00B4FF] backdrop-blur-md">
                  MEMBER {member.id}
                </span>
              </div>

              {/* ==================================
                  TEAM MEMBER INFORMATION
                  ================================== */}
              <div className="p-6 sm:p-7">

                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-white">
                  {member.name}
                </h3>

                <p className="mt-2 text-xs font-semibold tracking-wider text-[#00B4FF]">
                  {member.role}
                </p>

                <p className="mt-4 text-sm leading-7 text-[#94A3B8]">
                  {member.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-6 h-px w-12 bg-[#00B4FF]/50 transition-all duration-300 group-hover:w-full group-hover:bg-[#00B4FF]" />
              </div>
            </article>
          ))}
        </div>

        {/* ==========================================
            5. MOBILE SWIPE INDICATOR
            ========================================== */}
        <p className="mt-2 text-center text-xs tracking-wide text-[#94A3B8] lg:hidden">
          Swipe to meet the team
          <span className="ml-2 text-[#00B4FF]">→</span>
        </p>
      </div>

      {/* ==========================================
          6. BOTTOM ACCENT
          ========================================== */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/40 to-transparent" />
    </section>
  );
}
