import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PolicyContent from "@/components/PolicyContent";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Rules | Product",
  description:
    "Enable pre-built rule packs for OWASP LLM Top 10, NIST AI RMF, and secret scanning. Add custom company rules on top and enforce them on every model call.",
};

const POLICY_WINDOWS = [
  {
    code: "//A",
    title: "Detection Packs",
    items: [
      { label: "Prompt Injection (LLM01)" },
      { label: "Data & Secret Leaks" },
      { label: "Tool & Agent Abuse" },
    ],
  },
  {
    code: "//B",
    title: "Custom Rules",
    items: [
      { label: "Block System Prompt Leaks" },
      { label: "PCI & API Key Redaction" },
      { label: "Allowed Tool Allowlist" },
      { label: "RAG Source Verification" },
    ],
  },
  {
    code: "//C",
    title: "Blocklists",
    items: [
      { label: "Restricted API keys" },
      { label: "Internal repo names" },
      { label: "Blocked outbound domains" },
      { label: "Sensitive PII classes" },
    ],
  },
  {
    code: "//D",
    title: "Actions",
    items: [
      {
        label: "Allow",
        icon: "/images/assets/clean.svg",
      },
      {
        label: "Redact",
        icon: "/images/assets/command-03.svg",
      },
      {
        label: "Block",
        icon: "/images/assets/command-01.svg",
      },
      {
        label: "Quarantine",
        icon: "/images/assets/escalated.svg",
      },
    ],
  },
];

export default function PolicyPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact Reference Layout matching Image 2: rounded-b-[16px] glow hero + straddling 4-card Policy Visual) ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          {/* Vivid warm amber-orange hero background image fading diagonally to deep dark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
          >
            <img
              src="/images/hero-bg-opt.webp"
              alt=""
              className="w-full h-full object-cover object-left-top opacity-100"
             fetchPriority="high" decoding="async"/>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.06) 0%, rgba(16,16,16,0.22) 70%, rgba(20,20,20,0.48) 100%)",
              }}
            />
          </div>

          {/* Architectural Double-Line Grid Overlay (16px tracks, matching Image 2) */}
          <div className="relative z-10 w-full">
            {/* Upper Hero Band: Left 29% empty glow | 16px double vertical line | Right heading */}
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[460px] lg:min-h-[430px] 2xl:min-h-[520px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-5 sm:px-6 md:px-10 2xl:px-14 pb-16 lg:pb-12 2xl:pb-16 pt-52 lg:pt-44 2xl:pt-56">
                <span className="font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] text-[#ff7114] block mb-2 2xl:mb-3">
                  Rules
                </span>
                <h1 className="font-heading text-[40px] sm:text-[64px] md:text-[74px] 2xl:text-[102px] leading-[1.01] tracking-[-0.025em] text-white font-normal">
                  Every rule,
                  <br />
                  set once.
                </h1>
              </div>
            </div>

            {/* 16px Horizontal Double-Line Track (unbroken across full width, ABOVE vertical lines) */}
            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />

            {/* Middle Empty Architectural Band (vertical lines stop cleanly AT the horizontal line below) */}
            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[196px] 2xl:h-[235px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>

            {/* Clean unbroken horizontal hairline — vertical lines do NOT cross below it */}
            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />

            {/* Breathing space below horizontal line inside the rounded hero card */}
            <div className="hidden lg:block w-full h-[210px] 2xl:h-[250px]" />
          </div>
        </section>

        {/* Straddling 4-Card Policy Window Visual (sits cleanly with generous space below horizontal line) */}
        <div className="relative z-20 w-full pt-4 lg:pt-0 lg:-mt-[166px] 2xl:-mt-[205px] pl-1 sm:pl-4 lg:pl-[19%] 2xl:pl-[17%] pr-1 sm:pr-4 lg:pr-8 2xl:pr-12">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-3 sm:p-8 2xl:p-10 pb-4 2xl:pb-6">
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 2xl:gap-5">
              {POLICY_WINDOWS.map((win) => (
                <div
                  key={win.code}
                  className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/55 flex"
                >
                  <div className="w-full rounded-[6px] border border-white/[0.08] bg-[#1e1e1e] flex flex-col overflow-hidden">
                    {/* Window dots bar */}
                    <div className="h-[36px] 2xl:h-[42px] px-3.5 2xl:px-4 border-b border-white/[0.07] bg-[#1b1b1b] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    </div>

                    {/* Subhead */}
                    <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-white/[0.07]">
                      <span className="font-label text-[11px] 2xl:text-[12.5px] uppercase tracking-[0.08em] text-white/40">
                        Rules
                      </span>
                    </div>

                    {/* Title */}
                    <div className="px-4 2xl:px-5 py-3.5 2xl:py-4 border-b border-white/[0.07] flex items-baseline gap-2">
                      <span className="font-label text-[12px] 2xl:text-[13.5px] text-[#f3b23a] shrink-0">
                        {win.code}
                      </span>
                      <h2 className="font-heading text-[20.5px] 2xl:text-[24px] leading-tight text-white/90 font-normal">
                        {win.title}
                      </h2>
                    </div>

                    {/* 8px double-line spacer band (.pcp_fill) */}
                    <div className="h-[8px] 2xl:h-[10px] w-full border-b border-white/[0.07] bg-[#1a1a1a]/60" />

                    {/* Ruled item rows */}
                    <div className="flex flex-col flex-1 divide-y divide-white/[0.07]">
                      {win.items.map((item) => (
                        <div
                          key={item.label}
                          className="px-4 2xl:px-5 py-4 2xl:py-5 flex items-start gap-2.5 2xl:gap-3 font-label text-[13.5px] 2xl:text-[15.5px] leading-[1.35] text-white/85"
                        >
                          {"icon" in item && item.icon ? (
                            <img loading="lazy" decoding="async"
                              src={item.icon}
                              alt=""
                              className="w-4 h-4 2xl:w-[18px] 2xl:h-[18px] object-contain shrink-0 mt-[2px]"
                            />
                          ) : (
                            <span className="text-[#f3b23a] text-[11px] 2xl:text-[13px] leading-none shrink-0 mt-[3px]">
                              →
                            </span>
                          )}
                          <span>{item.label}</span>
                        </div>
                      ))}
                      {win.items.length === 3 && (
                        <div className="flex-1 min-h-[44px]" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== UNIFIED STICKY TOC + CONTENT (//01 - //04) ===== */}
      <PolicyContent />

      {/* ===== FINAL CTA (Exact Reference: Live Orange Gradient Video + Double-Line Architectural Grid) ===== */}
      <FinalCtaSection title="See how Ironwall AI enforces security rules before prompts run." />

      <FooterSection />
    </main>
  );
}
