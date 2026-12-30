
import Image from "next/image";

export default function ContactHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#020A14] text-white">

      {/* Background image */}
      <div className="absolute inset-0 -z-20">
        <Image
          src="/images/contact/contact-studio.jpg"
          alt="Cinematic video editing workspace"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#020A14] via-[#020A14]/90 to-[#020A14]/35" />

      <div className="mx-auto flex min-h-[390px] max-w-7xl items-center px-5 py-20 sm:min-h-[430px] sm:px-8 lg:min-h-[480px] lg:px-12">

        <div className="max-w-2xl">

          {/* Badge */}
          <span className="inline-flex rounded-full border border-[#00B4FF]/50 bg-[#00B4FF]/10 px-4 py-2 text-[10px] font-semibold tracking-[0.18em] text-[#00B4FF] sm:text-xs">
            CONTACT US
          </span>

          {/* Heading */}
          <h1 className="mt-6 font-[family-name:var(--font-montserrat)] text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            Let's Create
            <br />
            Something{" "}
            <span className="text-[#00B4FF]">
              Together.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-sm leading-7 text-[#CBD5E1] sm:text-base sm:leading-8">
            Have a project in mind? We'd love to hear from you.
            Share your idea and let's bring it to life.
          </p>

          {/* Small accent */}
          <div className="mt-7 h-[2px] w-24 bg-gradient-to-r from-[#00B4FF] to-transparent" />

        </div>
      </div>
    </section>
  );
}
