"use client";

import React, { useEffect, useState } from "react";

const TOC_ITEMS = [
  { id: "all-press", code: "//01", label: "All Press" },
  { id: "boilerplate", code: "//02", label: "Boilerplate" },
  { id: "media", code: "//03", label: "Media" },
];

const BOILERPLATE_TEXT =
  "Ironwall AI is the real-time AI Firewall and Red-Teaming Platform. Powered by Sentinel 3.0, it inspects prompts, retrieved documents, model outputs, and agent tool calls to stop prompt injections, jailbreaks, and secret leaks before they execute. Security and engineering teams deploy Ironwall AI via a single API or inline inside their VPC. Based in New York and backed by $10M in seed funding. Learn more at ironwall.ai";

const ALL_PRESS = [
  {
    title:
      "Exclusive: Ironwall AI uses a specialized small language model to block prompt injections in real time",
    source: "SiliconANGLE",
    date: "Aug 2026",
    href: "https://siliconangle.com/",
  },
  {
    title: "Ironwall AI raises $10 million to stop LLM data leaks and jailbreaks",
    source: "TechCrunch",
    date: "Jun 2026",
    href: "https://techcrunch.com/",
  },
  {
    title:
      "How Ironwall AI gives security teams visibility across every AI agent",
    source: "Forbes",
    date: "Feb 2026",
    href: "https://www.forbes.com/",
  },
];

