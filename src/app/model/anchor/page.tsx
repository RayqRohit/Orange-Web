import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import AnchorContent from "@/components/AnchorContent";
import { FooterSection } from "@/components/DevXTrustFooter";
import { ZeroDriftLogo } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Anchor 3.0: The Enforcement Model | ZeroDrift",
  description:
    "Anchor 3.0 is a small language model trained on the rules. It finds compliance violations in AI-written messages, rewrites them and verifies the fix, for $0.01 per message, and caught more violations than seven frontier models.",
};

const AT_A_GLANCE = [
  { label: "Model:", value: "Anchor 3.0, in mini, flagship and max sizes" },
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
      "Catches 95.5% of violations on a human-labeled FINRA set, scored against human compliance reviewers. The best frontier model: 92.9%",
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

          {/* Architectural Double-Line Grid Overlay */}
          <div className="relative z-10 w-full">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[380px] md:min-h-[430px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-6 md:px-10 pb-10 md:pb-12 pt-36 md:pt-44">
                <span className="font-label text-[11px] font-medium uppercase tracking-[0.06em] text-[#ff7114] block mb-2">
                  Anchor 3.0
                </span>
                <h1 className="font-heading text-[50px] sm:text-[62px] md:text-[72px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[680px]">
                  The compliance enforcement model.
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />

            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[160px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>

            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
            <div className="hidden lg:block w-full h-[190px]" />
          </div>
        </section>

        {/* Straddling "At a glance" Specification Card + 2x2 Verdict Icon Grid Tile inside ONE unified container */}
        <div className="relative z-20 w-full pt-8 lg:pt-0 lg:-mt-[160px] pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
          <div className="rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-4 sm:p-6 pb-4">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4 items-stretch">
              {/* Left: Double-bordered "At a glance" macOS window */}
              <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1f1f1f] overflow-hidden">
                  {/* Dots header */}
                  <div className="h-[34px] px-4 border-b border-[#343434] bg-[#222222] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                  </div>

                  {/* Logo | At a glance header row */}
                  <div className="grid grid-cols-1 sm:grid-cols-[150px_1fr] border-b border-[#343434] bg-[#212121]">
                    <div className="px-5 py-3.5 sm:border-r border-[#343434] flex items-center">
                      <ZeroDriftLogo className="!h-[14px] w-auto opacity-85" />
                    </div>
                    <div className="px-5 py-3.5 flex items-center">
                      <h2 className="font-heading text-[21px] leading-none text-white/75 font-normal">
                        At a glance
                      </h2>
                    </div>
                  </div>

                  {/* Ruled Spec Table (with Modality + Runs side-by-side) */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse font-label text-[12.5px]">
                      <tbody className="divide-y divide-[#2e2e2e]">
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap w-[150px]">
                            Model:
                          </td>
                          <td colSpan={3} className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            Anchor 3.0, in mini, flagship and max sizes
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap">
                            Design:
                          </td>
                          <td colSpan={3} className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            A small language model trained on the regulations, post-trained from Gemma E4B, with a deterministic rules engine beside it
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap">
                            Runtime:
                          </td>
                          <td colSpan={3} className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            A verdict, the rule it applied, the exact passage and a verified rewrite
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap">
                            Works on:
                          </td>
                          <td colSpan={3} className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            Agents, email, chat, voice, marketing, documents, APIs
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap">
                            Modality:
                          </td>
                          <td className="px-5 py-3.5 text-white/85 whitespace-nowrap">
                            Text
                          </td>
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap w-[100px]">
                            Runs:
                          </td>
                          <td className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            Our cloud or your VPC, one L40S GPU
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap">
                            Speed:
                          </td>
                          <td colSpan={3} className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            1.5 s per message on the API, under 100 ms self-hosted, fast enough to check every message instead of a sample
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap">
                            Accuracy:
                          </td>
                          <td colSpan={3} className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            Catches 95.5% of violations on a human-labeled FINRA set, scored against human compliance reviewers. The best frontier model: 92.9%
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-5 py-3.5 bg-[#212121] text-white/50 whitespace-nowrap">
                            Price:
                          </td>
                          <td colSpan={3} className="px-5 py-3.5 text-white/85 leading-[1.5]">
                            $0.01 per message, flat. Rewrite and verification included, output tokens never billed
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Right: Grid Tile with 2x2 Verdict Icons (exact same height inside unified card) */}
              <div
                className="hidden lg:flex items-center justify-center rounded-[12px] border border-white/[0.07] bg-[#1c1c1c] p-8"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                  backgroundSize: "19px 19px",
                }}
              >
                <div className="grid grid-cols-2 gap-4">
                  {[
                    {
                      alt: "Pass",
                      src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg",
                    },
                    {
                      alt: "Rewrite",
                      src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
                    },
                    {
                      alt: "Block",
                      src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
                    },
                    {
                      alt: "Escalate",
                      src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
                    },
                  ].map((v) => (
                    <span
                      key={v.alt}
                      className="w-[64px] h-[64px] rounded-[6px] bg-[#1f1f1f] border border-white/[0.08] flex items-center justify-center"
                    >
                      <img
                        src={v.src}
                        alt={v.alt}
                        className="w-5 h-5 object-contain"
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
      <AnchorContent />

      {/* ===== FINAL CTA (Live Orange Gradient Video + Double-Line Architectural Grid) ===== */}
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
                Put Anchor behind every AI message your firm sends.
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
