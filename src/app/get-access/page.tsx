import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import DemoForm from "@/components/DemoForm";
import { FooterSection } from "@/components/IronwallFooter";

export const metadata: Metadata = {
  title: "Get Access",
  description:
    "Tell us about your AI stack and pick a time. We walk you through Ironwall AI, connect your first model in minutes, and your first 30 days are free.",
};

export default function DemoPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== DEMO HERO (Exact folder responsive CSS: mobile / tablet / lg / xl) ===== */}
      <div className="relative w-full bg-[#222222] p-[6px] sm:p-[10px] pb-12 sm:pb-16 lg:pb-[10px]">
        <section
          className="relative isolate z-10 w-full rounded-[24px] bg-[#1a1a1a] border border-white/[0.06] grid grid-cols-1 lg:grid-cols-[1fr_38rem] 2xl:grid-cols-[1fr_46rem] items-start gap-6 sm:gap-8 lg:gap-20 2xl:gap-24 px-2 pt-20 pb-2 sm:px-3 sm:pt-24 sm:pb-3 md:px-6 md:pt-44 md:pb-6 lg:pt-28 lg:pb-16 2xl:pt-36 2xl:pb-24 lg:px-[max(2.5rem,calc(50%-50rem))] 2xl:px-[max(3.5rem,calc(50%-56rem))]"
          style={{
            overflow: "clip",
          }}
        >
          {/* Background amber image + exact radial gradient fallback */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 rounded-[24px] overflow-hidden"
            style={{
              backgroundImage:
                "radial-gradient(90% 130% at 0 0, #e5a862 0%, #a8672e 28%, #5a3720 52%, #2a211c 76%, #1a1a1a 100%)",
            }}
          >
            <img
              src="/images/hero-bg-opt.webp"
              alt=""
              className="w-full h-full object-cover object-left-center opacity-100"
             fetchPriority="high" decoding="async"/>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(16,16,16,0.10) 0%, rgba(16,16,16,0.20) 50%, rgba(12,12,12,0.52) 100%)",
              }}
            />
          </div>

          {/* Left: Static on mobile/tablet, Sticky at top 40% on lg/xl */}
          <div className="flex flex-col gap-5 sm:gap-6 2xl:gap-8 self-start max-w-[48rem] 2xl:max-w-[56rem] w-full lg:sticky lg:top-[40%] lg:pt-4 px-2 sm:px-0">
            <h1 className="font-heading text-[40px] sm:text-[56px] md:text-[64px] lg:text-[68px] xl:text-[74px] 2xl:text-[94px] leading-[1.02] tracking-[-0.025em] text-white font-normal">
              Get access to Ironwall AI
            </h1>
            <p className="text-[15.5px] sm:text-[16.5px] lg:text-[17px] 2xl:text-[20.5px] leading-[1.55] text-white/75 max-w-[660px] 2xl:max-w-[780px]">
              Tell us about your models and pick a time. We walk you through
              Sentinel 3.0 live, connect your first endpoint on the call, and
              your first 30 days are free.
            </p>
          </div>

          {/* Right: Full width on mobile/tablet, exact 38rem column on lg/xl */}
          <div className="w-full relative flex flex-col justify-center">
            <DemoForm />
          </div>
        </section>
      </div>

      <FooterSection />
    </main>
  );
}
