import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CompanyContent from "@/components/CompanyContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "About | Ironwall AI",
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
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
              alt=""
              className="w-full h-full object-cover object-left-bottom opacity-95"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.32) 0%, rgba(16,16,16,0.18) 55%, rgba(16,16,16,0.52) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-[33.5%_16px_1fr_16px_260px] lg:grid-rows-[270px_16px_1fr_16px_minmax(190px,auto)]">
            {/* Row 1: Top spacer under navbar */}
            <div className="hidden lg:block h-[270px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-b border-white/[0.08]" />

            {/* Row 2: 16px horizontal hairline track */}
            <div className="hidden lg:block lg:col-span-5 h-[16px] border-b border-white/[0.08]" />

            {/* Row 3 Left (spanning Title + Description rows): Company Info Card (NO video) */}
            <div className="lg:row-span-3 p-4 lg:p-5 flex items-stretch pt-28 lg:pt-5">
              <div className="w-full rounded-[10px] border border-white/[0.12] bg-[#161616]/85 backdrop-blur-md p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
                    // Ironwall AI
                  </div>
                  <div className="font-heading text-[26px] leading-[1.15] text-white font-normal mb-5">
                    Security before execution.
                  </div>
                  <div className="space-y-3 border-t border-white/[0.08] pt-5 font-label text-[12px]">
                    <div className="flex items-start gap-2.5 text-white/80">
                      <span className="text-[#f3b23a]">→</span>
                      <span>Security before execution.</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-white/80">
                      <span className="text-[#f3b23a]">→</span>
                      <span>Defense at production scale.</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-4 grid grid-cols-2 gap-4 font-label">
                  <div>
                    <span className="text-white/40 block text-[9.5px] uppercase tracking-[0.07em] mb-1">
                      Headquarters
                    </span>
                    <span className="text-[12px] text-white/90">
                      4 World Trade Center, NY
                    </span>
                  </div>
                  <div>
                    <span className="text-white/40 block text-[9.5px] uppercase tracking-[0.07em] mb-1">
                      Founded
                    </span>
                    <span className="text-[12px] text-white/90">2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical 16px hairline gutter */}
            <div className="hidden lg:block lg:row-span-3 border-x border-white/[0.08]" />

            {/* Row 3 Right: Eyebrow + H1 Title */}
            <div className="lg:col-span-3 px-6 md:px-10 py-10 lg:py-14 flex flex-col justify-center border-b border-white/[0.08]">
              <div className="font-label text-[11px] font-medium uppercase tracking-[0.08em] text-[#ff7114] mb-3">
                About
              </div>
              <h1 className="font-heading text-[46px] sm:text-[60px] md:text-[72px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[820px]">
                We are building the
                <br />
                Firewall for Modern AI.
              </h1>
            </div>

            {/* Row 4 Right: 16px horizontal track */}
            <div className="hidden lg:block lg:col-span-3 h-[16px] border-b border-white/[0.08]" />

            {/* Row 5 Middle: Description */}
            <div className="px-6 md:px-10 py-8 lg:py-10 flex items-center">
              <p className="text-[16px] leading-[1.6] text-white/70 max-w-[540px]">
                AI models and agents now touch sensitive data, internal tools,
                and live customers. Ironwall AI inspects every prompt, document,
                and tool call before an attack or leak can happen.
              </p>
            </div>

            {/* Vertical 16px gutter */}
            <div className="hidden lg:block border-x border-white/[0.08]" />

            {/* Row 5 Right: CTA Buttons */}
            <div className="px-6 pb-10 lg:px-6 lg:py-10 flex flex-col items-start lg:items-center justify-center gap-3">
              <Link
                href="/get-access"
                className="group w-full max-w-[200px] inline-flex items-center justify-center gap-3 h-[50px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14.5px] font-medium whitespace-nowrap transition-colors"
              >
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-[#ff7114] text-[11px] transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
              <a
                href="#open-roles"
                className="w-full max-w-[200px] inline-flex items-center justify-center h-[44px] px-6 rounded-[4px] border border-white/15 bg-black/35 hover:bg-white/10 text-white/85 text-[13.5px] font-medium whitespace-nowrap transition-colors"
              >
                See Open Roles
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* ===== COMPANY HIGHLIGHTS & HQ STRIP (Exact company.html reference) ===== */}
      <div className="relative z-20 w-full bg-[#222222] pt-8 md:pt-12 pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
        <div className="rounded-[14px] bg-[#1a1a1a] border border-white/[0.06] p-5 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-5 items-stretch">
            {/* Left framed box with 4 corner dots */}
            <div className="relative border border-white/[0.08] bg-[#191919] flex flex-col">
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30 z-10" />

              <div className="px-7 py-8 flex items-start gap-3.5 flex-1">
                <span className="text-[#f3b23a] font-label text-[16px] pt-[12px] shrink-0">
                  →
                </span>
                <div className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal">
                  Security
                  <br />
                  before execution.
                </div>
              </div>

              <div className="h-[8px] border-y border-white/[0.08] bg-[#161616]/60" />

              <div className="px-7 py-8 flex items-start gap-3.5">
                <span className="text-[#f3b23a] font-label text-[16px] pt-[10px] shrink-0">
                  →
                </span>
                <div className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal">
                  Defense at production scale.
                </div>
              </div>
            </div>

            {/* Right double-bordered ZeroDrift HQ card */}
            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex">
              <div className="w-full rounded-[8px] border border-[#343434] bg-[#191919] overflow-hidden flex flex-col">
                <div className="px-5 py-4 border-b border-[#2e2e2e] flex items-center gap-2.5 bg-[#1e1e1e]">
                  <img
                    src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                    alt=""
                    className="w-[16px] h-[16px] object-contain shrink-0"
                  />
                  <span className="font-label text-[13.5px] font-medium text-white/85">
                    Ironwall AI
                  </span>
                </div>

                <table className="w-full text-left border-collapse font-label text-[13px]">
                  <tbody className="divide-y divide-[#2e2e2e]">
                    <tr className="divide-x divide-[#2e2e2e]">
                      <td className="px-5 py-4 text-white/45 w-[36%] whitespace-nowrap">
                        Headquarters:
                      </td>
                      <td className="px-5 py-4 text-white/90">
                        4 World Trade Center, New York
                      </td>
                    </tr>
                    <tr className="divide-x divide-[#2e2e2e]">
                      <td className="px-5 py-4 text-white/45 whitespace-nowrap">
                        Founded:
                      </td>
                      <td className="px-5 py-4 text-white/90">2026</td>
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
                Ship AI faster with security built in.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-16 md:py-10">
              <Link
                href="/get-access"
                className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium whitespace-nowrap transition-colors"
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
