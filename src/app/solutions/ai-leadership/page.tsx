import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import AiLeadershipContent from "@/components/AiLeadershipContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "AI Leadership Governance Platform | ZeroDrift",
  description:
    "Govern what every AI in the firm communicates. One platform to see what AI is saying, govern how it speaks, and prove compliance at scale.",
};

const AI_SYSTEMS = [
  { name: "Wealth Chatbot (3rd party)", env: "Production", status: "Healthy" },
  { name: "Advisor Copilot (internal)", env: "Production", status: "Healthy" },
  { name: "Marketing Content AI (3rd party)", env: "Production", status: "Healthy" },
  { name: "Research Summarization Agent (internal)", env: "Production", status: "Drift detected" },
  { name: "Claims Assistant (3rd party)", env: "Production", status: "Healthy" },
  { name: "Document Drafting Copilot (internal)", env: "Production", status: "Healthy" },
];

export default function AiLeadershipPage() {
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
                  <span className="text-[#ff7114]">AI Leadership</span>
                </div>
                <h1 className="font-heading text-[52px] sm:text-[64px] md:text-[74px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[960px]">
                  Govern what every AI
                  <br />
                  in the firm communicates.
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

        {/* Straddling // COMMAND AI Communication Overview Window */}
        <div className="relative z-20 w-full pt-8 lg:pt-0 lg:-mt-[166px] pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 pb-4">
            <div className="rounded-[12px] border border-white/[0.08] bg-[#1a1a1a] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.07]">
                {/* Left Column: // COMMAND + Overview KV Window + bottom grid strip */}
                <div className="flex flex-col">
                  <div className="p-6 md:p-7 flex-1 flex flex-col gap-5">
                    <div className="font-label">
                      <div className="text-[11px] uppercase tracking-[0.06em] text-[#f3b23a] mb-0.5">
                        // Command
                      </div>
                      <div className="text-[14px] font-medium text-white/90">
                        AI Communication Overview
                      </div>
                    </div>

                    <div className="rounded-[6px] border border-white/[0.08] bg-[#181818] overflow-hidden">
                      <div className="h-[34px] px-3.5 border-b border-white/[0.07] flex items-center gap-1.5">
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      </div>
                      <table className="w-full text-left border-collapse font-label text-[12px]">
                        <tbody className="divide-y divide-white/[0.07]">
                          <tr className="divide-x divide-white/[0.07]">
                            <td className="px-4 py-3.5 text-white/45 w-[44%]">
                              Active Communicating AI:
                            </td>
                            <td className="px-4 py-3.5 text-white/90">47</td>
                          </tr>
                          <tr className="divide-x divide-white/[0.07]">
                            <td className="px-4 py-3.5 text-white/45">
                              Surfaces Covered:
                            </td>
                            <td className="px-4 py-3.5 text-white/90 leading-[1.5]">
                              Email · Chat · Marketing · Documents · Agents
                            </td>
                          </tr>
                          <tr className="divide-x divide-white/[0.07]">
                            <td className="px-4 py-3.5 text-white/45">
                              Messages Enforced Today:
                            </td>
                            <td className="px-4 py-3.5 text-white/90">14,238</td>
                          </tr>
                          <tr className="divide-x divide-white/[0.07]">
                            <td className="px-4 py-3.5 text-white/45">02:34 PM</td>
                            <td className="px-4 py-3.5 text-white/90">
                              Marketing AI
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Subtle bottom grid strip matching reference */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block h-[96px] border-t border-white/[0.08]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                      backgroundSize: "14px 14px",
                    }}
                  />
                </div>

                {/* Right Column: Double-bordered AI Systems Sending Messages Window */}
                <div className="p-6 md:p-7 flex items-center">
                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="rounded-[6px] border border-[#343434] bg-[#181818] overflow-hidden">
                      <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] flex items-center gap-1.5">
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      </div>
                      <div className="px-4 py-2.5 border-b border-[#2e2e2e] font-label text-[10.5px] uppercase tracking-[0.07em] text-white/50">
                        AI Systems Sending Messages
                      </div>
                      <table className="w-full text-left border-collapse font-label text-[12px]">
                        <tbody className="divide-y divide-[#2e2e2e]">
                          {AI_SYSTEMS.map((sys) => {
                            const isDrift = sys.status === "Drift detected";
                            return (
                              <tr
                                key={sys.name}
                                className="divide-x divide-[#2e2e2e]"
                              >
                                <td className="px-4 py-3.5 text-white/85 leading-[1.45] w-[42%]">
                                  {sys.name}
                                </td>
                                <td className="px-4 py-3.5 text-white/45 w-[26%]">
                                  {sys.env}
                                </td>
                                <td className="px-4 py-3.5 w-[32%]">
                                  <span className="inline-flex items-center gap-2.5 text-white/55 whitespace-nowrap">
                                    <img
                                      src={
                                        isDrift
                                          ? "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg"
                                          : "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg"
                                      }
                                      alt=""
                                      className="w-[18px] h-[18px] object-contain shrink-0"
                                    />
                                    <span>{sys.status}</span>
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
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

      <AiLeadershipContent />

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
