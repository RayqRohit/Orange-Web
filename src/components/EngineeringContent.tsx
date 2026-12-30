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
    title: "What's Slowing Engineering",
    bullets: [
      "Compliance review per deployment",
      "Custom guardrails per AI system",
      "Inconsistent controls across teams",
      "Slow rollout of new AI features",
      "No standard observability for AI behavior",
      "Reinventing compliance per use case",
    ],
  },
  {
    code: "//B",
    title: "What Engineering Needs",
    bullets: [
      "One enforcement layer, approved once",
      "One API call for any LLM output",
      "Consistent policy across the stack",
      "Fast, governed deployment",
      "Built-in logs, metrics, and traces",
      "Pre-built rulepacks ready to go",
    ],
  },
];

const WHAT_YOU_GET = [
  {
    code: "//A",
    title: "Enforcement API",
    desc: "One POST per output. Every response validated, logged, and tied to an evidence ID.",
  },
  {
    code: "//B",
    title: "Any Model, Any Vendor",
    desc: "Works on the output, so it works with OpenAI, Anthropic, open models, and internal models.",
  },
  {
    code: "//C",
    title: "SDKs and APIs",
    desc: "OpenAPI Spec / Generate a typed client in Python, TypeScript, Go, or Java. No SDK release cycle to wait on.",
  },
  {
    code: "//D",
    title: "Agent Framework Support",
    desc: "Any Agent Framework / One HTTP call fits any agent loop or orchestration layer.",
  },
  {
    code: "//E",
    title: "Observability",
    desc: "Every verdict, rule, and rewrite logged in Command with an evidence ID.",
  },
  {
    code: "//F",
    title: "Enterprise Deployment",
    desc: "VPC, SSO, audit logs, and enterprise controls ready for procurement.",
  },
];

const USE_CASES = [
  {
    code: "//A",
    title: "AI Agents",
    desc: "Add enforcement to agent frameworks and multi-step workflows.",
  },
  {
    code: "//B",
    title: "Copilots and Assistants",
    desc: "Wrap copilots and assistants with policy controls without rebuilding.",
  },
  {
    code: "//C",
    title: "RAG and Search Systems",
    desc: "Govern outputs from RAG pipelines and AI-powered search.",
  },
  {
    code: "//D",
    title: "Internal AI Tools",
    desc: "Enforce policy on internal AI tools used across teams.",
  },
  {
    code: "//E",
    title: "Customer-Facing AI Apps",
    desc: "Add enforcement to customer chatbots, agents, and apps.",
  },
  {
    code: "//F",
    title: "Third-Party AI Integrations",
    desc: "Govern AI vendors deployed across the organization.",
  },
];

export default function EngineeringContent() {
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
              Compliance shouldn&apos;t block AI velocity.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.58] text-white/55 max-w-[680px] 2xl:max-w-[800px] mb-10 2xl:mb-12">
              Engineering teams are building AI faster than compliance can review
              it, and every new agent, copilot, or integration triggers another
              review cycle. Ironwall AI gives engineering one enforcement layer that
              compliance approves once, so teams can ship without re-reviewing
              every change.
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
              Compliance enforcement that fits into any AI stack.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[720px] mb-10 2xl:mb-12">
              Ironwall AI is built for engineering teams: drop-in, vendor-neutral,
              and observable.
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
              Enforcement for every AI workflow engineering builds.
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
