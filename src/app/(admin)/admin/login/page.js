
"use client";

import { useState } from "react";
import Image from "next/image";

import {
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaChartBar,
  FaFolder,
  FaCog,
  FaRocket,
  FaArrowRight,
  FaShieldAlt,
} from "react-icons/fa";

export default function AdminLoginPage() {
  // ==============================
  // FORM STATES
  // ==============================
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // ==============================
  // EMAIL AND PASSWORD VALIDATION
  // ==============================
  function validateForm() {
    const newErrors = {};

    // Validate email
    if (!email.trim()) {
      newErrors.email = "Email address is required.";
    } else {
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email.trim())) {
        newErrors.email = "Please enter a valid email address.";
      }
    }

    // Validate password
    if (!password) {
      newErrors.password = "Password is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // ==============================
  // HANDLE FORM SUBMISSION
  // ==============================
  async function handleSubmit(e) {
    e.preventDefault();

    setNotice("");

    // Check form validation
    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    // Start loading
    setIsLoading(true);

    try {
      // Temporary loading simulation.
      // Real authentication will be connected later.
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setNotice(
        "Frontend validation successful. Authentication is not connected yet."
      );
    } catch (error) {
      setNotice("Something went wrong. Please try again.");
    } finally {
      // Stop loading
      setIsLoading(false);
    }
  }

  // ==============================
  // MAIN UI
  // ==============================
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#020A14] text-white">

      {/* ==============================
          MAIN LOGIN SECTION
      ============================== */}
      <div className="relative flex flex-1">

        {/* ==============================
            LEFT SIDE — BRAND SECTION
        ============================== */}
        <section className="relative hidden min-h-[850px] w-1/2 overflow-hidden border-r border-white/5 lg:flex lg:flex-col">

          {/* Background workspace image */}
          <div className="absolute inset-0">
            <Image
              src="/images/admin/admin-workspace.png"
              alt="Video editing workspace"
              fill
              priority
              className="object-cover object-center"
              sizes="50vw"
            />
          </div>

          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#020A14]/85 via-[#020A14]/55 to-[#020A14]/75" />

          {/* Additional dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020A14]/90 via-transparent to-[#020A14]/35" />

          {/* Blue lighting effects */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(0,119,255,0.20),transparent_60%)]" />

          <div className="absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#0077B6]/20 blur-[120px]" />

          <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-[#00B4FF]/10 blur-[130px]" />

          {/* Brand logo */}
          <div className="relative z-10 px-12 pt-8 xl:px-16">
            <a href="/" className="inline-block">
              <h1 className="text-4xl font-extrabold tracking-[0.08em]">
                V<span className="text-[#00B4FF]">E</span>YRO
              </h1>

              <p className="mt-1 text-sm tracking-wide text-[#CBD5E1]">
                Your Vision. Our Edits.
              </p>
            </a>
          </div>

          {/* Welcome content */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-12 text-center xl:px-16">

            <h2 className="max-w-xl text-center text-4xl font-extrabold leading-tight xl:text-5xl">
              Welcome to
              <span className="mt-1 block">
                <span className="text-[#00B4FF]">VEYRO</span> Admin
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-center text-base leading-8 text-[#CBD5E1] xl:text-lg">
              Manage your projects, clients and content
              from one powerful dashboard.
            </p>

            {/* Accent line */}
            <div className="mx-auto mt-7 h-1 w-20 rounded-full bg-[#00B4FF]" />

            {/* Feature highlights */}
            <div className="mt-12 grid w-full max-w-2xl grid-cols-4 gap-4">

              <Feature
                icon={<FaChartBar />}
                title="Track"
                subtitle="Inquiries"
              />

              <Feature
                icon={<FaFolder />}
                title="Manage"
                subtitle="Projects"
              />

              <Feature
                icon={<FaCog />}
                title="Update"
                subtitle="Content"
              />

              <Feature
                icon={<FaRocket />}
                title="Grow"
                subtitle="Your Business"
              />

            </div>
          </div>

          {/* Decorative bottom wave */}
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-52 w-[120%] rotate-[-8deg] rounded-[50%] border-t border-[#00B4FF]/40 bg-gradient-to-r from-blue-700/20 via-cyan-500/10 to-transparent blur-sm" />

        </section>

        {/* ==============================
            RIGHT SIDE — LOGIN FORM
        ============================== */}
        <section className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-5 py-12 sm:px-10 lg:min-h-[850px] lg:w-1/2 lg:px-12">

          {/* Background glow */}
          <div className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#0077B6]/10 blur-[120px]" />

          <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#00B4FF]/10 blur-[120px]" />

          {/* Login card */}
          <div className="relative z-10 w-full max-w-[530px] rounded-2xl border border-[#00B4FF]/40 bg-[#061A2F]/50 px-5 py-7 shadow-[0_0_50px_rgba(0,119,182,0.12)] backdrop-blur-xl sm:px-10 sm:py-10 lg:px-12 lg:py-12">

            {/* Mobile brand */}
            <div className="mb-5 text-center lg:hidden">
              <h1 className="text-3xl font-extrabold tracking-[0.08em]">
                V<span className="text-[#00B4FF]">E</span>YRO
              </h1>

              <p className="mt-1 text-xs text-[#CBD5E1]">
                Your Vision. Our Edits.
              </p>
            </div>

            {/* Login heading */}
            <div className="text-center">

              <div className="mx-auto flex h-16 w-16 items-center justify-center">
                <span className="bg-gradient-to-br from-[#00B4FF] to-[#0077B6] bg-clip-text text-6xl font-black text-transparent sm:text-7xl">
                  V
                </span>
              </div>

              <h2 className="mt-2 font-[family-name:var(--font-montserrat)] text-2xl font-extrabold sm:mt-4 sm:text-4xl">
                Admin Login
              </h2>

              <p className="mt-2 text-sm text-[#CBD5E1] sm:text-base">
                Sign in to access your dashboard
              </p>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#00B4FF]" />
            </div>

            {/* ==============================
                LOGIN FORM
            ============================== */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="mt-6 space-y-4 sm:mt-9 sm:space-y-5"
            >

              {/* Email input */}
              <div>
                <label htmlFor="email" className="sr-only">
                  Email address
                </label>

                <div
                  className={`flex h-[66px] items-center gap-4 rounded-2xl border bg-[#020A14]/60 px-5 transition focus-within:ring-2 focus-within:ring-[#00B4FF]/10 ${
                    errors.email
                      ? "border-red-400"
                      : "border-[#1E4B77] focus-within:border-[#00B4FF]"
                  }`}
                >

                  <FaEnvelope className="shrink-0 text-xl text-[#CBD5E1]" />

                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);

                      setErrors((prev) => ({
                        ...prev,
                        email: "",
                      }));

                      setNotice("");
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "email-error" : undefined
                    }
                    className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400 sm:text-base"
                  />

                </div>

                {errors.email && (
                  <p
                    id="email-error"
                    role="alert"
                    className="mt-2 text-sm text-red-400"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password input */}
              <div>
                <label htmlFor="password" className="sr-only">
                  Password
                </label>

                <div
                  className={`flex h-[66px] items-center gap-4 rounded-2xl border bg-[#020A14]/60 px-5 transition focus-within:ring-2 focus-within:ring-[#00B4FF]/10 ${
                    errors.password
                      ? "border-red-400"
                      : "border-[#1E4B77] focus-within:border-[#00B4FF]"
                  }`}
                >

                  <FaLock className="shrink-0 text-xl text-[#CBD5E1]" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);

                      setErrors((prev) => ({
                        ...prev,
                        password: "",
                      }));

                      setNotice("");
                    }}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
                    className="h-full w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-400 sm:text-base"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="shrink-0 text-lg text-slate-400 transition hover:text-[#00B4FF]"
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>

                </div>

                {errors.password && (
                  <p
                    id="password-error"
                    role="alert"
                    className="mt-2 text-sm text-red-400"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember me and forgot password */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">

                <label className="flex cursor-pointer items-center gap-3 text-sm text-[#CBD5E1]">

                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="h-5 w-5 cursor-pointer accent-[#00B4FF]"
                  />

                  Remember me
                </label>

                <a
                  href="/admin/forgot-password"
                  className="text-sm font-medium text-[#00B4FF] transition hover:text-white"
                >
                  Forgot password?
                </a>

              </div>

              {/* General notice */}
              {notice && (
                <p
                  role="status"
                  className="rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm leading-6 text-amber-200"
                >
                  {notice}
                </p>
              )}

              {/* Login button */}
              <button
                type="submit"
                disabled={isLoading}
               className="group flex h-[52px] w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#006EFF] to-[#00B4FF] text-sm font-bold text-white shadow-[0_8px_30px_rgba(0,119,255,0.2)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_35px_rgba(0,180,255,0.3)] disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 sm:h-[58px] sm:rounded-2xl sm:text-base"
              >

                {isLoading ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In
                    <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-2" />
                  </>
                )}

              </button>

            </form>

            {/* Security notice */}
            <div className="mt-10 flex items-center gap-3 text-center">

              <div className="h-px flex-1 bg-[#1E4B77]" />

              <div className="flex shrink-0 items-center gap-2 text-[10px] text-[#CBD5E1] sm:text-xs">
                <FaShieldAlt className="text-base text-[#00B4FF]" />

                Only authorized personnel can access this panel
              </div>

              <div className="h-px flex-1 bg-[#1E4B77]" />

            </div>

          </div>
        </section>
      </div>

      {/* ==============================
          FOOTER
      ============================== */}
      <footer className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-[#00B4FF]/30 bg-[#020A14] px-6 py-6 text-center text-xs text-[#CBD5E1] sm:flex-row sm:px-12 sm:text-sm">

        <p>© 2027 VEYRO. All rights reserved.</p>

        <p className="tracking-wide">
          Create <span className="mx-2 text-[#00B4FF]">•</span>
          Edit <span className="mx-2 text-[#00B4FF]">•</span>
          Inspire
        </p>

      </footer>

    </main>
  );
}


// =====================================
// REUSABLE FEATURE COMPONENT
// =====================================
function Feature({ icon, title, subtitle }) {
  return (
    <div className="flex flex-col items-center border-r border-[#1E4B77] px-2 text-center last:border-r-0">

      <div className="mb-3 text-3xl text-[#00B4FF]">
        {icon}
      </div>

      <p className="text-sm font-semibold text-white">
        {title}
      </p>

      <p className="mt-1 text-sm text-[#CBD5E1]">
        {subtitle}
      </p>

    </div>
  );
}
