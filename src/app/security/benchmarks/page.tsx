import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BenchmarkContent from "@/components/BenchmarkContent";
import SentinelStreamCanvas from "@/components/SentinelStreamCanvas";
import { FooterSection } from "@/components/IronwallFooter";

export const metadata: Metadata = {
  title: "Benchmarks | Security",
  description:
    "Sentinel 3.0 blocked more prompt injections and jailbreaks than seven frontier models on the Ironwall Red-Team Suite: 96.4% catch rate, up to 34x faster, and 12x cheaper.",
};

const HERO_STATS = [
  {
    value: "96.4%",
    label: "ATTACKS BLOCKED",
    desc: "Catch rate across 40+ prompt injection, jailbreak, and secret leak families. Best frontier model: 91.8%.",
  },
  {
    value: "56%",
    label: "FEWER BYPASSES",
    desc: "Than the closest frontier model. For every 100 exploits that slipped through, Sentinel stopped 56 of them.",
  },
  {
    value: "34x",
    label: "FASTER",
    desc: "Up to 34x faster. 85 ms p95 on the Ironwall API, 14 ms inline inside your VPC - zero impact on token streaming.",
  },
  {
    value: "12x",
    label: "CHEAPER",
    desc: "Up to 12x cheaper. $2 per 1,000 scans flat, with redaction and trace logging included and no output-token charges.",
  },
];

const SUB_NAV_LINKS = [
  { num: "01", label: "BENCHMARK", href: "#benchmark" },
  { num: "02", label: "WHY SENTINEL", href: "#why-sentinel" },
  { num: "03", label: "MODELS", href: "#models" },
  { num: "04", label: "METHOD", href: "#method" },
  { num: "05", label: "USE CASES", href: "#use-cases" },
  { num: "06", label: "GET STARTED", href: "#get-started" },
];

