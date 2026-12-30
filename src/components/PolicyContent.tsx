"use client";

import React, { useEffect, useState } from "react";
import { IronwallMark } from "./Icons";

const TOC_ITEMS = [
  { id: "pre-built-rulepacks", code: "//01", label: "Detection Packs" },
  { id: "your-policies-on-top", code: "//02", label: "Custom Rules" },
  {
    id: "from-policy-to-enforcement",
    code: "//03",
    label: "From Rule to Action",
  },
  { id: "example-controls", code: "//04", label: "Example Rules" },
];

const RULEPACKS = [
  {
    code: "//01",
    title: "Prompt Injection",
    status: "Live",
    available: true,
    desc: "Direct overrides, indirect RAG poisoning, delimiter escapes, base64 smuggling, and multi-turn jailbreaks mapped to OWASP LLM01.",
  },
  {
    code: "//02",
    title: "Data & Secret Leaks",
    status: "Live",
    available: true,
    desc: "API keys, cloud tokens, SQL dumps, PII, SSNs, and proprietary source code redacted before leaving your model or reaching users.",
  },
  {
    code: "//03",
    title: "Agent Tool Abuse",
    status: "Beta",
    available: false,
    desc: "Blocks unauthorized webhook calls, shell execution, mass data exports, and cross-tenant permission escalation by AI agents.",
  },
];

const FIRM_POLICIES = [
  {
    code: "//A",
    title: "Safety Rules",
    desc: "Baseline blocks for jailbreaks, system prompt extraction, and toxic outputs.",
  },
  {
    code: "//B",
    title: "Agent Guardrails",
    desc: "Strict allowlists for which tools, parameters, and domains an agent may call.",
  },
  {
    code: "//C",
    title: "Blocklists",
    desc: "Internal repo names, credentials, restricted hosts, and confidential terms.",
  },
  {
    code: "//D",
    title: "DLP Patterns",
    desc: "Custom regex and semantic detectors for PII, PHI, and financial data.",
  },
  {
    code: "//E",
    title: "Action Routing",
    desc: "Choose Allow, Redact, Block, or Quarantine per rule and severity level.",
  },
];

const POLICY_STEPS = [
  {
    num: "1",
    title: "Enable Rule Pack",
    desc: "OWASP LLM Top 10 and NIST AI RMF detections ready in one click.",
  },
  {
    num: "2",
    title: "Add Custom Rules",
    desc: "Blocklists, regex secrets, allowed tools, and domain rules.",
  },
  {
    num: "3",
    title: "Connect Endpoints",
    desc: "LLM APIs, RAG pipelines, copilots, Slack bots, and AI agents.",
  },
  {
    num: "4",
    title: "Inspect Live Traffic",
    desc: "Every prompt and tool call scored in under 20ms inline.",
  },
];

const EXAMPLE_CONTROLS = [
  {
    rule: "OWASP LLM01",
    risk: "Direct prompt injection",
    enforcement: "Block",
  },
  {
    rule: "OWASP LLM02",
    risk: "API key or token leak",
    enforcement: "Redact",
  },
  {
    rule: "Agent Policy 2.4",
    risk: "Unknown webhook call",
    enforcement: "Quarantine",
  },
  {
    rule: "Secret Pattern A",
    risk: "Internal credentials",
    enforcement: "Block",
  },
  {
    rule: "RAG Integrity Check",
    risk: "Hidden instruction in PDF",
    enforcement: "Strip & Log",
  },
  {
    rule: "System Prompt Guard",
    risk: "Instruction extraction",
    enforcement: "Block & Alert",
  },
];

