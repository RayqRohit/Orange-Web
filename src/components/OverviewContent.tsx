"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import ScenarioTerminal from "./ScenarioTerminal";

const TOC_ITEMS = [
  { id: "ai-enforcement-runtime", code: "//01", label: "AI Enforcement Runtime" },
  { id: "platform-products", code: "//02", label: "Platform Products" },
  { id: "how-enforcement-works", code: "//03", label: "How Enforcement Works" },
  {
    id: "ai-communication-coverage",
    code: "//04",
    label: "AI Communication Coverage",
  },
];

const PRODUCTS = [
  {
    code: "//01",
    title: "Anchor",
    desc: "The compliance enforcement model.",
    href: "/#anchor",
  },
  {
    code: "//02",
    title: "Policy",
    desc: "Regulations, firm policies, restricted lists, disclosures, and approvals in one place.",
    href: "/#platform",
  },
  {
    code: "//03",
    title: "Command",
    desc: "Live oversight, approvals, evidence, and controls. Every verdict in one place.",
    href: "/#platform",
  },
  {
    code: "//04",
    title: "Guard",
    desc: "Runtime enforcement for AI agents, APIs, and integrations.",
    href: "/#platform",
  },
];

const COVERAGE_CARDS = [
  {
    title: "AI Agents",
    desc: "Agent outputs, recommendations, and handoffs.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc28c89451e429ffff_Bot.svg",
  },
  {
    title: "Email",
    desc: "Advisor messages, marketing emails, and customer comms.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc81c60eedf19c0f26_email.svg",
  },
  {
    title: "Chat and Messaging",
    desc: "Client portals, chatbots, and internal copilots.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc29b58e74fa66c3dd_Chat.svg",
  },
  {
    title: "Marketing",
    desc: "Campaigns, claims, disclosures, and approvals.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc321baeb989e77af5_Web%20page%204.svg",
  },
  {
    title: "Documents",
    desc: "Reports, proposals, summaries, and client materials.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efcce7c60654d4038c0_Document%203%20lines.svg",
  },
  {
    title: "APIs",
    desc: "Model outputs, integrations, and enterprise systems.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc6b8fa6046c3091f4_Code.svg",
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
    <section className="w-full bg-[#222222] text-white py-20 md:py-28 px-6 md:px-10">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 lg:gap-16 items-start">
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
                      className={`font-label text-[11px] font-medium leading-none shrink-0 transition-colors ${
                        isActive || isPassed
                          ? "text-[#f3b23a]"
                          : "text-white/35"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[16.5px] leading-snug transition-colors ${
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
        <div className="min-w-0 w-full space-y-28 md:space-y-36">
          {/* //01 AI Enforcement Runtime */}
          <div id="ai-enforcement-runtime" className="scroll-mt-32">
            <h2 className="font-heading text-[38px] sm:text-[48px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-6">
              What is an AI enforcement runtime?
            </h2>
            <p className="text-[17px] sm:text-[18.5px] leading-[1.55] text-white/60 max-w-[600px] mb-5">
              An enforcement runtime sits between an AI system and its
              recipients, enforcing written rules on messages before they are
              sent. It determines whether each message should receive a verdict
              of Pass, Fix, Block, or Escalate, and records the decision as
              evidence.
            </p>
            <p className="text-[17px] sm:text-[18.5px] leading-[1.55] text-white/60 max-w-[600px]">
              These written rules can include regulations, company policies, and
              security controls. By enforcing them before messages are sent, the
              runtime helps companies address violations before AI-generated
              communications reach their recipients.
            </p>
          </div>

          {/* //02 Platform Products */}
          <div id="platform-products" className="scroll-mt-32">
            <h2 className="font-heading text-[38px] sm:text-[48px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5">
              Four products. One runtime.
            </h2>
            <p className="text-[17px] sm:text-[18.5px] leading-[1.55] text-white/60 max-w-[620px] mb-12">
              ZeroDrift brings four products together in one enforcement
              runtime. Policy holds the rules governing AI communications.
              Anchor evaluates messages against those rules and returns
              enforcement verdicts. Guard connects enforcement to AI
              communication workflows, while Command provides visibility into
              decisions and supporting evidence.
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
                    <div className="px-6 py-4 border-b border-white/[0.07] bg-[#242424] flex items-center gap-2.5">
                      <img
                        src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                        alt=""
                        aria-hidden="true"
                        className="w-4 h-4 object-contain shrink-0"
                      />
                      <h3 className="font-heading text-[21px] leading-none text-white font-normal">
                        {p.title}
                      </h3>
                    </div>
                    <p className="px-6 py-7 text-[15.5px] leading-[1.6] text-white/65 min-h-[126px]">
                      {p.desc}
                    </p>
                  </div>
                  <div className="px-6 py-5 border-t border-white/[0.07]">
                    <Link
                      href={p.href}
                      className="group inline-flex items-center gap-2.5 text-[15.5px] font-medium text-white hover:text-[#ff7114] transition-colors"
                    >
                      <span>Learn more</span>
                      <OrangeArrowBadge />
                    </Link>
                  </div>
                </div>
              ))}

              {/* Row 2, Col 1: Guard */}
              <div className="bg-[#1f1f1f] border border-t-0 border-white/[0.08] rounded-b-[8px] md:rounded-br-none md:rounded-bl-[8px] flex flex-col justify-between">
                <div>
                  <div className="px-6 py-4 border-b border-white/[0.07] bg-[#242424] flex items-center gap-2.5">
                    <img
                      src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-4 h-4 object-contain shrink-0"
                    />
                    <h3 className="font-heading text-[21px] leading-none text-white font-normal">
                      {PRODUCTS[3].title}
                    </h3>
                  </div>
                  <p className="px-6 py-7 text-[15.5px] leading-[1.6] text-white/65 min-h-[118px]">
                    {PRODUCTS[3].desc}
                  </p>
                </div>
                <div className="px-6 py-5 border-t border-white/[0.07]">
                  <Link
                    href={PRODUCTS[3].href}
                    className="group inline-flex items-center gap-2.5 text-[15.5px] font-medium text-white hover:text-[#ff7114] transition-colors"
                  >
                    <span>Learn more</span>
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
                      src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b981d503d973ad660c01_AICPA.svg",
                    },
                    {
                      alt: "ISO 27001",
                      src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b953ef4f6618e73a9815_ISO.svg",
                    },
                    {
                      alt: "GDPR",
                      src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b94bc9a204dd3a432bca_GDPR.svg",
                    },
                  ].map((b) => (
                    <span
                      key={b.alt}
                      className="w-11 h-11 rounded-[4px] bg-[#1b1b1b] border border-white/[0.08] flex items-center justify-center"
                    >
                      <img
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

          {/* //03 How Enforcement Works */}
          <div id="how-enforcement-works" className="scroll-mt-32">
            <h2 className="font-heading text-[38px] sm:text-[48px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5">
              From AI output
              <br />
              to compliant delivery.
            </h2>
            <p className="text-[17px] sm:text-[18.5px] leading-[1.55] text-white/60 max-w-[600px] mb-10">
              ZeroDrift checks AI-generated and AI-assisted communications
              against written rules before they&apos;re sent. Anchor evaluates
              the message, the applicable rules determine the enforcement
              requirements, and each decision results in a verdict of Pass, Fix,
              Block, or Escalate. The verdict and cited rule are logged as
              evidence, giving teams a record of what happened before the
              message was sent.
            </p>

            {/* Visual Diagram */}
            <div className="mb-10">
              <img
                src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6ae1eadffb1f1df1d37b4101_from-to-delivery.avif"
                alt="From AI output to compliant delivery"
                className="w-full h-auto block"
              />
            </div>

            {/* Two Stacked Glossary Callout Rows */}
            <div className="max-w-[640px] p-[8px] rounded-[12px] border border-white/[0.06] bg-[#262626]">
              <div className="rounded-[8px] border border-[#343434] bg-[#222222] overflow-hidden">
                {/* Top 8px gutter */}
                <div className="h-[8px] w-full border-b border-[#343434]" />

                {/* Row 1 */}
                <Link
                  href="/#anchor"
                  className="group grid grid-cols-1 sm:grid-cols-[1fr_8px_auto] items-stretch"
                >
                  <div className="flex items-start gap-2.5 px-6 sm:pl-7 sm:pr-5 py-5 sm:border-r border-[#343434] transition-colors group-hover:bg-white/[0.02]">
                    <img
                      src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-3 h-3 object-contain shrink-0 mt-[6px]"
                    />
                    <h3 className="font-heading text-[18px] sm:text-[20px] leading-[1.25] text-white font-normal">
                      Learn more about AI compliance enforcement.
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
                    <img
                      src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                      alt=""
                      aria-hidden="true"
                      className="w-3 h-3 object-contain shrink-0 mt-[6px]"
                    />
                    <h3 className="font-heading text-[18px] sm:text-[20px] leading-[1.25] text-white font-normal">
                      Learn how to integrate enforcement into AI applications and
                      communication workflows.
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

          {/* //04 AI Communication Coverage */}
          <div id="ai-communication-coverage" className="scroll-mt-32">
            <h2 className="font-heading text-[38px] sm:text-[48px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-12">
              Built for every place
              <br />
              AI communicates.
            </h2>

            {/* Unified Double-Bordered Coverage + Live Scenario Panel */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.15fr] gap-0 rounded-[8px] overflow-hidden border border-[#2b2b2b] bg-[#222222]">
                {/* Row 1, Col 1: AI Agents (with right arrow) */}
                <Link
                  href="/#platform"
                  className="group bg-[#222222] hover:bg-[#1a1a1a] transition-colors border-b border-[#2b2b2b] md:border-r flex flex-col"
                >
                  <div className="flex items-center gap-2 pt-6 px-6 pb-2">
                    <span className="p-[3px] rounded-[2px] border border-[#f3b23a]/10 bg-[#f3b23a]/[0.08] flex items-center justify-center shrink-0">
                      <img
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
                      <img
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
                      <img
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
                      <img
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
                      <img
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
                      <img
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
