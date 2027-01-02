
"use client";

import { useState } from "react";
import {
  Send,
  ArrowRight,
  Clapperboard,
  Play,
  User,
  Mail,
  Layers,
  IndianRupee,
} from "lucide-react";

import { projectTypes, budgetRanges } from "@/data/contactData";

export default function ProjectInquiry() {
  const [formStatus, setFormStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    // Frontend demo only.
    // Connect an API route or backend before accepting real inquiries.
    setFormStatus(
      "Your form is ready. Connect the submission API to send your inquiry."
    );
  }

  // Shared input styling
  const inputClass =
    "mt-1.5 w-full rounded-lg border border-[#1F4261] bg-[#09192B] px-3 py-2.5 text-sm text-white outline-none transition placeholder:text-[#8293A8] focus:border-[#00B4FF] focus:ring-2 focus:ring-[#00B4FF]/10";

  const labelClass = "text-xs font-semibold text-[#E2E8F0]";

  return (
    <section
      id="project-inquiry"
      className="relative overflow-hidden bg-[#020A14] px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8 lg:py-20"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-10 h-80 w-80 rounded-full bg-[#0077B6]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-[#00B4FF]/10 blur-[120px]" />

      {/* Main container */}
      <div className="relative mx-auto max-w-6xl">
        <div className="grid overflow-hidden rounded-2xl border border-[#00B4FF]/25 bg-[#041426]/95 shadow-[0_0_40px_rgba(0,180,255,0.06)] lg:grid-cols-[0.72fr_1.28fr]">

          {/* ==========================================
              LEFT PANEL - INTRODUCTION AND VISUAL
              ========================================== */}
          <div className="relative flex flex-col justify-between overflow-hidden border-b border-white/10 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-8">

            {/* Decorative lighting */}
            <div className="pointer-events-none absolute -left-16 top-0 h-48 w-48 rounded-full bg-[#0077B6]/15 blur-[80px]" />

            <div className="relative z-10">
              <span className="text-[10px] font-bold tracking-[0.16em] text-[#00B4FF] sm:text-xs">
                PROJECT INQUIRY
              </span>

              <h2 className="mt-3 font-[family-name:var(--font-montserrat)] text-2xl font-bold leading-tight sm:text-3xl">
                Tell Us About
                <span className="block">Your Project.</span>
              </h2>

              <p className="mt-3 max-w-xs text-xs leading-6 text-[#CBD5E1] sm:text-sm">
                Fill out the form below and we'll get back to you
                with the next steps for your project.
              </p>

              {/* Small accent line */}
              <div className="mt-4 h-[2px] w-12 rounded-full bg-gradient-to-r from-[#00B4FF] to-transparent" />
            </div>

            {/* Cinematic clapperboard illustration */}
            <div className="relative mx-auto mt-7 flex h-40 w-full max-w-xs items-center justify-center sm:h-44 lg:mt-4 lg:h-48">

              {/* Blue glow */}
              <div className="absolute h-32 w-32 rounded-full bg-[#0077B6]/20 blur-3xl" />

              {/* Blue orbit */}
              <div className="absolute h-16 w-52 rotate-[-12deg] rounded-[50%] border border-[#00B4FF]/80 shadow-[0_0_18px_rgba(0,180,255,0.35)]" />

              {/* Illustration card */}
              <div className="relative flex h-28 w-36 -rotate-6 flex-col items-center justify-center rounded-xl border border-[#00B4FF]/40 bg-gradient-to-br from-[#0B2945] to-[#020A14] shadow-[0_10px_35px_rgba(0,0,0,0.4)]">

                {/* Clapperboard top */}
                <div className="absolute -top-3 left-1 h-5 w-[calc(100%-8px)] -rotate-3 overflow-hidden rounded-t-md border border-white/20 bg-[#DCE7F0]">
                  <div className="flex h-full">
                    <span className="h-full w-5 -skew-x-[30deg] bg-[#071525]" />
                    <span className="h-full w-5 -skew-x-[30deg] bg-[#DCE7F0]" />
                    <span className="h-full w-5 -skew-x-[30deg] bg-[#071525]" />
                    <span className="h-full w-5 -skew-x-[30deg] bg-[#DCE7F0]" />
                    <span className="h-full w-5 -skew-x-[30deg] bg-[#071525]" />
                  </div>
                </div>

                <Clapperboard
                  size={34}
                  strokeWidth={1.3}
                  className="text-[#00B4FF]"
                />

                <div className="mt-2 flex h-7 w-7 items-center justify-center rounded-full border border-[#00B4FF]/40 bg-[#00B4FF]/10">
                  <Play size={12} fill="currentColor" className="ml-0.5 text-[#00B4FF]" />
                </div>
              </div>
            </div>
          </div>

          {/* ==========================================
              RIGHT PANEL - INQUIRY FORM
              ========================================== */}
          <div className="p-5 sm:p-7 lg:p-8">

            <form onSubmit={handleSubmit} className="space-y-4">

              {/* Name and email */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Your Name *
                  </label>

                  <div className="relative">
                    <User
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8293A8]"
                    />

                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Enter your name"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address *
                  </label>

                  <div className="relative">
                    <Mail
                      size={15}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8293A8]"
                    />

                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      className={`${inputClass} pl-9`}
                    />
                  </div>
                </div>
              </div>

              {/* Project type */}
              <div>
                <label htmlFor="projectType" className={labelClass}>
                  Project Type *
                </label>

                <div className="relative">
                  <Layers
                    size={15}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8293A8]"
                  />

                  <select
                    id="projectType"
                    name="projectType"
                    required
                    defaultValue=""
                    className={`${inputClass} cursor-pointer pl-9`}
                  >
                    <option value="" disabled>
                      Select project type
                    </option>

                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-[#09192B]">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Budget */}
              <div>
                <label htmlFor="budget" className={labelClass}>
                  Budget (Optional)
                </label>

                <div className="relative">
                  <IndianRupee
                    size={15}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#8293A8]"
                  />

                  <select
                    id="budget"
                    name="budget"
                    defaultValue=""
                    className={`${inputClass} cursor-pointer pl-9`}
                  >
                    <option value="" disabled>
                      Select your budget range
                    </option>

                    {budgetRanges.map((budget) => (
                      <option key={budget} value={budget} className="bg-[#09192B]">
                        {budget}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Project details */}
              <div>
                <label htmlFor="details" className={labelClass}>
                  Project Details *
                </label>

                <textarea
                  id="details"
                  name="details"
                  required
                  rows={4}
                  placeholder="Tell us about your project..."
                  className={`${inputClass} min-h-28 resize-y`}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0077FF] to-[#00B4FF] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#0077FF]/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#00B4FF]/25 focus:outline-none focus:ring-2 focus:ring-[#00B4FF] focus:ring-offset-2 focus:ring-offset-[#020A14]"
              >
                <Send size={15} />

                Send Project Inquiry

                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>

              {/* Form status */}
              {formStatus && (
                <p
                  role="status"
                  className="rounded-lg border border-[#00B4FF]/30 bg-[#00B4FF]/5 p-3 text-xs leading-5 text-[#CBD5E1]"
                >
                  {formStatus}
                </p>
              )}

              <p className="text-center text-[10px] leading-5 text-[#8293A8] sm:text-xs">
                Your information will only be used to respond to your inquiry.
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#00B4FF]/40 to-transparent" />
    </section>
  );
}
