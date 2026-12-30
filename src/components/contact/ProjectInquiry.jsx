
"use client";

import { useState } from "react";
import { Send } from "lucide-react";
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

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#1F4261] bg-[#09192B] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-[#8293A8] focus:border-[#00B4FF] focus:ring-2 focus:ring-[#00B4FF]/10";

  const labelClass =
    "text-sm font-semibold text-[#E2E8F0]";

  return (
    <section
      id="project-inquiry"
      className="relative bg-[#020A14] px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">

        <div className="grid overflow-hidden rounded-2xl border border-[#00B4FF]/30 bg-gradient-to-br from-[#061A2F] to-[#020A14] shadow-[0_0_35px_rgba(0,180,255,0.06)] lg:grid-cols-[0.8fr_1.5fr]">

          {/* ==================================
              LEFT SIDE - INTRODUCTION
              ================================== */}
          <div className="relative flex flex-col justify-between border-b border-white/10 p-6 sm:p-9 lg:border-b-0 lg:border-r lg:p-10">

            <div>
              <span className="text-xs font-semibold tracking-[0.16em] text-[#00B4FF]">
                PROJECT INQUIRY
              </span>

              <h2 className="mt-5 font-[family-name:var(--font-montserrat)] text-3xl font-bold leading-tight sm:text-4xl">
                Tell Us About
                <span className="block">
                  Your Project.
                </span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-[#CBD5E1]">
                Fill out the form with a few details about
                your project. We'll review your requirements
                and get back to you.
              </p>
            </div>

            {/* Decorative visual */}
            <div className="relative mt-8 hidden h-48 w-full items-center justify-center lg:flex">
              <div className="absolute h-36 w-36 rounded-full bg-[#0077B6]/20 blur-3xl" />

              <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-[#00B4FF]/30 bg-[#09192B] shadow-[0_0_35px_rgba(0,180,255,0.12)]">
                <svg
                  viewBox="0 0 24 24"
                  className="h-14 w-14 text-[#00B4FF]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                >
                  <rect x="3" y="6" width="13" height="12" rx="2" />
                  <path d="m16 10 5-3v10l-5-3" />
                  <path d="m8 10 4 2-4 2z" fill="currentColor" />
                </svg>
              </div>
            </div>

          </div>

          {/* ==================================
              RIGHT SIDE - FORM
              ================================== */}
          <div className="p-6 sm:p-9 lg:p-10">

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and email */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Your Name *
                  </label>

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    placeholder="Enter your name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email Address *
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>

              </div>

              {/* Project type */}
              <div>
                <label htmlFor="projectType" className={labelClass}>
                  Project Type *
                </label>

                <select
                  id="projectType"
                  name="projectType"
                  required
                  defaultValue=""
                  className={`${inputClass} cursor-pointer`}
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

              {/* Budget */}
              <div>
                <label htmlFor="budget" className={labelClass}>
                  Budget (Optional)
                </label>

                <select
                  id="budget"
                  name="budget"
                  defaultValue=""
                  className={`${inputClass} cursor-pointer`}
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

              {/* Project details */}
              <div>
                <label htmlFor="details" className={labelClass}>
                  Project Details *
                </label>

                <textarea
                  id="details"
                  name="details"
                  required
                  rows={5}
                  placeholder="Tell us about your video, requirements, quantity and timeline..."
                  className={`${inputClass} min-h-36 resize-y`}
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#0077FF] to-[#00B4FF] px-6 py-4 text-sm font-bold text-white shadow-lg shadow-[#0077FF]/15 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[#00B4FF]/25 focus:outline-none focus:ring-2 focus:ring-[#00B4FF] focus:ring-offset-2 focus:ring-offset-[#020A14]"
              >
                <Send size={17} />

                Send Project Inquiry

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              {/* Form status */}
              {formStatus && (
                <p
                  role="status"
                  className="rounded-lg border border-[#00B4FF]/30 bg-[#00B4FF]/5 p-3 text-sm leading-6 text-[#CBD5E1]"
                >
                  {formStatus}
                </p>
              )}

              <p className="text-center text-xs text-[#8293A8]">
                Your information will only be used to respond to your inquiry.
              </p>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
