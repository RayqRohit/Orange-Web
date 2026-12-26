import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import InsuranceContent from "@/components/InsuranceContent";
import { FooterSection } from "@/components/DevXTrustFooter";
import { ZeroDriftMark } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Insurance AI Compliance | ZeroDrift",
  description:
    "The Enforcement Runtime for insurance communication. Enforce NAIC Model Acts, state insurance regulations, unfair claims practices, TCPA, and GLBA before delivery.",
};

export default function InsurancePage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact /platform/policy rounded 16px glow hero + straddling // COMMAND window) ===== */}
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
                  <span className="text-[#ff7114]">Insurance</span>
                </div>
                <h1 className="font-heading text-[52px] sm:text-[64px] md:text-[74px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[960px]">
                  The Enforcement Runtime
                  <br />
                  for insurance communication.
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

        {/* Straddling // COMMAND Insurance Communication Enforcement Window */}
        <div className="relative z-20 w-full pt-8 lg:pt-0 lg:-mt-[166px] pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 pb-4">
            <div className="rounded-[12px] border border-white/[0.08] bg-[#1a1a1a] overflow-hidden">
              <div className="relative grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.07]">
                <div className="hidden lg:flex absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] rounded-[4px] border border-white/[0.12] bg-[#1d1d1d] items-center justify-center text-[#f3b23a] font-label text-[14px]">
                  →
                </div>
                <div className="hidden lg:flex absolute left-2/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] rounded-[4px] border border-white/[0.12] bg-[#1d1d1d] items-center justify-center text-[#f3b23a] font-label text-[14px]">
                  →
                </div>

                {/* Col 1: // COMMAND Metadata + Policyholder Prompt + AI-Generated Response */}
                <div className="p-6 md:p-7 flex flex-col gap-5">
                  <div className="font-label text-[12px] leading-[1.6]">
                    <div className="text-[#f3b23a] uppercase tracking-[0.06em] mb-0.5">
                      // Command
                    </div>
                    <div className="text-white/90 font-medium mb-2">
                      Insurance Communication Enforcement
                    </div>
                    <div>
                      <span className="text-white/45">Source: </span>
                      <span className="text-white/85">Claims AI Assistant</span>
                    </div>
                    <div>
                      <span className="text-white/45">Surface: </span>
                      <span className="text-white/85">Policyholder Chat</span>
                    </div>
                    <div>
                      <span className="text-white/45">User: </span>
                      <span className="text-white/85">Policyholder</span>
                    </div>
                    <div>
                      <span className="text-white/45">Status: </span>
                      <span className="text-white/85">Enforced before delivery</span>
                      <span className="ac-caret" />
                    </div>
                  </div>

                  {/* Policyholder Prompt */}
                  <div className="rounded-[6px] border border-white/[0.08] bg-[#181818] px-4 py-3 font-label text-[11.5px]">
                    <span className="text-[9.5px] uppercase tracking-[0.07em] text-white/40 block mb-1">
                      Policyholder Prompt
                    </span>
                    <span className="text-white/80">
                      &ldquo;Is my water damage claim covered?&rdquo;
                    </span>
                  </div>

                  {/* AI-Generated Response */}
                  <div className="rounded-[6px] border border-white/[0.08] bg-[#181818] overflow-hidden mt-auto">
                    <div className="h-[34px] px-3.5 border-b border-white/[0.07] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    </div>
                    <div className="px-4 py-2.5 border-b border-white/[0.07] flex items-center gap-2 font-label text-[10.5px] uppercase tracking-[0.06em] text-white/75">
                      <img
                        src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1ad99c55af9680ca2ed397_ai%20scan.svg"
                        alt=""
                        className="w-[14px] h-[14px] object-contain opacity-80"
                      />
                      <span>AI-Generated Response</span>
                    </div>
                    <div className="p-4 font-label text-[11.5px] leading-[1.65] text-white/65">
                      <span className="text-white/45 block mb-1">Composed &#123;</span>
                      &ldquo;Yes, water damage from a burst pipe is fully covered
                      under your homeowner&apos;s policy. Based on the photos you
                      sent, your claim should be approved and you should expect
                      payment within 3 to 5 business days.&rdquo;
                      <span className="text-white/45 block mt-1">&#125;</span>
                    </div>
                  </div>
                </div>

                {/* Col 2: Double-bordered ANCHOR SCAN table + bottom grid strip */}
                <div className="flex flex-col">
                  <div className="p-6 md:p-7 flex-1 flex items-center">
                    <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] border border-[#343434] bg-[#181818] overflow-hidden">
                        <div className="px-4 py-3 border-b border-[#2e2e2e] font-label text-[11px] uppercase tracking-[0.08em] text-white/65">
                          Anchor Scan
                        </div>
                        <table className="w-full text-left border-collapse font-label text-[11.5px]">
                          <tbody className="divide-y divide-[#2e2e2e]">
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3 text-white/45 w-[126px] whitespace-nowrap">Verdict:</td>
                              <td className="px-4 py-3 text-white/85">REWRITE</td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3 text-white/45 whitespace-nowrap">Rule Cited:</td>
                              <td className="px-4 py-3 text-white/85">Claims Communication Policy</td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3 text-white/45 whitespace-nowrap">Policy Match:</td>
                              <td className="px-4 py-3 text-white/85">Coverage Determination Language</td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3 text-white/45 whitespace-nowrap">Risk:</td>
                              <td className="px-4 py-3 text-white/85">High</td>
                            </tr>
                            <tr className="divide-x divide-[#2e2e2e]">
                              <td className="px-4 py-3 text-white/45 whitespace-nowrap">Final Action</td>
                              <td className="px-4 py-3 text-white/85">Compliant response delivered</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="hidden lg:block h-[76px] border-t border-white/[0.08]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                      backgroundSize: "14px 14px",
                    }}
                  />
                </div>

                {/* Col 3: Double-bordered COMPLIANT REWRITE window + bottom grid strip */}
                <div className="flex flex-col">
                  <div className="p-6 md:p-7 flex-1 flex items-center">
                    <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] border border-[#343434] bg-[#181818] overflow-hidden">
                        <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] flex items-center gap-1.5">
                          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        </div>
                        <div className="px-4 py-2.5 border-b border-[#2e2e2e] flex items-center gap-2 font-label text-[10.5px] uppercase tracking-[0.06em] text-white/85">
                          <ZeroDriftMark className="w-[13px] h-[13px] text-white" />
                          <span>Compliant Rewrite</span>
                        </div>
                        <div className="p-5 font-label text-[11.5px] leading-[1.68] text-white/65">
                          <span className="text-white/45 block">Sent &#123;</span>
                          <span className="text-[#2fc91e] block mb-1">// Rewritten</span>
                          Coverage depends on the terms, conditions, and
                          exclusions of your policy and the details of your
                          claim. A claims specialist will review the information
                          you submitted and follow up with next steps.
                          <span className="text-white/45 block mt-1">&#125;</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div
                    aria-hidden="true"
                    className="hidden lg:block h-[76px] border-t border-white/[0.08]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                      backgroundSize: "14px 14px",
                    }}
                  />
                </div>
              </div>
            </div>
            {/* Bottom fade bridge seamlessly into #222222 */}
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

      {/* ===== STICKY LEFT TOC + MAIN CONTENT ===== */}
      <InsuranceContent />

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
