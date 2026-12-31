import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import SentinelContent from "@/components/SentinelContent";
import { FooterSection } from "@/components/IronwallFooter";
import { IronwallLogo } from "@/components/Icons";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Sentinel AI | Security",
  description:
    "Sentinel 3.0 is a specialized small language model trained on live AI attacks. It detects prompt injections, jailbreaks, and secret leaks in milliseconds for $0.002 per scan.",
};

const AT_A_GLANCE = [
  { label: "Model:", value: "Sentinel 3.0, in mini, flagship and max sizes" },
  {
    label: "Design:",
    value:
      "A small language model trained on the regulations, post-trained from Gemma E4B, with a deterministic rules engine beside it",
  },
  {
    label: "Runtime:",
    value: "A verdict, the rule it applied, the exact passage and a verified rewrite",
  },
  {
    label: "Works on:",
    value: "Agents, email, chat, voice, marketing, documents, APIs",
  },
  { label: "Modality:", value: "Text" },
  { label: "Runs:", value: "Our cloud or your VPC, one L40S GPU" },
  {
    label: "Speed:",
    value:
      "1.5 s per message on the API, under 100 ms self-hosted, fast enough to check every message instead of a sample",
  },
  {
    label: "Accuracy:",
    value:
      "Blocks 96.4% of attacks across 40+ prompt injection, jailbreak, and secret leak families. Best frontier model: 91.8%",
  },
  {
    label: "Price:",
    value:
      "$0.01 per message, flat. Rewrite and verification included, output tokens never billed",
  },
];

