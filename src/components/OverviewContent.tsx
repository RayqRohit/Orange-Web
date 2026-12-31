"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import ScenarioTerminal from "./ScenarioTerminal";

const TOC_ITEMS = [
  { id: "ai-firewall-runtime", code: "//01", label: "AI Firewall Runtime" },
  { id: "platform-products", code: "//02", label: "Core Modules" },
  { id: "how-firewall-works", code: "//03", label: "How Inspection Works" },
  {
    id: "ai-surface-coverage",
    code: "//04",
    label: "AI Surface Coverage",
  },
];

const PRODUCTS = [
  {
    code: "//01",
    title: "Sentinel",
    desc: "Our specialized AI security model built to detect injections, jailbreaks, and leaks.",
    href: "/security/sentinel",
  },
  {
    code: "//02",
    title: "Rules",
    desc: "OWASP LLM Top 10, secret patterns, blocked domains, and custom security rules in one place.",
    href: "/product/rules",
  },
  {
    code: "//03",
    title: "Dashboard",
    desc: "Live alerts, attack traces, audit logs, and SIEM exports. Every event in one place.",
    href: "/product/dashboard",
  },
  {
    code: "//04",
    title: "Firewall",
    desc: "Low-latency inline proxy for AI agents, tool calls, and production APIs.",
    href: "/product/firewall",
  },
];

const COVERAGE_CARDS = [
  {
    title: "AI Agents",
    desc: "Tool calls, memory reads, and autonomous actions.",
    icon: "/images/assets/Bot.svg",
  },
  {
    title: "Copilots",
    desc: "Employee assistants, coding agents, and internal chat.",
    icon: "/images/assets/email.svg",
  },
  {
    title: "Chat Apps",
    desc: "Customer-facing bots, portals, and support widgets.",
    icon: "/images/assets/Chat.svg",
  },
  {
    title: "RAG Pipelines",
    desc: "Retrieved documents, indirect injections, and citations.",
    icon: "/images/assets/Web-page-4.svg",
  },
  {
    title: "Tool Calls",
    desc: "Database queries, webhooks, and external API actions.",
    icon: "/images/assets/Document-3-lines.svg",
  },
  {
    title: "Model APIs",
    desc: "OpenAI, Anthropic, Gemini, and self-hosted endpoints.",
    icon: "/images/assets/Code.svg",
  },
];

