
import Link from "next/link";

const services = [
  {
    id: "01",
    title: "Short-Form Editing",
    description:
      "Attention-grabbing Reels, Shorts, and social media videos designed to keep your audience watching.",
    features: ["Instagram Reels", "YouTube Shorts", "TikTok Videos"],
    icon: "▶",
    href: "/packages/short-form",
  },
  {
    id: "02",
    title: "Long-Form Editing",
    description:
      "Professional YouTube videos with engaging storytelling, smooth transitions, and cinematic visuals.",
    features: ["YouTube Videos", "Documentaries", "Storytelling"],
    icon: "▣",
    href: "/packages/long-form",
  },
  {
    id: "03",
    title: "Podcast Editing",
    description:
      "Turn your conversations into polished podcast episodes and engaging short-form clips.",
    features: ["Multi-Camera Editing", "Audio Cleanup", "Podcast Clips"],
    icon: "◉",
    href: "/packages/podcast",
  },
  {
    id: "04",
    title: "Brand & Promotional Videos",
    description:
      "Build a stronger brand identity through compelling promotional videos and creative storytelling.",
    features: ["Brand Films", "Product Videos", "Promotional Ads"],
    icon: "✦",
    href: "/packages/brand",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#061A2F] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#0077B6]/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">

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

        {/* Services grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-7">

          {services.map((service) => (
            <article
              key={service.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#020A14] p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#00B4FF]/50 hover:shadow-[0_15px_45px_rgba(0,180,255,0.10)] sm:p-8"
            >

              {/* Decorative glow */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#00B4FF]/0 blur-[70px] transition-all duration-500 group-hover:bg-[#00B4FF]/15" />

              <div className="relative">

                {/* Number and icon */}
                <div className="mb-8 flex items-center justify-between">

                  <span className="font-[family-name:var(--font-montserrat)] text-sm font-bold tracking-widest text-[#00B4FF]">
                    {service.id}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00B4FF]/30 bg-[#00B4FF]/10 text-2xl text-[#00B4FF] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#00B4FF] group-hover:text-[#020A14]">
                    {service.icon}
                  </div>

                </div>

                {/* Title */}
                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#00B4FF] sm:text-2xl">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="mt-4 max-w-lg text-sm leading-7 text-[#CBD5E1]">
                  {service.description}
                </p>

                {/* Features */}
                <div className="mt-6 flex flex-wrap gap-2">

                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-[#CBD5E1]"
                    >
                      {feature}
                    </span>
                  ))}

                </div>

                {/* CTA */}
                <Link
                  href={service.href}
                  className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-[#00B4FF] transition-all duration-300 hover:gap-5"
                >
                  Explore Service
                  <span>↗</span>
                </Link>

              </div>

            </article>
          ))}

        </div>

        {/* Bottom CTA */}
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
            <span>↗</span>
          </Link>

        </div>

      </div>
    </section>
  );
}
