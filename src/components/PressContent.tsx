"use client";

import React, { useEffect, useState } from "react";

const TOC_ITEMS = [
  { id: "all-press", code: "//01", label: "All Press" },
  { id: "boilerplate", code: "//02", label: "Boilerplate" },
  { id: "media", code: "//03", label: "Media" },
];

const BOILERPLATE_TEXT =
  "ZeroDrift is the Enforcement Runtime for AI. Its own post-trained SLM checks everything AI says against regulations, company policies, and security controls, then passes, fixes, blocks, or escalates every message before it's sent. Enterprises in financial services, insurance, and healthcare use ZeroDrift to make AI communications compliant by default. ZeroDrift is based in New York and backed by top AI investors with $10M in seed funding. Learn more at zerodrift.com";

const ALL_PRESS = [
  {
    title:
      "Exclusive: ZeroDrift applies small language model to prevent AI-generated compliance violations",
    source: "SiliconANGLE",
    date: "Aug 2026",
    href: "https://siliconangle.com/2026/08/11/exclusive-zerodrift-applies-small-language-model-prevent-ai-generated-compliance-violations/",
  },
  {
    title: "ZeroDrift raises $10 million to protect AI models from themselves",
    source: "TechCrunch",
    date: "Jun 2026",
    href: "https://techcrunch.com/2026/06/02/zerodrift-raises-10-million-to-protect-ai-models-from-themselves/",
  },
  {
    title:
      "How ZeroDrift aims to ease the financial services compliance headache",
    source: "Forbes",
    date: "Feb 2026",
    href: "https://www.forbes.com/sites/davidprosser/2026/02/10/how-zerodrift-aims-to-ease-the-financial-services-compliance-headache/",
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
    <section className="relative w-full bg-[#222222] text-white py-16 md:py-24 px-5 md:px-10">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-12 lg:gap-14 items-start">
        {/* Sticky Left Scroll-Progress TOC (Exact folder reference) */}
        <aside className="hidden lg:block sticky top-32 pt-2">
          <nav className="relative flex flex-col">
            {TOC_ITEMS.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              const isLast = idx === TOC_ITEMS.length - 1;
              return (
                <div key={item.id} className="relative flex flex-col">
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-3 py-1"
                  >
                    <span
                      className={`font-label text-[11px] font-medium transition-colors ${
                        isActive || isPassed
                          ? "text-[#f3b23a]"
                          : "text-white/35 group-hover:text-white/60"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[21px] leading-snug transition-colors ${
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
                    <div className="relative ml-[14px] my-1.5 w-px h-[56px] bg-white/15 overflow-hidden">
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
        <div className="min-w-0 w-full space-y-24">
          {/* //01 All Press */}
          <div id="all-press" className="scroll-mt-28 space-y-6">
            <h2 className="font-heading text-[34px] sm:text-[42px] leading-[1.06] text-white font-normal">
              All Press
            </h2>

            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden divide-y divide-[#2e2e2e]">
                {ALL_PRESS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group grid grid-cols-1 md:grid-cols-[1fr_140px_110px_56px] items-center hover:bg-[#222222] transition-colors"
                  >
                    <div className="px-6 py-5 flex items-start gap-3 md:border-r border-[#2e2e2e]">
                      <span className="font-label text-[12px] text-[#f3b23a] mt-1 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                      <span className="text-[15.5px] leading-[1.45] text-white/90 group-hover:text-white transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <div className="px-6 md:px-4 pb-2 md:py-5 font-label text-[12px] uppercase tracking-[0.05em] text-white/55 md:border-r border-[#2e2e2e]">
                      {item.source}
                    </div>
                    <div className="px-6 md:px-4 pb-5 md:py-5 font-label text-[12px] text-white/45 md:border-r border-[#2e2e2e]">
                      {item.date}
                    </div>
                    <div className="hidden md:flex items-center justify-center py-5 text-[#f3b23a] transition-transform duration-200 group-hover:translate-x-0.5">
                      ↗
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* //02 Boilerplate */}
          <div id="boilerplate" className="scroll-mt-28 space-y-6">
            <h2 className="font-heading text-[34px] sm:text-[42px] leading-[1.06] text-white font-normal">
              Boilerplate
            </h2>

            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                <div className="px-6 py-3 bg-[#1c1c1c] border-b border-[#2e2e2e] flex items-center justify-between gap-4">
                  <span className="font-label text-[10.5px] uppercase tracking-[0.08em] text-white/45">
                    About ZeroDrift
                  </span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="h-[34px] px-4 rounded-[4px] border border-[#3a3a3a] bg-[#222222] hover:bg-[#2a2a2a] hover:border-white/25 text-[12.5px] font-medium text-white/90 transition-colors cursor-pointer"
                  >
                    {copied ? "Copied!" : "Copy to clipboard"}
                  </button>
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-[16.5px] leading-[1.7] text-white/80 w-full">
                    ZeroDrift is the Enforcement Runtime for AI. Its own
                    post-trained SLM checks everything AI says against
                    regulations, company policies, and security controls, then
                    passes, fixes, blocks, or escalates every message before
                    it&apos;s sent. Enterprises in financial services, insurance,
                    and healthcare use ZeroDrift to make AI communications
                    compliant by default. ZeroDrift is based in New York and
                    backed by top AI investors with $10M in seed funding. Learn
                    more at{" "}
                    <a
                      href="https://www.zerodrift.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f3b23a] hover:underline"
                    >
                      zerodrift.com
                    </a>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* //03 Media */}
          <div id="media" className="scroll-mt-28 space-y-6">
            <h2 className="font-heading text-[34px] sm:text-[42px] leading-[1.06] text-white font-normal">
              Media
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {/* //A Media Contact */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex">
                <div className="w-full rounded-[6px] border border-[#343434] bg-[#222222] overflow-hidden flex flex-col">
                  <div className="px-5 py-2.5 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
                    //A
                  </div>
                  <div className="px-5 py-6 border-b border-[#2e2e2e] flex-1">
                    <h3 className="font-heading text-[26px] leading-tight text-white font-normal">
                      Media Contact
                    </h3>
                    <p className="text-[14.5px] leading-[1.55] text-white/60 mt-2">
                      Press inquiries, interviews, and commentary from the
                      ZeroDrift team.
                    </p>
                  </div>
                  <div className="px-5 py-5 bg-[#1c1c1c]">
                    <a
                      href="mailto:press@zerodrift.ai"
                      className="group w-fit inline-flex items-center gap-2.5 h-[44px] px-5 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[13.5px] font-medium transition-colors"
                    >
                      <span>Contact us</span>
                      <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-white text-[11px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </a>
                  </div>
                </div>
              </div>

              {/* //B Logo Kit */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex">
                <div className="w-full rounded-[6px] border border-[#343434] bg-[#222222] overflow-hidden flex flex-col">
                  <div className="px-5 py-2.5 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
                    //B
                  </div>
                  <div className="px-5 py-6 border-b border-[#2e2e2e] flex-1">
                    <h3 className="font-heading text-[26px] leading-tight text-white font-normal">
                      Logo Kit
                    </h3>
                    <p className="text-[14.5px] leading-[1.55] text-white/60 mt-2">
                      Official ZeroDrift wordmarks, icons, and brand assets for
                      editorial use.
                    </p>
                  </div>
                  <div className="px-5 py-5 bg-[#1c1c1c]">
                    <a
                      href="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2cb3979761a0867003_logo.svg"
                      download="zerodrift-logo.svg"
                      className="w-fit inline-flex items-center justify-center gap-2 h-[44px] px-5 rounded-[4px] border border-[#3a3a3a] bg-[#222222] hover:bg-[#2a2a2a] hover:border-white/25 text-white text-[13.5px] font-medium transition-colors"
                    >
                      <span>Download</span>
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
