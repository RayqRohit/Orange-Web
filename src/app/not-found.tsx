import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import { FooterSection } from "@/components/IronwallFooter";

export const metadata: Metadata = {
  title: "404 | Page Not Found",
  description: "The page you are looking for does not exist or has been moved.",
};

const QUICK_LINKS = [
  { label: "Platform", href: "/product/overview" },
  { label: "Solutions", href: "/teams" },
  { label: "Developers", href: "/docs" },
  { label: "Resources", href: "/blog" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/about/contact" },
];

export default function NotFound() {
  return (
    <main className="relative min-h-screen w-full bg-[#222222] text-white overflow-x-clip flex flex-col">
      {/* Subtle architectural background lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full opacity-90"
      >
        <img loading="lazy" decoding="async"
          src="/images/glossary-bg.png"
          alt=""
          className="w-full md:min-w-[480px] max-w-none h-auto"
        />
      </div>

      <Navbar />

      {/* Centered 404 Window Card */}
      <section className="relative z-10 flex-1 w-full flex items-center justify-center px-5 md:px-10 pt-32 pb-20 md:pt-36 md:pb-24">
        <div className="w-full max-w-[580px] p-[7px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
          <div className="rounded-[8px] border border-[#3d3d3d] bg-[#222222] overflow-hidden shadow-2xl">
            {/* macOS 3-dot bar */}
            <div className="h-[32px] px-4 border-b border-white/[0.06] bg-[#1c1c1c] flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="w-[9px] h-[9px] rounded-full border border-white/[0.16]" />
                <span className="w-[9px] h-[9px] rounded-full border border-white/[0.16]" />
                <span className="w-[9px] h-[9px] rounded-full border border-white/[0.16]" />
              </div>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-white/40">
                status: 404
              </span>
            </div>

            {/* Eyebrow strip */}
            <div className="px-6 sm:px-8 py-2 border-b border-[#353535] bg-black/[0.08] font-label text-[10.5px] uppercase tracking-[0.08em] text-[#ff7114]">
              // Page not found
            </div>

            {/* Main content */}
            <div className="px-6 sm:px-8 py-9 sm:py-11">
              <div className="font-mono text-[52px] sm:text-[64px] leading-none font-medium tracking-[-0.04em] text-white/[0.12] select-none mb-3">
                404
              </div>

              <h1 className="font-heading text-[30px] sm:text-[38px] leading-[1.06] tracking-[-0.025em] text-white font-normal max-w-[460px]">
                This page couldn&apos;t be found.
              </h1>

              <p className="mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/65 max-w-[440px]">
                The link you followed may be broken, mistyped, or the page may
                have been moved to a new location.
              </p>

              {/* Primary actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="group inline-flex items-center gap-2.5 h-[42px] px-5 rounded-[4px] bg-white hover:bg-white/90 text-black text-[13.5px] font-medium transition-colors"
                >
                  <span>Back to Home</span>
                  <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[4px] bg-[#ff7114] text-black text-[11px] transition-transform duration-200 group-hover:translate-x-0.5">
                    →
                  </span>
                </Link>

                <Link
                  href="/about/contact"
                  className="inline-flex items-center gap-2 h-[42px] px-5 rounded-[4px] border border-[#3d3d3d] bg-[#1c1c1c] hover:bg-[#2a2a2a] text-white text-[13.5px] font-medium transition-colors"
                >
                  Contact Support
                </Link>
              </div>
            </div>

            {/* Bottom quick-links strip */}
            <div className="px-6 sm:px-8 py-3.5 border-t border-[#353535] bg-[#1c1c1c] flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="font-label text-[10px] uppercase tracking-[0.08em] text-white/40 shrink-0">
                Jump to
              </span>
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-[12.5px] text-white/70 hover:text-[#ff7114] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-20">
        <FooterSection />
      </div>
    </main>
  );
}
