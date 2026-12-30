import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import GlossaryContent from "@/components/GlossaryContent";
import { FooterSection } from "@/components/IronwallFooter";

export const metadata: Metadata = {
  title: "Glossary",
  description:
    "Clear definitions behind runtime AI firewalls, prompt injection, red-teaming, and Ironwall AI platform terms.",
};

export default function GlossaryPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO (Exact /about/trust 5-track architectural hairline grid) ===== */}
      <div className="relative z-20 w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full min-h-[calc(100vh-16px)] rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] flex flex-col">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="/images/hero-bg.webp"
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

            {/* Row 3 Left (spanning Title + Description rows): Glossary Index Card */}
            <div className="order-3 lg:order-none lg:row-span-3 px-4 py-2 lg:p-5 flex items-stretch">
              <div className="w-full rounded-[10px] border border-white/[0.12] bg-[#161616]/85 backdrop-blur-md p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
                    // Reference Index
                  </div>
                  <div className="font-heading text-[26px] leading-[1.15] text-white font-normal mb-5">
                    Every term behind AI security.
                  </div>
                  <div className="space-y-3 border-t border-white/[0.08] pt-5 font-label text-[12px]">
                    <div className="flex items-start gap-2.5 text-white/80">
                      <span className="text-[#f3b23a]">→</span>
                      <span>7 Ironwall AI platform terms</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-white/80">
                      <span className="text-[#f3b23a]">→</span>
                      <span>8 threat &amp; framework terms</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-white/80">
                      <span className="text-[#f3b23a]">→</span>
                      <span>7 runtime defense terms</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-4">
                  <span className="text-white/40 block font-label text-[9.5px] uppercase tracking-[0.07em] mb-3">
                    Categories
                  </span>
                  <div className="flex flex-wrap items-center gap-2 font-label text-[10.5px] text-white/80">
                    {["Ironwall AI", "Threats", "AI Firewall"].map((badge) => (
                      <span
                        key={badge}
                        className="px-2.5 py-1 rounded-[4px] border border-white/[0.1] bg-white/[0.04]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Vertical 16px hairline gutter */}
            <div className="hidden lg:block lg:row-span-3 border-x border-white/[0.08]" />

            {/* Row 3 Right: Breadcrumb + H1 Title */}
            <div className="order-1 lg:order-none lg:col-span-3 px-5 sm:px-6 md:px-10 pt-28 pb-6 lg:py-14 flex flex-col justify-center border-b border-white/[0.08]">
              <div className="flex items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-3">
                <Link
                  href="/blog"
                  className="text-white/55 hover:text-white transition-colors"
                >
                  Blog
                </Link>
                <span className="text-white/35">/</span>
                <span className="text-[#ff7114]">Glossary</span>
              </div>
              <h1 className="font-heading text-[38px] sm:text-[60px] md:text-[72px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[820px]">
                The AI Security
                <br />
                Glossary
              </h1>
            </div>

            {/* Row 4 Right: 16px horizontal track */}
            <div className="hidden lg:block lg:col-span-3 h-[16px] border-b border-white/[0.08]" />

            {/* Row 5 Middle: Description */}
            <div className="order-2 lg:order-none px-5 sm:px-6 md:px-10 py-5 lg:py-10 flex items-center">
              <p className="text-[16px] leading-[1.6] text-white/70 max-w-[540px]">
                Clear definitions behind prompt-injection defense, red-teaming,
                and the Ironwall AI firewall runtime.
              </p>
            </div>

            {/* Vertical 16px gutter */}
            <div className="hidden lg:block border-x border-white/[0.08]" />

            {/* Row 5 Right: CTA Buttons */}
            <div className="order-4 lg:order-none px-5 sm:px-6 pt-3 pb-8 lg:px-6 lg:py-10 flex flex-col items-start lg:items-center justify-center gap-3">
              <Link
                href="/get-access"
                className="group w-full lg:max-w-[208px] inline-flex items-center justify-center gap-2.5 h-[50px] px-5 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] font-medium transition-colors whitespace-nowrap"
              >
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-[#ff7114] text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
                  →
                </span>
              </Link>
              <Link
                href="/blog"
                className="w-full lg:max-w-[208px] inline-flex items-center justify-center h-[44px] px-5 rounded-[4px] border border-white/15 bg-black/35 hover:bg-white/10 text-white/85 text-[13.5px] font-medium whitespace-nowrap transition-colors"
              >
                Read Blog
              </Link>
            </div>
          </div>
        </section>
      </div>

      <GlossaryContent />

      {/* ===== FINAL CTA ===== */}
      <section className="relative z-20 w-full bg-[#222222] px-2 pt-4 pb-8">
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
                Runtime security for modern AI.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-12 md:py-10">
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

      <div className="relative z-20">
        <FooterSection />
      </div>
    </main>
  );
}
