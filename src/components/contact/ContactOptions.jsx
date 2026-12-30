
import {
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { HiArrowUpRight } from "react-icons/hi2";

import { contactOptions } from "@/data/contactData";

// Icon mapping
const icons = {
  whatsapp: FaWhatsapp,
  email: FaEnvelope,
};

export default function ContactOptions() {
  return (
    <section className="relative overflow-hidden bg-[#020A14] px-5 pb-16 pt-8 text-white sm:px-8 sm:pb-20 lg:px-12 lg:pb-24">

      {/* ==========================================
          1. BACKGROUND GLOW
          ========================================== */}
      <div className="pointer-events-none absolute -right-40 top-20 h-72 w-72 rounded-full bg-[#0077B6]/10 blur-[120px]" />

      {/* ==========================================
          2. MAIN CONTAINER
          ========================================== */}
      <div className="relative mx-auto max-w-7xl">

        {/* ==========================================
            3. SECTION HEADING
            ========================================== */}
        <div className="mb-9 text-center">

          <span className="text-xs font-semibold tracking-[0.16em] text-[#00B4FF]">
            OTHER WAYS TO CONNECT
          </span>

          <h2 className="mt-4 font-[family-name:var(--font-montserrat)] text-3xl font-bold sm:text-4xl">
            Let's Stay{" "}
            <span className="text-[#00B4FF]">
              Connected.
            </span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#94A3B8] sm:text-base">
            Follow, message or email us. We're always here.
          </p>

        </div>

        {/* ==========================================
            4. CONTACT CARDS
            ========================================== */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">

          {contactOptions.map((option) => {

            const Icon = icons[option.icon];

            return (
              <article
                key={option.id}
                className="group rounded-2xl border border-[#1F4261] bg-[#061A2F]/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#00B4FF]/50 hover:bg-[#061A2F]"
              >

                {/* ==================================
                    ICON AND ARROW
                    ================================== */}
                <div className="flex items-center justify-between">

                  {/* WhatsApp and Email icons */}
                  {option.icon !== "social" && (
                    <Icon
                      className={
                        option.icon === "whatsapp"
                          ? "text-[#25D366]"
                          : "text-[#00B4FF]"
                      }
                      size={34}
                    />
                  )}

                  {/* Social media icons */}
                  {option.icon === "social" && (
                    <div className="flex items-center gap-4">

                      <FaInstagram
                        size={27}
                        className="text-white transition-colors hover:text-[#E1306C]"
                      />

                      <FaYoutube
                        size={29}
                        className="text-white transition-colors hover:text-[#FF0000]"
                      />

                      <FaLinkedin
                        size={27}
                        className="text-white transition-colors hover:text-[#0A66C2]"
                      />

                    </div>
                  )}

                  {/* Top-right arrow */}
                  <HiArrowUpRight
                    size={23}
                    className="text-[#00B4FF] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />

                </div>

                {/* ==================================
                    CARD CONTENT
                    ================================== */}
                <h3 className="mt-5 font-[family-name:var(--font-montserrat)] text-lg font-bold">
                  {option.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#94A3B8]">
                  {option.description}
                </p>

                {/* ==================================
                    CARD LINK
                    ================================== */}
                <a
                  href={option.link}
                  target={
                    option.icon === "social"
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    option.icon === "social"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#00B4FF] transition-colors hover:text-white"
                >
                  {option.linkText}

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>

              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
