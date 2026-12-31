import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import DevelopersContent from "@/components/DevelopersContent";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Docs",
  description:
    "Drop prompt-injection defense, secret redaction, and agent sandboxing into any LLM stack with one API call.",
};

export default function DevelopersPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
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

          <div className="relative z-10 w-full">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[460px] lg:min-h-[430px] 2xl:min-h-[520px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-5 sm:px-6 md:px-10 2xl:px-14 pb-16 lg:pb-12 2xl:pb-16 pt-52 lg:pt-44 2xl:pt-56">
                <div className="flex items-center gap-2 font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] mb-2 2xl:mb-3">
                  <span className="text-[#ff7114]">Docs</span>
                </div>
                <h1 className="font-heading text-[34px] sm:text-[60px] md:text-[70px] 2xl:text-[98px] leading-[1.04] tracking-[-0.025em] text-white font-normal max-w-[960px] 2xl:max-w-[1180px]">
                  Ship secure AI products
                  <br />
                  without building your own firewall.
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />
            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[196px] 2xl:h-[240px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>
            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
            <div className="hidden lg:block w-full h-[210px] 2xl:h-[250px]" />
          </div>
        </section>

        {/* Straddling Developer Platform Architectural Diagram */}
        <div className="relative z-20 w-full pt-4 lg:pt-0 lg:-mt-[166px] 2xl:-mt-[200px] pl-1 sm:pl-4 lg:pl-[19%] pr-1 sm:pr-4 lg:pr-8 2xl:pr-12">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-2.5 sm:p-8 2xl:p-10 pb-6 sm:pb-8 2xl:pb-10">
            <div className="relative border border-white/[0.08] bg-[#1a1a1a]">
              {/* 4 subtle corner dots matching reference */}
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />

              <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_76px_1.55fr] 2xl:grid-cols-[0.72fr_92px_1.55fr] divide-y lg:divide-y-0 divide-white/[0.08]">
                {/* Left + Middle Columns sharing exact grid rows so the 8px bar is ALWAYS flush */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_76px] 2xl:grid-cols-[1fr_92px] lg:col-span-2 lg:grid-rows-[1fr_8px_1fr] lg:border-r lg:border-white/[0.08]">
                  {/* Top Left card */}
                  <div className="p-3 sm:p-6 2xl:p-7 flex items-center lg:border-r lg:border-white/[0.08]">
                    <div className="w-full p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                        <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-[#2e2e2e] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                          Ironwall AI Security API
                        </div>
                        <div className="px-5 2xl:px-6 py-6 2xl:py-7 flex items-start gap-3 2xl:gap-3.5">
                          <img loading="lazy" decoding="async"
                            src="/images/assets/small-arrow-ylw.svg"
                            alt=""
                            className="w-[14px] h-[14px] 2xl:w-[17px] 2xl:h-[17px] mt-[6px] object-contain shrink-0"
                          />
                          <div className="font-heading text-[22px] 2xl:text-[26px] leading-[1.2] text-white/95 font-normal">
                            AI Application,
                            <br />
                            Agent, or Workflow
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Top Middle arrow */}
                  <div className="hidden lg:flex items-center justify-center">
                    <div className="w-[38px] h-[38px] 2xl:w-[44px] 2xl:h-[44px] rounded-[6px] border border-white/[0.1] bg-[#1d1d1d] flex items-center justify-center text-[#f3b23a] font-label text-[15px] 2xl:text-[17px]">
                      →
                    </div>
                  </div>

                  {/* Shared 8px Horizontal Divider Bar (spans BOTH Left + Middle columns!) */}
                  <div className="lg:col-span-2 h-[8px] border-y border-white/[0.08] bg-[#171717]/60" />

                  {/* Bottom Left card */}
                  <div className="p-3 sm:p-6 2xl:p-7 flex items-center lg:border-r lg:border-white/[0.08]">
                    <div className="w-full p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                        <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-[#2e2e2e] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                          Ironwall AI Security API
                        </div>
                        <div className="px-5 2xl:px-6 py-6 2xl:py-7 flex items-start gap-3 2xl:gap-3.5">
                          <img loading="lazy" decoding="async"
                            src="/images/assets/Checkmark.svg"
                            alt=""
                            className="w-[14px] h-[14px] 2xl:w-[17px] 2xl:h-[17px] mt-[6px] object-contain shrink-0"
                          />
                          <div className="font-heading text-[22px] 2xl:text-[26px] leading-[1.2] text-white/95 font-normal">
                            Threat neutralized.
                            <br />
                            Trace logged to SIEM.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Middle arrow */}
                  <div className="hidden lg:flex items-center justify-center">
                    <div className="w-[38px] h-[38px] 2xl:w-[44px] 2xl:h-[44px] rounded-[6px] border border-white/[0.1] bg-[#1d1d1d] flex items-center justify-center text-[#f3b23a] font-label text-[15px] 2xl:text-[17px]">
                      ←
                    </div>
                  </div>
                </div>

                {/* Right Column: Enforcement API + 9 ↓ arrows + 4-col ruled table */}
                <div className="p-3 sm:p-6 2xl:p-7 flex flex-col justify-between">
                  {/* Top card: //A Ironwall Enforcement API */}
                  <div className="p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                      <div className="px-5 2xl:px-6 py-2 2xl:py-2.5 border-b border-[#2e2e2e] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                        Ironwall AI Developer Platform
                      </div>
                      <div className="px-5 2xl:px-6 py-5 2xl:py-6 flex items-baseline gap-2.5 2xl:gap-3">
                        <span className="font-label text-[10.5px] 2xl:text-[12px] text-[#f3b23a]">//A</span>
                        <span className="font-heading text-[24px] 2xl:text-[28px] leading-tight text-white font-normal">
                          Ironwall Firewall API
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 9 evenly spaced amber down arrows */}
                  <div
                    aria-hidden="true"
                    className="grid grid-cols-9 py-4 2xl:py-5 text-center text-[#f3b23a]/75 font-label text-[14px] 2xl:text-[16px]"
                  >
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <span key={idx}>↓</span>
                    ))}
                  </div>

                  {/* Bottom card: 4-col ruled table */}
                  <div className="p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                      <div className="px-5 2xl:px-6 py-2 2xl:py-2.5 border-b border-[#2e2e2e] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                        Ironwall AI Developer Platform
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse font-label text-[12px] 2xl:text-[14px]">
                          <tbody className="divide-y divide-[#2e2e2e]">
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/45 w-[19%] whitespace-nowrap">
                                Action:
                              </td>
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-[#e73c3c] font-medium w-[31%] whitespace-nowrap">
                                BLOCK
                              </td>
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/45 w-[19%] whitespace-nowrap">
                                Framework:
                              </td>
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/95 w-[31%] whitespace-nowrap">
                                OWASP LLM01:2025
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/45 whitespace-nowrap">
                                Detector:
                              </td>
                              <td
                                colSpan={3}
                                className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/95"
                              >
                                Direct Prompt Injection &amp; Secret Extraction
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/45 whitespace-nowrap">
                                Trace ID:
                              </td>
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/85 whitespace-nowrap">
                                trc_8f4a2c
                              </td>
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/45 whitespace-nowrap">
                                Latency:
                              </td>
                              <td className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/90 whitespace-nowrap">
                                14 ms inline
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] z-30"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(34,34,34,0) 0%, rgba(34,34,34,0.35) 35%, rgba(34,34,34,0.85) 75%, #222222 100%)",
              }}
            />
          </div>
        </div>
      </div>

      <DevelopersContent />

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection title="Drop the firewall into your stack in minutes." />

      <FooterSection />
    </main>
  );
}