function OrangeArrowBadge() {
  return (
    <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-[4px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
      <svg viewBox="0 0 12 12" fill="none" className="w-3.5 h-3.5" aria-hidden="true">
        <path
          d="M9.5 6H2.5M6.75 3.25L9.5 6L6.75 8.75"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function OverviewContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>([0, 0, 0, 0]);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const nextProgresses = [0, 0, 0, 0];
      let currentActive = 0;

      TOC_ITEMS.forEach((item, idx) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const total = Math.max(rect.height, 1);
        const p = Math.min(1, Math.max(0, (anchorY - rect.top) / total));
        nextProgresses[idx] = p;
        if (rect.top <= anchorY) {
          currentActive = idx;
        }
      });

      setActiveIdx(currentActive);
      setProgresses(nextProgresses);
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
    <section className="w-full bg-[#222222] text-white py-14 sm:py-20 md:py-28 px-3.5 sm:px-6 md:px-10">
      <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] 2xl:grid-cols-[310px_1fr] gap-12 lg:gap-16 2xl:gap-20 items-start">
        {/* ===== LEFT STICKY TOC RAIL (exact match to Image 2: continuous tall rail + live scroll progress fill) ===== */}
        <aside className="hidden lg:block sticky top-32 pt-2">
          <nav className="relative flex flex-col">
            {TOC_ITEMS.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              const isLast = idx === TOC_ITEMS.length - 1;
              const lineProgress = progresses[idx] ?? 0;

              return (
                <div key={item.id} className="relative flex flex-col">
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-3 py-1 transition-colors"
                  >
                    <span
                      className={`font-label text-[11px] 2xl:text-[12.5px] font-medium leading-none shrink-0 transition-colors ${
                        isActive || isPassed
                          ? "text-[#f3b23a]"
                          : "text-white/35"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[16.5px] 2xl:text-[19px] leading-snug transition-colors ${
                        isActive
                          ? "text-white"
                          : isPassed
                          ? "text-white/70"
                          : "text-white/40 group-hover:text-white/75"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>

                  {/* Continuous tall vertical track with live scroll-driven amber fill */}
                  {!isLast && (
                    <div className="relative w-px h-[78px] ml-[9px] my-1 bg-white/15">
                      <div
                        className="absolute inset-x-0 top-0 bottom-0 bg-[#f3b23a] origin-top will-change-transform"
                        style={{
                          transform: `scaleY(${lineProgress.toFixed(4)})`,
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </nav>
        </aside>

        {/* ===== RIGHT CONTINUOUS CONTENT COLUMN ===== */}
        <div className="min-w-0 w-full space-y-20 md:space-y-36">
          {/* //01 AI Firewall Runtime */}
          <div id="ai-firewall-runtime" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 sm:mb-6">
              What is an AI security firewall?
            </h2>
            <p className="text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.55] text-white/60 max-w-[600px] 2xl:max-w-[720px] mb-5">
              An AI security firewall sits inline between your users, agents,
              and language models, scanning every prompt and response before it
              runs. It decides in milliseconds whether to Allow, Redact, Block,
              or Quarantine each request and logs the full threat trace.
            </p>
            <p className="text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.55] text-white/60 max-w-[600px] 2xl:max-w-[720px]">
              Traditional WAFs only understand HTTP payloads and regex rules.
              Ironwall understands natural-language attacks - stopping direct
              and indirect prompt injections, jailbreaks, secret leaks, and
              unsafe tool calls before damage happens.
            </p>
          </div>

          {/* //02 Platform Products */}
          <div id="platform-products" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5">
              Four modules. One defense layer.
            </h2>
            <p className="text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.55] text-white/60 max-w-[620px] 2xl:max-w-[740px] mb-10 sm:mb-12">
              Ironwall AI combines four core modules in one unified runtime.
              Rules store your security policies and threat signatures. Sentinel
              scores every payload in real time. Firewall connects inline to
              your models and agents, while Dashboard gives security teams live
              visibility, alerts, and audit logs.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
              {PRODUCTS.slice(0, 3).map((p, idx) => (
                <div
                  key={p.title}
                  className={`bg-[#1f1f1f] border border-white/[0.08] flex flex-col justify-between ${
                    idx === 0
                      ? "rounded-t-[8px] md:rounded-tr-none md:rounded-tl-[8px] md:border-r-0"
                      : idx === 1
                      ? "border-t-0 md:border-t md:border-r-0"
                      : "border-t-0 md:border-t md:rounded-tr-[8px] md:rounded-br-[8px]"
                  }`}
                >
                  <div>
                    <div className="px-6 2xl:px-8 py-4 2xl:py-5 border-b border-white/[0.07] bg-[#242424] flex items-center gap-2.5">
                      <img loading="lazy" decoding="async"
                        src="/images/ironwall-mark.png"
                        alt=""
                        aria-hidden="true"
                        className="w-4 h-4 2xl:w-5 2xl:h-5 object-contain shrink-0"
                      />
                      <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-none text-white font-normal">
                        {p.title}
                      </h3>
                    </div>
                    <p className="px-6 2xl:px-8 py-7 2xl:py-9 text-[15.5px] 2xl:text-[17.5px] leading-[1.6] text-white/65 min-h-[126px]">
                      {p.desc}
                    </p>
                  </div>
                  <div className="px-6 2xl:px-8 py-5 2xl:py-6 border-t border-white/[0.07]">
                    <Link
                      href={p.href}
                      className="group inline-flex items-center gap-2.5 text-[15.5px] 2xl:text-[17.5px] font-medium text-white hover:text-[#ff7114] transition-colors"
                    >
                      <span>Explore {p.title}</span>
                      <OrangeArrowBadge />
                    </Link>
                  </div>
                </div>
              ))}

              {/* Row 2, Col 1: Guard */}
              <div className="bg-[#1f1f1f] border border-t-0 border-white/[0.08] rounded-b-[8px] md:rounded-br-none md:rounded-bl-[8px] flex flex-col justify-between">
                <div>
                  <div className="px-6 2xl:px-8 py-4 2xl:py-5 border-b border-white/[0.07] bg-[#242424] flex items-center gap-2.5">
                    <img loading="lazy" decoding="async"
                      src="/images/ironwall-mark.png"
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 2xl:w-5 2xl:h-5 object-contain shrink-0"
                    />
                    <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-none text-white font-normal">
                      {PRODUCTS[3].title}
                    </h3>
                  </div>
                  <p className="px-6 2xl:px-8 py-7 2xl:py-9 text-[15.5px] 2xl:text-[17.5px] leading-[1.6] text-white/65 min-h-[118px]">
                    {PRODUCTS[3].desc}
                  </p>
                </div>
                <div className="px-6 2xl:px-8 py-5 2xl:py-6 border-t border-white/[0.07]">
                  <Link
                    href={PRODUCTS[3].href}
                    className="group inline-flex items-center gap-2.5 text-[15.5px] 2xl:text-[17.5px] font-medium text-white hover:text-[#ff7114] transition-colors"
                  >
                    <span>Explore {PRODUCTS[3].title}</span>
                    <OrangeArrowBadge />
                  </Link>
                </div>
              </div>

              {/* Row 2, Col 2: Subtle Grid Compliance Badge Tile (AICPA, ISO, GDPR) */}
              <div
                className="hidden md:flex items-center justify-center border-r border-b border-white/[0.07] bg-[#1e1e1e] min-h-[140px] max-h-[160px]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              >
                <div className="flex items-center gap-4">
                  {[
                    {
                      alt: "AICPA",
                      src: "/images/assets/AICPA.svg",
                    },
                    {
                      alt: "ISO 27001",
                      src: "/images/assets/ISO.svg",
                    },
                    {
                      alt: "GDPR",
                      src: "/images/assets/GDPR.svg",
                    },
                  ].map((b) => (
                    <span
                      key={b.alt}
                      className="w-11 h-11 rounded-[4px] bg-[#1b1b1b] border border-white/[0.08] flex items-center justify-center"
                    >
                      <img loading="lazy" decoding="async"
                        src={b.src}
                        alt={b.alt}
                        className="w-6 h-6 object-contain opacity-85"
                      />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* //03 How Inspection Works */}
          <div id="how-firewall-works" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5">
              From raw prompt
              <br />
              to verified execution.
            </h2>
            <p className="text-[16px] sm:text-[18.5px] leading-[1.55] text-white/60 max-w-[600px] mb-10">
              Ironwall AI scans every inbound prompt and outbound response in
              parallel with deterministic signatures and Sentinel. Based on your
              active threat rules, each request returns Allow, Redact, Block, or
              Quarantine. Every verdict cites its OWASP LLM category and records
              a tamper-evident trace for your security team.
            </p>

            {/* Visual Diagram: Desktop horizontal image | Mobile vertical step cards */}
            <div className="mb-10">
              <img loading="lazy" decoding="async"
                src="/images/assets/from-to-delivery.avif"
                alt="From raw prompt to verified execution"
                className="hidden md:block w-full h-auto"
              />
              <div className="md:hidden flex flex-col items-center gap-3">
                {[
                  { code: "//01", title: "Capture", desc: "AI prompt or tool call" },
                  { code: "//02", title: "Evaluate", desc: "Against rules and Sentinel" },
                  { code: "//03", title: "Decide", desc: "Allow, redact, block, or quarantine" },
                  { code: "//04", title: "Deliver", desc: "Verified execution or block" },
                  { code: "//05", title: "Log", desc: "Verdict, rule, audit trace" },
                ].map((step, idx, arr) => (
                  <React.Fragment key={step.code}>
                    <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#1a1a1a]">
                      <div className="rounded-[6px] border border-white/[0.08] bg-[#1c1c1c] overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-white/[0.06] font-label text-[10px] font-medium uppercase tracking-[0.06em] text-white/45">
                          How Inspection Works
                        </div>
                        <div className="px-4 py-4">
                          <div className="flex items-baseline gap-2.5 mb-1.5">
                            <span className="font-mono-zd text-[9.5px] text-[#f3b23a] shrink-0">
                              {step.code}
                            </span>
                            <h3 className="font-heading text-[22px] leading-[1.1] text-white font-normal">
                              {step.title}
                            </h3>
                          </div>
                          <p className="text-[14px] leading-[1.45] text-white/55 pl-[31px]">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                    {idx < arr.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="w-8 h-8 rounded-[5px] bg-[#1c1c1c] border border-white/[0.08] flex items-center justify-center text-[#f3b23a] text-[13px]"
                      >
                        ↓
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Two Stacked Callout Rows */}
            <div className="max-w-[640px] p-[8px] rounded-[12px] border border-white/[0.06] bg-[#262626]">
              <div className="rounded-[8px] border border-[#343434] bg-[#222222] overflow-hidden">
                {/* Top 8px gutter */}
                <div className="h-[8px] w-full border-b border-[#343434]" />

                {/* Row 1 */}
                <Link
                  href="/security/sentinel"
                  className="group grid grid-cols-1 sm:grid-cols-[1fr_8px_auto] items-stretch"
                >
                  <div className="flex items-start gap-2.5 px-6 sm:pl-7 sm:pr-5 py-5 sm:border-r border-[#343434] transition-colors group-hover:bg-white/[0.02]">
                    <img loading="lazy" decoding="async"
                      src="/images/ironwall-mark.png"
                      alt=""
                      aria-hidden="true"
                      className="w-3 h-3 object-contain shrink-0 mt-[6px]"
                    />
                    <h3 className="font-heading text-[18px] sm:text-[20px] leading-[1.25] text-white font-normal">
                      Learn how Sentinel detects prompt injections in under 20ms.
                    </h3>
                  </div>
                  <div className="hidden sm:block w-[8px] bg-[#222222] border-r border-[#343434]" />
                  <div className="flex items-center justify-start sm:justify-center px-6 sm:px-4 py-4 sm:py-3 bg-[#262626] border-t sm:border-t-0 border-[#343434]">
                    <span className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-[4px] bg-[#ff7114] shadow-[inset_0_2px_8px_rgba(255,255,255,0.2)] group-hover:shadow-[inset_0_2px_24px_rgba(255,255,255,0.32)] transition-shadow">
                      <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-[6px] bg-[#111111] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                        <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3" aria-hidden="true">
                          <path
                            d="M9.875 5.86279L2.375 5.86279"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </span>
                  </div>
                </Link>

                {/* Middle 8px double-border gutter */}
                <div className="h-[8px] w-full border-t border-b border-[#343434]" />

                {/* Row 2 */}
                <Link
                  href="/#developers"
                  className="group grid grid-cols-1 sm:grid-cols-[1fr_8px_auto] items-stretch"
                >
                  <div className="flex items-start gap-2.5 px-6 sm:pl-7 sm:pr-5 py-5 sm:border-r border-[#343434] transition-colors group-hover:bg-white/[0.02]">
                    <img loading="lazy" decoding="async"
                      src="/images/ironwall-mark.png"
                      alt=""
                      aria-hidden="true"
                      className="w-3 h-3 object-contain shrink-0 mt-[6px]"
                    />
                    <h3 className="font-heading text-[18px] sm:text-[20px] leading-[1.25] text-white font-normal">
                      Integrate the inline firewall into your LLM stack in
                      minutes.
                    </h3>
                  </div>
                  <div className="hidden sm:block w-[8px] bg-[#222222] border-r border-[#343434]" />
                  <div className="flex items-center justify-start sm:justify-center px-6 sm:px-4 py-4 sm:py-3 bg-[#262626] border-t sm:border-t-0 border-[#343434]">
                    <span className="inline-flex items-center justify-center w-[40px] h-[40px] rounded-[4px] bg-[#ff7114] shadow-[inset_0_2px_8px_rgba(255,255,255,0.2)] group-hover:shadow-[inset_0_2px_24px_rgba(255,255,255,0.32)] transition-shadow">
                      <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-[6px] bg-[#111111] text-white transition-transform duration-200 group-hover:translate-x-0.5">
                        <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3" aria-hidden="true">
                          <path
                            d="M9.875 5.86279L2.375 5.86279"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                            stroke="currentColor"
                            strokeWidth="1.3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </span>
                  </div>
                </Link>

                {/* Bottom 8px gutter */}
                <div className="h-[8px] w-full border-t border-[#343434]" />
              </div>
            </div>
          </div>

          {/* //04 AI Surface Coverage */}
          <div id="ai-surface-coverage" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-8 sm:mb-12">
              Protected across every
              <br />
              surface AI touches.
            </h2>

            {/* Unified Double-Bordered Coverage + Live Scenario Panel */}
            <div className="p-[4px] sm:p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.15fr] gap-0 rounded-[8px] overflow-hidden border border-[#2b2b2b] bg-[#222222]">
                {/* Row 1, Col 1: AI Agents (with right arrow) */}
                <Link
                  href="/#platform"
                  className="group bg-[#222222] hover:bg-[#1a1a1a] transition-colors border-b border-[#2b2b2b] md:border-r flex flex-col"
                >
                  <div className="flex items-center gap-2 pt-6 px-6 pb-2">
                    <span className="p-[3px] rounded-[2px] border border-[#f3b23a]/10 bg-[#f3b23a]/[0.08] flex items-center justify-center shrink-0">
                      <img loading="lazy" decoding="async"
                        src={COVERAGE_CARDS[0].icon}
                        alt=""
                        aria-hidden="true"
                        className="w-[11px] h-[11px] object-contain block"
                      />
                    </span>
                    <h3 className="font-heading text-[21px] sm:text-[22px] leading-[1.15] text-white font-normal">
                      {COVERAGE_CARDS[0].title}
                    </h3>
                    <span className="ml-1 inline-flex items-center justify-center text-[#f3b23a] transition-transform duration-200 group-hover:translate-x-0.5">
                      <svg viewBox="0 0 12 12" fill="none" className="w-3 h-3" aria-hidden="true">
                        <path
                          d="M9.5 6H2.5M6.75 3.25L9.5 6L6.75 8.75"
                          stroke="currentColor"
                          strokeWidth="1.25"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </div>
                  <div className="pl-[44px] pr-6 pb-6">
                    <p className="text-[13.5px] leading-[1.48] text-white/55">
                      {COVERAGE_CARDS[0].desc}
                    </p>
                  </div>
                </Link>

                {/* Row 1, Col 2: Email */}
                <div className="bg-[#222222] border-b border-[#2b2b2b] md:border-r flex flex-col">
                  <div className="flex items-center gap-2 pt-6 px-6 pb-2">
                    <span className="p-[3px] rounded-[2px] border border-[#f3b23a]/10 bg-[#f3b23a]/[0.08] flex items-center justify-center shrink-0">
                      <img loading="lazy" decoding="async"
                        src={COVERAGE_CARDS[1].icon}
                        alt=""
                        aria-hidden="true"
                        className="w-[11px] h-[11px] object-contain block"
                      />
                    </span>
                    <h3 className="font-heading text-[21px] sm:text-[22px] leading-[1.15] text-white font-normal">
                      {COVERAGE_CARDS[1].title}
                    </h3>
                  </div>
                  <div className="pl-[44px] pr-6 pb-6">
                    <p className="text-[13.5px] leading-[1.48] text-white/55">
                      {COVERAGE_CARDS[1].desc}
                    </p>
                  </div>
                </div>

                {/* Right Column (Spans all 3 rows): Live Typing Illustrative Scenario Terminal */}
                <ScenarioTerminal />

                {/* Row 2, Col 1: Chat and Messaging */}
                <div className="bg-[#222222] border-b border-[#2b2b2b] md:border-r flex flex-col">
                  <div className="flex items-center gap-2 pt-6 px-6 pb-2">
                    <span className="p-[3px] rounded-[2px] border border-[#f3b23a]/10 bg-[#f3b23a]/[0.08] flex items-center justify-center shrink-0">
                      <img loading="lazy" decoding="async"
                        src={COVERAGE_CARDS[2].icon}
                        alt=""
                        aria-hidden="true"
                        className="w-[11px] h-[11px] object-contain block"
                      />
                    </span>
                    <h3 className="font-heading text-[21px] sm:text-[22px] leading-[1.15] text-white font-normal">
                      {COVERAGE_CARDS[2].title}
                    </h3>
                  </div>
                  <div className="pl-[44px] pr-6 pb-6">
                    <p className="text-[13.5px] leading-[1.48] text-white/55">
                      {COVERAGE_CARDS[2].desc}
                    </p>
                  </div>
                </div>

                {/* Row 2, Col 2: Marketing */}
                <div className="bg-[#222222] border-b border-[#2b2b2b] md:border-r flex flex-col">
                  <div className="flex items-center gap-2 pt-6 px-6 pb-2">
                    <span className="p-[3px] rounded-[2px] border border-[#f3b23a]/10 bg-[#f3b23a]/[0.08] flex items-center justify-center shrink-0">
                      <img loading="lazy" decoding="async"
                        src={COVERAGE_CARDS[3].icon}
                        alt=""
                        aria-hidden="true"
                        className="w-[11px] h-[11px] object-contain block"
                      />
                    </span>
                    <h3 className="font-heading text-[21px] sm:text-[22px] leading-[1.15] text-white font-normal">
                      {COVERAGE_CARDS[3].title}
                    </h3>
                  </div>
                  <div className="pl-[44px] pr-6 pb-6">
                    <p className="text-[13.5px] leading-[1.48] text-white/55">
                      {COVERAGE_CARDS[3].desc}
                    </p>
                  </div>
                </div>

                {/* Row 3, Col 1: Documents */}
                <div className="bg-[#222222] border-b md:border-b-0 border-[#2b2b2b] md:border-r flex flex-col">
                  <div className="flex items-center gap-2 pt-6 px-6 pb-2">
                    <span className="p-[3px] rounded-[2px] border border-[#f3b23a]/10 bg-[#f3b23a]/[0.08] flex items-center justify-center shrink-0">
                      <img loading="lazy" decoding="async"
                        src={COVERAGE_CARDS[4].icon}
                        alt=""
                        aria-hidden="true"
                        className="w-[11px] h-[11px] object-contain block"
                      />
                    </span>
                    <h3 className="font-heading text-[21px] sm:text-[22px] leading-[1.15] text-white font-normal">
                      {COVERAGE_CARDS[4].title}
                    </h3>
                  </div>
                  <div className="pl-[44px] pr-6 pb-6">
                    <p className="text-[13.5px] leading-[1.48] text-white/55">
                      {COVERAGE_CARDS[4].desc}
                    </p>
                  </div>
                </div>

                {/* Row 3, Col 2: APIs */}
                <div className="bg-[#222222] border-b md:border-b-0 border-[#2b2b2b] md:border-r flex flex-col">
                  <div className="flex items-center gap-2 pt-6 px-6 pb-2">
                    <span className="p-[3px] rounded-[2px] border border-[#f3b23a]/10 bg-[#f3b23a]/[0.08] flex items-center justify-center shrink-0">
                      <img loading="lazy" decoding="async"
                        src={COVERAGE_CARDS[5].icon}
                        alt=""
                        aria-hidden="true"
                        className="w-[11px] h-[11px] object-contain block"
                      />
                    </span>
                    <h3 className="font-heading text-[21px] sm:text-[22px] leading-[1.15] text-white font-normal">
                      {COVERAGE_CARDS[5].title}
                    </h3>
                  </div>
                  <div className="pl-[44px] pr-6 pb-6">
                    <p className="text-[13.5px] leading-[1.48] text-white/55">
                      {COVERAGE_CARDS[5].desc}
                    </p>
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
