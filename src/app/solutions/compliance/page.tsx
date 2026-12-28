import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ComplianceContent from "@/components/ComplianceContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "AI Compliance Firewall | Real-Time Enforcement | ZeroDrift",
  description:
    "Compliance enforcement for AI, built for compliance teams. Validate, rewrite, or block AI-generated communication before delivery.",
};

const TODAY_STATS = [
  {
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c78a5c4c72358e56c49fd_white-02.svg",
    text: "14,238 EVENTS LOGGED",
  },
  {
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
    text: "412 REWRITES DELIVERED",
  },
  {
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
    text: "24 ESCALATIONS PENDING",
  },
  {
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
    text: "13 BLOCK UNDER REVIEW",
  },
];

const RECENT_ENFORCEMENT = [
  {
    time: "02:41 PM",
    surface: "Surface",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
    verdict: "Surface",
    rule: "Surface",
  },
  {
    time: "02:39 PM",
    surface: "Wealth Chatbot",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg",
    verdict: "PASS",
    rule: "Firm Policy 2.1",
  },
  {
    time: "02:37 PM",
    surface: "Claims Assistant",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
    verdict: "BLOCK",
    rule: "Coverage Policy",
  },
  {
    time: "02:34 PM",
    surface: "Marketing AI",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
    verdict: "ESCALATE",
    rule: "SEC Marketing",
  },
];

export default function CompliancePage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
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

          <div className="relative z-10 w-full">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[380px] md:min-h-[430px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-6 md:px-10 pb-10 md:pb-12 pt-36 md:pt-44">
                <div className="flex items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-2">
                  <Link
                    href="/solutions"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    Solutions
                  </Link>
                  <span className="text-white/35">/</span>
                  <span className="text-[#ff7114]">Compliance</span>
                </div>
                <h1 className="font-heading text-[52px] sm:text-[64px] md:text-[74px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[960px]">
                  Compliance enforcement for AI,
                  <br />
                  built for compliance teams.
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />
            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[196px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>
            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
            <div className="hidden lg:block w-full h-[210px]" />
          </div>
        </section>

        {/* Straddling Compliance Dashboard Window */}
        <div className="relative z-20 w-full pt-8 lg:pt-0 lg:-mt-[166px] pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 pb-4">
            <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.4fr] gap-4">
              {/* //A Today */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="h-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                  </div>
                  <div className="px-4 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                    Compliance Dashboard
                  </div>
                  <div className="px-4 py-3.5 border-b border-[#2e2e2e] flex items-baseline gap-2">
                    <span className="font-label text-[10.5px] text-[#f3b23a]">//A</span>
                    <span className="font-heading text-[24px] leading-tight text-white font-normal">
                      Today
                    </span>
                  </div>
                  <div className="h-[8px] w-full border-b border-[#2e2e2e] bg-[#161616]/50" />
                  <div className="divide-y divide-[#2e2e2e]">
                    {TODAY_STATS.map((s) => (
                      <div
                        key={s.text}
                        className="px-4 py-4 flex items-center gap-3 font-label text-[12px] tracking-[0.02em] text-white/90"
                      >
                        <img
                          src={s.icon}
                          alt=""
                          className="w-[20px] h-[20px] object-contain shrink-0"
                        />
                        <span>{s.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* //B Recent Enforcement */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="h-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                  </div>
                  <div className="px-4 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                    Compliance Dashboard
                  </div>
                  <div className="px-4 py-3.5 border-b border-[#2e2e2e] flex items-baseline gap-2">
                    <span className="font-label text-[10.5px] text-[#f3b23a]">//B</span>
                    <span className="font-heading text-[24px] leading-tight text-white font-normal">
                      Recent Enforcement
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-label text-[12px]">
                      <thead>
                        <tr className="border-b border-[#2e2e2e] divide-x divide-[#2e2e2e] text-[10px] uppercase tracking-[0.07em] text-white/45">
                          <th className="px-4 py-3.5 font-medium w-[17%]">Time</th>
                          <th className="px-4 py-3.5 font-medium w-[29%]">Surface</th>
                          <th className="px-4 py-3.5 font-medium w-[26%]">Verdict</th>
                          <th className="px-4 py-3.5 font-medium w-[28%]">Rule</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#2e2e2e]">
                        {RECENT_ENFORCEMENT.map((row) => (
                          <tr
                            key={row.time}
                            className="bg-[#181818]/60 divide-x divide-[#2e2e2e]"
                          >
                            <td className="px-4 py-3.5 text-white/50 whitespace-nowrap">
                              {row.time}
                            </td>
                            <td className="px-4 py-3.5 text-white/90 whitespace-nowrap">
                              {row.surface}
                            </td>
                            <td className="px-4 py-3.5 text-white/85 whitespace-nowrap">
                              <span className="inline-flex items-center gap-2.5">
                                <img
                                  src={row.icon}
                                  alt=""
                                  className="w-[18px] h-[18px] object-contain shrink-0"
                                />
                                <span>{row.verdict}</span>
                              </span>
                            </td>
                            <td className="px-4 py-3.5 text-white/85 whitespace-nowrap">
                              {row.rule}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[140px] z-30"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(34,34,34,0) 0%, rgba(34,34,34,0.35) 35%, rgba(34,34,34,0.85) 75%, #222222 100%)",
              }}
            />
          </div>
        </div>
      </div>

      <ComplianceContent />

      {/* ===== FINAL CTA ===== */}
      <section className="relative w-full bg-[#222222] px-2 pt-4 pb-8">
        <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] rounded-[16px] overflow-hidden bg-[#ff7114]">
          <video
            muted
            loop
            playsInline
            autoPlay
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="https://soulmates-mdb.b-cdn.net/gradient_shape.mp4" type="video/mp4" />
          </video>

          <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center px-6 sm:px-10 md:px-12 py-16 md:py-10">
              <h2 className="font-heading text-[40px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                Autonomous doesn&apos;t mean unaccountable.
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
                  →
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
