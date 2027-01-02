
import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative isolate min-h-[calc(75vh-80px)] overflow-hidden bg-[#020A14] text-white">

      {/* ==========================================
          1. BACKGROUND IMAGE
          ========================================== */}
      <Image
        src="/images/contact/contact-studio.jpg"
        alt="Cinematic video editing workspace"
        fill
        priority
        sizes="100vw"
        className="z-0 object-cover object-center"
      />

      {/* ==========================================
          2. DARK GRADIENT OVERLAYS
          Keeps the text readable across screen sizes.
          ========================================== */}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/90 to-[#020A14]/30 md:via-[#020A14]/80 md:to-transparent" />

      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#020A14]/75 via-transparent to-[#020A14]/25" />

      {/* ==========================================
          3. BLUE GLOW EFFECT
          ========================================== */}
      <div className="pointer-events-none absolute -left-40 top-1/4 z-10 h-[400px] w-[400px] rounded-full bg-[#0077B6]/15 blur-[130px]" />

      {/* ==========================================
          4. HERO CONTENT CONTAINER
          ========================================== */}
      <div className="relative z-20 flex min-h-[calc(75vh-80px)] w-full items-center px-5 py-16 sm:px-8 sm:py-20 lg:px-[4vw]">

        <div className="w-full max-w-[1100px]">

          {/* ==========================================
              5. HERO BADGE
              ========================================== */}
          <span className="inline-flex rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/10 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:text-xs">
            CONTACT US
          </span>

          {/* ==========================================
              6. MAIN HEADING
              ========================================== */}
          <h1 className="mt-5 max-w-3xl font-[family-name:var(--font-montserrat)] text-[34px] font-extrabold leading-[1.12] tracking-tight sm:text-5xl md:text-6xl lg:text-[64px]">
            Let's Create
            <br />
            Something{" "}
            <span className="whitespace-nowrap text-[#00B4FF]">
              Together.
            </span>
          </h1>

          {/* ==========================================
              7. DESCRIPTION
              ========================================== */}
          <p className="mt-5 max-w-[560px] text-sm leading-6 text-[#CBD5E1] sm:text-base sm:leading-7 lg:text-lg">
            Have a project in mind? We'd love to hear from you.
            Share your idea and let's bring it to life.
          </p>

          {/* ==========================================
              8. BLUE ACCENT LINE
              ========================================== */}
          <div className="mt-7 h-[2px] w-20 rounded-full bg-gradient-to-r from-[#00B4FF] to-transparent sm:mt-8 sm:w-24" />

        </div>
      </div>

      {/* ==========================================
          9. BOTTOM ACCENT
          ========================================== */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-20 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/50 to-transparent" />

    </section>
  );
}
