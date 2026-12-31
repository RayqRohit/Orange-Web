import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk to Ironwall AI. Request access, reach security support, or contact press. 548 Market Street, Suite 41200, San Francisco, CA 94104.",
};

const CONTACT_CHANNELS = [
  {
    code: "//01",
    title: "Access",
    desc: "See Ironwall AI block attacks on your own models.",
    actionLabel: "Get Access",
    href: "/get-access",
    external: false,
    isPrimary: true,
  },
  {
    code: "//02",
    title: "Support",
    desc: "Integrating the API? Our engineers respond fast.",
    actionLabel: "support@ironwall.ai",
    href: "mailto:support@ironwall.ai",
    external: false,
    isPrimary: false,
  },
  {
    code: "//03",
    title: "Press",
    desc: "Writing about AI security or Ironwall AI?",
    actionLabel: "Email Press",
    href: "mailto:press@ironwall.ai",
    external: false,
    isPrimary: false,
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact /teams/leadership reference) ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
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

          <div className="relative z-10 w-full">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[460px] lg:min-h-[430px] 2xl:min-h-[520px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-5 sm:px-6 md:px-10 2xl:px-14 pb-16 lg:pb-12 2xl:pb-16 pt-52 lg:pt-44 2xl:pt-56">
                <div className="flex items-center gap-2 font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] mb-2 2xl:mb-3">
                  <Link
                    href="/about/our-team"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    About
                  </Link>
                  <span className="text-white/35">/</span>
                  <span className="text-[#ff7114]">Contact</span>
                </div>
                <h1 className="font-heading text-[38px] sm:text-[64px] md:text-[74px] 2xl:text-[98px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[960px] 2xl:max-w-[1160px]">
                  Talk to Ironwall AI.
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />
            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[196px] 2xl:h-[240px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>
            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
            <div className="hidden lg:block w-full h-[210px] 2xl:h-[250px]" />
          </div>
        </section>

        {/* Straddling 3-Card Contact Windows (Exact folder reference) */}
        <div className="relative z-20 w-full pt-4 lg:pt-0 lg:-mt-[166px] 2xl:-mt-[200px] pl-1 sm:pl-4 lg:pl-[19%] pr-1 sm:pr-4 lg:pr-8 2xl:pr-12">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-2.5 sm:p-8 2xl:p-10 pb-8 sm:pb-10 2xl:pb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 2xl:gap-6">
              {CONTACT_CHANNELS.map((channel) => (
                <div
                  key={channel.title}
                  className="p-[4px] sm:p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#222222] overflow-hidden flex flex-col">
                    {/* Row 1: macOS 3-dot bar */}
                    <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    </div>

                    {/* Row 2: CONTACT label (subtle darker strip) */}
                    <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.07em] text-white/45">
                      Contact
                    </div>

                    {/* Row 3: Tiny amber arrow + Serif Title */}
                    <div className="px-4 2xl:px-5 py-4 2xl:py-5 border-b border-[#2e2e2e] flex items-start gap-1.5">
                      <span className="font-label text-[11px] 2xl:text-[13px] leading-none text-[#f3b23a] mt-1 shrink-0">
                        ↗
                      </span>
                      <h2 className="font-heading text-[26px] 2xl:text-[31px] leading-[1.12] text-white font-normal">
                        {channel.title}
                      </h2>
                    </div>

                    {/* Row 4: Description */}
                    <div className="px-4 2xl:px-5 py-5 2xl:py-6 border-b border-[#2e2e2e] flex-1">
                      <p className="text-[14.5px] 2xl:text-[17px] leading-[1.5] text-white/75">
                        {channel.desc}
                      </p>
                    </div>

                    {/* Row 5: Action button */}
                    <div className="px-4 2xl:px-5 py-5 2xl:py-6 bg-[#1c1c1c]">
                      {channel.isPrimary ? (
                        <a
                          href={channel.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group w-fit inline-flex items-center gap-2.5 h-[44px] 2xl:h-[50px] px-5 2xl:px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[13.5px] 2xl:text-[15.5px] font-medium transition-colors"
                        >
                          <span>{channel.actionLabel}</span>
                          <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-black text-white text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                            →
                          </span>
                        </a>
                      ) : (
                        <a
                          href={channel.href}
                          className="w-fit inline-flex items-center justify-center h-[44px] 2xl:h-[50px] px-5 2xl:px-6 rounded-[4px] border border-[#3a3a3a] bg-[#222222] hover:bg-[#2a2a2a] hover:border-white/25 text-white text-[13.5px] 2xl:text-[15.5px] font-medium transition-colors"
                        >
                          {channel.actionLabel}
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[56px] z-30"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(34,34,34,0) 0%, rgba(34,34,34,0.4) 50%, #222222 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* ===== OFFICE SECTION ===== */}
      <section className="relative w-full bg-[#222222] text-white py-16 md:py-24 2xl:py-28 px-5 md:px-10 2xl:px-14">
        <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-[230px_1fr] 2xl:grid-cols-[280px_1fr] gap-10 lg:gap-14 2xl:gap-20 items-start">
          <div className="hidden lg:block pt-2">
            <span className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a]">
              // Office
            </span>
          </div>

          <div className="p-[6px] 2xl:p-[8px] rounded-[16px] 2xl:rounded-[18px] border border-white/[0.06] bg-white/[0.02]">
            <div className="rounded-[10px] border border-[#343434] bg-[#1a1a1a] overflow-hidden grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] divide-y lg:divide-y-0 lg:divide-x divide-[#2e2e2e]">
              {/* Left: Address details */}
              <div className="flex flex-col justify-between">
                <div className="p-7 md:p-10 2xl:p-12 space-y-6 2xl:space-y-8">
                  <div>
                    <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                      Office
                    </div>
                    <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal">
                      San Francisco HQ
                    </h2>
                  </div>

                  <div className="border-t border-[#2e2e2e] pt-6 2xl:pt-8">
                    <div className="font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.08em] text-white/40 mb-2">
                      Address:
                    </div>
                    <address className="not-italic text-[16px] 2xl:text-[19px] leading-[1.65] text-white/80">
                      548 Market Street
                      <br />
                      Suite 41200
                      <br />
                      San Francisco, CA 94104
                    </address>
                  </div>
                </div>

                {/* Subtle bottom grid strip */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block h-[84px] border-t border-[#2e2e2e]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                />
              </div>

              {/* Right: Office photo */}
              <div className="relative min-h-[280px] sm:min-h-[360px] lg:min-h-[420px] bg-[#141414] overflow-hidden">
                <img loading="lazy" decoding="async"
                  src="/images/office.webp"
                  alt="Ironwall AI Headquarters at 548 Market Street, San Francisco"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection />

      <FooterSection />
    </main>
  );
}
