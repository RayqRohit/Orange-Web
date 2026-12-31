import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import PressContent from "@/components/PressContent";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Press",
  description:
    "Ironwall AI in the press. Featured coverage from TechCrunch, Forbes, and SiliconANGLE, boilerplate, and brand kit.",
};

const FEATURED_PRESS = [
  {
    source: "TechCrunch",
    logo: "/images/press/techcrunch.png",
    quote: "Ironwall AI raises $10M to stop prompt injections and LLM data leaks.",
    date: "Jun 2026",
    href: "https://techcrunch.com/",
  },
  {
    source: "Forbes",
    logo: "/images/press/forbes.png",
    quote: "“A real-time firewall is quickly becoming table stakes for AI teams.”",
    date: "Feb 2026",
    href: "https://www.forbes.com/",
  },
  {
    source: "SiliconANGLE",
    logo: "/images/press/siliconangle.png",
    quote: "“…autonomous agents move too fast for manual security reviews.”",
    date: "Aug 2026",
    href: "https://siliconangle.com/",
  },
];

export default function PressPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact /about/contact & /teams/leadership style) ===== */}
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
                  <span className="text-[#ff7114]">Press</span>
                </div>
                <h1 className="font-heading text-[38px] sm:text-[64px] md:text-[74px] 2xl:text-[98px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[960px] 2xl:max-w-[1160px]">
                  Ironwall AI in the press.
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

        {/* Straddling 3-Card Featured Press Windows */}
        <div className="relative z-20 w-full pt-4 lg:pt-0 lg:-mt-[166px] 2xl:-mt-[200px] pl-1 sm:pl-4 lg:pl-[19%] pr-1 sm:pr-4 lg:pr-8 2xl:pr-12">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 2xl:p-10 pb-10 2xl:pb-12">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5 2xl:gap-6">
              {FEATURED_PRESS.map((item) => (
                <a
                  key={item.source}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#222222] group-hover:border-[#f3b23a]/40 transition-colors overflow-hidden flex flex-col">
                    {/* macOS 3-dot bar */}
                    <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    </div>

                    {/* Featured label strip */}
                    <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.07em] text-white/45">
                      Featured
                    </div>

                    {/* Logo row */}
                    <div className="px-4 2xl:px-5 py-4 2xl:py-5 border-b border-[#2e2e2e] flex items-center">
                      <img loading="lazy" decoding="async"
                        src={item.logo}
                        alt={item.source}
                        className="h-[72px] sm:h-[80px] 2xl:h-[92px] w-auto max-w-[164px] 2xl:max-w-[196px] rounded-[6px] object-contain"
                      />
                    </div>

                    {/* Quote row */}
                    <div className="px-4 2xl:px-5 py-5 2xl:py-6 border-b border-[#2e2e2e] flex-1 flex items-start gap-2">
                      <span className="font-label text-[10px] 2xl:text-[12px] text-[#f3b23a] mt-1 shrink-0">
                        ↗
                      </span>
                      <p className="text-[14px] 2xl:text-[16.5px] leading-[1.5] text-white/80">
                        {item.quote}
                      </p>
                    </div>

                    {/* Date footer strip */}
                    <div className="px-4 2xl:px-5 py-4 2xl:py-5 bg-[#1c1c1c] flex items-center justify-start gap-2.5">
                      <span className="text-[15px] 2xl:text-[17px] font-medium text-white/85">
                        {item.date}
                      </span>
                      <span className="w-[19px] h-[19px] 2xl:w-[22px] 2xl:h-[22px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
                        →
                      </span>
                    </div>
                  </div>
                </a>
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

      <PressContent />

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection />

      <FooterSection />
    </main>
  );
}