export default function PolicyContent() {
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
    <section className="w-full bg-[#222222] text-white py-14 sm:py-20 md:py-28 2xl:py-32 px-3.5 sm:px-6 md:px-10 2xl:px-14">
      <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] 2xl:grid-cols-[310px_1fr] gap-12 lg:gap-16 2xl:gap-20 items-start">
        {/* ===== LEFT STICKY TOC RAIL (live scroll progress fill) ===== */}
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

                  {!isLast && (
                    <div className="relative w-px h-[78px] 2xl:h-[90px] ml-[9px] my-1 bg-white/15">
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
        <div className="min-w-0 w-full space-y-20 md:space-y-36 2xl:space-y-44">
          {/* //01 Pre-Built Rulepacks */}
          <div id="pre-built-rulepacks" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6">
              Turn on battle-tested detections in one click.
            </h2>
            <p className="text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.5] text-white/55 max-w-[540px] 2xl:max-w-[680px] mb-8 sm:mb-10 2xl:mb-12">
              Ironwall maintains the attack signatures. You toggle them on.
              <br />
              Protection stays updated as new jailbreaks emerge.
            </p>

            {/* 2-Column Asymmetric Connected Rulepack Grid (exact match to Image 2) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mb-10 2xl:mb-12">
              {/* Row 1, Col 1: //01 Financial Services */}
              <div className="rounded-t-[8px] md:rounded-tr-none md:rounded-l-[8px] bg-[#212121] border border-white/[0.06] overflow-hidden flex flex-col">
                <div className="px-7 2xl:px-9 pt-6 2xl:pt-8 pb-8 2xl:pb-10 border-b border-white/[0.06] bg-[#232323] flex items-start gap-2.5">
                  <span className="font-label text-[10.5px] 2xl:text-[12px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                    {RULEPACKS[0].code}
                  </span>
                  <h3 className="font-heading text-[24px] sm:text-[25px] 2xl:text-[30px] leading-[1.1] text-white font-normal">
                    {RULEPACKS[0].title}
                  </h3>
                </div>
                <div className="px-7 2xl:px-9 py-2.5 2xl:py-3 border-b border-white/[0.06]">
                  <span className="font-label text-[9.5px] 2xl:text-[11px] font-medium uppercase tracking-[0.06em] text-[#2fc91e]">
                    {RULEPACKS[0].status}
                  </span>
                </div>
                <div className="px-7 2xl:px-9 py-7 2xl:py-9 flex-1">
                  <p className="font-label text-[14.5px] sm:text-[15px] 2xl:text-[17.5px] leading-[1.6] text-white/60 max-w-[430px] 2xl:max-w-[540px]">
                    {RULEPACKS[0].desc}
                  </p>
                </div>
              </div>

              {/* Row 1, Col 2: //02 Insurance */}
              <div className="md:rounded-tr-[8px] bg-[#212121] border border-t-0 md:border-t md:border-l-0 border-white/[0.06] overflow-hidden flex flex-col">
                <div className="px-7 2xl:px-9 pt-6 2xl:pt-8 pb-8 2xl:pb-10 border-b border-white/[0.06] bg-[#232323] flex items-start gap-2.5">
                  <span className="font-label text-[10.5px] 2xl:text-[12px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                    {RULEPACKS[1].code}
                  </span>
                  <h3 className="font-heading text-[24px] sm:text-[25px] 2xl:text-[30px] leading-[1.1] text-white font-normal">
                    {RULEPACKS[1].title}
                  </h3>
                </div>
                <div className="px-7 2xl:px-9 py-2.5 2xl:py-3 border-b border-white/[0.06]">
                  <span className="font-label text-[9.5px] 2xl:text-[11px] font-medium uppercase tracking-[0.06em] text-[#2fc91e]">
                    {RULEPACKS[1].status}
                  </span>
                </div>
                <div className="px-7 2xl:px-9 py-7 2xl:py-9 flex-1">
                  <p className="font-label text-[14.5px] sm:text-[15px] 2xl:text-[17.5px] leading-[1.6] text-white/60 max-w-[430px] 2xl:max-w-[540px]">
                    {RULEPACKS[1].desc}
                  </p>
                </div>
              </div>

              {/* Row 2, Col 1: Right-aligned Grid Emblem Tile (exact match to Image 2) */}
              <div className="hidden md:flex justify-end items-start relative">
                {/* Tiny intersection dot where Financial Services / Insurance / Healthcare meet */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[4px] -right-[4px] z-20 w-[7px] h-[7px] rounded-full bg-[#4a4a4a] ring-2 ring-[#222222]"
                />
                <div
                  className="w-[158px] h-[158px] 2xl:w-[190px] 2xl:h-[190px] rounded-bl-[8px] border-l border-b border-white/[0.06] flex items-center justify-center bg-[#1c1c1c]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                    backgroundSize: "19px 19px",
                  }}
                >
                  <span className="w-[58px] h-[58px] 2xl:w-[70px] 2xl:h-[70px] rounded-[6px] bg-[#1f1f1f] border border-white/[0.06] flex items-center justify-center">
                    <IronwallMark className="w-[24px] h-[24px] 2xl:w-[30px] 2xl:h-[30px] text-white" />
                  </span>
                </div>
              </div>

              {/* Row 2, Col 2: //03 Healthcare */}
              <div className="rounded-b-[8px] md:rounded-bl-none md:rounded-br-[8px] bg-[#212121] border border-t-0 border-white/[0.06] overflow-hidden flex flex-col">
                <div className="px-7 2xl:px-9 pt-6 2xl:pt-8 pb-8 2xl:pb-10 border-b border-white/[0.06] bg-[#232323] flex items-start gap-2.5">
                  <span className="font-label text-[10.5px] 2xl:text-[12px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                    {RULEPACKS[2].code}
                  </span>
                  <h3 className="font-heading text-[24px] sm:text-[25px] 2xl:text-[30px] leading-[1.1] text-white font-normal">
                    {RULEPACKS[2].title}
                  </h3>
                </div>
                <div className="px-7 2xl:px-9 py-2.5 2xl:py-3 border-b border-white/[0.06]">
                  <span className="font-label text-[12px] 2xl:text-[13.5px] font-medium uppercase tracking-[0.04em] text-white/50">
                    {RULEPACKS[2].status}
                  </span>
                </div>
                <div className="px-7 2xl:px-9 py-7 2xl:py-9 flex-1">
                  <p className="font-label text-[14.5px] sm:text-[15px] 2xl:text-[17.5px] leading-[1.6] text-white/60 max-w-[430px] 2xl:max-w-[540px]">
                    {RULEPACKS[2].desc}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[17px] sm:text-[18px] 2xl:text-[20.5px] leading-[1.55] text-white/55 max-w-[580px] 2xl:max-w-[720px]">
              Each detection pack is built and stress-tested by Ironwall&apos;s
              red-team researchers. Whenever a new bypass technique hits the
              wild, updated signatures roll out across every connected endpoint.
            </p>
          </div>

          {/* //02 Your Policies, On Top */}
          <div id="your-policies-on-top" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6">
              Layer your own security rules over the baseline.
            </h2>
            <p className="text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.55] text-white/55 max-w-[540px] 2xl:max-w-[680px] mb-8 sm:mb-10 2xl:mb-12">
              Define custom regex patterns, secret formats, and allowed tool
              schemas. Everything you add stacks cleanly on top of the active
              detection packs so org-specific defenses run automatically.
            </p>

            {/* Double-Bordered 5-Row Ruled Policy Table (exact match to Image 2) */}
            <div className="p-[4px] sm:p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121] divide-y divide-white/[0.07]">
                {FIRM_POLICIES.map((pol) => (
                  <div
                    key={pol.code}
                    className="grid grid-cols-1 md:grid-cols-[240px_1fr] 2xl:grid-cols-[300px_1fr] items-stretch"
                  >
                    <div className="px-6 2xl:px-8 py-5 md:py-6 2xl:py-7 md:border-r border-white/[0.07] flex items-start gap-2.5 bg-[#222222]">
                      <span className="font-label text-[10.5px] 2xl:text-[12px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                        {pol.code}
                      </span>
                      <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-[1.15] text-white/90 font-normal">
                        {pol.title}
                      </h3>
                    </div>
                    <div className="px-6 2xl:px-8 py-5 md:py-6 2xl:py-7 flex items-center">
                      <p className="font-label text-[14.5px] 2xl:text-[17px] leading-[1.5] text-white/55">
                        {pol.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* //03 From Policy to Enforcement */}
          <div id="from-policy-to-enforcement" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8 sm:mb-10 2xl:mb-12">
              From security rule
              <br />
              to live blocking.
            </h2>

            {/* 4 Stacked Double-Bordered Step Cards with Amber Down-Arrow Rows (exact match to Image 2) */}
            <div className="flex flex-col max-w-[900px] 2xl:max-w-[1120px]">
              {POLICY_STEPS.map((step, idx) => (
                <React.Fragment key={step.num}>
                  <div className="p-[4px] sm:p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] 2xl:grid-cols-[340px_1fr] items-stretch rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121]">
                      {/* Left cell: Number badge + Title */}
                      <div className="px-6 2xl:px-8 py-5 2xl:py-6 md:border-r border-white/[0.07] flex items-center gap-4 2xl:gap-5 bg-[#222222]">
                        <span className="inline-flex items-center justify-center w-[42px] h-[42px] 2xl:w-[50px] 2xl:h-[50px] rounded-[4px] border border-[#f3b23a]/25 bg-[#f3b23a]/[0.08] font-label text-[16px] 2xl:text-[18px] font-medium text-[#f3b23a] shrink-0">
                          {step.num}
                        </span>
                        <h3 className="font-heading text-[20px] 2xl:text-[24px] leading-[1.15] text-white/85 font-normal">
                          {step.num === "1" ? (
                            <>
                              Enable
                              <br />
                              Rule Pack
                            </>
                          ) : step.num === "2" ? (
                            <>
                              Add Custom
                              <br />
                              Rules
                            </>
                          ) : step.num === "3" ? (
                            <>
                              Connect
                              <br />
                              Endpoints
                            </>
                          ) : (
                            "Inspect Live Traffic"
                          )}
                        </h3>
                      </div>

                      {/* Right cell: Description */}
                      <div className="px-6 2xl:px-8 py-5 2xl:py-6 flex items-center border-t md:border-t-0 border-white/[0.07]">
                        <p className="font-label text-[14.5px] 2xl:text-[17px] leading-[1.5] text-white/60">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Row of 9 amber downward arrows between cards */}
                  {idx < POLICY_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-between px-8 2xl:px-10 py-5 2xl:py-6"
                    >
                      {Array.from({ length: 9 }).map((_, aIdx) => (
                        <img loading="lazy" decoding="async"
                          key={aIdx}
                          src="/images/assets/arrow-down.svg"
                          alt=""
                          className="w-3.5 h-3.5 2xl:w-4 2xl:h-4 object-contain opacity-65"
                        />
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* //04 Example Controls */}
          <div id="example-controls" className="scroll-mt-32">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6">
              Every rule maps to an action.
            </h2>
            <p className="text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.55] text-white/60 max-w-[600px] 2xl:max-w-[720px] mb-8 sm:mb-12 2xl:mb-14">
              Every rule returns a deterministic action: Allow, Redact, Block,
              or Quarantine. Here is how common threats are handled.
            </p>

            {/* Double-Bordered Controls Mapping Table */}
            <div className="p-[4px] sm:p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-[#2b2b2b] bg-[#1b1b1b]">
                {/* Mobile Stacked Column View (< md) */}
                <div className="md:hidden divide-y divide-[#2b2b2b] font-label text-[13px]">
                  {[
                    { heading: "Rule", values: EXAMPLE_CONTROLS.map((r) => r.rule), cls: "text-white/90" },
                    { heading: "Risk", values: EXAMPLE_CONTROLS.map((r) => r.risk), cls: "text-white/70" },
                    { heading: "Action", values: EXAMPLE_CONTROLS.map((r) => r.enforcement), cls: "text-white/85" },
                  ].map((col) => (
                    <div key={col.heading} className="divide-y divide-[#2b2b2b]">
                      <div className="px-5 py-4 bg-[#222222] font-heading text-[20px] leading-tight text-white/85 font-normal">
                        {col.heading}
                      </div>
                      {col.values.map((val, idx) => (
                        <div key={`${col.heading}-${idx}`} className={`px-5 py-3.5 flex items-start gap-2.5 ${col.cls}`}>
                          <span className="text-[#f3b23a] shrink-0">→</span>
                          <span>{val}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                {/* Desktop 3-Column Table (>= md) */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#2b2b2b] bg-[#222222] divide-x divide-[#2b2b2b]">
                        <th className="px-6 2xl:px-8 py-4 2xl:py-5 font-label text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Rule
                        </th>
                        <th className="px-6 2xl:px-8 py-4 2xl:py-5 font-label text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Risk
                        </th>
                        <th className="px-6 2xl:px-8 py-4 2xl:py-5 font-label text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2b2b2b] font-label text-[13px] 2xl:text-[15.5px]">
                      {EXAMPLE_CONTROLS.map((row) => (
                        <tr
                          key={row.rule}
                          className="divide-x divide-[#2b2b2b] hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="px-6 2xl:px-8 py-4 2xl:py-5 text-white/90 whitespace-nowrap">
                            <span className="text-[#f3b23a] mr-2.5">→</span>
                            {row.rule}
                          </td>
                          <td className="px-6 2xl:px-8 py-4 2xl:py-5 text-white/65 whitespace-nowrap">
                            <span className="text-[#f3b23a] mr-2.5">→</span>
                            {row.risk}
                          </td>
                          <td className="px-6 2xl:px-8 py-4 2xl:py-5 text-white/85 whitespace-nowrap">
                            <span className="text-[#f3b23a] mr-2.5">→</span>
                            {row.enforcement}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
