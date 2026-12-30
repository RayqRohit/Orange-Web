import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CommandContent from "@/components/CommandContent";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Dashboard | Product",
  description:
    "Dashboard is your live security hub: track every blocked injection, redacted secret, alert, and audit trace across all AI models and agents.",
};

export default function CommandPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact same unified 5-track design as main page "/") ===== */}
      <Hero
        eyebrow="Dashboard"
        titleLine1="Every AI threat event,"
        titleLine2="in one control room."
        description="Dashboard gives security, DevOps, and leadership teams a live feed of every prompt scan, blocked attack, and red-team finding across your entire AI stack."
        videoCover="/images/product-dashboard-cover.webp"
        videoUrl="/videos/product-dashboard.mp4"
        ctaHref="/get-access"
        hasBanner={false}
        wideTitle
      />

      {/* ===== IRONWALL SECURITY ARCHITECTURE DIAGRAM ===== */}
      <section className="w-full bg-[#222222] px-4 md:px-10 2xl:px-14 pt-16 md:pt-20 2xl:pt-24 pb-4">
        <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto">
          <div className="w-full p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
            <div className="rounded-[8px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[290px_76px_1fr] 2xl:grid-cols-[350px_92px_1fr] lg:grid-rows-2">
                {/* Row 1, Col 1: Top Left Card */}
                <div className="p-6 2xl:p-8 border-b border-white/[0.07] lg:border-r flex items-center">
                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.06em] text-white/45">
                          Ironwall AI Security Platform
                        </span>
                      </div>
                      <div className="px-4 2xl:px-5 py-5 2xl:py-6 flex items-start gap-2.5 2xl:gap-3">
                        <img loading="lazy" decoding="async"
                          src="/images/assets/small-arrow-ylw.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-3 h-3 2xl:w-3.5 2xl:h-3.5 object-contain shrink-0 mt-[7px]"
                        />
                        <p className="font-heading text-[20px] 2xl:text-[24px] leading-[1.2] text-white/85 font-normal">
                          AI Application,
                          <br />
                          Agent, or Workflow
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 1, Col 2: Top Arrow Box (shares exact row height with Col 1!) */}
                <div className="hidden lg:flex items-center justify-center border-b border-r border-white/[0.07]">
                  <span className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px] 2xl:text-[16px]">
                    →
                  </span>
                </div>

                {/* Col 3 (Spans both rows): Right Stacked Panels + 9 Amber Down Arrows */}
                <div className="lg:row-span-2 p-6 2xl:p-8 flex flex-col justify-between border-t lg:border-t-0 border-white/[0.07]">
                  {/* Top Panel: //A Ironwall Enforcement API | //B Ironwall Guard */}
                  <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.06em] text-white/45">
                          Ironwall AI Security Platform
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#343434]">
                        <div className="px-5 2xl:px-6 py-6 2xl:py-7 flex items-baseline gap-2.5 bg-[#202020]">
                          <span className="font-label text-[10px] 2xl:text-[12px] text-[#f3b23a] shrink-0">
                            //A
                          </span>
                          <span className="font-heading text-[20px] 2xl:text-[24px] leading-tight text-white font-normal">
                            Ironwall Inspect API
                          </span>
                        </div>
                        <div className="px-5 2xl:px-6 py-6 2xl:py-7 flex items-baseline gap-2.5">
                          <span className="font-label text-[10px] 2xl:text-[12px] text-[#f3b23a] shrink-0">
                            //B
                          </span>
                          <span className="font-heading text-[20px] 2xl:text-[24px] leading-tight text-white/60 font-normal">
                            Ironwall Inline Firewall
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row of 9 amber downward arrows */}
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-between px-4 2xl:px-6 py-5 2xl:py-6"
                  >
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <img loading="lazy" decoding="async"
                        key={idx}
                        src="/images/assets/arrow-down.svg"
                        alt=""
                        className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 object-contain opacity-65"
                      />
                    ))}
                  </div>

                  {/* Bottom Panel: Verdict Result Table */}
                  <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.06em] text-white/45">
                          Ironwall AI Security Platform
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse font-label text-[12px] 2xl:text-[14px]">
                          <tbody className="divide-y divide-[#343434]">
                            <tr className="divide-x divide-[#343434]">
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/50 whitespace-nowrap w-[110px] 2xl:w-[130px]">
                                Action:
                              </td>
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/90 font-medium whitespace-nowrap">
                                BLOCK
                              </td>
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/50 whitespace-nowrap w-[110px] 2xl:w-[130px]">
                                Framework:
                              </td>
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/90 whitespace-nowrap">
                                OWASP LLM01:2025
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#343434]">
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/50 whitespace-nowrap">
                                Threat Match:
                              </td>
                              <td colSpan={3} className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/85">
                                Direct Prompt Injection &amp; Key Extraction
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#343434]">
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/50 whitespace-nowrap">
                                Trace ID:
                              </td>
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/85 whitespace-nowrap">
                                trc_8f4a2c
                              </td>
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/50 whitespace-nowrap">
                                Latency:
                              </td>
                              <td className="px-4 2xl:px-5 py-3 2xl:py-4 text-white/85 whitespace-nowrap">
                                14ms inline
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2, Col 1: Bottom Left Card */}
                <div className="p-6 2xl:p-8 lg:border-r border-white/[0.07] flex items-center">
                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.06em] text-white/45">
                          Ironwall AI Security Platform
                        </span>
                      </div>
                      <div className="px-4 2xl:px-5 py-5 2xl:py-6 flex items-start gap-2.5 2xl:gap-3">
                        <img loading="lazy" decoding="async"
                          src="/images/assets/Checkmark.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 object-contain shrink-0 mt-[6px]"
                        />
                        <p className="font-heading text-[20px] 2xl:text-[24px] leading-[1.2] text-white/85 font-normal">
                          Threat neutralized.
                          <br />
                          Trace logged to SIEM.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2, Col 2: Bottom Arrow Box (shares exact row height with Col 1!) */}
                <div className="hidden lg:flex items-center justify-center border-r border-white/[0.07]">
                  <span className="w-10 h-10 2xl:w-12 2xl:h-12 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px] 2xl:text-[16px]">
                    ←
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== UNIFIED STICKY TOC + CONTENT (//01 - //03) ===== */}
      <CommandContent />

      {/* ===== FINAL CTA (Exact Reference: Live Orange Gradient Video + Double-Line Architectural Grid) ===== */}
      <FinalCtaSection title="Monitor every AI security event in one place." />

      <FooterSection />
    </main>
  );
}
