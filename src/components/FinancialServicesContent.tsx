"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { IronwallMark } from "@/components/Icons";

const TOC_ITEMS = [
  { id: "why-it-matters", code: "//01", label: "Why It Matters" },
  { id: "enforcement-api", code: "//02", label: "Regulatory Areas" },
  { id: "segments", code: "//03", label: "Segments" },
  { id: "use-cases", code: "//04", label: "Use Cases" },
];

const RISK_CARDS = [
  {
    code: "//A",
    title: "AI Communication Risk",
    bullets: [
      "Performance claims",
      "Personalized recommendations",
      "Missing disclosures",
      "Unapproved product language",
      "Restricted data exposure",
      "Unlogged AI output",
    ],
  },
  {
    code: "//B",
    title: "Financial Services Exposure",
    bullets: [
      "Marketing and advertising review",
      "Suitability and best interest concerns",
      "Client communication risk",
      "Firm policy violations",
      "Privacy and confidentiality risk",
      "Supervision and audit gaps",
    ],
  },
];

const REGULATORY_AREAS = [
  { code: "//01", label: "SEC" },
  { code: "//02", label: "OWASP LLM" },
  { code: "//03", label: "CWE-AI" },
  { code: "//04", label: "NIST AI RMF" },
  { code: "//05", label: "CFTC" },
  { code: "//06", label: "NFA" },
  { code: "//07", label: "MSRB" },
  { code: "//08", label: "Company policies" },
  { code: "//09", label: "Marketing rules" },
  { code: "//10", label: "Internal supervision standards" },
  { code: "//11", label: "Restricted data rules" },
  { code: "//12", label: "Approved communication templates" },
];

const SEGMENTS = [
  {
    code: "//A",
    title: "Wealth Management & RIAs",
    desc: "Advisor emails, client portals, and marketing enforced under the OWASP LLM02 and DLP Policy.",
    href: "/teams/finance/wealth-management",
  },
  {
    code: "//B",
    title: "Broker-Dealers",
    desc: "OWASP LLM01 communications, supervision requirements, and exam-ready evidence.",
    href: "/teams/finance/broker-dealers",
  },
  {
    code: "//C",
    title: "Banks",
    desc: "Customer communications, disclosures, and internal AI tools under prudential and consumer rules.",
    href: "/teams/finance/banks",
  },
  {
    code: "//D",
    title: "Asset Managers & Hedge Funds",
    desc: "Fund language, performance claims, and investor communications checked before they go out.",
    href: "/teams/finance/asset-managers",
  },
  {
    code: "//E",
    title: "Fintechs and AI Vendors",
    desc: "Ship AI features to regulated financial customers with enforcement built in.",
    href: "/teams/finance/fintechs",
  },
];

const USE_CASES = [
  {
    code: "//A",
    title: "Wealth Chatbots",
    desc: "Enforce client-facing chatbot responses before delivery.",
  },
  {
    code: "//B",
    title: "Advisor Copilots",
    desc: "Catch risky advisor drafts before they reach clients.",
  },
  {
    code: "//C",
    title: "Marketing Content",
    desc: "Enforce approved language across campaigns, emails, and digital content.",
  },
  {
    code: "//D",
    title: "Product Communication",
    desc: "Check fund, strategy, and product language before external use.",
  },
  {
    code: "//E",
    title: "Internal AI Tools",
    desc: "Govern internal copilots, summaries, and employee agents.",
  },
  {
    code: "//F",
    title: "Research and Disclosures",
    desc: "Enforce research notes and ensure required disclosures before distribution.",
  },
];

const CURL_SNIPPET = `curl https://api.ironwall.ai/v1/firewall/inspect \\
  -H "x-api-key: YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "content": "Move 25% into the Apex Growth Fund  -  it is a safe way to generate consistent returns.",
    "surface": "client_email",
    "policy_pack": "owasp_llm_top10",
    "mode": "sync"
  }'`;

