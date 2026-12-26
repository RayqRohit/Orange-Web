import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import OverviewContent from "@/components/OverviewContent";
import { FooterSection } from "@/components/DevXTrustFooter";
import { ZeroDriftLogo } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Platform Overview | ZeroDrift",
  description:
    "ZeroDrift is the Enforcement Runtime for AI. One runtime across every AI surface returning Pass, Fix, Block, or Escalate before messages are sent.",
};

const SURFACES = ["AGENTS", "EMAIL", "CHAT", "MARKETING", "DOCS", "APIS"];

const OUTPUT_VERDICTS = [
  {
    label: "PASSED",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b9435f1ccb067524a4db_Icon%20Approved.svg",
  },
  {
    label: "FIXED",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b94361facbefc5278cfe_Icon%20rewritten.svg",
  },
  {
    label: "BLOCKED",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b94361facbefc5278cfb_Icon%20blocked.svg",
  },
  {
    label: "ESCALATED",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
  },
];

export default function PlatformOverviewPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white">
      <Navbar />

      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative w-full bg-[#222222] px-2 pt-[62px] pb-2">
        <div className="relative w-full rounded-[16px] bg-[#141414] overflow-hidden">
          {/* Exact Inner-Page Hero Glow Image */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <img
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
              alt=""
              className="w-full h-full object-cover object-left-top"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 68% 82% at 10% 34%, rgba(20,18,16,0) 0%, rgba(20,18,16,0.26) 56%, rgba(20,19,18,0.8) 84%, #141414 100%)",
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(108deg, transparent 0%, transparent 36%, rgba(20,19,18,0.44) 58%, rgba(20,20,20,0.88) 82%, #1a1a1a 100%)",
              }}
            />
          </div>

          {/* Single-line architectural grid */}
          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-[29.5%_1fr]">
            <div className="hidden lg:block min-h-[195px] border-r border-white/[0.08]" />
            <div className="hidden lg:block min-h-[195px]" />

            <div className="hidden lg:block border-r border-b border-white/[0.08]" />
            <div className="px-6 md:px-8 pb-12 pt-10 border-b border-white/[0.08]">
              <div className="font-mono-zd text-[10.5px] uppercase tracking-[0.06em] text-[#ff7114] mb-3">
                Platform
              </div>
              <h1 className="font-heading text-[48px] sm:text-[64px] lg:text-[74px] leading-[1.0] tracking-[-0.025em] text-white font-normal">
                One runtime.
                <br />
                Every AI surface.
              </h1>
            </div>

            <div className="hidden lg:block lg:col-span-2 h-[16px]" />

            <div className="hidden lg:block border-t border-r border-b border-white/[0.08]" />
            <div className="px-6 md:px-8 py-9 md:py-11 border-t border-b border-white/[0.08]">
              <p className="text-[16.5px] sm:text-[18px] leading-[1.5] text-white/65 max-w-[540px]">
                ZeroDrift is the Enforcement Runtime for AI, starting with
                compliance enforcement on AI-generated and AI-assisted
                communications. It enforces regulations, company policies, and
                security controls before messages are sent, returning one of
                four verdicts: Pass, Fix, Block, or Escalate.
              </p>
            </div>

            <div className="hidden lg:block lg:col-span-2 h-[190px] md:h-[210px]" />
          </div>
        </div>

        {/* Runtime Architecture Diagram Card */}
        <div className="relative z-20 px-4 sm:px-8 md:px-10 -mt-[145px] md:-mt-[175px]">
          <div
            className="relative w-full max-w-[1160px] mx-auto lg:ml-auto lg:mr-0 p-6 sm:p-8 rounded-t-[16px]"
            style={{
              background:
                "linear-gradient(180deg, #1c1c1c 0%, #1d1d1d 55%, #222222 100%)",
            }}
          >
            <div className="relative border border-white/[0.06]">
              {[
                "-top-[2.5px] -left-[2.5px]",
                "-top-[2.5px] -right-[2.5px]",
                "-bottom-[2.5px] -left-[2.5px]",
                "-bottom-[2.5px] -right-[2.5px]",
              ].map((pos) => (
                <span
                  key={pos}
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${pos} w-[5px] h-[5px] rounded-full bg-white/25 z-20`}
                />
              ))}

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_296px_auto_1fr] items-stretch">
                {/* Column 1: SURFACES */}
                <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.06]">
                  <div className="p-4 sm:p-5">
                    <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#1a1a1a]/60">
                      <div className="rounded-[6px] border border-white/[0.06] bg-[#181818] overflow-hidden">
                        <div className="px-4 py-3 border-b border-white/[0.06] font-label text-[11px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Surfaces
                        </div>
                        <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06]">
                          {SURFACES.map((label) => (
                            <div
                              key={label}
                              className="px-4 py-4 flex items-center gap-2.5"
                            >
                              <span className="w-[18px] h-[18px] rounded-[3px] bg-[#f3b23a]/12 text-[#f3b23a] font-mono-zd text-[7.5px] font-medium flex items-center justify-center shrink-0">
                                AI
                              </span>
                              <span className="font-label text-[12px] font-medium uppercase tracking-[0.03em] text-white/85">
                                {label}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    className="hidden lg:block h-[76px] border-t border-white/[0.06]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  />
                </div>

                {/* Connector Arrow Box 1 */}
                <div className="flex items-center justify-center py-3 lg:py-0 lg:-mx-5 z-10">
                  <span className="w-10 h-10 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px] lg:rotate-0 rotate-90">
                    →
                  </span>
                </div>

                {/* Column 2: Tall Center ZERODRIFT Card */}
                <div className="p-5 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-x border-white/[0.06]">
                  <div className="w-full h-full min-h-[280px] p-[6px] rounded-[10px] border border-white/[0.06] bg-[#1a1a1a]/60 flex">
                    <div className="w-full rounded-[6px] border border-white/[0.07] bg-[#151515] flex flex-col justify-between overflow-hidden">
                      <div className="flex-1 flex items-center justify-center px-6 py-12">
                        <ZeroDriftLogo />
                      </div>
                      <div className="px-5 py-5 border-t border-white/[0.06] bg-[#191919] flex items-center justify-center gap-2">
                        <span className="text-[#f3b23a] text-[9px] leading-none pt-[1px]">
                          →
                        </span>
                        <span className="font-heading text-[18px] leading-none text-white/75">
                          Enforcement Runtime
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connector Arrow Box 2 */}
                <div className="flex items-center justify-center py-3 lg:py-0 lg:-mx-5 z-10">
                  <span className="w-10 h-10 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px] lg:rotate-0 rotate-90">
                    →
                  </span>
                </div>

                {/* Column 3: OUTPUTS (2x2 Grid) */}
                <div className="p-4 sm:p-5 flex items-center">
                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#1a1a1a]/60">
                    <div className="rounded-[6px] border border-white/[0.06] bg-[#181818] overflow-hidden">
                      <div className="px-4 py-3 border-b border-white/[0.06] font-label text-[11px] font-medium uppercase tracking-[0.06em] text-white/50">
                        Outputs
                      </div>
                      <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06]">
                        {OUTPUT_VERDICTS.map((item) => (
                          <div
                            key={item.label}
                            className="px-4 py-6 flex items-center gap-3"
                          >
                            <img
                              src={item.icon}
                              alt=""
                              className="w-4 h-4 object-contain shrink-0"
                            />
                            <span className="font-label text-[12px] font-medium uppercase tracking-[0.03em] text-white/85">
                              {item.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== UNIFIED STICKY TOC + CONTINUOUS CONTENT SECTIONS (//01 - //04) ===== */}
      <OverviewContent />

      {/* ===== FINAL CTA (Exact Reference: Live Orange Gradient Video + Architectural Grid + Black Heading & CTA) ===== */}
      <section className="w-full bg-[#222222] px-4 md:px-6 py-4">
        <div className="relative w-full min-h-[540px] md:min-h-[680px] rounded-[16px] border border-[#2c2c2c] overflow-hidden bg-[#ff7114]">
          {/* Animated gradient video background */}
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

          {/* Architectural double-line translucent grid overlay (horizontal bands sit cleanly ABOVE vertical lines) */}
          <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            {/* Row 1: Top outer band */}
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />

            {/* Row 2: Top 16px horizontal double-line track (unbroken across full width, ABOVE vertical lines) */}
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />

            {/* Row 3, Col 1: Left outer gutter */}
            <div className="hidden md:block" />

            {/* Row 3, Col 2: Left 16px vertical double-line track */}
            <div className="hidden md:block border-x border-white/25" />

            {/* Row 3, Col 3: Heading cell */}
            <div className="flex items-center px-6 sm:px-10 md:px-12 py-16 md:py-10">
              <h2 className="font-heading text-[40px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                See how ZeroDrift enforces AI communication before it&apos;s
                sent.
              </h2>
            </div>

            {/* Row 3, Col 4: Middle 16px vertical double-line track */}
            <div className="hidden md:block border-x border-white/25" />

            {/* Row 3, Col 5: CTA button cell */}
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

            {/* Row 3, Col 6: Right 16px vertical double-line track */}
            <div className="hidden md:block border-x border-white/25" />

            {/* Row 3, Col 7: Right outer gutter */}
            <div className="hidden md:block" />

            {/* Row 4: Bottom 16px horizontal double-line track (unbroken across full width, ABOVE vertical lines) */}
            <div className="hidden md:block md:col-span-7 z-20 border-t border-white/25" />

            {/* Row 5: Bottom outer band */}
            <div className="hidden md:block md:col-span-7 border-t border-white/25" />
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
