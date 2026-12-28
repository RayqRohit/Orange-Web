import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import DevelopersContent from "@/components/DevelopersContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "Build Compliant AI Products | ZeroDrift Developer Platform",
  description:
    "Build compliant AI products without building a compliance engine. One API call to validate, rewrite, or block regulated AI outputs.",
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
                  <span className="text-[#ff7114]">Developers</span>
                </div>
                <h1 className="font-heading text-[48px] sm:text-[60px] md:text-[70px] leading-[1.02] tracking-[-0.025em] text-white font-normal max-w-[960px]">
                  Build compliant AI products
                  <br />
                  without building a compliance engine.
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

        {/* Straddling Developer Platform Architectural Diagram */}
        <div className="relative z-20 w-full pt-8 lg:pt-0 lg:-mt-[166px] pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 pb-8">
            <div className="relative border border-white/[0.08] bg-[#1a1a1a]">
              {/* 4 subtle corner dots matching reference */}
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-20" />

              <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_76px_1.55fr] divide-y lg:divide-y-0 divide-white/[0.08]">
                {/* Left + Middle Columns sharing exact grid rows so the 8px bar is ALWAYS flush */}
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_76px] lg:col-span-2 lg:grid-rows-[1fr_8px_1fr] lg:border-r lg:border-white/[0.08]">
                  {/* Top Left card */}
                  <div className="p-5 sm:p-6 flex items-center lg:border-r lg:border-white/[0.08]">
                    <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                        <div className="px-4 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                          ZeroDrift Developer Platform
                        </div>
                        <div className="px-5 py-6 flex items-start gap-3">
                          <img
                            src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1dd45a0181933572617227_small-arrow-ylw.svg"
                            alt=""
                            className="w-[14px] h-[14px] mt-[6px] object-contain shrink-0"
                          />
                          <div className="font-heading text-[22px] leading-[1.2] text-white/95 font-normal">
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
                    <div className="w-[38px] h-[38px] rounded-[6px] border border-white/[0.1] bg-[#1d1d1d] flex items-center justify-center text-[#f3b23a] font-label text-[15px]">
                      →
                    </div>
                  </div>

                  {/* Shared 8px Horizontal Divider Bar (spans BOTH Left + Middle columns!) */}
                  <div className="lg:col-span-2 h-[8px] border-y border-white/[0.08] bg-[#171717]/60" />

                  {/* Bottom Left card */}
                  <div className="p-5 sm:p-6 flex items-center lg:border-r lg:border-white/[0.08]">
                    <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                        <div className="px-4 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                          ZeroDrift Developer Platform
                        </div>
                        <div className="px-5 py-6 flex items-start gap-3">
                          <img
                            src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1dd460f187201ec6e53cea_Checkmark.svg"
                            alt=""
                            className="w-[14px] h-[14px] mt-[6px] object-contain shrink-0"
                          />
                          <div className="font-heading text-[22px] leading-[1.2] text-white/95 font-normal">
                            Safe response delivered.
                            <br />
                            Evidence logged.
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom Middle arrow */}
                  <div className="hidden lg:flex items-center justify-center">
                    <div className="w-[38px] h-[38px] rounded-[6px] border border-white/[0.1] bg-[#1d1d1d] flex items-center justify-center text-[#f3b23a] font-label text-[15px]">
                      ←
                    </div>
                  </div>
                </div>

                {/* Right Column: Enforcement API + 9 ↓ arrows + 4-col ruled table */}
                <div className="p-5 sm:p-6 flex flex-col justify-between">
                  {/* Top card: //A ZeroDrift Enforcement API */}
                  <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                      <div className="px-5 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                        ZeroDrift Developer Platform
                      </div>
                      <div className="px-5 py-5 flex items-baseline gap-2.5">
                        <span className="font-label text-[10.5px] text-[#f3b23a]">//A</span>
                        <span className="font-heading text-[24px] leading-tight text-white font-normal">
                          ZeroDrift Enforcement API
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 9 evenly spaced amber down arrows */}
                  <div
                    aria-hidden="true"
                    className="grid grid-cols-9 py-4 text-center text-[#f3b23a]/75 font-label text-[14px]"
                  >
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <span key={idx}>↓</span>
                    ))}
                  </div>

                  {/* Bottom card: 4-col ruled table */}
                  <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                      <div className="px-5 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                        ZeroDrift Developer Platform
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse font-label text-[12px]">
                          <tbody className="divide-y divide-[#2e2e2e]">
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3.5 text-white/45 w-[19%] whitespace-nowrap">
                                Verdict:
                              </td>
                              <td className="px-4 py-3.5 text-white/95 font-medium w-[31%] whitespace-nowrap">
                                REWRITE
                              </td>
                              <td className="px-4 py-3.5 text-white/45 w-[19%] whitespace-nowrap">
                                Rule Cited:
                              </td>
                              <td className="px-4 py-3.5 text-white/95 w-[31%] whitespace-nowrap">
                                FINRA Rule 2210
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3.5 text-white/45 whitespace-nowrap">
                                Policy Match:
                              </td>
                              <td
                                colSpan={3}
                                className="px-4 py-3.5 text-white/95"
                              >
                                Promissory Performance Language
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3.5 text-white/45 whitespace-nowrap">
                                Evidence ID:
                              </td>
                              <td className="px-4 py-3.5 text-white/85 whitespace-nowrap">
                                evd_9x2f81
                              </td>
                              <td className="px-4 py-3.5 text-white/45 whitespace-nowrap">
                                Safe Output:
                              </td>
                              <td className="px-4 py-3.5 text-white/90 whitespace-nowrap">
                                Generated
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
