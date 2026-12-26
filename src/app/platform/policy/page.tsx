import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PolicyContent from "@/components/PolicyContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "Policy - Regulations and Company Rules | ZeroDrift",
  description:
    "Activate pre-built rulepacks for SEC, FINRA, NAIC, and more. Add your own company policies on top. ZeroDrift enforces every rule on everything AI says, in real time.",
};

const POLICY_WINDOWS = [
  {
    code: "//A",
    title: "Pre-Built Rulepacks",
    items: [
      { label: "Financial Services" },
      { label: "Insurance" },
      { label: "Healthcare" },
    ],
  },
  {
    code: "//B",
    title: "Your Firm Policies",
    items: [
      { label: "AI Policy 4.2" },
      { label: "Marketing Claims Policy" },
      { label: "Client Communication Standard" },
      { label: "Advisor Disclosure Requirements" },
    ],
  },
  {
    code: "//C",
    title: "Restricted Lists",
    items: [
      { label: "Restricted securities" },
      { label: "Restricted clients" },
      { label: "Restricted jurisdictions" },
      { label: "Restricted data classes" },
    ],
  },
  {
    code: "//D",
    title: "Enforcement",
    items: [
      {
        label: "Pass",
        icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg",
      },
      {
        label: "Rewrite",
        icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
      },
      {
        label: "Block",
        icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
      },
      {
        label: "Escalate",
        icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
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
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
              alt=""
              className="w-full h-full object-cover object-left-top opacity-100"
            />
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
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[380px] md:min-h-[430px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-6 md:px-10 pb-10 md:pb-12 pt-36 md:pt-44">
                <span className="font-label text-[11px] font-medium uppercase tracking-[0.06em] text-[#ff7114] block mb-2">
                  Policy
                </span>
                <h1 className="font-heading text-[52px] sm:text-[64px] md:text-[74px] leading-[1.01] tracking-[-0.025em] text-white font-normal">
                  Every rule,
                  <br />
                  written once.
                </h1>
              </div>
            </div>

            {/* 16px Horizontal Double-Line Track (unbroken across full width, ABOVE vertical lines) */}
            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />

            {/* Middle Empty Architectural Band (vertical lines stop cleanly AT the horizontal line below) */}
            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[196px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>

            {/* Clean unbroken horizontal hairline — vertical lines do NOT cross below it */}
            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />

            {/* Breathing space below horizontal line inside the rounded hero card */}
            <div className="hidden lg:block w-full h-[210px]" />
          </div>
        </section>

        {/* Straddling 4-Card Policy Window Visual (sits cleanly with generous space below horizontal line) */}
        <div className="relative z-20 w-full pt-8 lg:pt-0 lg:-mt-[166px] pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 pb-4">
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {POLICY_WINDOWS.map((win) => (
                <div
                  key={win.code}
                  className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/55 flex"
                >
                  <div className="w-full rounded-[6px] border border-white/[0.08] bg-[#1e1e1e] flex flex-col overflow-hidden">
                    {/* Window dots bar */}
                    <div className="h-[36px] px-3.5 border-b border-white/[0.07] bg-[#1b1b1b] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    </div>

                    {/* Subhead */}
                    <div className="px-4 py-2.5 border-b border-white/[0.07]">
                      <span className="font-label text-[11px] uppercase tracking-[0.08em] text-white/40">
                        Policy
                      </span>
                    </div>

                    {/* Title */}
                    <div className="px-4 py-3.5 border-b border-white/[0.07] flex items-baseline gap-2">
                      <span className="font-label text-[12px] text-[#f3b23a] shrink-0">
                        {win.code}
                      </span>
                      <h2 className="font-heading text-[20.5px] leading-tight text-white/90 font-normal">
                        {win.title}
                      </h2>
                    </div>

                    {/* 8px double-line spacer band (.pcp_fill) */}
                    <div className="h-[8px] w-full border-b border-white/[0.07] bg-[#1a1a1a]/60" />

                    {/* Ruled item rows */}
                    <div className="flex flex-col flex-1 divide-y divide-white/[0.07]">
                      {win.items.map((item) => (
                        <div
                          key={item.label}
                          className="px-4 py-4 flex items-start gap-2.5 font-label text-[13.5px] leading-[1.35] text-white/85"
                        >
                          {"icon" in item && item.icon ? (
                            <img
                              src={item.icon}
                              alt=""
                              className="w-4 h-4 object-contain shrink-0 mt-[2px]"
                            />
                          ) : (
                            <span className="text-[#f3b23a] text-[11px] leading-none shrink-0 mt-[3px]">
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
                See how ZeroDrift enforces AI communication before it&apos;s
                sent.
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
