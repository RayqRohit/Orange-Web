import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import ApiReferenceContent from "@/components/ApiReferenceContent";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "API Docs | Docs",
  description:
    "Every endpoint, auth header, prompt inspection route, redaction route, rule API, response schema, and error code.",
};

export default function ApiReferencePage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="/images/hero-bg.webp"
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

          <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[560px] md:min-h-[700px]">
            <div className="hidden lg:block" />
            <div className="hidden lg:block border-x border-white/[0.08]" />
            <div className="flex flex-col justify-end px-6 md:px-10 pb-20 md:pb-24 pt-52 md:pt-72">
              <div className="flex items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-2">
                <Link
                  href="/docs"
                  className="text-white/55 hover:text-white transition-colors"
                >
                  Docs
                </Link>
                <span className="text-white/35">/</span>
                <span className="text-[#ff7114]">API Docs</span>
              </div>
              <h1 className="font-heading text-[36px] sm:text-[64px] md:text-[74px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[900px]">
                API Docs.
              </h1>
              <p className="text-[15.5px] sm:text-[17px] leading-[1.55] text-white/70 max-w-[620px] mt-4">
                Every endpoint, auth header, request payload, response schema,
                and error code - OpenAPI 3.1 spec included.
              </p>
            </div>
          </div>
        </section>
      </div>

      <ApiReferenceContent />

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection title="Ready to wire Ironwall into your API?" />

      <FooterSection />
    </main>
  );
}
