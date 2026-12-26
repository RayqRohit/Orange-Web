import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import GuardContent from "@/components/GuardContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "Enforcement for AI Agents | ZeroDrift",
  description:
    "Put ZeroDrift in front of any AI agent or LLM with one API call. Every response is checked and fixed before it reaches users.",
};

export default function GuardPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact Reference Layout matching guard.html) ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          {/* Vivid warm amber-orange hero background fading diagonally to deep dark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <img
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
              alt=""
              className="w-full h-full object-cover object-left-top opacity-100"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.12) 0%, rgba(16,16,16,0.34) 68%, rgba(20,20,20,0.68) 100%)",
              }}
            />
          </div>

          {/* Architectural Double-Line Grid Overlay */}
          <div className="relative z-10 w-full">
            {/* Upper Band: Left Guard Video Preview | 16px vertical line | Right Heading & CTA */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-[34%_16px_1fr] items-end pt-32 md:pt-40 pb-10 md:pb-12 px-6 md:px-0">
              {/* Left Column: Guard Demo Cover Thumbnail */}
              <div className="lg:px-8 pb-8 lg:pb-0 flex flex-col justify-end">
                <a
                  href="https://vz-9e21b0f0-4b9.b-cdn.net/9d91ced7-1e4d-4d33-9111-4adf5fe19281/playlist.m3u8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block rounded-[12px] overflow-hidden border border-white/[0.12] bg-black/40 aspect-[16/10]"
                >
                  <img
                    src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a9826f64515fe2ae8673a3f_ZeroDrife-Guard-Cover-ezgif.com-video-to-avif-converter.avif"
                    alt="ZeroDrift Guard demo preview"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <span className="zd-glass-btn inline-flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium text-white">
                      <svg
                        viewBox="0 0 12 12"
                        fill="currentColor"
                        className="w-3 h-3"
                        aria-hidden="true"
                      >
                        <path d="M3 2.25L9.5 6L3 9.75V2.25Z" />
                      </svg>
                      <span>Click to play</span>
                    </span>
                  </div>
                </a>
              </div>

              {/* 16px Vertical Double-Line Track */}
              <div className="hidden lg:block h-full min-h-[260px] border-x border-white/[0.08]" />

              {/* Right Column: Eyebrow + Heading + Subtitle + CTA */}
              <div className="lg:px-10 flex flex-col items-start">
                <span className="font-label text-[11px] font-medium uppercase tracking-[0.06em] text-[#ff7114] block mb-3">
                  Guard
                </span>
                <h1 className="font-heading text-[48px] sm:text-[62px] md:text-[72px] leading-[1.02] tracking-[-0.025em] text-white font-normal mb-6">
                  Enforcement for
                  <br />
                  AI agents.
                </h1>
                <p className="text-[16.5px] sm:text-[18px] leading-[1.55] text-white/75 max-w-[540px] mb-8">
                  Route AI outputs through ZeroDrift before they reach users.
                  Send each output to the enforcement API and act on the
                  verdict. Clean responses go through. Violations are rewritten,
                  blocked, or escalated.
                </p>
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-3 h-[50px] px-7 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[14.5px] font-medium transition-colors"
                >
                  <span>Get a Demo</span>
                  <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-white transition-transform duration-200 group-hover:translate-x-0.5">
                    <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3" aria-hidden="true">
                      <path
                        d="M9.875 5.86279L2.375 5.86279"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </Link>
              </div>
            </div>

            {/* 16px Horizontal Double-Line Track */}
            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />

            {/* Lower Hero Band: Secondary description */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-[34%_16px_1fr] px-6 md:px-0 py-8">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="lg:px-10">
                <p className="font-label text-[13.5px] leading-[1.6] text-white/60 max-w-[600px]">
                  Guard connects enforcement to your AI agent or
                  application&apos;s response path. Your application sends
                  generated content to ZeroDrift&apos;s Enforcement API before
                  it&apos;s sent to a user, then uses the returned verdict to
                  determine what happens next.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ===== UNIFIED STICKY TOC + CONTENT (//01 - //04) ===== */}
      <GuardContent />

      {/* ===== FINAL CTA (Exact Reference: Live Orange Gradient Video + Double-Line Architectural Grid) ===== */}
      <section className="relative w-full bg-[#222222] px-2 pt-4 pb-8">
        <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] rounded-[16px] overflow-hidden bg-[#ff7114]">
          <video
            muted
            loop
            playsInline
            autoPlay
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source
              src="https://soulmates-mdb.b-cdn.net/gradient_shape.mp4"
              type="video/mp4"
            />
          </video>

          <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block border-x border-white/25" />

            <div className="flex items-center px-6 sm:px-10 md:px-12 py-16 md:py-10">
              <h2 className="font-heading text-[40px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                Add compliance enforcement to your AI stack without rebuilding
                it.
              </h2>
            </div>

            <div className="hidden md:block border-x border-white/25" />

            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-16 md:py-10">
              <Link
                href="/#contact"
                className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium transition-colors"
              >
                <span>Get a Demo</span>
                <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    className="w-3 h-3"
                    aria-hidden="true"
                  >
                    <path
                      d="M9.875 5.86279L2.375 5.86279"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                      stroke="currentColor"
                      strokeWidth="1.35"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>
            </div>

            <div className="hidden md:block border-x border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block md:col-span-7 z-20 border-t border-white/25" />
            <div className="hidden md:block md:col-span-7 border-t border-white/25" />
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
