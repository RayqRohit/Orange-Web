import type { Metadata } from "next";
import Link from "next/link";
import SignInCard from "@/components/SignInCard";
import { IronwallLogo } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Log In",
  description:
    "Log in to the Ironwall AI console to configure firewall rules, inspect live alerts, and manage red-team scans.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function SignInPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white p-[6px] sm:p-[10px] flex flex-col">
      <section
        className="relative isolate flex-1 w-full rounded-[24px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] flex flex-col"
        style={{
          backgroundImage:
            "radial-gradient(90% 130% at 0 0, #e5a862 0%, #a8672e 28%, #5a3720 52%, #2a211c 76%, #1a1a1a 100%)",
        }}
      >
        {/* Background amber image */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <img
            src="/images/hero-bg-opt.webp"
            alt=""
            className="w-full h-full object-cover object-left-center opacity-100"
           fetchPriority="high" decoding="async"/>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(120deg, rgba(16,16,16,0.16) 0%, rgba(16,16,16,0.34) 55%, rgba(12,12,12,0.68) 100%)",
            }}
          />
        </div>

        {/* Minimal Top Header */}
        <header className="relative z-10 w-full px-5 sm:px-8 2xl:px-12 pt-6 2xl:pt-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="h-[40px] lg:h-[52px] 2xl:h-[64px] px-3 lg:px-5 2xl:px-7 rounded-[8px] bg-black flex items-center justify-center hover:bg-[#0c0c0c] transition-colors"
            aria-label="Ironwall AI Homepage"
          >
            <IronwallLogo className="!h-[18px] lg:!h-6 2xl:!h-[28px]" />
          </Link>
          <Link
            href="/"
            className="h-[42px] 2xl:h-[50px] px-4 2xl:px-6 rounded-[6px] border border-white/15 bg-black/50 hover:bg-black/75 text-white/85 text-[13px] 2xl:text-[15.5px] font-medium flex items-center gap-2 transition-colors whitespace-nowrap"
          >
            <span>←</span>
            <span>Home</span>
          </Link>
        </header>

        {/* Centered Sign In Card */}
        <div className="relative z-10 flex-1 flex items-center justify-center px-2.5 sm:px-6 py-6 sm:py-12 2xl:py-16">
          <SignInCard />
        </div>

        {/* Minimal Bottom Security Line */}
        <footer className="relative z-10 w-full px-6 pb-6 2xl:pb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-label text-[10.5px] 2xl:text-[12.5px] uppercase tracking-[0.08em] text-white/45">
          <span>SOC 2 Type II</span>
          <span className="text-white/20">•</span>
          <span>ISO 27001</span>
          <span className="text-white/20">•</span>
          <span>GDPR</span>
          <span className="text-white/20">•</span>
          <span>HIPAA</span>
        </footer>
      </section>
    </main>
  );
}
