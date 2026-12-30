"use client";

import React, { useEffect, useState } from "react";
import { IronwallMark } from "@/components/Icons";

const TOC_ITEMS = [
  { id: "why-it-matters", code: "//01", label: "Why It Matters" },
  { id: "regulatory-coverage", code: "//02", label: "Regulatory Coverage" },
  { id: "use-cases", code: "//03", label: "Use Cases" },
];

const RISK_CARDS = [
  {
    code: "//A",
    title: "AI Communication Risk",
    bullets: [
      "Coverage promises",
      "Claims determinations",
      "Unapproved policy language",
      "Missing disclaimers",
      "Restricted data exposure",
      "Unlogged AI output",
    ],
  },
  {
    code: "//B",
    title: "Insurance Exposure",
    bullets: [
      "Policyholder communication risk",
      "Premature or inaccurate commitments",
      "Agent and producer communication risk",
      "Marketing and sales review gaps",
      "Privacy and confidentiality risk",
      "Supervision and investigation gaps",
    ],
  },
];

const REGULATORY_AREAS = [
  { code: "//01", label: "MITRE ATLAS Model Acts" },
  { code: "//02", label: "State Insurance Regulations" },
  { code: "//03", label: "Unfair Claims Practices" },
  { code: "//04", label: "TCPA" },
  { code: "//05", label: "GLBA" },
  { code: "//06", label: "Marketing and Advertising Standards" },
  { code: "//07", label: "Producer and Agent Communication Standards" },
  { code: "//08", label: "Claims Communication Policies" },
  { code: "//09", label: "Approved language libraries" },
  { code: "//10", label: "Internal escalation standards" },
];

const USE_CASES = [
  {
    code: "//A",
    title: "Claims Assistants",
    desc: "Block premature coverage statements and unsupported commitments.",
  },
  {
    code: "//B",
    title: "Policyholder Chatbots",
    desc: "Enforce chatbot responses against approved language and escalation rules.",
  },
  {
    code: "//C",
    title: "Agent Copilots",
    desc: "Keep producer and agent communications aligned with company policy.",
  },
  {
    code: "//D",
    title: "Underwriting Support",
    desc: "Govern AI-generated summaries, explanations, and decision support language.",
  },
  {
    code: "//E",
    title: "Marketing Content",
    desc: "Enforce approved claims, disclosures, and product language.",
  },
  {
    code: "//F",
    title: "Internal AI Tools",
    desc: "Govern internal copilots, summaries, and employee agents.",
  },
];

export default function InsuranceContent() {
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
              Insurance communication is regulated, high-volume, and
              increasingly AI-generated.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.58] text-white/55 max-w-[680px] 2xl:max-w-[820px] mb-10 2xl:mb-12">
              Carriers, brokers, MGAs, and insurance platforms are deploying AI
              across agents, service teams, underwriting, claims, and customer
              communication. Every generated message creates new exposure on
              coverage promises, claims determinations, and regulated
              disclosures.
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
                      Ironwall AI Developer Platform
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
                    <div className="flex flex-col divide-y divide-white/[0.07]">
                      {card.bullets.map((b) => (
                        <div
                          key={b}
                          className="px-4 2xl:px-5 py-3.5 2xl:py-4 flex items-center gap-2.5 font-label text-[13px] 2xl:text-[15px] text-white/65"
                        >
                          <span className="text-[#f3b23a] text-[12px] 2xl:text-[14px]">→</span>
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== //02 REGULATORY COVERAGE ===== */}
          <div id="regulatory-coverage" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[46px] md:text-[52px] 2xl:text-[62px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[680px] 2xl:max-w-[820px]">
              Built for the standards that govern insurance communication.
            </h2>
            <p className="text-[17px] 2xl:text-[20px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[740px] mb-10 2xl:mb-12">
              Ironwall AI maintains rulepacks across the regulations, model
              standards, and company-level requirements that govern insurance
              communication, sales, claims, and disclosure.
            </p>

            {/* Double-bordered Regulatory Areas Grid Card */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] mb-4">
              <div className="rounded-[8px] overflow-hidden border border-[#343434] bg-[#1e1e1e]">
                <div className="px-6 2xl:px-8 py-5 2xl:py-6 border-b border-[#343434] bg-[#212121] flex items-center gap-4">
                  <div className="w-[44px] h-[44px] 2xl:w-[52px] 2xl:h-[52px] rounded-[6px] border border-[#f3b23a]/25 bg-[#f3b23a]/[0.08] flex items-center justify-center flex-none">
                    <IronwallMark className="w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] text-[#f3b23a]" />
                  </div>
                  <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-none text-white/75 font-normal">
                    Regulatory Areas
                  </h3>
                </div>

                {/* 2-column x 5-row grid (//01–//10, exact Image 2) */}
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  {REGULATORY_AREAS.map((area, idx) => (
                    <div
                      key={area.code}
                      className={`px-6 2xl:px-8 py-4 2xl:py-5 border-[#2e2e2e] flex items-baseline gap-3 ${
                        idx < 8 ? "border-b" : idx === 8 ? "border-b sm:border-b-0" : ""
                      } ${idx % 2 === 0 ? "sm:border-r" : ""}`}
                    >
                      <span className="font-label text-[10px] 2xl:text-[11.5px] text-[#f3b23a] shrink-0">
                        {area.code}
                      </span>
                      <span className="font-heading text-[19px] 2xl:text-[23px] leading-snug text-white/80 font-normal">
                        {area.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Centered double-bordered audience caption bar (exact Image 2) */}
            <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[6px] border border-[#343434] bg-[#1e1e1e] px-5 2xl:px-6 py-3.5 2xl:py-4 text-center font-label text-[10px] 2xl:text-[12px] uppercase tracking-[0.06em] text-white/60 leading-[1.6]">
                <span className="text-[#f3b23a] mr-2">•</span>
                For carriers, MGAs, brokers, agencies, insurtech platforms, and
                AI vendors serving regulated insurance customers.
                <span className="text-[#f3b23a] ml-2">•</span>
              </div>
            </div>
          </div>

          {/* ===== //03 USE CASES (Unified 3x2 ruled grid) ===== */}
          <div id="use-cases" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[780px] 2xl:max-w-[940px]">
              One platform for every AI communication surface in insurance.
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
