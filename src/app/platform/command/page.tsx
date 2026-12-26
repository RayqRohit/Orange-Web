import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CommandContent from "@/components/CommandContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "Command: Live AI Compliance Oversight | ZeroDrift",
  description:
    "Command is the live control room for AI enforcement: every verdict, rule, and rewrite across your company, with the evidence trail regulators ask for.",
};

export default function CommandPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact same unified 5-track design as main page "/") ===== */}
      <Hero
        eyebrow="Command"
        titleLine1="Every AI compliance decision,"
        titleLine2="in one control room."
        description="Command gives compliance, AI, and security teams a live view of every enforcement decision across every AI communication surface, with the controls to act on them."
        videoCover="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a7b237e4e4e8e39ead58512_CommandLaunch-cover-ezgif.com-video-to-avif-converter.avif"
        videoUrl="https://vz-9e21b0f0-4b9.b-cdn.net/08b4c252-de73-4319-b489-e68bd32d29c9/playlist.m3u8"
        ctaHref="/#contact"
        hasBanner={false}
        wideTitle
      />

      {/* ===== ZERODRIFT DEVELOPER PLATFORM ARCHITECTURE DIAGRAM ===== */}
      <section className="w-full bg-[#222222] px-4 md:px-10 pt-16 md:pt-20 pb-4">
        <div className="max-w-[1380px] mx-auto">
          <div className="w-full p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
            <div className="rounded-[8px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[290px_76px_1fr] lg:grid-rows-2">
                {/* Row 1, Col 1: Top Left Card */}
                <div className="p-6 border-b border-white/[0.07] lg:border-r flex items-center">
                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/45">
                          Zerodrift Developer Platform
                        </span>
                      </div>
                      <div className="px-4 py-5 flex items-start gap-2.5">
                        <img
                          src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1dd45a0181933572617227_small-arrow-ylw.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-3 h-3 object-contain shrink-0 mt-[7px]"
                        />
                        <p className="font-heading text-[20px] leading-[1.2] text-white/85 font-normal">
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
                  <span className="w-10 h-10 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px]">
                    →
                  </span>
                </div>

                {/* Col 3 (Spans both rows): Right Stacked Panels + 9 Amber Down Arrows */}
                <div className="lg:row-span-2 p-6 flex flex-col justify-between border-t lg:border-t-0 border-white/[0.07]">
                  {/* Top Panel: //A ZeroDrift Enforcement API | //B ZeroDrift Guard */}
                  <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/45">
                          Zerodrift Developer Platform
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#343434]">
                        <div className="px-5 py-6 flex items-baseline gap-2.5 bg-[#202020]">
                          <span className="font-label text-[10px] text-[#f3b23a] shrink-0">
                            //A
                          </span>
                          <span className="font-heading text-[20px] leading-tight text-white font-normal">
                            ZeroDrift Enforcement API
                          </span>
                        </div>
                        <div className="px-5 py-6 flex items-baseline gap-2.5">
                          <span className="font-label text-[10px] text-[#f3b23a] shrink-0">
                            //B
                          </span>
                          <span className="font-heading text-[20px] leading-tight text-white/60 font-normal">
                            B ZeroDrift Guard
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row of 9 amber downward arrows */}
                  <div
                    aria-hidden="true"
                    className="flex items-center justify-between px-4 py-5"
                  >
                    {Array.from({ length: 9 }).map((_, idx) => (
                      <img
                        key={idx}
                        src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c92ef8def5a8ce090cc44_e2557beae0767ef66ae8d5f20e63cc59_arrow-down.svg"
                        alt=""
                        className="w-3.5 h-3.5 object-contain opacity-65"
                      />
                    ))}
                  </div>

                  {/* Bottom Panel: Verdict Result Table */}
                  <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/45">
                          Zerodrift Developer Platform
                        </span>
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse font-label text-[12px]">
                          <tbody className="divide-y divide-[#343434]">
                            <tr className="divide-x divide-[#343434]">
                              <td className="px-4 py-3 text-white/50 whitespace-nowrap w-[110px]">
                                Verdict:
                              </td>
                              <td className="px-4 py-3 text-white/90 font-medium whitespace-nowrap">
                                REWRITE
                              </td>
                              <td className="px-4 py-3 text-white/50 whitespace-nowrap w-[110px]">
                                Rule Cited:
                              </td>
                              <td className="px-4 py-3 text-white/90 whitespace-nowrap">
                                FINRA Rule 2210
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#343434]">
                              <td className="px-4 py-3 text-white/50 whitespace-nowrap">
                                Policy Match:
                              </td>
                              <td colSpan={3} className="px-4 py-3 text-white/85">
                                Promissory Performance Language
                              </td>
                            </tr>
                            <tr className="divide-x divide-[#343434]">
                              <td className="px-4 py-3 text-white/50 whitespace-nowrap">
                                Evidence ID:
                              </td>
                              <td className="px-4 py-3 text-white/85 whitespace-nowrap">
                                evd_9x2f81
                              </td>
                              <td className="px-4 py-3 text-white/50 whitespace-nowrap">
                                Safe Output:
                              </td>
                              <td className="px-4 py-3 text-white/85 whitespace-nowrap">
                                Generated
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2, Col 1: Bottom Left Card */}
                <div className="p-6 lg:border-r border-white/[0.07] flex items-center">
                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#222222]/50">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                      <div className="px-4 py-2.5 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/45">
                          Zerodrift Developer Platform
                        </span>
                      </div>
                      <div className="px-4 py-5 flex items-start gap-2.5">
                        <img
                          src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1dd460f187201ec6e53cea_Checkmark.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-3.5 h-3.5 object-contain shrink-0 mt-[6px]"
                        />
                        <p className="font-heading text-[20px] leading-[1.2] text-white/85 font-normal">
                          Safe response delivered.
                          <br />
                          Evidence logged.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Row 2, Col 2: Bottom Arrow Box (shares exact row height with Col 1!) */}
                <div className="hidden lg:flex items-center justify-center border-r border-white/[0.07]">
                  <span className="w-10 h-10 rounded-[5px] bg-[#222222] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[14px]">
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
                See every AI compliance decision in one place.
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
