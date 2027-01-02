
import Image from "next/image";
import { teamMembers } from "@/data/teamData";

export default function AboutTeam() {
  return (
    <section
      id="our-team"
      className="relative overflow-hidden bg-[#020A14] px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      {/* ==========================================
          1. BACKGROUND GLOW
          ========================================== */}

      <div className="pointer-events-none absolute -left-40 top-20 h-72 w-72 rounded-full bg-[#0077B6]/10 blur-[130px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-[#00B4FF]/10 blur-[130px]" />

      {/* ==========================================
          2. MAIN CONTAINER
          ========================================== */}

      <div className="relative mx-auto max-w-7xl">

        {/* ==========================================
            3. SECTION HEADING
            ========================================== */}

        <div className="mx-auto max-w-2xl text-center">

          <span className="text-[10px] font-bold tracking-[0.2em] text-[#00B4FF] sm:text-xs">
            OUR TEAM
          </span>

          <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
            The People Behind{" "}
            <span className="text-[#00B4FF]">VEYRO</span>
          </h2>

          <p className="mx-auto mt-4 max-w-lg text-xs leading-6 text-[#94A3B8] sm:text-sm sm:leading-7">
            A passionate team of creators, editors and problem-solvers
            working together to bring your ideas to life.
          </p>

        </div>

        {/* ==========================================
            4. TEAM MEMBER CARDS
            Desktop: Two larger cards
            Mobile: Stacked compact cards
            ========================================== */}

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:mt-12 lg:gap-6">

          {teamMembers.map((member) => (

            <article
              key={member.id}
              className="group flex items-center gap-4 rounded-xl border border-[#1F4261]/70 bg-gradient-to-br from-[#071D35] to-[#041225] p-4 transition-all duration-300 hover:border-[#00B4FF]/50 hover:shadow-[0_0_25px_rgba(0,180,255,0.08)] sm:gap-5 sm:p-5 lg:min-h-[170px] lg:gap-6 lg:rounded-2xl lg:p-7"
            >

              {/* ==================================
                  TEAM MEMBER IMAGE
                  ================================== */}

              <div className="relative h-[66px] w-[66px] shrink-0 overflow-hidden rounded-full border-2 border-[#00B4FF]/30 bg-[#061A2F] sm:h-[76px] sm:w-[76px] lg:h-[100px] lg:w-[100px]">

                <Image
                  src={member.image}
                  alt={`Portrait of ${member.name}`}
                  fill
                  sizes="(max-width: 768px) 76px, 100px"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

              </div>

              {/* ==================================
                  TEAM MEMBER INFORMATION
                  ================================== */}

              <div className="min-w-0">

                <h3 className="font-[family-name:var(--font-montserrat)] text-sm font-bold text-white sm:text-base lg:text-lg">
                  {member.name}
                </h3>

                <p className="mt-1 text-[10px] font-semibold text-[#00B4FF] sm:text-xs lg:text-sm">
                  {member.role}
                </p>

                <p className="mt-2 text-[11px] leading-5 text-[#94A3B8] sm:text-xs sm:leading-6 lg:text-sm">
                  {member.description}
                </p>

              </div>

            </article>

          ))}

        </div>

      </div>

      {/* ==========================================
          5. BOTTOM ACCENT
          ========================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/40 to-transparent" />

    </section>
  );
}