export default function AnchorPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Rounded [16px] glow hero + double-line grid + straddling "At a glance" spec sheet) ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          {/* Vivid warm amber-orange hero background fading diagonally to deep dark */}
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

          {/* Architectural Double-Line Grid Overlay */}
          <div className="relative z-10 w-full">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[460px] lg:min-h-[430px] 2xl:min-h-[520px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-5 sm:px-6 md:px-10 2xl:px-14 pb-16 lg:pb-12 2xl:pb-16 pt-52 lg:pt-44 2xl:pt-56">
                <span className="font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] text-[#ff7114] block mb-2 2xl:mb-3">
                  Sentinel 3.0
                </span>
                <h1 className="font-heading text-[40px] sm:text-[62px] md:text-[72px] 2xl:text-[102px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[680px] 2xl:max-w-[920px]">
                  The AI security firewall model.
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />

            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[160px] 2xl:h-[235px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>

            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
            <div className="hidden lg:block w-full h-[190px] 2xl:h-[250px]" />
          </div>
        </section>

        {/* Straddling "At a glance" Specification Card + 2x2 Verdict Icon Grid Tile inside ONE unified container */}
        <div className="relative z-20 w-full pt-4 lg:pt-0 lg:-mt-[160px] 2xl:-mt-[205px] pl-1 sm:pl-4 lg:pl-[19%] 2xl:pl-[17%] pr-1 sm:pr-4 lg:pr-8 2xl:pr-12">
          <div className="rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-2.5 sm:p-6 2xl:p-8 pb-4 2xl:pb-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] 2xl:grid-cols-[1fr_340px] gap-4 2xl:gap-5 items-stretch">
              {/* Left: Double-bordered "At a glance" macOS window */}
              <div className="p-[4px] sm:p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                  {/* Dots header */}
                  <div className="h-[34px] 2xl:h-[40px] px-4 2xl:px-5 border-b border-[#343434] bg-[#222222] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                  </div>

                  {/* Logo | At a glance header row */}
                  <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr] 2xl:grid-cols-[180px_1fr] border-b border-[#343434] bg-[#212121]">
                    <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 sm:border-r border-[#343434] flex items-center">
                      <IronwallLogo className="!h-[14px] 2xl:!h-[17px] w-auto opacity-85" />
                    </div>
                    <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 flex items-center">
                      <h2 className="font-heading text-[21px] 2xl:text-[25px] leading-none text-white/75 font-normal">
                        At a glance
                      </h2>
                    </div>
                  </div>

                  {/* Mobile 2-Column Wrapping Spec List (< md) */}
                  <div className="md:hidden divide-y divide-[#2e2e2e] font-label text-[12px]">
                    {[
                      { k: "Model:", v: "Sentinel 3.0, in mini, flagship and max sizes" },
                      {
                        k: "Design:",
                        v: "A compact security SLM trained on millions of live attacks, paired with deterministic regex and DLP detectors",
                      },
                      {
                        k: "Output:",
                        v: "Action, OWASP LLM category, triggering span, and redacted payload",
                      },
                      {
                        k: "Works on:",
                        v: "Agents, copilots, RAG pipelines, chat apps, tool calls, APIs",
                      },
                      { k: "Modality:", v: "Text & JSON" },
                      { k: "Runs:", v: "Our cloud or your VPC, one L40S GPU" },
                      {
                        k: "Speed:",
                        v: "14 ms p95 inline in your VPC, 85 ms on our global API - fast enough to inspect every prompt before execution",
                      },
                      {
                        k: "Accuracy:",
                        v: "Blocks 96.4% of attacks on the Ironwall Red-Team Suite across 40+ jailbreak and injection families. Best frontier model: 91.8%",
                      },
                      {
                        k: "Price:",
                        v: "$0.002 per scan, flat. Secret redaction and trace logging included, zero output-token charges",
                      },
                    ].map((row) => (
                      <div key={row.k} className="grid grid-cols-[96px_1fr]">
                        <div className="px-3.5 py-3 bg-[#212121] text-white/50 border-r border-[#2e2e2e]">
                          {row.k}
                        </div>
                        <div className="px-3.5 py-3 text-white/85 leading-[1.45] break-words">
                          {row.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Desktop Ruled Spec Table (>= md) */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-left border-collapse font-label text-[12.5px] 2xl:text-[14.5px]">
                      <tbody className="divide-y divide-[#2e2e2e]">
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap w-[150px] 2xl:w-[180px]">
                            Model:
                          </td>
                          <td colSpan={3} className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            Sentinel 3.0, in mini, flagship and max sizes
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap">
                            Design:
                          </td>
                          <td colSpan={3} className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            A compact security SLM trained on millions of live attacks, paired with deterministic regex and DLP detectors
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap">
                            Output:
                          </td>
                          <td colSpan={3} className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            Action, OWASP LLM category, triggering span, and redacted payload
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap">
                            Works on:
                          </td>
                          <td colSpan={3} className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            Agents, copilots, RAG pipelines, chat apps, tool calls, APIs
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap">
                            Modality:
                          </td>
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 whitespace-nowrap">
                            Text &amp; JSON
                          </td>
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap w-[100px] 2xl:w-[120px]">
                            Runs:
                          </td>
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            Our cloud or your VPC, one L40S GPU
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap">
                            Speed:
                          </td>
                          <td colSpan={3} className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            14 ms p95 inline in your VPC, 85 ms on our global API - fast enough to inspect every prompt before execution
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap">
                            Accuracy:
                          </td>
                          <td colSpan={3} className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            Blocks 96.4% of attacks on the Ironwall Red-Team Suite across 40+ jailbreak and injection families. Best frontier model: 91.8%
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 2xl:px-6 py-3.5 2xl:py-4 bg-[#212121] text-white/50 whitespace-nowrap">
                            Price:
                          </td>
                          <td colSpan={3} className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/85 leading-[1.5]">
                            $0.002 per scan, flat. Secret redaction and trace logging included, zero output-token charges
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right: Grid Tile with 2x2 Verdict Icons (exact same height inside unified card) */}
              <div
                className="hidden lg:flex items-center justify-center rounded-[12px] border border-white/[0.07] bg-[#1c1c1c] p-8 2xl:p-10"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                  backgroundSize: "19px 19px",
                }}
              >
                <div className="grid grid-cols-2 gap-4 2xl:gap-5">
                  {[
                    {
                      alt: "Pass",
                      src: "/images/assets/clean.svg",
                    },
                    {
                      alt: "Rewrite",
                      src: "/images/assets/command-03.svg",
                    },
                    {
                      alt: "Block",
                      src: "/images/assets/command-01.svg",
                    },
                    {
                      alt: "Escalate",
                      src: "/images/assets/escalated.svg",
                    },
                  ].map((v) => (
                    <span
                      key={v.alt}
                      className="w-[64px] h-[64px] 2xl:w-[78px] 2xl:h-[78px] rounded-[6px] bg-[#1f1f1f] border border-white/[0.08] flex items-center justify-center"
                    >
                      <img loading="lazy" decoding="async"
                        src={v.src}
                        alt={v.alt}
                        className="w-5 h-5 2xl:w-6 2xl:h-6 object-contain"
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== UNIFIED STICKY TOC + CONTENT (//01 - //06) ===== */}
      <SentinelContent />

      {/* ===== FINAL CTA (Live Orange Gradient Video + Double-Line Architectural Grid) ===== */}
      <FinalCtaSection title="Put Sentinel behind every AI agent in production." />

      <FooterSection />
    </main>
  );
}