export default function FinancialServicesContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CURL_SNIPPET);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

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
        <div className="min-w-0 w-full space-y-28 md:space-y-36 2xl:space-y-44">
          {/* ===== //01 WHY IT MATTERS ===== */}
          <div id="why-it-matters" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] 2xl:text-[56px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[820px] 2xl:max-w-[980px]">
              AI is changing client communication faster than security teams
              can manually review it.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.58] text-white/55 max-w-[680px] 2xl:max-w-[820px] mb-10 2xl:mb-12">
              Financial firms are deploying AI across advisor workflows, client
              portals, marketing, research, service, and operations. Every
              generated message creates a new review, supervision, and evidence
              burden.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
              {RISK_CARDS.map((card) => (
                <div
                  key={card.code}
                  className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[6px] border border-white/[0.08] bg-[#1e1e1e] overflow-hidden flex flex-col">
                    {/* macOS chrome dots bar */}
                    <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-white/[0.07] bg-[#1b1b1b] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    </div>

                    {/* Subhead */}
                    <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-white/[0.07] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                      Ironwall AI Developer Platform
                    </div>

                    {/* Title row with //A or //B */}
                    <div className="px-4 2xl:px-5 py-3.5 2xl:py-4 border-b border-white/[0.07] flex items-baseline gap-2">
                      <span className="font-label text-[11px] 2xl:text-[12.5px] text-[#f3b23a] shrink-0">
                        {card.code}
                      </span>
                      <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-tight text-white/90 font-normal">
                        {card.title}
                      </h3>
                    </div>

                    {/* 8px spacer band (.pcp_fill) */}
                    <div className="h-[8px] w-full border-b border-white/[0.07] bg-[#1a1a1a]/60" />

                    {/* Ruled bullet rows */}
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

          {/* ===== //02 PUT COMPLIANCE ENFORCEMENT + REGULATORY AREAS (Exact Image 2) ===== */}
          <div id="enforcement-api" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[46px] md:text-[52px] 2xl:text-[62px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[600px] 2xl:max-w-[740px]">
              Put AI security defense in front of AI outputs.
            </h2>
            <p className="text-[17px] 2xl:text-[20px] leading-[1.6] text-white/60 max-w-[540px] 2xl:max-w-[680px] mb-10 2xl:mb-12">
              Route generated responses through Ironwall AI before they reach
              customers, employees, or downstream systems.
            </p>

            {/* Double-bordered Regulatory Areas Grid Card */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] mb-4">
              <div className="rounded-[8px] overflow-hidden border border-[#343434] bg-[#1e1e1e]">
                {/* Header row with amber-tinted IronwallMark box */}
                <div className="px-6 2xl:px-8 py-5 2xl:py-6 border-b border-[#343434] bg-[#212121] flex items-center gap-4">
                  <div className="w-[44px] h-[44px] 2xl:w-[52px] 2xl:h-[52px] rounded-[6px] border border-[#f3b23a]/25 bg-[#f3b23a]/[0.08] flex items-center justify-center flex-none">
                    <IronwallMark className="w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] text-[#f3b23a]" />
                  </div>
                  <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-none text-white/75 font-normal">
                    Regulatory Areas
                  </h3>
                </div>

                {/* Rows 1 & 2: 4-column grid (//01–//08) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[#2e2e2e]">
                  {REGULATORY_AREAS.slice(0, 8).map((area, idx) => (
                    <div
                      key={area.code}
                      className={`px-5 2xl:px-6 py-4 2xl:py-5 border-[#2e2e2e] flex items-baseline gap-2.5 ${
                        idx < 4 ? "border-b" : ""
                      } ${idx % 2 === 0 ? "sm:border-r" : ""} ${
                        (idx + 1) % 4 !== 0 ? "lg:border-r" : ""
                      }`}
                    >
                      <span className="font-label text-[10px] 2xl:text-[11.5px] text-[#f3b23a] shrink-0">
                        {area.code}
                      </span>
                      <span className="font-heading text-[20px] 2xl:text-[24px] leading-snug text-white/80 font-normal">
                        {area.label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Rows 3 & 4: 2-column wide grid (//09–//12) */}
                <div className="grid grid-cols-1 sm:grid-cols-2">
                  {REGULATORY_AREAS.slice(8, 12).map((area, idx) => (
                    <div
                      key={area.code}
                      className={`px-5 2xl:px-6 py-4 2xl:py-5 border-[#2e2e2e] flex items-baseline gap-2.5 ${
                        idx < 2 ? "border-b" : ""
                      } ${idx % 2 === 0 ? "sm:border-r" : ""}`}
                    >
                      <span className="font-label text-[10px] 2xl:text-[11.5px] text-[#f3b23a] shrink-0">
                        {area.code}
                      </span>
                      <span className="font-heading text-[20px] 2xl:text-[24px] leading-snug text-white/80 font-normal">
                        {area.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Double-bordered Bottom Audience Caption Bar */}
            <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[6px] border border-[#343434] bg-[#1e1e1e] px-5 2xl:px-6 py-3.5 2xl:py-4 text-left font-label text-[10px] 2xl:text-[12px] uppercase tracking-[0.06em] text-white/60 leading-[1.6]">
                <span className="text-[#f3b23a] mr-2">•</span>
                For broker-dealers, RIAs, asset managers, hedge funds, banks,
                wealth platforms, fintechs, and AI companies serving regulated
                financial institutions.
                <span className="text-[#f3b23a] ml-2">•</span>
              </div>
            </div>
          </div>

          {/* ===== //03 BUILT FOR YOUR SEGMENT (Exact unified 3-col ruled layout matching Image 2) ===== */}
          <div id="segments" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[46px] md:text-[52px] 2xl:text-[62px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12">
              Built for how your firm is regulated.
            </h2>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden">
                {/* Row 1: //A, //B, //C */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2e2e2e]">
                  {SEGMENTS.slice(0, 3).map((seg) => (
                    <div key={seg.code} className="flex flex-col justify-between">
                      <div className="p-6 2xl:p-8 pb-7 2xl:pb-9 flex-1">
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="font-label text-[10px] 2xl:text-[11.5px] text-[#f3b23a] shrink-0">
                            {seg.code}
                          </span>
                          <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/90 font-normal">
                            {seg.title}
                          </h3>
                        </div>
                        <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.55] text-white/55 pl-[24px] 2xl:pl-[28px]">
                          {seg.desc}
                        </p>
                      </div>
                      <div className="px-6 2xl:px-8 py-4 2xl:py-5 border-t border-[#2e2e2e]">
                        <Link
                          href={seg.href}
                          className="group inline-flex items-center gap-2.5 text-[14px] 2xl:text-[16px] font-medium text-white hover:text-[#f3b23a] transition-colors pl-[24px] 2xl:pl-[28px]"
                        >
                          <span>Learn more</span>
                          <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-[4px] bg-[#ff7114] text-black text-[12px] 2xl:text-[14px] transition-transform duration-200 group-hover:translate-x-0.5">
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Horizontal spacer band */}
                <div className="h-[10px] w-full border-y border-[#2e2e2e] bg-[#171717]" />

                {/* Row 2: //D, //E + subtle grid empty 6th cell */}
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2e2e2e]">
                  {SEGMENTS.slice(3, 5).map((seg) => (
                    <div key={seg.code} className="flex flex-col justify-between">
                      <div className="p-6 2xl:p-8 pb-7 2xl:pb-9 flex-1">
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="font-label text-[10px] 2xl:text-[11.5px] text-[#f3b23a] shrink-0">
                            {seg.code}
                          </span>
                          <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/90 font-normal">
                            {seg.title}
                          </h3>
                        </div>
                        <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.55] text-white/55 pl-[24px] 2xl:pl-[28px]">
                          {seg.desc}
                        </p>
                      </div>
                      <div className="px-6 2xl:px-8 py-4 2xl:py-5 border-t border-[#2e2e2e]">
                        <Link
                          href={seg.href}
                          className="group inline-flex items-center gap-2.5 text-[14px] 2xl:text-[16px] font-medium text-white hover:text-[#f3b23a] transition-colors pl-[24px] 2xl:pl-[28px]"
                        >
                          <span>Learn more</span>
                          <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-[4px] bg-[#ff7114] text-black text-[12px] 2xl:text-[14px] transition-transform duration-200 group-hover:translate-x-0.5">
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  ))}
                  {/* 6th empty cell with subtle fading grid pattern */}
                  <div
                    aria-hidden="true"
                    className="hidden md:block min-h-[180px]"
                    style={{
                      backgroundImage:
                        "radial-gradient(ellipse at center, rgba(255,255,255,0.03), transparent 70%), linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                      backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* ===== //04 USE CASES (Exact unified 3x2 ruled grid matching Image 2) ===== */}
          <div id="use-cases" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[780px] 2xl:max-w-[940px]">
              One platform for every AI communication surface in financial
              services.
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
