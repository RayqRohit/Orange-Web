"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export type RegulatoryAreaData = {
  breadcrumb: string;
  heroTitle: string;
  heroSubtitle: string;
  coversParagraphs: string[];
  majorRules: { code: string; title: string; desc: string }[];
  aiDraft: string;
  verdict: string;
  ruleCited: string;
  safeOutput: string;
  rulepackItems: { code: string; label: string }[];
  rulepackCta: string;
};

const GLITCH_CHARS = "!?/\\|][}{><";

function GlitchText({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let timer = 0;
    let frame = 0;
    let phase: "hold" | "glitch" | "typing" = "hold";
    let tickCount = 0;
    let charIdx = text.length;

    const run = () => {
      if (phase === "hold") {
        setDisplay(text);
        timer = window.setTimeout(() => {
          phase = "glitch";
          tickCount = 0;
          frame = window.setTimeout(run, 120);
        }, 3800 + delay);
        return;
      }
      if (phase === "glitch") {
        tickCount += 1;
        const scrambled = text
          .split("")
          .map((ch) => {
            if (ch === " " || ch === "\n" || ch === "{" || ch === "}") return ch;
            return Math.random() < 0.35
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : ch;
          })
          .join("");
        setDisplay(scrambled);
        if (tickCount >= 8) {
          phase = "typing";
          charIdx = 0;
          frame = window.setTimeout(run, 200);
        } else {
          frame = window.setTimeout(run, 100);
        }
        return;
      }
      charIdx += 2;
      setDisplay(text.slice(0, charIdx));
      if (charIdx >= text.length) {
        setDisplay(text);
        phase = "hold";
        frame = window.setTimeout(run, 160);
      } else {
        frame = window.setTimeout(run, 38);
      }
    };

    timer = window.setTimeout(run, 1200 + delay);
    return () => {
      clearTimeout(timer);
      clearTimeout(frame);
    };
  }, [text, delay]);

  return <span className={className}>{display}</span>;
}

const TOC_ITEMS = [
  { id: "overview", code: "//01", label: "What It Covers" },
  { id: "major-rules", code: "//02", label: "Threat Vectors" },
  { id: "violation-example", code: "//03", label: "Live Block Example" },
  { id: "rulepack", code: "//04", label: "Detection Pack" },
];

