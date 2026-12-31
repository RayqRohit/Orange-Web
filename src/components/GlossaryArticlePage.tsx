"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export type GlossaryArticleData = {
  breadcrumb: string;
  heroTitle: string;
  heroSubtitle?: string;
  defTitle: string;
  defBody: string;
  howEyebrow: string;
  howHeading: string;
  howSteps: { code: string; title: string; desc: string }[];
  howNote?: string;
  notEyebrow: string;
  notHeading: string;
  notItems: { code: string; title: string; desc: string }[];
  whyLabel: string;
  whyHeading: string;
  whyStats?: { value: string; desc: string; source: string }[];
  whyBody: string;
  faqs: { q: string; a: string }[];
};

export default function GlossaryArticlePage({
  data,
}: {
  data: GlossaryArticleData;
}) {
  const tocItems = [
    { id: "definition", code: "//01", label: "Definition" },
    { id: "how-it-works", code: "//02", label: "How it works" },
    { id: "what-it-is-not", code: "//03", label: "What it is not" },
    { id: "why-now", code: "//04", label: data.whyLabel },
    { id: "faq", code: "//05", label: "FAQ" },
  ];

  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    tocItems.map(() => 0)
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const next = tocItems.map(() => 0);
      let active = 0;
      tocItems.forEach((item, idx) => {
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO (Exact /glossary/ai-security-glossary 5-track hairline grid) ===== */}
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
            {/* Row 1: Top spacer under navbar */}
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] 2xl:h-[310px] border-b border-white/[0.08]" />

            {/* Row 2: 16px horizontal hairline track */}
            <div className="hidden lg:block lg:col-span-5 h-[16px] border-b border-white/[0.08]" />

            {/* Row 3 Left (spanning Title + Description rows): Reference Index Card */}
            <div className="order-3 lg:order-none lg:row-span-3 px-4 py-2 lg:p-5 2xl:p-7 flex items-stretch 2xl:items-center">
              <div className="w-full rounded-[10px] 2xl:rounded-[12px] border border-white/[0.12] bg-[#161616]/85 backdrop-blur-md p-6 2xl:p-9 flex flex-col justify-between gap-6 2xl:gap-10">
                <div>
                  <div className="font-label text-[10px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3 2xl:mb-4">
                    // Reference Guide
                  </div>
                  <div className="font-heading text-[26px] 2xl:text-[38px] leading-[1.15] text-white font-normal mb-5 2xl:mb-6">
                    Every concept behind AI security.
                  </div>
                  <div className="space-y-3 2xl:space-y-4 border-t border-white/[0.08] pt-5 2xl:pt-6 font-label text-[12px] 2xl:text-[16.5px]">
                    {tocItems.map((item) => (
                      <a
                        key={item.id}
                        href={`#${item.id}`}
                        className="flex items-start gap-2.5 2xl:gap-3 text-white/80 hover:text-[#f3b23a] transition-colors"
                      >
                        <span className="text-[#f3b23a]">→</span>
                        <span>{item.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="border-t border-white/[0.08] pt-4 2xl:pt-6 flex flex-col gap-3">
                  <span className="text-white/40 block font-label text-[9.5px] 2xl:text-[12px] uppercase tracking-[0.07em]">
                    Categories
                  </span>
                  <div className="flex flex-wrap items-center gap-2 2xl:gap-2.5 font-label text-[10.5px] 2xl:text-[13px] text-white/80">
                    {["Ironwall AI", "Threats", "AI Firewall"].map((badge) => (
                      <span
                        key={badge}
                        className="px-2.5 2xl:px-3 py-1 2xl:py-1.5 rounded-[4px] border border-white/[0.1] bg-white/[0.04]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                  <Link
                    href="/glossary/ai-security-glossary"
                    className="mt-1 inline-flex items-center gap-2 font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.06em] text-white/55 hover:text-[#f3b23a] transition-colors w-fit"
                  >
                    <span>←</span>
                    <span>All Glossary Terms</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Vertical 16px hairline gutter */}
            <div className="hidden lg:block lg:row-span-3 border-x border-white/[0.08]" />

            {/* Row 3 Right: Breadcrumb + H1 Title */}
            <div className="order-1 lg:order-none lg:col-span-3 px-5 sm:px-6 md:px-10 2xl:px-14 pt-28 pb-6 lg:py-14 2xl:py-16 flex flex-col justify-center border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2 font-label text-[11px] 2xl:text-[13px] font-medium uppercase tracking-[0.06em] mb-3">
                <Link
                  href="/glossary/ai-security-glossary"
                  className="text-white/55 hover:text-white transition-colors"
                >
                  Glossary
                </Link>
                <span className="text-white/35">/</span>
                <span className="text-[#ff7114]">{data.breadcrumb}</span>
              </div>
              <h1 className="font-heading text-[38px] sm:text-[60px] md:text-[72px] 2xl:text-[96px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[820px] 2xl:max-w-[1040px]">
                {data.heroTitle}
              </h1>
            </div>

            {/* Row 4 Right: 16px horizontal track */}
            <div className="hidden lg:block lg:col-span-3 h-[16px] border-b border-white/[0.08]" />

            {/* Row 5 Middle: Description */}
            <div className="order-2 lg:order-none px-5 sm:px-6 md:px-10 2xl:px-14 py-5 lg:py-10 2xl:py-12 flex items-center">
              <p className="text-[16px] 2xl:text-[19px] leading-[1.6] text-white/70 max-w-[540px] 2xl:max-w-[660px]">
                {data.heroSubtitle ||
                  "Clear definitions behind prompt-injection defense, red-teaming, and the Ironwall AI firewall runtime."}
              </p>
            </div>

            {/* Vertical 16px gutter */}
            <div className="hidden lg:block border-x border-white/[0.08]" />

            {/* Row 5 Right: CTA Buttons */}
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
      <section className="relative w-full bg-[#222222] text-white py-10 sm:py-16 md:py-24 2xl:py-28 px-2.5 sm:px-5 md:px-10 2xl:px-14 overflow-x-clip">
        {/* Exact /glossary/ai-security-glossary background image (.glossary-bg) */}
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
        <div className="relative z-10 max-w-[1380px] 2xl:max-w-[1680px] mx-auto space-y-24 md:space-y-32 2xl:space-y-40">
          {/* Standalone Featured Definition Card (Independent above sticky TOC grid) */}
          <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] 2xl:grid-cols-[280px_1fr] gap-12 lg:gap-14 2xl:gap-20 items-start">
            <div className="hidden lg:block" />
            <div id="definition" className="scroll-mt-28">
              <div className="relative p-2 sm:p-4 md:p-7 2xl:p-9 rounded-[16px] 2xl:rounded-[18px] bg-[#191919]/95 border border-white/[0.06]">
                <Link
                  href="#how-it-works"
                  className="relative z-10 group w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col"
                >
                  <div className="grid grid-cols-[auto_1fr] items-stretch">
                    <div className="px-6 2xl:px-7 py-4 2xl:py-5 flex items-center gap-3 border-r border-[#2e2e2e]">
                      <img loading="lazy" decoding="async"
                        src="/images/ironwall-mark.png"
                        alt=""
                        className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] object-contain shrink-0"
                      />
                      <h2 className="font-heading text-[26px] sm:text-[29px] 2xl:text-[36px] leading-tight text-white/95 font-normal">
                        {data.defTitle}
                      </h2>
                    </div>
                    <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                  </div>
                  <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />
                  <div className="grid grid-cols-1 md:grid-cols-[1fr_86px] 2xl:grid-cols-[1fr_100px] items-stretch">
                    <div className="px-5 py-5 md:px-6 md:py-7 2xl:px-7 2xl:py-8 flex flex-col justify-center gap-4 md:border-r md:border-[#2e2e2e]">
                      {(() => {
                        const splitIdx = data.defBody.indexOf(". ");
                        if (splitIdx === -1) {
                          return (
                            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/70">
                              {data.defBody}
                            </p>
                          );
                        }
                        const first = data.defBody.slice(0, splitIdx + 1);
                        const rest = data.defBody.slice(splitIdx + 2);
                        return (
                          <>
                            <p className="text-[16.5px] sm:text-[17px] 2xl:text-[20px] leading-[1.6] text-white/70 max-w-[760px] 2xl:max-w-[900px]">
                              {first}
                            </p>
                            <p className="text-[16px] 2xl:text-[18.5px] leading-[1.6] text-white/55">
                              {rest}
                            </p>
                          </>
                        );
                      })()}
                    </div>
                    <div className="md:hidden border-t border-[#2e2e2e] px-5 py-4">
                      <span className="inline-flex items-center gap-2.5 h-[36px] px-3.5 rounded-[4px] bg-[#ff7114] group-hover:bg-[#ff8330] text-black text-[12.5px] font-medium transition-colors">
                        <span>Learn more</span>
                        <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[10px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                          →
                        </span>
                      </span>
                    </div>
                    <div className="hidden md:flex items-center justify-center p-4 bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]">
                      <span className="w-[36px] h-[36px] 2xl:w-[44px] 2xl:h-[44px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors flex items-center justify-center">
                        <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-full bg-black text-white flex items-center justify-center text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                          →
                        </span>
                      </span>
                    </div>
                  </div>
                </Link>
                <div
                  aria-hidden="true"
                  className="hidden md:block pointer-events-none absolute -inset-x-[1px] -bottom-[1px] h-[96px] z-30"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(34,34,34,0) 0%, rgba(34,34,34,0.35) 35%, rgba(34,34,34,0.85) 75%, #222222 100%)",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] 2xl:grid-cols-[280px_1fr] gap-12 lg:gap-14 2xl:gap-20 items-start">
            {/* Sticky Scroll-Progress TOC */}
            <aside className="hidden lg:block sticky top-32 2xl:top-36 pt-2">
              <nav className="relative flex flex-col">
                {tocItems.map((item, idx) => {
                  const isActive = idx === activeIdx;
                  const isPassed = idx < activeIdx;
                  const isLast = idx === tocItems.length - 1;
                  return (
                    <div key={item.id} className="relative flex flex-col">
                      <a
                        href={`#${item.id}`}
                        className="group flex items-baseline gap-3 2xl:gap-3.5 py-1"
                      >
                        <span
                          className={`font-label text-[11px] 2xl:text-[12.5px] font-medium transition-colors ${isActive || isPassed
                            ? "text-[#f3b23a]"
                            : "text-white/35 group-hover:text-white/60"
                            }`}
                        >
                          {item.code}
                        </span>
                        <span
                          className={`font-heading text-[20px] 2xl:text-[23px] leading-snug transition-colors ${isActive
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

            {/* Right Content Sections */}
            <div className="min-w-0 w-full space-y-24 2xl:space-y-32">
              {/* //01 How it works */}
              <div id="how-it-works" className="scroll-mt-28 space-y-8 2xl:space-y-10">
                <div>
                  <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                    {data.howEyebrow}
                  </div>
                  <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.08] text-white font-normal">
                    {data.howHeading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                  {data.howSteps.map((step) => (
                    <div
                      key={step.code}
                      className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02] flex"
                    >
                      <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                        {/* Top row: icon+title | empty #242424 fill cell */}
                        <div className="grid grid-cols-[auto_1fr] items-stretch">
                          <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 flex items-center gap-2.5 2xl:gap-3 border-r border-[#2e2e2e]">
                            <img loading="lazy" decoding="async"
                              src="/images/ironwall-mark.png"
                              alt=""
                              className="w-[14px] h-[14px] 2xl:w-[18px] 2xl:h-[18px] object-contain shrink-0"
                            />
                            <h3 className="font-heading text-[24px] 2xl:text-[28px] leading-[1.15] text-white/95 font-normal">
                              {step.title}
                            </h3>
                          </div>
                          <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                        </div>

                        {/* Thin horizontal hairline divider bar */}
                        <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />

                        {/* Bottom row: description | subtle double vertical gutter */}
                        <div className="grid grid-cols-[1fr_14px] items-stretch flex-1">
                          <div className="px-6 2xl:px-7 py-6 2xl:py-7 flex items-center border-r border-[#2e2e2e]">
                            <p className="text-[16px] 2xl:text-[18.5px] leading-[1.55] text-white/65">
                              {step.desc}
                            </p>
                          </div>
                          <div className="bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {data.howNote && (
                  <p className="text-[15.5px] 2xl:text-[18px] leading-[1.65] text-white/65 border-l-2 border-[#f3b23a]/60 pl-5">
                    {data.howNote}
                  </p>
                )}
              </div>

              {/* //03 What it is not */}
              <div id="what-it-is-not" className="scroll-mt-28 space-y-8 2xl:space-y-10">
                <div>
                  <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                    {data.notEyebrow}
                  </div>
                  <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.08] text-white font-normal">
                    {data.notHeading}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                  {data.notItems.map((item) => (
                    <div
                      key={item.code}
                      className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02] flex"
                    >
                      <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                        {/* Top row: icon+title | empty #242424 fill cell */}
                        <div className="grid grid-cols-[auto_1fr] items-stretch">
                          <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 flex items-center gap-2.5 2xl:gap-3 border-r border-[#2e2e2e]">
                            <img loading="lazy" decoding="async"
                              src="/images/ironwall-mark.png"
                              alt=""
                              className="w-[14px] h-[14px] 2xl:w-[18px] 2xl:h-[18px] object-contain shrink-0"
                            />
                            <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-[1.15] text-white/95 font-normal">
                              {item.title}
                            </h3>
                          </div>
                          <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                        </div>

                        {/* Thin horizontal hairline divider bar */}
                        <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />

                        {/* Bottom row: description | subtle double vertical gutter */}
                        <div className="grid grid-cols-[1fr_14px] items-stretch flex-1">
                          <div className="px-6 2xl:px-7 py-6 2xl:py-7 flex items-center border-r border-[#2e2e2e]">
                            <p className="text-[16px] 2xl:text-[18.5px] leading-[1.55] text-white/65">
                              {item.desc}
                            </p>
                          </div>
                          <div className="bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]" />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* //04 Why now / Why it matters */}
              <div id="why-now" className="scroll-mt-28 space-y-8 2xl:space-y-10">
                <div>
                  <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                    {data.whyLabel}
                  </div>
                  <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.08] text-white font-normal">
                    {data.whyHeading}
                  </h2>
                </div>

                {data.whyStats && data.whyStats.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                    {data.whyStats.map((stat) => (
                      <div
                        key={stat.value}
                        className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02] flex"
                      >
                        <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                          {/* Top row: icon+stat value | empty #242424 fill cell */}
                          <div className="grid grid-cols-[auto_1fr] items-stretch">
                            <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 flex items-center gap-2.5 2xl:gap-3 border-r border-[#2e2e2e]">
                              <img loading="lazy" decoding="async"
                                src="/images/ironwall-mark.png"
                                alt=""
                                className="w-[14px] h-[14px] 2xl:w-[18px] 2xl:h-[18px] object-contain shrink-0"
                              />
                              <h3 className="font-heading text-[24px] 2xl:text-[28px] leading-[1.15] text-white/95 font-normal">
                                {stat.value}
                              </h3>
                            </div>
                            <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                          </div>

                          {/* Thin horizontal hairline divider bar */}
                          <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />

                          {/* Bottom row: description + italic source | subtle double vertical gutter */}
                          <div className="grid grid-cols-[1fr_14px] items-stretch flex-1">
                            <div className="px-6 2xl:px-7 py-6 2xl:py-7 flex flex-col justify-between gap-4 border-r border-[#2e2e2e]">
                              <p className="text-[16px] 2xl:text-[18.5px] leading-[1.55] text-white/75">
                                {stat.desc}
                              </p>
                              <p className="text-[14.5px] 2xl:text-[16.5px] italic leading-[1.5] text-white/45">
                                {stat.source}
                              </p>
                            </div>
                            <div className="bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.7] text-white/75">
                  {data.whyBody}
                </p>
              </div>

              {/* //05 FAQ (Smooth CSS grid accordion) */}
              <div id="faq" className="scroll-mt-28 space-y-8 2xl:space-y-10">
                <div>
                  <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                    FAQ
                  </div>
                  <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.08] text-white font-normal">
                    Common questions.
                  </h2>
                </div>

                <div className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
                  <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden divide-y divide-[#2e2e2e]">
                    {data.faqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.q}>
                          <button
                            type="button"
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            className="w-full px-6 md:px-7 2xl:px-8 py-5 2xl:py-6 flex items-center justify-between gap-4 text-left hover:bg-[#222222] transition-colors cursor-pointer"
                          >
                            <span className="font-heading text-[21px] sm:text-[23px] 2xl:text-[27px] leading-snug text-white/95 font-normal">
                              {faq.q}
                            </span>
                            <span
                              className={`text-[#f3b23a] font-label text-[20px] 2xl:text-[24px] leading-none shrink-0 transition-transform duration-300 ${isOpen ? "rotate-45" : "rotate-0"
                                }`}
                            >
                              +
                            </span>
                          </button>
                          <div
                            className={`grid transition-all duration-300 ease-in-out ${isOpen
                              ? "grid-rows-[1fr] opacity-100"
                              : "grid-rows-[0fr] opacity-0"
                              }`}
                          >
                            <div className="overflow-hidden">
                              <p className="px-6 md:px-7 2xl:px-8 pb-6 2xl:pb-7 text-[15.5px] 2xl:text-[18px] leading-[1.65] text-white/70 w-full">
                                {faq.a}
                              </p>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Learn more strip */}
        {/* Mobile: architectural bordered card list */}
        <div className="sm:hidden max-w-[1380px] mx-auto pt-14">
          <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
            <div className="rounded-[9px] border border-[#343434] bg-[#1a1a1a] divide-y divide-[#2e2e2e] overflow-hidden">
              <div className="px-4 py-3 bg-[#161616] font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
                // Explore more
              </div>
              {[
                { href: "/product/overview", label: "Product Overview" },
                { href: "/security/sentinel", label: "Sentinel 3.0" },
                { href: "/product/firewall", label: "Firewall" },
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
        <div className="hidden sm:grid max-w-[1380px] 2xl:max-w-[1680px] mx-auto pt-24 md:pt-32 2xl:pt-36 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <span className="font-heading text-[18px] 2xl:text-[21px] text-white/40 font-normal">
            Explore more:
          </span>
          <Link
            href="/product/overview"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Product Overview</span>
            <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
          <Link
            href="/security/sentinel"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Sentinel 3.0</span>
            <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
          <Link
            href="/product/firewall"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Firewall</span>
            <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection title="Runtime security for modern AI." elevated />

      <div className="relative z-20">
        <FooterSection />
      </div>
    </main>
  );
}
