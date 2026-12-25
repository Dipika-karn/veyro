
import Link from "next/link";

const benefits = [
  {
    number: "01",
    icon: "✦",
    title: "Creative Excellence",
    description:
      "Every frame matters. We focus on storytelling, clean visuals, and details that make your content stand out.",
  },
  {
    number: "02",
    icon: "◷",
    title: "Reliable Delivery",
    description:
      "A clear workflow and organized editing process help keep your projects moving smoothly.",
  },
  {
    number: "03",
    icon: "◎",
    title: "Audience-Focused Editing",
    description:
      "We shape your footage into engaging videos designed around your content goals and audience.",
  },
  {
    number: "04",
    icon: "↗",
    title: "Global Collaboration",
    description:
      "Work with us remotely, wherever you are. Your creative vision can reach audiences around the world.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="relative overflow-hidden bg-[#020A14] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#0077B6]/15 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center sm:mb-16">

          <span className="inline-block rounded-full border border-[#00B4FF]/30 bg-[#00B4FF]/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#00B4FF]">
            THE VEYRO DIFFERENCE
          </span>

          <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            More Than Just Editing.
            <span className="block text-[#00B4FF]">
              We Create Impact.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#CBD5E1] sm:text-base">
            Great editing is more than cutting clips. It's about
            communicating your message, capturing attention,
            and bringing your ideas to life.
          </p>

        </div>

        {/* Benefits */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-7">

          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#061A2F]/70 p-6 transition-all duration-500 hover:-translate-y-2 hover:border-[#00B4FF]/50 hover:shadow-[0_15px_45px_rgba(0,180,255,0.10)] sm:p-8"
            >

              {/* Hover glow */}
              <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#00B4FF]/0 blur-[70px] transition-all duration-500 group-hover:bg-[#00B4FF]/15" />

              <div className="relative">

                {/* Number and icon */}
                <div className="flex items-center justify-between">

                  <span className="text-sm font-bold tracking-widest text-[#00B4FF]">
                    {benefit.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00B4FF]/30 bg-[#00B4FF]/10 text-2xl text-[#00B4FF] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#00B4FF] group-hover:text-[#020A14]">
                    {benefit.icon}
                  </div>

                </div>

                {/* Content */}
                <h3 className="mt-8 font-[family-name:var(--font-montserrat)] text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#00B4FF] sm:text-2xl">
                  {benefit.title}
                </h3>

                <p className="mt-3 max-w-lg text-sm leading-7 text-[#CBD5E1]">
                  {benefit.description}
                </p>

                {/* Bottom accent */}
                <div className="mt-7 h-px w-12 bg-[#00B4FF]/50 transition-all duration-500 group-hover:w-24" />

              </div>

            </article>
          ))}

        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-2xl border border-[#00B4FF]/20 bg-gradient-to-r from-[#061A2F] to-[#020A14] px-6 py-10 text-center sm:px-10 sm:py-12">

          <h3 className="font-[family-name:var(--font-montserrat)] text-2xl font-bold text-white sm:text-3xl">
            Ready to Elevate Your Content?
          </h3>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#CBD5E1]">
            Let's turn your next idea into something worth watching.
          </p>

          <Link
            href="/contact"
            className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#00B4FF] px-7 py-3.5 text-sm font-bold text-[#020A14] transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_0_25px_rgba(0,180,255,0.25)]"
          >
            Start a Project
            <span>↗</span>
          </Link>

        </div>

      </div>
    </section>
  );
}
