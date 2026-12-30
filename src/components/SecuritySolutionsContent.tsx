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
    title: "AI Security Risk",
    bullets: [
      "AI-generated messages scattered across teams, vendors, and surfaces",
      "Inconsistent communication controls per AI system",
      "No visibility into what AI is saying to customers or the public",
      "Compliance reviewing AI outputs case by case",
      "Slow rollout under communication risk",
      "No proof of AI communication behavior at scale",
    ],
  },
  {
    code: "//B",
    title: "What Security Teams Need",
    bullets: [
      "One view of every AI-generated message across the firm",
      "One policy layer governing every output across every AI",
      "Real-time monitoring of every AI message",
      "Pre-built rulepacks enforcing every communication regime automatically",
      "Fast, governed AI communication rollout",
      "Evidence and logs for every AI message sent by the firm",
    ],
  },
];

const WHAT_YOU_GET = [
  {
    code: "//A",
    title: "Restricted Data Controls",
    desc: "Detect and block MNPI, PHI, PII, credentials, and confidential data in AI outputs.",
  },
  {
    code: "//B",
    title: "High-Risk Output Blocking",
    desc: "Prevent unsafe AI outputs from reaching customers, employees, or external systems.",
  },
  {
    code: "//C",
    title: "Prompt Injection Defense",
    desc: "Defend AI systems against adversarial prompts and jailbreak attempts.",
  },
  {
    code: "//D",
    title: "Enterprise Deployment",
    desc: "VPC deployment, SSO, and enterprise security controls for regulated environments.",
  },
  {
    code: "//E",
    title: "Access and Identity",
    desc: "Role-based controls and identity-aware enforcement across AI systems.",
  },
  {
    code: "//F",
    title: "Audit and Evidence",
    desc: "Every decision logged with rule, recipient, and content context.",
  },
];

const USE_CASES = [
  {
    code: "//A",
    title: "MNPI and Confidential Data",
    desc: "Prevent material non-public information from leaving in AI outputs.",
  },
  {
    code: "//B",
    title: "PHI and Healthcare Data",
    desc: "Block protected health information from reaching unauthorized recipients.",
  },
  {
    code: "//C",
    title: "PII and Customer Data",
    desc: "Detect and block customer data exposure across AI communication.",
  },
  {
    code: "//D",
    title: "Credential Exposure",
    desc: "Block secrets, API keys, and credentials from appearing in AI outputs.",
  },
  {
    code: "//E",
    title: "Agent-to-Agent Security",
    desc: "Enforce controls on AI systems communicating with other AI systems.",
  },
  {
    code: "//F",
    title: "AI Incident Response",
    desc: "Investigate AI security events with full audit trails and evidence.",
  },
];

export default function SecuritySolutionsContent() {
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
                    <div className="relative w-px h-[56px] 2xl:h-[68px] ml-[9px] my-1 bg-white/15">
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
              AI is the fastest new data exfiltration surface in the enterprise.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.58] text-white/55 max-w-[680px] 2xl:max-w-[820px] mb-10 2xl:mb-12">
              Agents, copilots, and chatbots have access to restricted data,
              customer information, and internal systems, and they generate
              outbound communication every minute. Security teams need real-time
              controls on what AI is allowed to say.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
              {RISK_CARDS.map((card) => (
                <div
                  key={card.code}
                  className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[6px] border border-white/[0.08] bg-[#1e1e1e] overflow-hidden flex flex-col">
                    <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-white/[0.07] bg-[#1b1b1b] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    </div>
                    <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-white/[0.07] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                      Compliance
                    </div>
                    <div className="px-4 2xl:px-5 py-3.5 2xl:py-4 border-b border-white/[0.07] flex items-baseline gap-2">
                      <span className="font-label text-[11px] 2xl:text-[12.5px] text-[#f3b23a] shrink-0">
                        {card.code}
                      </span>
                      <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-tight text-white/90 font-normal">
                        {card.title}
                      </h3>
                    </div>
                    <div className="h-[8px] w-full border-b border-white/[0.07] bg-[#1a1a1a]/60" />
                    <div className="flex flex-col divide-y divide-white/[0.07] flex-1">
                      {card.bullets.map((b) => (
                        <div
                          key={b}
                          className="px-4 2xl:px-5 py-3.5 2xl:py-4 flex items-start gap-2.5 font-label text-[13px] 2xl:text-[15px] leading-[1.45] text-white/65"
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
              Real-time security controls for AI communication.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[740px] mb-10 2xl:mb-12">
              Ironwall AI gives security teams the enforcement layer they need to
              deploy AI without expanding the attack surface.
            </p>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {WHAT_YOU_GET.map((item, idx) => (
                  <div
                    key={item.code}
                    className={`p-6 md:p-7 2xl:p-9 border-[#2e2e2e] flex flex-col ${
                      idx < 3 ? "lg:border-b" : "lg:border-b-0"
                    } ${idx < 4 ? "md:border-b" : ""} ${
                      idx % 2 === 0 ? "md:border-r" : ""
                    } ${(idx + 1) % 3 !== 0 ? "lg:border-r" : "lg:border-r-0"} ${
                      idx < 5 ? "border-b md:border-b-0" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-2 mb-2.5">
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
              Security controls for every AI communication surface.
            </h2>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {USE_CASES.map((uc, idx) => (
                  <div
                    key={uc.code}
                    className={`p-6 md:p-7 2xl:p-9 border-[#2e2e2e] flex flex-col ${
                      idx < 3 ? "lg:border-b" : "lg:border-b-0"
                    } ${idx < 4 ? "md:border-b" : ""} ${
                      idx % 2 === 0 ? "md:border-r" : ""
                    } ${(idx + 1) % 3 !== 0 ? "lg:border-r" : "lg:border-r-0"} ${
                      idx < 5 ? "border-b md:border-b-0" : ""
                    }`}
                  >
                    <div className="flex items-baseline gap-2 mb-2.5">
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
