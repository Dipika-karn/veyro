
const values = [
  {
    id: "01",
    number: "01",
    title: "Creativity First",
    description: "Fresh ideas, always.",
    icon: "◇",
  },
  {
    id: "02",
    number: "02",
    title: "Attention to Detail",
    description: "Because every frame matters.",
    icon: "ϟ",
  },
  {
    id: "03",
    number: "03",
    title: "Client Focused",
    description: "Your goals, our priority.",
    icon: "♧",
  },
  {
    id: "04",
    number: "04",
    title: "Always Evolving",
    description: "Staying ahead in the creative world.",
    icon: "↗",
  },
];


/* ==========================================
   VEYRO - ABOUT VALUES SECTION
   ========================================== */

export default function AboutValues() {
  return (
    <section
      id="our-values"
      className="relative overflow-hidden bg-[#020A14] px-5 py-12 text-white sm:px-8 sm:py-14 lg:px-12 lg:py-16"
    >

      {/* ==========================================
          1. BACKGROUND BLUE GLOW
          ========================================== */}

      <div className="pointer-events-none absolute -left-40 top-0 h-64 w-64 rounded-full bg-[#0077B6]/15 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-64 w-64 rounded-full bg-[#00B4FF]/10 blur-[120px]" />


      {/* ==========================================
          2. MAIN CONTAINER
          ========================================== */}

      <div className="relative mx-auto max-w-7xl">


        {/* ==========================================
            3. SECTION HEADING
            ========================================== */}

        <div className="mx-auto max-w-2xl text-center">

          {/* Small Label */}

          <span className="text-xs font-bold tracking-[0.2em] text-[#00B4FF] sm:text-sm">
            OUR VALUES
          </span>

          {/* Main Heading */}

          <h2 className="mt-2 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl md:text-4xl">
            What Drives{" "}
            <span className="text-[#00B4FF]">Us?</span>
          </h2>

          {/* Short Description */}

          <p className="mt-2 text-xs leading-5 text-[#CBD5E1] sm:text-sm">
            Our core values shape every frame we edit.
          </p>

        </div>


        {/* ==========================================
            4. VALUES CARDS

            Mobile: Horizontal swipe
            Desktop: Four cards in one row
            ========================================== */}

        <div
          className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3
          [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
          lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:pb-0"
        >

          {values.map((value) => (

            <article
              key={value.id}
              className="group relative flex min-h-[125px] w-[75%] shrink-0 snap-start flex-col items-center justify-center overflow-hidden rounded-xl border border-[#00B4FF]/25 bg-[#061A2F] px-4 py-4 text-center transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4FF]/60 hover:shadow-[0_0_20px_rgba(0,180,255,0.10)] sm:w-[45%] lg:min-h-[125px] lg:w-full"
            >

              {/* Blue Glow */}

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#00B4FF]/0 to-[#00B4FF]/0 transition-all duration-300 group-hover:to-[#00B4FF]/5" />


              {/* Value Icon */}

              <span className="relative text-3xl font-bold text-[#00B4FF] transition-transform duration-300 group-hover:scale-110">
                {value.icon}
              </span>


              {/* Value Title */}

              <h3 className="relative mt-2 font-[family-name:var(--font-montserrat)] text-sm font-bold text-white sm:text-base">
                {value.title}
              </h3>


              {/* Value Description */}

              <p className="relative mt-1 text-xs leading-5 text-[#CBD5E1]">
                {value.description}
              </p>

            </article>

          ))}

        </div>


        {/* ==========================================
            5. MOBILE SWIPE INDICATOR
            ========================================== */}

        <p className="mt-2 text-center text-[11px] text-[#94A3B8] lg:hidden">
          Swipe to explore our values
          <span className="ml-2 text-[#00B4FF]">→</span>
        </p>

      </div>


      {/* ==========================================
          6. BOTTOM BLUE ACCENT
          ========================================== */}

      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/40 to-transparent" />

    </section>
  );
}
