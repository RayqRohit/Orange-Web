import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import CompanyContent from "@/components/CompanyContent";
import { FooterSection } from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: "Company | ZeroDrift",
  description:
    "We are building the Enforcement Runtime for AI. Meet the team, investors, and open roles in New York.",
};

export default function CompanyPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1abf36350b6a58ab912002_cc52d4965b4b66b46714c5827d7b515c_hero-bg.jpg"
              alt=""
              className="w-full h-full object-cover object-center opacity-100"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.12) 0%, rgba(16,16,16,0.38) 70%, rgba(20,20,20,0.72) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[540px] md:min-h-[660px]">
            <div className="hidden lg:block" />
            <div className="hidden lg:block border-x border-white/[0.08]" />
            <div className="flex flex-col justify-end px-6 md:px-10 pb-14 md:pb-18 pt-44 md:pt-56">
              <div className="font-label text-[11px] font-medium uppercase tracking-[0.08em] text-[#ff7114] mb-3">
                Company
              </div>
              <h1 className="font-heading text-[48px] sm:text-[62px] md:text-[74px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[920px] mb-5">
                We are building the Enforcement Runtime for AI.
              </h1>
              <p className="text-[17px] leading-[1.6] text-white/75 max-w-[660px] mb-8">
                AI is becoming the voice of every regulated enterprise.
                ZeroDrift is the enforcement runtime that decides what AI says
                before it reaches customers, employees, regulators, and the
                public.
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-10">
                <Link
                  href="/#contact"
                  className="group inline-flex items-center gap-2.5 h-[48px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14.5px] font-medium transition-colors"
                >
                  <span>Get a Demo</span>
                  <span className="transition-transform group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>
                <a
                  href="#careers"
                  className="inline-flex items-center gap-2.5 h-[48px] px-6 rounded-[4px] border border-white/20 bg-black/40 hover:bg-white/10 text-white text-[14.5px] font-medium transition-colors"
                >
                  <span>View Open Roles</span>
                </a>
              </div>

              {/* Meta bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-[920px] font-label text-[11.5px]">
                <div className="px-4 py-3 rounded-[6px] border border-white/10 bg-black/35 backdrop-blur-sm text-white/80">
                  <span className="text-[#f3b23a] mr-1.5">→</span>
                  Enforcement before delivery.
                </div>
                <div className="px-4 py-3 rounded-[6px] border border-white/10 bg-black/35 backdrop-blur-sm text-white/80">
                  <span className="text-[#f3b23a] mr-1.5">→</span>
                  Trust at enterprise scale.
                </div>
                <div className="px-4 py-3 rounded-[6px] border border-white/10 bg-black/35 backdrop-blur-sm text-white/75">
                  <span className="text-white/40 block text-[9.5px] uppercase tracking-[0.06em]">
                    Headquarters
                  </span>
                  4 World Trade Center, NY
                </div>
                <div className="px-4 py-3 rounded-[6px] border border-white/10 bg-black/35 backdrop-blur-sm text-white/75">
                  <span className="text-white/40 block text-[9.5px] uppercase tracking-[0.06em]">
                    Founded
                  </span>
                  2026
                </div>
              </div>
            </div>
          </div>
        </section>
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
