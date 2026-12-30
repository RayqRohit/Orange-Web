import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import AiLeadershipContent from "@/components/AiLeadershipContent";
import { FooterSection } from "@/components/IronwallFooter";

export const metadata: Metadata = {
  title: "Leadership | Teams",
  description:
    "Unified visibility across every LLM, copilot, and autonomous agent running in your organization.",
};

const AI_SYSTEMS = [
  { name: "Support Agent (OpenAI)", env: "Production", status: "Protected" },
  { name: "Internal Coding Copilot", env: "Production", status: "Protected" },
  { name: "RAG Knowledge Search", env: "Production", status: "Protected" },
  { name: "Research Scraper Agent", env: "Staging", status: "Attack blocked" },
  { name: "Billing Assistant Bot", env: "Production", status: "Protected" },
  { name: "Analytics SQL Copilot", env: "Production", status: "Protected" },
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
              src="/images/hero-bg.webp"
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
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[460px] lg:min-h-[430px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-5 sm:px-6 md:px-10 pb-16 lg:pb-12 pt-52 lg:pt-44">
                <div className="flex items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-2">
                  <Link
                    href="/teams"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    Teams
                  </Link>
                  <span className="text-white/35">/</span>
                  <span className="text-[#ff7114]">Leadership</span>
                </div>
                <h1 className="font-heading text-[40px] sm:text-[64px] md:text-[74px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[960px]">
                  Clear visibility across
                  <br />
                  every AI system you run.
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
        <div className="relative z-20 w-full pt-4 lg:pt-0 lg:-mt-[166px] pl-1 sm:pl-4 lg:pl-[19%] pr-1 sm:pr-4 lg:pr-8">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-2.5 sm:p-8 pb-4">
            <div className="rounded-[12px] border border-white/[0.08] bg-[#1a1a1a] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[0.78fr_1.22fr] divide-y lg:divide-y-0 lg:divide-x divide-white/[0.07]">
                {/* Left Column: // COMMAND + Overview KV Window + bottom grid strip */}
                <div className="flex flex-col">
                  <div className="p-6 md:p-7 flex-1 flex flex-col gap-5">
                    <div className="font-label">
                      <div className="text-[11px] uppercase tracking-[0.06em] text-[#f3b23a] mb-0.5">
                        // Dashboard
                      </div>
                      <div className="text-[14px] font-medium text-white/90">
                        Org-Wide Security Posture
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
                              Protected AI Systems:
                            </td>
                            <td className="px-4 py-3.5 text-white/90">47</td>
                          </tr>
                          <tr className="divide-x divide-white/[0.07]">
                            <td className="px-4 py-3.5 text-white/45">
                              Protected Surfaces:
                            </td>
                            <td className="px-4 py-3.5 text-white/90 leading-[1.5]">
                              Agents · Copilots · RAG · Chat · Tool APIs
                            </td>
                          </tr>
                          <tr className="divide-x divide-white/[0.07]">
                            <td className="px-4 py-3.5 text-white/45">
                              Prompts Scanned Today:
                            </td>
                            <td className="px-4 py-3.5 text-white/90">184,920</td>
                          </tr>
                          <tr className="divide-x divide-white/[0.07]">
                            <td className="px-4 py-3.5 text-white/45">02:34 PM</td>
                            <td className="px-4 py-3.5 text-white/90">
                              Attack Blocked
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
                        Active AI Models &amp; Agents
                      </div>
                      {/* Mobile Stacked System Cards (< md) */}
                      <div className="md:hidden divide-y divide-[#2e2e2e] font-label text-[12px]">
                        {AI_SYSTEMS.map((sys) => {
                          const isDrift = sys.status === "Attack blocked";
                          return (
                            <div key={sys.name} className="px-4 py-4">
                              <div className="text-center text-white/90 font-medium leading-[1.4] mb-3.5">
                                {sys.name}
                              </div>
                              <div className="grid grid-cols-2 divide-x divide-[#2e2e2e] items-center">
                                <div className="py-1 text-center text-white/50">
                                  {sys.env}
                                </div>
                                <div className="py-1 flex flex-col items-center justify-center gap-1.5 text-white/60">
                                  <img
                                    src={
                                      isDrift
                                        ? "/images/assets/escalated.svg"
                                        : "/images/assets/clean.svg"
                                    }
                                    alt=""
                                    className="w-[18px] h-[18px] object-contain shrink-0"
                                  />
                                  <span>{sys.status}</span>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Desktop 3-Column Table (>= md) */}
                      <table className="hidden md:table w-full text-left border-collapse font-label text-[12px]">
                        <tbody className="divide-y divide-[#2e2e2e]">
                          {AI_SYSTEMS.map((sys) => {
                            const isDrift = sys.status === "Attack blocked";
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
                                          ? "/images/assets/escalated.svg"
                                          : "/images/assets/clean.svg"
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
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[60px] lg:h-[140px] z-30"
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
        <div className="relative z-10 w-full min-h-[420px] md:min-h-[680px] rounded-[16px] overflow-hidden bg-[#ff7114]">
          <video
            preload="metadata"
            muted
            loop
            playsInline
            autoPlay
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="/videos/cta-wave.mp4" type="video/mp4" />
          </video>

          <div className="relative z-10 w-full min-h-[420px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center px-6 sm:px-10 md:px-12 pt-12 pb-8 md:py-10">
              <h2 className="font-heading text-[34px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                Move fast on AI with board-ready security.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-12 md:py-10">
              <Link
                href="/get-access"
                className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium transition-colors"
              >
                <span>Get Access</span>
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
