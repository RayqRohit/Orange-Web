"use client";

import React, { useEffect, useState } from "react";

const TOC_ITEMS = [
  { id: "why-it-matters", code: "//01", label: "Why It Matters" },
  { id: "what-you-get", code: "//02", label: "What You Get" },
  { id: "use-cases", code: "//03", label: "Use Cases" },
];

const RISK_CARDS = [
  {
    code: "//A",
    title: "What Breaks",
    bullets: [
      "Volume of AI-generated messages",
      "Speed of agent-driven communication",
      "New surfaces outside archive coverage",
      "Manual review at scale",
      "Lack of citation and explanation",
      "Post-send violations becoming evidence",
    ],
  },
  {
    code: "//B",
    title: "What Compliance Teams Need",
    bullets: [
      "Real-time enforcement",
      "Decisions before delivery",
      "Coverage across every AI surface",
      "Automated rewrites and blocks",
      "Rule-cited evidence for every decision",
      "Pre-send enforcement of every output",
    ],
  },
];

const WHAT_YOU_GET = [
  {
    code: "//A",
    title: "Real-time Enforcement",
    desc: "Validate, rewrite, or block AI-generated communication before delivery.",
  },
  {
    code: "//B",
    title: "Rule Citations",
    desc: "Every decision cites the regulation, firm policy, or rule that triggered it.",
  },
  {
    code: "//C",
    title: "Evidence and Audit Logs",
    desc: "Every verdict, rewrite, and block logged with full context for review.",
  },
  {
    code: "//D",
    title: "Approvals and Escalations",
    desc: "Route high-risk outputs to supervisors for review and approval.",
  },
  {
    code: "//E",
    title: "Policy Management",
    desc: "Upload, edit, and version firm policies, restricted lists, and approved language.",
  },
  {
    code: "//F",
    title: "Exam and Audit Readiness",
    desc: "Export evidence packs for regulators, auditors, and internal reviewers.",
  },
];

const USE_CASES = [
  {
    code: "//A",
    title: "AI Agents and Chatbots",
    desc: "Enforce policy on every customer-facing AI response.",
  },
  {
    code: "//B",
    title: "Advisor and Agent Copilots",
    desc: "Validate AI-drafted messages before they reach customers.",
  },
  {
    code: "//C",
    title: "Marketing and Content",
    desc: "Review AI-generated campaign language before publication.",
  },
  {
    code: "//D",
    title: "Disclosures and Documents",
    desc: "Require approved disclaimers across regulated content.",
  },
  {
    code: "//E",
    title: "Restricted List Enforcement",
    desc: "Enforce restricted products, issuers, watch lists, and policies in real time.",
  },
  {
    code: "//F",
    title: "Internal AI Tools",
    desc: "Govern internal copilots, summaries, and employee agents.",
  },
];