export default function BenchmarkPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact dark scanner stream matching Image 2) ===== */}
      <div className="relative w-full bg-[#222222]">
        <section className="relative w-full overflow-hidden bg-[#181818] border-b border-white/[0.06]">
          {/* Live Animated Message Stream + Glowing Vertical Sentinel Beam */}
          <SentinelStreamCanvas />

          {/* Subtle mobile-only dark overlay for crisp text readability */}
          <div
            aria-hidden="true"
            className="md:hidden pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-[#181818]/85 via-[#181818]/65 to-[#181818]/35"
          />

          <div className="relative z-10 max-w-[1460px] mx-auto px-4 sm:px-6 md:px-10 pt-28 md:pt-44 pb-12 md:pb-20">
            {/* Breadcrumb */}
            <div className="flex flex-wrap items-center gap-2 font-label text-[11px] sm:text-[12px] uppercase tracking-[0.08em] text-white/50 mb-6 sm:mb-8">
              <Link href="/security/sentinel" className="text-[#f3b23a] hover:text-white transition-colors">
                Security
              </Link>
              <span>/</span>
              <Link href="/security/sentinel" className="hover:text-white transition-colors">
                Sentinel 3.0
              </Link>
              <span>/</span>
              <span>Benchmark report</span>
            </div>

            <h1 className="font-heading text-[42px] sm:text-[80px] md:text-[94px] leading-[0.98] tracking-[-0.03em] text-white font-normal mb-5 sm:mb-7">
              Introducing
              <br />
              Sentinel 3.0
            </h1>
            <p className="text-[16px] sm:text-[21px] leading-[1.52] text-white/60 max-w-[640px] mb-8 sm:mb-10">
              Our purpose-built AI firewall model. It blocked more prompt
              injections and jailbreaks than seven frontier models on 40+ attack
              families, up to 34x faster and 12x cheaper.
            </p>

            <div className="flex flex-wrap items-center gap-6 mb-10">
              <a
                href="#benchmark"
                className="group inline-flex items-center gap-3 h-[56px] px-7 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[16px] font-medium transition-colors"
              >
                <span>Read the report</span>
                <span className="inline-flex items-center justify-center w-[24px] h-[24px] rounded-full bg-black text-white transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <Link
                href="/get-access"
                className="group inline-flex items-center gap-2.5 text-white text-[16px] font-medium hover:text-[#f3b23a] transition-colors"
              >
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[24px] h-[24px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>

            {/* Stream Legend Strip */}
            <div className="flex flex-wrap items-center gap-6 font-label text-[11.5px] uppercase tracking-[0.06em] text-white/55">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#2fc91e]" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#e73c3c]" />
                  <span className="w-2.5 h-2.5 rounded-[2px] bg-[#ff7114]" />
                </span>
                <span>Messages in</span>
              </div>
              <span className="hidden sm:block w-px h-4 bg-white/15" />
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-[2px] bg-[#2fc91e]" />
                <span>Every request out, verified</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== FULL-WIDTH 4-COLUMN KPI STATS BAND ===== */}
        <section className="w-full bg-[#161616] border-b border-white/[0.08]">
          <div className="max-w-[1520px] mx-auto grid grid-cols-2 lg:grid-cols-4">
            {HERO_STATS.map((s, idx) => (
              <div
                key={s.label}
                className={`px-3.5 sm:px-5 md:px-6 pt-6 sm:pt-8 md:pt-9 pb-5 sm:pb-6 md:pb-7 border-white/[0.08] ${
                  idx < 2 ? "border-b lg:border-b-0" : ""
                } ${idx % 2 === 0 ? "border-r" : ""} ${
                  idx < 3 ? "lg:border-r" : ""
                }`}
              >
                <div className="font-label text-[10px] sm:text-[11px] uppercase tracking-[0.08em] text-white/50 mb-2 sm:mb-3">
                  {s.label}
                </div>
                <div className="font-heading text-[36px] sm:text-[60px] md:text-[64px] leading-none text-white font-normal mb-3 sm:mb-5">
                  {s.value}
                </div>
                <p className="text-[12px] sm:text-[13.5px] leading-[1.45] sm:leading-[1.5] text-white/55">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* ===== SURGE AI + SECTION JUMP NAV STRIP ===== */}
        <section
          className="w-full bg-[#161616] border-b border-white/[0.08] rounded-b-[12px]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "76px 100%",
          }}
        >
          <div className="max-w-[1520px] mx-auto px-5 md:px-6 py-7 md:py-8 min-h-[84px] flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
            {/* Left: Surge AI attribution */}
            <div className="flex items-center gap-3.5">
              <span className="font-sans text-[24px] font-medium tracking-[-0.02em] text-white/90 leading-none">
                surge
                <sup className="text-[10px] font-normal tracking-[0.04em] text-white/60 ml-0.5 -top-[0.65em]">
                  AI
                </sup>
              </span>
              <span className="text-[14px] text-white/60">
                Labeled data by Surge AI
              </span>
            </div>

            {/* Right: Horizontal Anchor Jump Links */}
            <nav
              aria-label="Benchmark sections"
              className="flex flex-wrap items-center gap-x-7 gap-y-2"
            >
              {SUB_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 font-label text-[12px] uppercase tracking-[0.07em] text-white/70 hover:text-white transition-colors"
                >
                  <span className="text-[#f3b23a]">{item.num}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* Empty #222222 spacer strip */}
        <div className="w-full h-[18px] bg-[#222222]" />
      </div>

      {/* ===== STICKY TOC + FULL BENCHMARK REPORT ===== */}
      <BenchmarkContent />

      {/* ===== FINAL CTA ===== */}
      <section className="relative w-full bg-[#222222] px-2 pt-4 pb-8">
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
                Ship AI agents without fear of prompt injection.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-12 md:py-10">
              <Link
                href="/get-access"
                className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium transition-colors whitespace-nowrap"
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

      <FooterSection />
    </main>
  );
}