export default function RegulatoryAreaPage({
  data,
}: {
  data: RegulatoryAreaData;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const next = TOC_ITEMS.map(() => 0);
      let active = 0;
      TOC_ITEMS.forEach((item, idx) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const p = Math.min(
          1,
          Math.max(0, (anchorY - rect.top) / Math.max(rect.height, 1))
        );
        next[idx] = p;
        if (rect.top <= anchorY) active = idx;
      });
      setActiveIdx(active);
      setProgresses(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO ===== */}
      <div className="relative z-20 w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full min-h-[calc(100vh-16px)] rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] flex flex-col">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="/images/hero-bg-opt.webp"
              alt=""
              className="w-full h-full object-cover object-left-bottom opacity-95"
             fetchPriority="high" decoding="async"/>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.32) 0%, rgba(16,16,16,0.18) 55%, rgba(16,16,16,0.52) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-[33.5%_16px_1fr_16px_260px] 2xl:grid-cols-[33.5%_16px_1fr_16px_310px] lg:grid-rows-[270px_16px_1fr_16px_minmax(190px,auto)] 2xl:grid-rows-[310px_16px_1fr_16px_minmax(220px,auto)]">
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />

            <div className="hidden lg:block lg:col-span-5 h-[16px] border-b border-white/[0.08]" />

            <div className="order-3 lg:order-none lg:row-span-3 px-4 py-2 lg:p-5 2xl:p-7 flex items-stretch">
              <div className="w-full rounded-[10px] 2xl:rounded-[12px] border border-white/[0.12] bg-[#161616]/85 backdrop-blur-md p-6 2xl:p-8 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-label text-[10px] 2xl:text-[12px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
                    // Threat Library
                  </div>
                  <div className="font-heading text-[26px] 2xl:text-[32px] leading-[1.15] text-white font-normal mb-5">
                    Every threat blocked before execution.
                  </div>
                  <div className="space-y-3 2xl:space-y-4 border-t border-white/[0.08] pt-5 font-label text-[12px] 2xl:text-[14px]">
                    {TOC_ITEMS.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"
                      >
                        <span className="text-[#f3b23a]">→</span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                </div>
                <div className="border-t border-white/[0.08] pt-4">
                  <Link
                    href="/threat-library/overview"
                    className="inline-flex items-center gap-2 font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.06em] text-white/55 hover:text-[#f3b23a] transition-colors w-fit"
                  >
                    <span>←</span>
                    <span>All 13 Packs</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:row-span-3 border-x border-white/[0.08]" />

            <div className="order-1 lg:order-none lg:col-span-3 px-5 sm:px-6 md:px-10 2xl:px-14 pt-28 pb-6 lg:py-14 2xl:py-16 flex flex-col justify-center border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2 font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] mb-3">
                <Link
                  href="/threat-library/overview"
                  className="text-white/55 hover:text-white transition-colors"
                >
                  Threat Library
                </Link>
                <span className="text-white/35">/</span>
                <span className="text-[#ff7114]">{data.breadcrumb}</span>
              </div>
              <h1 className="font-heading text-[38px] sm:text-[56px] md:text-[68px] 2xl:text-[90px] leading-[1.02] tracking-[-0.025em] text-white font-normal max-w-[840px] 2xl:max-w-[1040px]">
                {data.heroTitle}
              </h1>
            </div>

            <div className="hidden lg:block lg:col-span-3 h-[16px] border-b border-white/[0.08]" />

            <div className="order-2 lg:order-none px-5 sm:px-6 md:px-10 2xl:px-14 py-5 lg:py-10 2xl:py-12 flex items-center">
              <p className="text-[16px] 2xl:text-[19px] leading-[1.6] text-white/70 max-w-[540px] 2xl:max-w-[660px]">
                {data.heroSubtitle}
              </p>
            </div>

            <div className="hidden lg:block border-x border-white/[0.08]" />

            <div className="order-4 lg:order-none px-5 sm:px-6 pt-3 pb-8 lg:px-6 lg:py-10 2xl:py-12 flex flex-col items-start lg:items-center justify-center gap-3 2xl:gap-4">
              <Link
                href="/get-access"
                className="group w-full lg:max-w-[208px] 2xl:max-w-[240px] inline-flex items-center justify-center gap-2.5 h-[50px] 2xl:h-[56px] px-5 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] 2xl:text-[16px] font-medium transition-colors whitespace-nowrap"
              >
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-black text-[#ff7114] text-[11px] 2xl:text-[13px] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
                  →
                </span>
              </Link>
              <Link
                href="/blog"
                className="w-full lg:max-w-[208px] 2xl:max-w-[240px] inline-flex items-center justify-center h-[44px] 2xl:h-[50px] px-5 rounded-[4px] border border-white/15 bg-black/35 hover:bg-white/10 text-white/85 text-[13.5px] 2xl:text-[15.5px] font-medium whitespace-nowrap transition-colors"
              >
                Read Blog
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ===== MAIN CONTENT ===== */}
      <section className="relative w-full bg-[#222222] text-white py-12 sm:py-16 md:py-24 2xl:py-28 px-3.5 sm:px-5 md:px-10 2xl:px-14 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full"
        >
          <img loading="lazy" decoding="async"
            src="/images/glossary-bg.png"
            alt=""
            className="w-full md:min-w-[480px] max-w-none h-auto"
          />
        </div>

        <div className="relative z-10 max-w-[1380px] 2xl:max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-[230px_1fr] 2xl:grid-cols-[280px_1fr] gap-12 lg:gap-14 2xl:gap-20 items-start">
          {/* Sticky TOC */}
          <aside className="hidden lg:block sticky top-32 2xl:top-36 pt-2">
            <nav className="relative flex flex-col">
              {TOC_ITEMS.map((item, idx) => {
                const isActive = idx === activeIdx;
                const isPassed = idx < activeIdx;
                const isLast = idx === TOC_ITEMS.length - 1;
                return (
                  <div key={item.id} className="relative flex flex-col">
                    <a
                      href={`#${item.id}`}
                      className="group flex items-baseline gap-3 2xl:gap-3.5 py-1"
                    >
                      <span
                        className={`font-label text-[11px] 2xl:text-[12.5px] font-medium transition-colors ${
                          isActive || isPassed
                            ? "text-[#f3b23a]"
                            : "text-white/35 group-hover:text-white/60"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`font-heading text-[20px] 2xl:text-[23px] leading-snug transition-colors ${
                          isActive
                            ? "text-white"
                            : isPassed
                            ? "text-white/75"
                            : "text-white/35 group-hover:text-white/65"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                    {!isLast && (
                      <div className="relative ml-[14px] 2xl:ml-[16px] my-1.5 w-px h-[46px] 2xl:h-[58px] bg-white/15 overflow-hidden">
                        <div
                          className="absolute inset-x-0 top-0 bottom-0 bg-[#f3b23a] origin-top"
                          style={{
                            transform: `scaleY(${(progresses[idx] ?? 0).toFixed(4)})`,
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>
          </aside>

          {/* Right Content */}
          <div className="min-w-0 w-full space-y-24 2xl:space-y-32">
            {/* //01 What This Area Covers */}
            <div id="overview" className="scroll-mt-28 space-y-6">
              <div className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
                <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                  <div className="grid grid-cols-[auto_1fr] items-stretch">
                    <div className="px-6 2xl:px-8 py-4 2xl:py-5 flex items-center gap-3 border-r border-[#2e2e2e]">
                      <img loading="lazy" decoding="async"
                        src="/images/ironwall-mark.png"
                        alt=""
                        className="w-[16px] h-[16px] 2xl:w-[20px] 2xl:h-[20px] object-contain shrink-0"
                      />
                      <h2 className="font-heading text-[26px] sm:text-[29px] 2xl:text-[35px] leading-tight text-white/95 font-normal">
                        What This Area Covers
                      </h2>
                    </div>
                    <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                  </div>
                  <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />
                  <div className="p-6 md:p-8 2xl:p-10 space-y-4">
                    {data.coversParagraphs.map((p, i) => (
                      <p
                        key={i}
                        className="text-[16px] 2xl:text-[18.5px] leading-[1.7] text-white/75"
                      >
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* //02 The Major Rules */}
            <div id="major-rules" className="scroll-mt-28 space-y-8 2xl:space-y-10">
              <div>
                <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                  Threat Scope
                </div>
                <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.08] text-white font-normal">
                  Key Attack Vectors
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                {data.majorRules.map((rule) => (
                  <div
                    key={rule.code}
                    className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02] flex"
                  >
                    <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                      <div className="grid grid-cols-[auto_1fr] items-stretch">
                        <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 flex items-baseline gap-2.5 border-r border-[#2e2e2e]">
                          <span className="font-label text-[10.5px] 2xl:text-[12px] text-[#f3b23a] shrink-0">
                            {rule.code}
                          </span>
                          <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/95 font-normal">
                            {rule.title}
                          </h3>
                        </div>
                        <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                      </div>
                      <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />
                      <div className="grid grid-cols-[1fr_14px] items-stretch flex-1">
                        <div className="px-5 2xl:px-6 py-5 2xl:py-6 flex items-center border-r border-[#2e2e2e]">
                          <p className="text-[15px] 2xl:text-[17px] leading-[1.55] text-white/65">
                            {rule.desc}
                          </p>
                        </div>
                        <div className="bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* //03 What a Violation Looks Like (Animated 3-col enforcement window) */}
            <div id="violation-example" className="scroll-mt-28 space-y-8 2xl:space-y-10">
              <div>
                <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                  Live Firewall
                </div>
                <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.08] text-white font-normal">
                  What a Blocked Threat Looks Like
                </h2>
                <p className="text-[16px] 2xl:text-[18.5px] leading-[1.6] text-white/65 mt-3 max-w-[680px] 2xl:max-w-[800px]">
                  Detection packs cover common attack families. Add your own
                  rules in Rules Studio and Sentinel 3.0 evaluates them on the
                  same request.
                </p>
              </div>

              <div className="p-[4px] sm:p-[8px] 2xl:p-[10px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
                <div className="relative rounded-[10px] border border-[#343434] bg-[#1a1a1a] overflow-hidden grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#2e2e2e]">
                  {/* Arrow Connector 1 */}
                  <div className="hidden lg:flex absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] 2xl:w-[40px] 2xl:h-[40px] rounded-[4px] border border-white/[0.12] bg-[#1e1e1e] items-center justify-center text-[#f3b23a] font-label text-[14px] 2xl:text-[16px]">
                    →
                  </div>
                  {/* Arrow Connector 2 */}
                  <div className="hidden lg:flex absolute left-2/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] 2xl:w-[40px] 2xl:h-[40px] rounded-[4px] border border-white/[0.12] bg-[#1e1e1e] items-center justify-center text-[#f3b23a] font-label text-[14px] 2xl:text-[16px]">
                    →
                  </div>

                  {/* Col 1: AI-DRAFT macOS Window */}
                  <div className="p-3.5 sm:p-5 md:p-8 2xl:p-10 flex items-center justify-center">
                    <div className="w-full rounded-[6px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                      <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] flex items-center gap-1.5">
                        <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      </div>
                      <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#2e2e2e] flex items-center gap-2 font-label text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/65">
                        <img loading="lazy" decoding="async"
                          src="/images/assets/ai-scan.svg"
                          alt=""
                          className="w-[13px] h-[13px] 2xl:w-[16px] 2xl:h-[16px] object-contain opacity-80 shrink-0"
                        />
                        <span>AI-Draft</span>
                      </div>
                      <div className="p-3.5 sm:p-4 2xl:p-5 font-label text-[13px] 2xl:text-[15px] leading-[1.6] text-white/85">
                        <div className="text-white/40 mb-1.5">Composed {"{"}</div>
                        <p className="min-h-[6em] [overflow-wrap:anywhere]">
                          <GlitchText text={`“${data.aiDraft}“`} delay={0} />
                        </p>
                        <div className="text-white/40 mt-1.5">{"}"}</div>
                      </div>
                    </div>
                  </div>

                  {/* Col 2: ANCHOR SCAN Double-Bordered Stacked Card */}
                  <div className="p-3.5 sm:p-5 md:p-8 2xl:p-10 flex items-center justify-center">
                    <div className="w-full p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] border border-[#343434] bg-[#1c1c1c] overflow-hidden divide-y divide-[#2e2e2e] font-label text-[13px] 2xl:text-[15px]">
                        <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.07em] text-white/55">
                          Sentinel Scan
                        </div>
                        <div className="px-4 2xl:px-5 py-3 2xl:py-3.5 text-white/45">Verdict:</div>
                        <div className="px-4 2xl:px-5 py-3 2xl:py-3.5 text-white/95 font-medium">
                          <GlitchText text={data.verdict} delay={220} />
                        </div>
                        <div className="px-4 2xl:px-5 py-3 2xl:py-3.5 text-white/45">
                          Rule Cited:
                        </div>
                        <div className="px-4 2xl:px-5 py-3 2xl:py-3.5 text-white/90">
                          <GlitchText text={data.ruleCited} delay={340} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Col 3: SAFE OUTPUT Double-Bordered macOS Window */}
                  <div className="p-3.5 sm:p-5 md:p-8 2xl:p-10 flex items-center justify-center">
                    <div className="w-full p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[6px] border border-[#343434] bg-[#1c1c1c] overflow-hidden">
                        <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] flex items-center gap-1.5">
                          <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                          <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                          <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                        </div>
                        <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#2e2e2e] flex items-center gap-2 font-label text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/85">
                          <img loading="lazy" decoding="async"
                            src="/images/ironwall-mark.png"
                            alt=""
                            className="w-[13px] h-[13px] 2xl:w-[16px] 2xl:h-[16px] object-contain brightness-0 invert shrink-0"
                          />
                          <span>Safe Output</span>
                        </div>
                        <div className="p-3.5 sm:p-4 2xl:p-5 font-label text-[13px] 2xl:text-[15px] leading-[1.6] text-white/90">
                          <div className="text-white/40 mb-1.5">
                            Rewritten {"{"}
                          </div>
                          <p className="min-h-[6em] [overflow-wrap:anywhere]">
                            <GlitchText text={data.safeOutput} delay={480} />
                          </p>
                          <div className="text-white/40 mt-1.5">{"}"}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* //04 The Rulepack */}
            <div id="rulepack" className="scroll-mt-28 space-y-8 2xl:space-y-10">
              <div>
                <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                  Pre-Built Coverage
                </div>
                <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.08] text-white font-normal">
                  The Detection Pack
                </h2>
              </div>

              <div className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden grid grid-cols-1 md:grid-cols-2">
                  {data.rulepackItems.map((item, idx) => {
                    const isLeftCol = idx % 2 === 0;
                    const hasBottomDesktop = idx < data.rulepackItems.length - 2;
                    const hasBottomMobile = idx < data.rulepackItems.length - 1;
                    return (
                      <div
                        key={item.code}
                        className={`px-6 2xl:px-7 py-5 2xl:py-6 flex items-baseline gap-3.5 border-[#2e2e2e] ${
                          hasBottomMobile ? "border-b" : "border-b-0"
                        } ${hasBottomDesktop ? "md:border-b" : "md:border-b-0"} ${
                          isLeftCol ? "md:border-r" : "md:border-r-0"
                        }`}
                      >
                        <span className="font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.06em] text-[#f3b23a] shrink-0">
                          {item.code}
                        </span>
                        <h3 className="font-heading text-[23px] 2xl:text-[27px] leading-snug text-white/95 font-normal">
                          {item.label}
                        </h3>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Link
                href="/product/rules"
                className="group inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white/85 hover:text-[#f3b23a] transition-colors"
              >
                <span className="text-[#f3b23a]">→</span>
                <span>{data.rulepackCta}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Full-width Learn more strip */}
        {/* Mobile: architectural bordered card list */}
        <div className="sm:hidden relative z-10 max-w-[1380px] mx-auto pt-14">
          <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
            <div className="rounded-[9px] border border-[#343434] bg-[#1a1a1a] divide-y divide-[#2e2e2e] overflow-hidden">
              <div className="px-4 py-3 bg-[#161616] font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
                // Explore more
              </div>
              {[
                { href: "/teams", label: "Teams Overview" },
                { href: "/product/rules", label: "Rules" },
                { href: "/product/overview", label: "Product Overview" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group px-4 py-3.5 flex items-center justify-between gap-3 text-[15px] font-medium text-white/90 hover:bg-[#222222] transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="w-[24px] h-[24px] rounded-[5px] bg-[#ff7114] text-black flex items-center justify-center text-[12px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop / Tablet: original horizontal strip */}
        <div className="hidden sm:grid relative z-10 max-w-[1380px] 2xl:max-w-[1680px] mx-auto pt-24 md:pt-32 2xl:pt-36 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <span className="font-heading text-[18px] 2xl:text-[21px] text-white/40 font-normal">
            Explore more:
          </span>
          <Link
            href="/teams"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Teams Overview</span>
            <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
          <Link
            href="/product/rules"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Rules</span>
            <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
          <Link
            href="/product/overview"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Product Overview</span>
            <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection title="Every threat blocked before execution." elevated />

      <div className="relative z-20">
        <FooterSection />
      </div>
    </main>
  );
}