export default function ComplianceContent() {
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
    <section className="w-full bg-[#222222] text-white py-14 sm:py-20 md:py-28 2xl:py-32 px-3.5 sm:px-5 md:px-10 2xl:px-14">
      <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] 2xl:grid-cols-[290px_1fr] gap-12 lg:gap-16 2xl:gap-20 items-start">
        {/* Sticky Left TOC Rail */}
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
                      className={`font-label text-[11px] 2xl:text-[12.5px] font-medium ${
                        isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[17px] 2xl:text-[20px] leading-snug transition-colors ${
                        isActive
                          ? "text-white"
                          : isPassed
                          ? "text-white/75"
                          : "text-white/40 group-hover:text-white/75"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                  {!isLast && (
                    <div className="relative w-px h-[56px] 2xl:h-[68px] ml-[9px] 2xl:ml-[10px] my-1 bg-white/15">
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

        {/* Right Content Column */}
        <div className="min-w-0 w-full space-y-20 md:space-y-36 2xl:space-y-44">
          {/* ===== //01 WHY IT MATTERS ===== */}
          <div id="why-it-matters" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] 2xl:text-[56px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[820px] 2xl:max-w-[980px]">
              Compliance was built to catch violations. AI moves too fast for
              review after delivery.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.58] text-white/55 max-w-[680px] 2xl:max-w-[800px] mb-10 2xl:mb-12">
              Every AI deployment in the firm generates new regulated
              communication. Manual supervision and post-send archives can&apos;t
              keep up with the volume, the speed, or the number of new surfaces.
              Security teams need enforcement before delivery, not just evidence
              after the fact.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
              {RISK_CARDS.map((card) => (
                <div
                  key={card.code}
                  className="p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[6px] 2xl:rounded-[8px] border border-white/[0.08] bg-[#1e1e1e] overflow-hidden flex flex-col">
                    <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-white/[0.07] bg-[#1b1b1b] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    </div>
                    <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-white/[0.07] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                      Compliance
                    </div>
                    <div className="px-4 2xl:px-5 py-3.5 2xl:py-4 border-b border-white/[0.07] flex items-baseline gap-2 2xl:gap-2.5">
                      <span className="font-label text-[11px] 2xl:text-[12.5px] text-[#f3b23a] shrink-0">
                        {card.code}
                      </span>
                      <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-tight text-white/90 font-normal">
                        {card.title}
                      </h3>
                    </div>
                    <div className="h-[8px] 2xl:h-[10px] w-full border-b border-white/[0.07] bg-[#1a1a1a]/60" />
                    <div className="flex flex-col divide-y divide-white/[0.07] flex-1">
                      {card.bullets.map((b) => (
                        <div
                          key={b}
                          className="px-4 2xl:px-5 py-3.5 2xl:py-4 flex items-start gap-2.5 2xl:gap-3 font-label text-[13px] 2xl:text-[15px] leading-[1.45] text-white/65"
                        >
                          <span className="text-[#f3b23a] text-[12px] 2xl:text-[14px] pt-[1px]">→</span>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== //02 WHAT YOU GET (Unified 3x2 ruled grid) ===== */}
          <div id="what-you-get" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[780px] 2xl:max-w-[940px]">
              Enforcement, evidence, and oversight in one platform.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[720px] mb-10 2xl:mb-12">
              Ironwall AI gives security teams the controls and visibility they
              need to govern AI communication across the firm.
            </p>

            <div className="p-[8px] 2xl:p-[10px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {WHAT_YOU_GET.map((item, idx) => (
                  <div
                    key={item.code}
                    className={`p-6 md:p-7 2xl:p-9 border-[#343434] flex flex-col ${
                      idx < 3 ? "lg:border-b" : "lg:border-b-0"
                    } ${idx < 4 ? "md:border-b" : "md:border-b-0"} ${
                      idx % 2 === 0 ? "md:border-r" : "md:border-r-0"
                    } ${(idx + 1) % 3 !== 0 ? "lg:border-r" : "lg:border-r-0"} ${
                      idx < 5 ? "border-b" : "border-b-0"
                    }`}
                  >
                    <div className="flex items-baseline gap-2 2xl:gap-2.5 mb-2.5 2xl:mb-3">
                      <span className="font-label text-[10px] 2xl:text-[11.5px] text-[#f3b23a] shrink-0">
                        {item.code}
                      </span>
                      <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/90 font-normal">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.55] text-white/55 pl-[24px] 2xl:pl-[28px]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //03 USE CASES (Unified 3x2 ruled grid) ===== */}
          <div id="use-cases" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[780px] 2xl:max-w-[940px]">
              One enforcement layer for every regulated AI communication surface.
            </h2>

            <div className="p-[8px] 2xl:p-[10px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {USE_CASES.map((uc, idx) => (
                  <div
                    key={uc.code}
                    className={`p-6 md:p-7 2xl:p-9 border-[#343434] flex flex-col ${
                      idx < 3 ? "lg:border-b" : "lg:border-b-0"
                    } ${idx < 4 ? "md:border-b" : "md:border-b-0"} ${
                      idx % 2 === 0 ? "md:border-r" : "md:border-r-0"
                    } ${(idx + 1) % 3 !== 0 ? "lg:border-r" : "lg:border-r-0"} ${
                      idx < 5 ? "border-b" : "border-b-0"
                    }`}
                  >
                    <div className="flex items-baseline gap-2 2xl:gap-2.5 mb-2.5 2xl:mb-3">
                      <span className="font-label text-[10px] 2xl:text-[11.5px] text-[#f3b23a] shrink-0">
                        {uc.code}
                      </span>
                      <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/90 font-normal">
                        {uc.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.55] text-white/55 pl-[24px] 2xl:pl-[28px]">
                      {uc.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
