import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import OverviewContent from "@/components/OverviewContent";
import { FooterSection } from "@/components/IronwallFooter";
import { IronwallLogo } from "@/components/Icons";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Overview | Product",
  description:
    "Ironwall AI is the real-time AI firewall and red-teaming platform. One inline layer across every LLM, agent, and tool call returning Allow, Redact, Block, or Quarantine.",
};

const SURFACES = ["AGENTS", "COPILOTS", "CHAT", "RAG", "TOOLS", "APIS"];

const OUTPUT_VERDICTS = [
  {
    label: "ALLOWED",
    icon: "/images/assets/Icon-Approved.svg",
  },
  {
    label: "REDACTED",
    icon: "/images/assets/Icon-rewritten.svg",
  },
  {
    label: "BLOCKED",
    icon: "/images/assets/Icon-blocked.svg",
  },
  {
    label: "QUARANTINED",
    icon: "/images/assets/escalated.svg",
  },
];

export default function PlatformOverviewPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white">
      <Navbar />

      {/* ===== SECTION 1: HERO ===== */}
      <section className="relative w-full bg-[#222222] px-2 pt-2 pb-2">
        <div className="relative w-full rounded-[16px] bg-[#141414] overflow-hidden">
          {/* Exact Inner-Page Hero Glow Image */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <img
              src="/images/hero-bg-opt.webp"
              alt=""
              className="w-full h-full object-cover object-left-top"
             fetchPriority="high" decoding="async"/>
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
            <div className="hidden lg:block min-h-[195px] 2xl:min-h-[240px] border-r border-white/[0.08]" />
            <div className="hidden lg:block min-h-[195px] 2xl:min-h-[240px]" />

            <div className="hidden lg:block border-r border-b border-white/[0.08]" />
            <div className="px-5 sm:px-6 md:px-8 2xl:px-12 pb-10 lg:pb-12 pt-[88px] lg:pt-10 border-b border-white/[0.08]">
              <div className="font-mono-zd text-[10.5px] 2xl:text-[12.5px] uppercase tracking-[0.06em] text-[#ff7114] mb-3">
                Product
              </div>
              <h1 className="font-heading text-[40px] sm:text-[64px] lg:text-[74px] 2xl:text-[102px] leading-[1.0] tracking-[-0.025em] text-white font-normal">
                One firewall.
                <br />
                Every AI surface.
              </h1>
            </div>

            <div className="hidden lg:block lg:col-span-2 h-[16px]" />

            <div className="hidden lg:block border-t border-r border-b border-white/[0.08]" />
            <div className="px-5 sm:px-6 md:px-8 2xl:px-12 py-8 md:py-11 2xl:py-14 border-t border-b border-white/[0.08]">
              <p className="text-[16px] sm:text-[18px] 2xl:text-[22px] leading-[1.5] text-white/65 max-w-[540px] 2xl:max-w-[700px]">
                Ironwall AI sits inline between your users, agents, and LLMs.
                It inspects every prompt, context chunk, and tool call for
                injections, jailbreaks, and secret leaks before execution -
                returning one of four actions: Allow, Redact, Block, or
                Quarantine.
              </p>
            </div>

            <div className="hidden lg:block lg:col-span-2 h-[190px] md:h-[210px] 2xl:h-[260px]" />
          </div>
        </div>

        {/* Runtime Architecture Diagram Card */}
        <div className="relative z-20 px-2 sm:px-8 md:px-10 mt-3 lg:-mt-[175px] 2xl:-mt-[215px]">
          <div
            className="relative w-full max-w-[1160px] 2xl:max-w-[1560px] mx-auto lg:ml-auto lg:mr-0 p-3 sm:p-8 2xl:p-10 rounded-t-[16px]"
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

              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_296px_auto_1fr] 2xl:grid-cols-[1fr_auto_360px_auto_1fr] items-stretch">
                {/* Column 1: SURFACES */}
                <div className="flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/[0.06]">
                  <div className="p-4 sm:p-5">
                    <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#1a1a1a]/60">
                      <div className="rounded-[6px] border border-white/[0.06] bg-[#181818] overflow-hidden">
                        <div className="px-4 py-3 border-b border-white/[0.06] font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Surfaces
                        </div>
                        <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06]">
                          {SURFACES.map((label) => (
                            <div
                              key={label}
                              className="px-4 2xl:px-5 py-4 2xl:py-5 flex items-center gap-2.5"
                            >
                              <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[3px] bg-[#f3b23a]/12 text-[#f3b23a] font-mono-zd text-[7.5px] 2xl:text-[9px] font-medium flex items-center justify-center shrink-0">
                                AI
                              </span>
                              <span className="font-label text-[12px] 2xl:text-[14px] font-medium uppercase tracking-[0.03em] text-white/85">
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
                  <span className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px] 2xl:text-[17px] lg:rotate-0 rotate-90">
                    →
                  </span>
                </div>

                {/* Column 2: Tall Center IRONWALL Card */}
                <div className="p-4 sm:p-6 flex items-center justify-center border-b lg:border-b-0 lg:border-x border-white/[0.06]">
                  <div className="w-full h-full min-h-[180px] lg:min-h-[280px] 2xl:min-h-[330px] p-[6px] rounded-[10px] border border-white/[0.06] bg-[#1a1a1a]/60 flex">
                    <div className="w-full rounded-[6px] border border-white/[0.07] bg-[#151515] flex flex-col justify-between overflow-hidden">
                      <div className="flex-1 flex items-center justify-center px-6 py-8 lg:py-12">
                        <IronwallLogo className="2xl:!h-8" />
                      </div>
                      <div className="px-5 py-5 2xl:py-6 border-t border-white/[0.06] bg-[#191919] flex items-center justify-center gap-2">
                        <span className="text-[#f3b23a] text-[9px] 2xl:text-[11px] leading-none pt-[1px]">
                          →
                        </span>
                        <span className="font-heading text-[18px] 2xl:text-[22px] leading-none text-white/75">
                          Security Firewall
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connector Arrow Box 2 */}
                <div className="flex items-center justify-center py-3 lg:py-0 lg:-mx-5 z-10">
                  <span className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px] 2xl:text-[17px] lg:rotate-0 rotate-90">
                    →
                  </span>
                </div>

                {/* Column 3: OUTPUTS (2x2 Grid) */}
                <div className="p-4 sm:p-5 flex items-center">
                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#1a1a1a]/60">
                    <div className="rounded-[6px] border border-white/[0.06] bg-[#181818] overflow-hidden">
                      <div className="px-4 py-3 border-b border-white/[0.06] font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] text-white/50">
                        Outputs
                      </div>
                      <div className="grid grid-cols-2 divide-x divide-y divide-white/[0.06]">
                        {OUTPUT_VERDICTS.map((item) => (
                          <div
                            key={item.label}
                            className="px-3 sm:px-4 2xl:px-5 py-4 sm:py-6 2xl:py-7 flex items-center gap-2 sm:gap-3"
                          >
                            <img loading="lazy" decoding="async"
                              src={item.icon}
                              alt=""
                              className="w-4 h-4 2xl:w-5 2xl:h-5 object-contain shrink-0"
                            />
                            <span className="font-label text-[11px] sm:text-[12px] 2xl:text-[14px] font-medium uppercase tracking-[0.03em] text-white/85">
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
      <FinalCtaSection title="See how Ironwall AI stops prompt attacks before they execute." />

      <FooterSection />
    </main>
  );
}
