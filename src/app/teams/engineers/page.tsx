import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import EngineeringContent from "@/components/EngineeringContent";
import EngineeringHeroVisual from "@/components/EngineeringHeroVisual";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Engineers | Teams",
  description:
    "Drop an inline AI firewall in front of OpenAI, Anthropic, or Gemini with one base URL swap. Sub-20ms VPC latency.",
};

export default function EngineeringPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION ===== */}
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
                    href="/teams"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    Teams
                  </Link>
                  <span className="text-white/35">/</span>
                  <span className="text-[#ff7114]">Engineers</span>
                </div>
                <h1 className="font-heading text-[48px] sm:text-[60px] md:text-[70px] 2xl:text-[100px] leading-[1.02] tracking-[-0.025em] text-white font-normal max-w-[960px] 2xl:max-w-[1160px]">
                  One simple API in front
                  <br />
                  of every model you call.
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />
            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[196px] 2xl:h-[235px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>
            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
            <div className="hidden lg:block w-full h-[210px] 2xl:h-[250px]" />
          </div>
        </section>

        {/* Straddling Enforcement API Before / After Window */}
        <div className="relative z-20 w-full pt-4 lg:pt-0 lg:-mt-[166px] 2xl:-mt-[205px] pl-1 sm:pl-4 lg:pl-[19%] 2xl:pl-[17%] pr-1 sm:pr-4 lg:pr-8 2xl:pr-12">
          <EngineeringHeroVisual />
        </div>
      </div>

      <EngineeringContent />

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection title="Integrate the firewall in under five minutes." />

      <FooterSection />
    </main>
  );
}
