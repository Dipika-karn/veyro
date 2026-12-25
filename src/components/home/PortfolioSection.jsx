
import Image from "next/image";
import Link from "next/link";

const portfolioItems = [
  {
    id: 1,
    title: "Short-Form Content",
    category: "SOCIAL MEDIA",
    description: "Engaging edits made for the modern audience.",
    image: "/images/portfolio/short-form.jpg",
  },
  {
    id: 2,
    title: "Long-Form Videos",
    category: "YOUTUBE",
    description: "Stories that keep viewers watching.",
    image: "/images/portfolio/long-form.jpg",
  },
  {
    id: 3,
    title: "Podcast Editing",
    category: "PODCAST",
    description: "Clean, professional edits for conversations.",
    image: "/images/portfolio/podcast.jpg",
  },
];

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className="relative overflow-hidden bg-[#020A14] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/2 top-20 -z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#0077B6]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">

          <span className="inline-block rounded-full border border-[#00B4FF]/30 bg-[#00B4FF]/5 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[#00B4FF]">
            OUR PORTFOLIO
          </span>

          <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Our Work Speaks.
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#CBD5E1] sm:text-base">
            A glimpse of stories we've brought to life.
          </p>

        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">

          {portfolioItems.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#061A2F] transition-all duration-500 hover:-translate-y-2 hover:border-[#00B4FF]/50 hover:shadow-[0_15px_45px_rgba(0,180,255,0.12)]"
            >

              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">

                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020A14]/70 via-transparent to-transparent opacity-80" />

                {/* Category */}
                <span className="absolute bottom-4 left-4 rounded-full border border-white/20 bg-[#020A14]/70 px-3 py-1.5 text-[10px] font-bold tracking-widest text-[#00B4FF] backdrop-blur-md">
                  {item.category}
                </span>

                {/* Hover icon */}
                <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full border border-white/30 bg-[#020A14]/50 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  ↗
                </div>

              </div>

              {/* Card Content */}
              <div className="p-5 sm:p-6">

                <h3 className="font-[family-name:var(--font-montserrat)] text-xl font-bold text-white transition-colors duration-300 group-hover:text-[#00B4FF]">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#CBD5E1]">
                  {item.description}
                </p>

              </div>

            </article>
          ))}

        </div>

        {/* View All Button */}
        <div className="mt-12 flex justify-center sm:mt-16">

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 rounded-full border border-[#00B4FF]/50 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#00B4FF] hover:bg-[#00B4FF] hover:text-[#020A14]"
          >
            Explore All Projects
            <span>↗</span>
          </Link>

        </div>

      </div>
    </section>
  );
}
