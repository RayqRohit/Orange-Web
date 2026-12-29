import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GuardContent from "@/components/GuardContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "Firewall - Live Defense for AI Agents | Ironwall AI",
  description:
    "Put Ironwall AI in front of any LLM or autonomous agent with one API call. Every prompt and tool call is scanned and protected in real time.",
};

export default function GuardPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact same design & unified 5-track grid as main page "/") ===== */}
      <Hero
        eyebrow="Firewall"
        titleLine1="Live defense for"
        titleLine2="AI agents."
        description="Route every prompt and tool call through Ironwall AI before it hits your model or API. Clean traffic passes in milliseconds. Injections, jailbreaks, and secret leaks are blocked cold."
        videoCover="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a9826f64515fe2ae8673a3f_ZeroDrife-Guard-Cover-ezgif.com-video-to-avif-converter.avif"
        videoUrl="https://vz-9e21b0f0-4b9.b-cdn.net/9d91ced7-1e4d-4d33-9111-4adf5fe19281/playlist.m3u8"
        ctaHref="/get-access"
        hasBanner={false}
        wideTitle
      />

      {/* ===== UNIFIED STICKY TOC + CONTENT (//01 - //04) ===== */}
      <GuardContent />

      {/* ===== FINAL CTA (Exact Reference: Live Orange Gradient Video + Double-Line Architectural Grid) ===== */}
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
                Add an AI firewall to your stack without rebuilding it.
              </h2>
            </div>

            <div className="hidden md:block border-x border-white/25" />

            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-16 md:py-10">
              <Link
                href="/get-access"
                className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium transition-colors whitespace-nowrap"
              >
                <span>Get Access</span>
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
