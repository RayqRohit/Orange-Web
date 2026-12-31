import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CompanyContent from "@/components/CompanyContent";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "We are building the AI Firewall & Red-Teaming Platform. Meet the team, investors, and open roles in New York.",
};

export default function CompanyPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO (Exact /product/firewall 5-track hairline grid — no video) ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full min-h-[calc(100vh-16px)] rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] flex flex-col">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="/images/hero-bg-opt.webp"
              alt=""
              className="w-full h-full object-cover object-left-bottom opacity-95"
             fetchPriority="high" decoding="async"/>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.32) 0%, rgba(16,16,16,0.18) 55%, rgba(16,16,16,0.52) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-[33.5%_16px_1fr_16px_260px] 2xl:grid-cols-[33.5%_16px_1fr_16px_310px] lg:grid-rows-[270px_16px_1fr_16px_minmax(190px,auto)] 2xl:grid-rows-[310px_16px_1fr_16px_minmax(220px,auto)]">
            {/* Row 1: Top spacer under navbar */}
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />

            {/* Row 2: 16px horizontal hairline track */}
            <div className="hidden lg:block lg:col-span-5 h-[16px] border-b border-white/[0.08]" />

            {/* Row 3 Left (spanning Title + Description rows): Company Info Card (NO video) */}
            <div className="order-3 lg:order-none lg:row-span-3 px-4 py-2 lg:p-5 2xl:p-7 flex items-stretch 2xl:items-center">
              <div className="w-full rounded-[10px] 2xl:rounded-[12px] border border-white/[0.12] bg-[#161616]/85 backdrop-blur-md p-6 2xl:p-9 flex flex-col justify-between gap-6 2xl:gap-10">
                <div>
                  <div className="font-label text-[10px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3 2xl:mb-4">
                    // Ironwall AI
                  </div>
                  <div className="font-heading text-[26px] 2xl:text-[38px] leading-[1.15] text-white font-normal mb-5 2xl:mb-6">
                    Security before execution.
                  </div>
                  <div className="space-y-3 2xl:space-y-4 border-t border-white/[0.08] pt-5 2xl:pt-6 font-label text-[12px] 2xl:text-[16.5px]">
                    <div className="flex items-start gap-2.5 2xl:gap-3 text-white/80">
                      <span className="text-[#f3b23a]">→</span>
                      <span>Security before execution.</span>
                    </div>
                    <div className="flex items-start gap-2.5 2xl:gap-3 text-white/80">
                      <span className="text-[#f3b23a]">→</span>
                      <span>Defense at production scale.</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-4 2xl:pt-6 grid grid-cols-2 gap-4 2xl:gap-6 font-label">
                  <div>
                    <span className="text-white/40 block text-[9.5px] 2xl:text-[12px] uppercase tracking-[0.07em] mb-1 2xl:mb-1.5">
                      Headquarters
                    </span>
                    <span className="text-[12px] 2xl:text-[15.5px] text-white/90">
                      548 Market Street, SF
                    </span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[9.5px] 2xl:text-[12px] uppercase tracking-[0.07em] mb-1 2xl:mb-1.5">
                      Founded
                    </span>
                    <span className="text-[12px] 2xl:text-[15.5px] text-white/90">2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical 16px hairline gutter */}
            <div className="hidden lg:block lg:row-span-3 border-x border-white/[0.08]" />

            {/* Row 3 Right: Eyebrow + H1 Title */}
            <div className="order-1 lg:order-none lg:col-span-3 px-5 sm:px-6 md:px-10 2xl:px-14 pt-28 pb-6 lg:py-14 2xl:py-16 flex flex-col justify-center border-b border-white/[0.08]">
              <div className="font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.08em] text-[#ff7114] mb-3">
                About
              </div>
              <h1 className="font-heading text-[38px] sm:text-[60px] md:text-[72px] 2xl:text-[96px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[820px] 2xl:max-w-[1040px]">
                We are building the
                <br />
                Firewall for Modern AI.
              </h1>
            </div>

            {/* Row 4 Right: 16px horizontal track */}
            <div className="hidden lg:block lg:col-span-3 h-[16px] border-b border-white/[0.08]" />

            {/* Row 5 Middle: Description */}
            <div className="order-2 lg:order-none px-5 sm:px-6 md:px-10 2xl:px-14 py-5 lg:py-10 2xl:py-12 flex items-center">
              <p className="text-[16px] 2xl:text-[19px] leading-[1.6] text-white/70 max-w-[540px] 2xl:max-w-[660px]">
                AI models and agents now touch sensitive data, internal tools,
                and live customers. Ironwall AI inspects every prompt, document,
                and tool call before an attack or leak can happen.
              </p>
            </div>

            {/* Vertical 16px gutter */}
            <div className="hidden lg:block border-x border-white/[0.08]" />

            {/* Row 5 Right: CTA Buttons */}
            <div className="order-4 lg:order-none px-5 sm:px-6 pt-3 pb-8 lg:px-6 lg:py-10 2xl:py-12 flex flex-col items-start lg:items-center justify-center gap-3 2xl:gap-4">
              <Link
                href="/get-access"
                className="group w-full lg:max-w-[200px] 2xl:max-w-[240px] inline-flex items-center justify-center gap-3 h-[50px] 2xl:h-[56px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14.5px] 2xl:text-[16.5px] font-medium whitespace-nowrap transition-colors"
              >
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-black text-[#ff7114] text-[11px] 2xl:text-[13px] transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
              <a
                href="#open-roles"
                className="w-full lg:max-w-[200px] 2xl:max-w-[240px] inline-flex items-center justify-center h-[44px] 2xl:h-[50px] px-6 rounded-[4px] border border-white/15 bg-black/35 hover:bg-white/10 text-white/85 text-[13.5px] 2xl:text-[15.5px] font-medium whitespace-nowrap transition-colors"
              >
                See Open Roles
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ===== COMPANY HIGHLIGHTS & HQ STRIP (Exact company.html reference) ===== */}
      <div className="relative z-20 w-full bg-[#222222] pt-8 md:pt-12 2xl:pt-14 pl-2 sm:pl-4 lg:pl-[19%] pr-1 sm:pr-4 lg:pr-8 2xl:pr-12">
        <div className="rounded-[14px] 2xl:rounded-[16px] bg-[#1a1a1a] border border-white/[0.06] p-5 sm:p-6 2xl:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-5 2xl:gap-6 items-stretch">
            {/* Left framed box with 4 corner dots */}
            <div className="relative border border-white/[0.08] bg-[#191919] flex flex-col">
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />

              <div className="px-7 2xl:px-9 py-8 2xl:py-10 flex items-start gap-3.5 flex-1">
                <span className="text-[#f3b23a] font-label text-[16px] 2xl:text-[18px] pt-[12px] shrink-0">
                  →
                </span>
                <div className="font-heading text-[34px] sm:text-[40px] md:text-[44px] 2xl:text-[54px] leading-[1.08] tracking-[-0.02em] text-white font-normal">
                  Security
                  <br />
                  before execution.
                </div>
              </div>

              <div className="h-[8px] border-y border-white/[0.08] bg-[#161616]/60" />

              <div className="px-7 2xl:px-9 py-8 2xl:py-10 flex items-start gap-3.5">
                <span className="text-[#f3b23a] font-label text-[16px] 2xl:text-[18px] pt-[10px] shrink-0">
                  →
                </span>
                <div className="font-heading text-[34px] sm:text-[40px] md:text-[44px] 2xl:text-[54px] leading-[1.08] tracking-[-0.02em] text-white font-normal">
                  Defense at production scale.
                </div>
              </div>
            </div>

            {/* Right double-bordered Ironwall HQ card */}
            <div className="p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex">
              <div className="w-full rounded-[8px] border border-[#343434] bg-[#191919] overflow-hidden flex flex-col">
                <div className="px-5 2xl:px-6 py-4 2xl:py-5 border-b border-[#2e2e2e] flex items-center gap-2.5 bg-[#1e1e1e]">
                  <img loading="lazy" decoding="async"
                    src="/images/ironwall-mark.png"
                    alt=""
                    className="w-[16px] h-[16px] 2xl:w-[20px] 2xl:h-[20px] object-contain shrink-0"
                  />
                  <span className="font-label text-[13.5px] 2xl:text-[15.5px] font-medium text-white/85">
                    Ironwall AI
                  </span>
                </div>

                <table className="w-full text-left border-collapse font-label text-[13px] 2xl:text-[15px]">
                  <tbody className="divide-y divide-[#2e2e2e]">
                    <tr className="divide-x divide-[#2e2e2e]">
                      <td className="px-5 2xl:px-6 py-4 2xl:py-5 text-white/45 w-[36%] whitespace-nowrap">
                        Headquarters:
                      </td>
                      <td className="px-5 2xl:px-6 py-4 2xl:py-5 text-white/90">
                        548 Market Street, San Francisco
                      </td>
                    </tr>
                    <tr className="divide-x divide-[#2e2e2e]">
                      <td className="px-5 2xl:px-6 py-4 2xl:py-5 text-white/45 whitespace-nowrap">
                        Founded:
                      </td>
                      <td className="px-5 2xl:px-6 py-4 2xl:py-5 text-white/90">2026</td>
                    </tr>
                  </tbody>
                </table>

                <div
                  aria-hidden="true"
                  className="flex-1 min-h-[112px] border-t border-[#2e2e2e] bg-[#161616]"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 65% 75% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 75%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <CompanyContent />

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection />

      <FooterSection />
    </main>
  );
}
