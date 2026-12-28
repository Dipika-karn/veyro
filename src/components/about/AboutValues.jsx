
const values = [
  {
    id: "01",
    number: "01",
    title: "Creativity",
    description:
      "We bring fresh ideas and creative thinking to every project, making each video visually engaging and memorable.",
    icon: "✦",
  },
  {
    id: "02",
    number: "02",
    title: "Quality",
    description:
      "We focus on the details, from smooth transitions to sound and colour, to deliver polished video experiences.",
    icon: "◇",
  },
  {
    id: "03",
    number: "03",
    title: "Consistency",
    description:
      "We believe in maintaining quality, meeting expectations and giving every project the attention it deserves.",
    icon: "↗",
  },
  {
    id: "04",
    number: "04",
    title: "Collaboration",
    description:
      "We value clear communication and teamwork, turning our clients' ideas into meaningful visual stories.",
    icon: "◎",
  },
];

export default function AboutValues() {
  return (
    <section
      id="our-values"
      className="relative overflow-hidden bg-[#061A2F] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      {/* ==========================================
          1. BACKGROUND DECORATION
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
            WHAT WE BELIEVE IN
          </span>

          <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            The Values Behind
            <span className="block text-[#00B4FF]">
              Every Creation.
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8">
            Our values guide the way we think, create and work
            together. They shape every project we take on.
          </p>
        </div>

        {/* ==========================================
            4. VALUES CARDS
            Mobile: Horizontal swipe
            Desktop: Four-column grid
            ========================================== */}
        <div
          className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          sm:mt-14 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible lg:pb-0"
        >
          {values.map((value) => (
            <article
              key={value.id}
              className="group relative w-[82%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/10 bg-[#020A14]/70 p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#00B4FF]/50 hover:bg-[#020A14] sm:w-[55%] sm:p-7 lg:w-full lg:p-6"
            >
              {/* Blue glow on hover */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#00B4FF]/0 blur-3xl transition-all duration-500 group-hover:bg-[#00B4FF]/15" />

              {/* Card number */}
              <div className="relative flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.2em] text-[#00B4FF]/60">
                  {value.number}
                </span>

                <span className="text-3xl text-[#00B4FF] transition-transform duration-300 group-hover:scale-110">
                  {value.icon}
                </span>
              </div>

              {/* Card title */}
              <h3 className="relative mt-9 font-[family-name:var(--font-montserrat)] text-xl font-bold tracking-tight text-white">
                {value.title}
              </h3>

              {/* Card description */}
              <p className="relative mt-4 text-sm leading-7 text-[#94A3B8]">
                {value.description}
              </p>

              {/* Bottom accent */}
              <div className="relative mt-8 h-px w-10 bg-[#00B4FF]/50 transition-all duration-300 group-hover:w-full group-hover:bg-[#00B4FF]" />
            </article>
          ))}
        </div>

        {/* ==========================================
            5. MOBILE SWIPE INDICATOR
            ========================================== */}
        <p className="mt-2 text-center text-xs tracking-wide text-[#94A3B8] lg:hidden">
          Swipe to explore our values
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