export default function PressContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );
  const [copied, setCopied] = useState(false);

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

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BOILERPLATE_TEXT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="relative w-full bg-[#222222] text-white py-16 md:py-24 2xl:py-28 px-5 md:px-10 2xl:px-14">
      <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-[230px_1fr] 2xl:grid-cols-[280px_1fr] gap-12 lg:gap-14 2xl:gap-20 items-start">
        {/* Sticky Left Scroll-Progress TOC (Exact folder reference) */}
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
                      className={`font-heading text-[21px] 2xl:text-[24px] leading-snug transition-colors ${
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
                    <div className="relative ml-[14px] 2xl:ml-[16px] my-1.5 w-px h-[56px] 2xl:h-[68px] bg-white/15 overflow-hidden">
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
          {/* //01 All Press */}
          <div id="all-press" className="scroll-mt-28 space-y-6 2xl:space-y-8">
            <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal">
              All Press
            </h2>

            <div className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden divide-y divide-[#2e2e2e]">
                {ALL_PRESS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-1 md:grid-cols-[1fr_140px_110px_56px] 2xl:grid-cols-[1fr_170px_130px_68px] items-center hover:bg-[#222222] transition-colors"
                  >
                    <div className="px-6 2xl:px-7 py-5 2xl:py-6 flex items-start gap-3 md:border-r border-[#2e2e2e]">
                      <span className="font-label text-[12px] 2xl:text-[14px] text-[#f3b23a] mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                      <span className="text-[15.5px] 2xl:text-[18px] leading-[1.45] text-white/90 group-hover:text-white transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <div className="px-6 md:px-4 2xl:px-6 pb-2 md:py-5 2xl:py-6 font-label text-[12px] 2xl:text-[14px] uppercase tracking-[0.05em] text-white/55 md:border-r border-[#2e2e2e]">
                      {item.source}
                    </div>
                    <div className="px-6 md:px-4 2xl:px-6 pb-5 md:py-5 2xl:py-6 font-label text-[12px] 2xl:text-[14px] text-white/45 md:border-r border-[#2e2e2e]">
                      {item.date}
                    </div>
                    <div className="hidden md:flex items-center justify-center py-5 2xl:py-6 text-[#f3b23a] 2xl:text-[18px] transition-transform duration-200 group-hover:translate-x-0.5">
                      ↗
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* //02 Boilerplate */}
          <div id="boilerplate" className="scroll-mt-28 space-y-6 2xl:space-y-8">
            <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal">
              Boilerplate
            </h2>

            <div className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                <div className="px-6 2xl:px-7 py-3 2xl:py-4 bg-[#1c1c1c] border-b border-[#2e2e2e] flex items-center justify-between gap-4">
                  <span className="font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.08em] text-white/45">
                    About Ironwall AI
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="h-[34px] 2xl:h-[40px] px-4 2xl:px-5 rounded-[4px] border border-[#3a3a3a] bg-[#222222] hover:bg-[#2a2a2a] hover:border-white/25 text-[12.5px] 2xl:text-[14.5px] font-medium text-white/90 transition-colors cursor-pointer"
                  >
                    {copied ? "Copied!" : "Copy Bio"}
                  </button>
                </div>
                <div className="p-6 md:p-8 2xl:p-10">
                  <p className="text-[16.5px] 2xl:text-[19px] leading-[1.7] text-white/80 w-full">
                    Ironwall AI is the real-time AI Firewall and Red-Teaming
                    Platform. Powered by Sentinel 3.0, it inspects prompts,
                    retrieved documents, model outputs, and agent tool calls to
                    stop prompt injections, jailbreaks, and secret leaks before
                    they execute. Security and engineering teams deploy Ironwall
                    AI via a single API or inline inside their VPC. Based in New
                    York and backed by $10M in seed funding. Learn more at{" "}
                    <a
                      href="https://ironwall.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f3b23a] hover:underline"
                    >
                      ironwall.ai
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* //03 Media */}
          <div id="media" className="scroll-mt-28 space-y-6 2xl:space-y-8">
            <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal">
              Media
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 2xl:gap-6">
              {/* //A Media Contact */}
              <div className="p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex">
                <div className="w-full rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#222222] overflow-hidden flex flex-col">
                  <div className="px-5 2xl:px-6 py-2.5 2xl:py-3 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.08em] text-[#f3b23a]">
                    //A
                  </div>
                  <div className="px-5 2xl:px-6 py-6 2xl:py-7 border-b border-[#2e2e2e] flex-1">
                    <h3 className="font-heading text-[26px] 2xl:text-[31px] leading-tight text-white font-normal">
                      Media Contact
                    </h3>
                    <p className="text-[14.5px] 2xl:text-[17px] leading-[1.55] text-white/60 mt-2">
                      Press inquiries, interviews, and commentary from the
                      Ironwall AI team.
                    </p>
                  </div>
                  <div className="px-5 2xl:px-6 py-5 2xl:py-6 bg-[#1c1c1c]">
                    <a
                      href="mailto:press@ironwall.ai"
                      className="group w-fit inline-flex items-center gap-2.5 h-[44px] 2xl:h-[50px] px-5 2xl:px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[13.5px] 2xl:text-[15.5px] font-medium whitespace-nowrap transition-colors"
                    >
                      <span>Email Press</span>
                      <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-black text-white text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* //B Logo Kit */}
              <div className="p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex">
                <div className="w-full rounded-[6px] 2xl:rounded-[8px] border border-[#343434] bg-[#222222] overflow-hidden flex flex-col">
                  <div className="px-5 2xl:px-6 py-2.5 2xl:py-3 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.08em] text-[#f3b23a]">
                    //B
                  </div>
                  <div className="px-5 2xl:px-6 py-6 2xl:py-7 border-b border-[#2e2e2e] flex-1">
                    <h3 className="font-heading text-[26px] 2xl:text-[31px] leading-tight text-white font-normal">
                      Logo Kit
                    </h3>
                    <p className="text-[14.5px] 2xl:text-[17px] leading-[1.55] text-white/60 mt-2">
                      Official Ironwall AI wordmarks, icons, and brand assets
                      for editorial use.
                    </p>
                  </div>
                  <div className="px-5 2xl:px-6 py-5 2xl:py-6 bg-[#1c1c1c]">
                    <a
                      href="/images/ironwall-logo.webp"
                      download="ironwall-logo.webp"
                      className="w-fit inline-flex items-center justify-center gap-2 h-[44px] 2xl:h-[50px] px-5 2xl:px-6 rounded-[4px] border border-[#3a3a3a] bg-[#222222] hover:bg-[#2a2a2a] hover:border-white/25 text-white text-[13.5px] 2xl:text-[15.5px] font-medium whitespace-nowrap transition-colors"
                    >
                      <span>Download Kit</span>
                      <span className="text-[#f3b23a]">↓</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
