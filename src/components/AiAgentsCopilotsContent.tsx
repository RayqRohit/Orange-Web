"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { IronwallMark } from "@/components/Icons";

const TOC_ITEMS = [
  { id: "why-it-matters", code: "//01", label: "Why It Matters" },
  { id: "where-ironwall-sits", code: "//02", label: "Where Ironwall AI Sits" },
  { id: "controls", code: "//03", label: "Controls" },
  { id: "developer-implementation", code: "//04", label: "Developer API" },
  { id: "workflows", code: "//05", label: "Workflows" },
  { id: "products-used", code: "//06", label: "Products Used" },
  { id: "built-for-teams", code: "//07", label: "For Every Team" },
];

const RISK_CARDS = [
  {
    code: "//A",
    title: "Agent Risk",
    bullets: [
      "Unapproved recommendations",
      "Missing disclosures",
      "Restricted data exposure",
      "Policy-breaking output",
      "Unsafe external responses",
      "Untracked model behavior",
    ],
  },
  {
    code: "//B",
    title: "Enterprise Impact",
    bullets: [
      "Customer communication risk",
      "Compliance review gaps",
      "Security and privacy risk",
      "Governance failures",
      "Brand and legal risk",
      "Limited auditability",
    ],
  },
];

const STACK_LAYERS = [
  {
    code: "//A",
    title: "AI Systems",
    items: [
      "Agents",
      "Copilots",
      "Chatbots",
      "Internal assistants",
      "Workflow automation",
    ],
  },
  {
    code: "//B",
    title: "Ironwall AI",
    items: [
      "Agent sends output to the Enforcement API",
      "Sentinel evaluates risk",
      "Policy applies controls",
      "Rewrite or block",
      "Workflow Command logs evidence",
    ],
  },
  {
    code: "//C",
    title: "Surfaces",
    items: [
      "Customer chat",
      "Email",
      "CRM",
      "Documents",
      "Internal tools",
    ],
  },
];

const CONTROLS = [
  {
    code: "//A",
    title: "Policy Violations",
    desc: "Detect outputs that conflict with firm policies or approved response patterns.",
  },
  {
    code: "//B",
    title: "Regulated Language",
    desc: "Rewrite risky claims, recommendations, disclosures, and external statements.",
  },
  {
    code: "//C",
    title: "Restricted Data",
    desc: "Block outputs that expose confidential, restricted, or sensitive information.",
  },
  {
    code: "//D",
    title: "Approved Tone",
    desc: "Align generated content to your firm's approved language and communication standards.",
  },
  {
    code: "//E",
    title: "Escalation Rules",
    desc: "Escalate high-risk outputs for review before delivery.",
  },
  {
    code: "//F",
    title: "Evidence",
    desc: "Log verdicts, rule matches, rewrites, blocks, and enforcement outcomes.",
  },
];

const WORKFLOWS = [
  {
    code: "//A",
    title: "Customer Service Agents",
    desc: "Validate answers before they reach customers.",
  },
  {
    code: "//B",
    title: "Advisor and Sales Copilots",
    desc: "Rewrite risky communication before it leaves the firm.",
  },
  {
    code: "//C",
    title: "Marketing Generation",
    desc: "Enforce approved language across AI-generated content.",
  },
  {
    code: "//D",
    title: "Internal Knowledge Agents",
    desc: "Control sensitive outputs, internal summaries, and employee-facing responses.",
  },
  {
    code: "//E",
    title: "Client Portal Chatbots",
    desc: "Govern high-volume responses across authenticated client experiences.",
  },
  {
    code: "//F",
    title: "Workflow Automation",
    desc: "Validate generated messages before downstream delivery.",
  },
];

const PRODUCTS_USED = [
  {
    code: "//A",
    name: "Sentinel",
    role: "Compliance Model",
    desc: "The AI security defense model.",
    href: "/security/sentinel",
  },
  {
    code: "//B",
    name: "Policy",
    role: "Rule Layer",
    desc: "Company policies, security controls, approved language, and restricted data rules.",
    href: "/product/rules",
  },
  {
    code: "//C",
    name: "Guard",
    role: "Runtime Shield",
    desc: "Enforcement for AI agents, APIs, and developer workflows.",
    href: "/product/firewall",
  },
  {
    code: "//D",
    name: "Command",
    role: "Control Plane",
    desc: "Oversight, audit logs, evidence, and controls for teams governing AI.",
    href: "/product/dashboard",
  },
];

const BUILT_FOR_TEAMS = [
  {
    code: "//A",
    title: "AI Leadership",
    desc: "Visibility and control across agents, copilots, chatbots, and LLM outputs.",
    href: "/teams/leadership",
  },
  {
    code: "//B",
    title: "Engineering",
    desc: "A simple enforcement layer for APIs, models, providers, and production workflows.",
    href: "/teams/engineers",
  },
  {
    code: "//C",
    title: "Compliance",
    desc: "Policy enforcement, explainable verdicts, and evidence for review.",
    href: "/teams/red-teams",
  },
  {
    code: "//D",
    title: "Security",
    desc: "Restricted data controls and high-risk AI output blocking before delivery.",
    href: "/teams/security",
  },
];

const GLITCH_CHARS = "!<>-_\\/[]{}=+*^?#";
const COMMENT_TEXT = "# verdict: pass, rewrite, block, or escalate";

function GlitchTypingSpan() {
  const [display, setDisplay] = useState(COMMENT_TEXT);

  useEffect(() => {
    let frame = 0;
    let timer = 0;
    let phase: "typing" | "hold" | "glitch" = "hold";
    let charIdx = COMMENT_TEXT.length;
    let glitchTick = 0;

    const tick = () => {
      if (phase === "hold") {
        setDisplay(COMMENT_TEXT);
        timer = window.setTimeout(() => {
          phase = "glitch";
          glitchTick = 0;
          frame = window.setTimeout(tick, 120);
        }, 2800);
        return;
      }
      if (phase === "glitch") {
        glitchTick += 1;
        const scrambled = COMMENT_TEXT.split("")
          .map((ch) => {
            if (ch === " " || ch === "#") return ch;
            return Math.random() < 0.42
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : ch;
          })
          .join("");
        setDisplay(scrambled);
        if (glitchTick >= 10) {
          phase = "typing";
          charIdx = 0;
          frame = window.setTimeout(tick, 320);
        } else {
          frame = window.setTimeout(tick, 130);
        }
        return;
      }
      charIdx += 1;
      setDisplay(COMMENT_TEXT.slice(0, charIdx));
      if (charIdx >= COMMENT_TEXT.length) {
        phase = "hold";
        frame = window.setTimeout(tick, 120);
      } else {
        frame = window.setTimeout(tick, 72);
      }
    };

    timer = window.setTimeout(tick, 900);
    return () => {
      clearTimeout(timer);
      clearTimeout(frame);
    };
  }, []);

  return <span className="text-white/45">{display}</span>;
}

const CURL_SNIPPET = `curl -X POST https://api.ironwall.ai/v1/firewall/inspect \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "body": "The fund has beaten the market every quarter.", "rulepack": "financial_services_client_communications" }'`;

export default function AiAgentsCopilotsContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(CURL_SNIPPET);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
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
                    <div className="relative w-px h-[46px] 2xl:h-[58px] ml-[9px] 2xl:ml-[10px] my-1 bg-white/15">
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
              Agents can move faster than your governance process.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.58] text-white/55 max-w-[680px] 2xl:max-w-[800px] mb-10 2xl:mb-12">
              AI agents and copilots now draft, summarize, recommend, respond,
              and generate content across enterprise workflows. Ironwall AI gives
              teams a control layer before those outputs reach the business or the
              customer.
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
                      Ironwall AI Developer Platform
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

          {/* ===== //02 WHERE IRONWALL SITS (3 stacked horizontal cards with 9 amber arrows) ===== */}
          <div id="where-ironwall-sits" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[780px] 2xl:max-w-[940px]">
              One enforcement layer between AI output and delivery.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[660px] 2xl:max-w-[780px] mb-10 2xl:mb-12">
              Route AI-generated outputs through Ironwall AI before they reach
              customers, employees, or enterprise systems.
            </p>

            <div className="flex flex-col">
              {STACK_LAYERS.map((layer, layerIdx) => (
                <React.Fragment key={layer.code}>
                  <div className="p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden">
                      <div className="px-5 2xl:px-6 py-2 2xl:py-2.5 border-b border-[#2e2e2e] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                        AI Agents &amp; Copilots
                      </div>
                      <div className="px-5 2xl:px-6 py-4 2xl:py-5 border-b border-[#2e2e2e] flex items-baseline gap-2.5 2xl:gap-3">
                        <span className="font-label text-[11px] 2xl:text-[12.5px] text-[#f3b23a]">
                          {layer.code}
                        </span>
                        <h3 className="font-heading text-[24px] 2xl:text-[28px] leading-tight text-white/95 font-normal">
                          {layer.title}
                        </h3>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3">
                        {layer.items.map((item, idx) => (
                          <div
                            key={item}
                            className={`px-5 2xl:px-6 py-3.5 2xl:py-4 border-[#343434] font-label text-[13px] 2xl:text-[15px] text-white/70 flex items-start gap-2 2xl:gap-2.5 ${
                              idx < 3 ? "border-b" : "border-b md:border-b-0"
                            } ${idx === layer.items.length - 1 ? "border-b-0" : ""} ${
                              (idx + 1) % 3 !== 0 ? "md:border-r" : "md:border-r-0"
                            }`}
                          >
                            <span className="text-[#f3b23a] text-[12px] 2xl:text-[14px] pt-[1px]">→</span>
                            <span>{item}</span>
                          </div>
                        ))}
                        {layer.items.length % 3 !== 0 &&
                          Array.from({
                            length: 3 - (layer.items.length % 3),
                          }).map((_, emptyIdx) => (
                            <div
                              key={`empty-${emptyIdx}`}
                              className="hidden md:block border-[#2e2e2e]"
                            />
                          ))}
                      </div>
                    </div>
                  </div>
                  {layerIdx < STACK_LAYERS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="grid grid-cols-9 py-3 2xl:py-4 text-center text-[#f3b23a]/70 font-label text-[14px] 2xl:text-[16px]"
                    >
                      {Array.from({ length: 9 }).map((_, aIdx) => (
                        <span key={aIdx}>↓</span>
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* ===== //03 CONTROLS (Unified 3x2 ruled grid) ===== */}
          <div id="controls" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[780px] 2xl:max-w-[940px]">
              Controls for high-volume AI output.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[720px] mb-10 2xl:mb-12">
              Ironwall AI applies policy enforcement to the outputs your agents,
              copilots, and applications generate.
            </p>

            <div className="p-[8px] 2xl:p-[10px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {CONTROLS.map((c, idx) => (
                  <div
                    key={c.code}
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
                        {c.code}
                      </span>
                      <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/90 font-normal">
                        {c.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.55] text-white/55 pl-[24px] 2xl:pl-[28px]">
                      {c.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //04 DEVELOPER IMPLEMENTATION (Staggered non-overlapping cURL + JSON windows) ===== */}
          <div id="developer-implementation" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[780px] 2xl:max-w-[940px]">
              Add enforcement without rebuilding your AI stack.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[660px] 2xl:max-w-[780px] mb-7 2xl:mb-9">
              Send each agent output to the Enforcement API before it reaches
              production and act on the verdict: pass, rewrite, block, or
              escalate.
            </p>

            <Link
              href="/about/contact"
              className="inline-flex items-center gap-3 2xl:gap-3.5 px-4 2xl:px-5 py-2.5 2xl:py-3 rounded-[6px] 2xl:rounded-[8px] border border-white/[0.14] bg-[#1a1a1a] hover:bg-white/[0.06] text-[13.5px] 2xl:text-[15.5px] font-medium text-white transition-colors mb-12 2xl:mb-14"
            >
              <span>Talk to an Engineer</span>
              <span className="w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-[#ff7114] text-black flex items-center justify-center text-[11px] 2xl:text-[13px]">
                →
              </span>
            </Link>

            <div className="relative flex flex-col items-start">
              {/* Top-Right curved dashed amber SVG arrow */}
              <svg
                aria-hidden="true"
                className="hidden md:block absolute left-[539px] 2xl:left-[649px] top-[118px] 2xl:top-[136px] w-[96px] 2xl:w-[112px] h-[160px] 2xl:h-[184px] pointer-events-none z-10"
                viewBox="0 0 96 160"
                fill="none"
              >
                <path
                  d="M0 10 H62 Q82 10 82 30 V152"
                  stroke="#f3b23a"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <path
                  d="M76 146 L82 154 L88 146"
                  stroke="#f3b23a"
                  strokeOpacity="0.85"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Bottom-Left curved dashed amber SVG arrow */}
              <svg
                aria-hidden="true"
                className="hidden md:block absolute left-[62px] 2xl:left-[76px] top-[236px] 2xl:top-[276px] w-[108px] 2xl:w-[126px] h-[110px] 2xl:h-[126px] pointer-events-none z-10"
                viewBox="0 0 108 110"
                fill="none"
              >
                <path
                  d="M10 0 V74 Q10 94 30 94 H100"
                  stroke="#f3b23a"
                  strokeOpacity="0.65"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <path
                  d="M94 88 L102 94 L94 100"
                  stroke="#f3b23a"
                  strokeOpacity="0.85"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>

              {/* cURL Window */}
              <div className="relative z-20 w-full md:w-[540px] 2xl:w-[650px] p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.06em] text-white/45 hover:text-white transition-colors"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-5 2xl:p-6 font-label text-[12px] 2xl:text-[14px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                    <span className="text-[#f3b23a]">curl</span>{" "}
                    {`-X POST https://api.ironwall.ai/v1/firewall/inspect \\\n  -H "x-api-key: YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{ "body": "The fund has beaten the market every quarter.", "rulepack": "financial_services_client_communications" }'\n`}
                    <GlitchTypingSpan />
                  </pre>
                </div>
              </div>

              {/* JSON Response Window */}
              <div className="relative z-20 w-full md:w-[640px] 2xl:w-[770px] md:ml-[170px] 2xl:ml-[200px] mt-6 md:mt-[44px] 2xl:mt-[52px] p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
                <div className="relative rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                  </div>
                  <pre className="p-5 2xl:p-6 font-label text-[12px] 2xl:text-[14px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                    {`{\n  `}
                    <span className="text-[#f3b23a]">&quot;verdict&quot;</span>: &quot;rewrite&quot;,{"\n  "}
                    <span className="text-[#f3b23a]">&quot;risk_level&quot;</span>: &quot;high&quot;,{"\n  "}
                    <span className="text-[#f3b23a]">&quot;violations&quot;</span>: [{"\n    {\n      "}
                    <span className="text-[#f3b23a]">&quot;rule_cited&quot;</span>: &quot;OWASP LLM01:2025&quot;,{"\n      "}
                    <span className="text-[#f3b23a]">&quot;policy_match&quot;</span>: &quot;Direct Prompt Injection&quot;,{"\n      "}
                    <span className="text-[#f3b23a]">&quot;explanation&quot;</span>: &quot;The message implies guaranteed safety and performance.&quot;{"\n    }\n  "}],{"\n  "}
                    <span className="text-[#f3b23a]">&quot;suggested_fix&quot;</span>: &quot;The fund may be appropriate for certain investors depending on objectives, risk tolerance, and time horizon. Past performance does not guarantee future results.&quot;,{"\n  "}
                    <span className="text-[#f3b23a]">&quot;evidence_id&quot;</span>: &quot;evd_9x2f81&quot;{"\n}"}
                  </pre>
                  <IronwallMark className="pointer-events-none absolute right-4 bottom-4 w-5 h-5 2xl:w-6 2xl:h-6 text-white/25" />
                </div>
              </div>
            </div>

            {/* Before / After strip */}
            <div className="mt-10 2xl:mt-12 p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#2e2e2e]">
                <div className="p-4 sm:p-5 2xl:p-6 font-label text-[11.5px] sm:text-[12.5px] 2xl:text-[14.5px] min-w-0">
                  <div className="text-white/40 mb-2">// Before</div>
                  <div className="text-white/75 break-all">
                    <span className="text-[#f3b23a]">curl</span>{" "}
                    https://api.openai.com/v1/chat/completions
                  </div>
                </div>
                <div className="p-4 sm:p-5 2xl:p-6 font-label text-[11.5px] sm:text-[12.5px] 2xl:text-[14.5px] min-w-0">
                  <div className="text-[#f3b23a] mb-2">// After</div>
                  <div className="text-white/85 break-all">
                    <span className="text-[#f3b23a]">curl</span>{" "}
                    https://gateway.ironwall.ai/v1/chat/completions
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 2xl:mt-6 p-[6px] 2xl:p-[8px] rounded-[10px] 2xl:rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[6px] border border-[#343434] bg-[#1a1a1a] px-5 2xl:px-6 py-3 2xl:py-3.5 text-center font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.07em] text-white/55">
                <span className="text-[#f3b23a] mr-2">•</span>
                For every team shipping AI agents, copilots, and chatbots in regulated environments.
                <span className="text-[#f3b23a] ml-2">•</span>
              </div>
            </div>
          </div>

          {/* ===== //05 WORKFLOW EXAMPLES (Unified 3x2 ruled grid) ===== */}
          <div id="workflows" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[780px] 2xl:max-w-[940px]">
              Designed for the AI workflows enterprises are putting into production.
            </h2>

            <div className="p-[8px] 2xl:p-[10px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {WORKFLOWS.map((wf, idx) => (
                  <div
                    key={wf.code}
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
                        {wf.code}
                      </span>
                      <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/90 font-normal">
                        {wf.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.55] text-white/55 pl-[24px] 2xl:pl-[28px]">
                      {wf.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //06 PRODUCTS USED (Unified 2x2 double-bordered table + compliance badges strip) ===== */}
          <div id="products-used" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[780px] 2xl:max-w-[940px]">
              The Ironwall AI platform for AI agents and copilots.
            </h2>

            <div className="p-[8px] 2xl:p-[10px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2">
                {PRODUCTS_USED.map((prod, idx) => (
                  <Link
                    key={prod.code}
                    href={prod.href}
                    className={`group flex flex-col border-[#343434] transition-colors ${
                      idx < 2 ? "border-b" : "border-b md:border-b-0"
                    } ${idx === 3 ? "border-b-0" : ""} ${
                      idx % 2 === 0 ? "md:border-r" : "md:border-r-0"
                    }`}
                  >
                    <div className="px-6 2xl:px-7 py-4 2xl:py-5 bg-[#222222] group-hover:bg-[#262626] border-b border-[#343434] flex items-center gap-2.5 2xl:gap-3 transition-colors">
                      <img loading="lazy" decoding="async"
                        src="/images/ironwall-mark.png"
                        alt=""
                        className="w-[15px] h-[15px] 2xl:w-[18px] 2xl:h-[18px] object-contain shrink-0"
                      />
                      <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-tight text-white/95 font-normal group-hover:text-white">
                        {prod.name}
                      </h3>
                    </div>
                    <div className="px-6 2xl:px-7 py-5 2xl:py-6 pl-[46px] 2xl:pl-[56px] bg-[#1a1a1a] group-hover:bg-[#1e1e1e] flex-1 transition-colors">
                      <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.58] text-white/55">
                        {prod.desc}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Bottom badges strip on left half */}
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div
                  className="h-[112px] 2xl:h-[132px] rounded-b-[8px] flex items-center justify-center gap-5 2xl:gap-6 border-x border-b border-[#2e2e2e]/60"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "14px 14px",
                  }}
                >
                  {[
                    "/images/assets/AICPA.svg",
                    "/images/assets/ISO.svg",
                    "/images/assets/GDPR.svg",
                  ].map((src) => (
                    <div
                      key={src}
                      className="w-[48px] h-[48px] 2xl:w-[56px] 2xl:h-[56px] rounded-[6px] border border-white/[0.08] bg-[#1b1b1b]/90 flex items-center justify-center p-2 2xl:p-2.5"
                    >
                      <img loading="lazy" decoding="async"
                        src={src}
                        alt=""
                        className="w-full h-full object-contain opacity-90"
                      />
                    </div>
                  ))}
                </div>
                <div className="hidden md:block" />
              </div>
            </div>
          </div>

          {/* ===== //07 BUILT FOR EVERY TEAM (2x2 ruled grid) ===== */}
          <div id="built-for-teams" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[780px] 2xl:max-w-[940px]">
              Built for Every Team That Owns AI
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[720px] mb-10 2xl:mb-12">
              AI governance only works when every team has the same control layer.
            </p>

            <div className="p-[8px] 2xl:p-[10px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2">
                {BUILT_FOR_TEAMS.map((team, idx) => (
                  <Link
                    key={team.code}
                    href={team.href}
                    className={`group p-6 md:p-7 2xl:p-9 border-[#343434] flex flex-col justify-between hover:bg-white/[0.02] transition-colors ${
                      idx < 2 ? "border-b" : "border-b md:border-b-0"
                    } ${idx === 3 ? "border-b-0" : ""} ${
                      idx % 2 === 0 ? "md:border-r" : "md:border-r-0"
                    }`}
                  >
                    <div>
                      <div className="flex items-baseline gap-2.5 2xl:gap-3 mb-3 2xl:mb-3.5">
                        <span className="font-label text-[12px] 2xl:text-[13.5px] text-[#f3b23a] shrink-0">
                          {team.code}
                        </span>
                        <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-snug text-white/95 font-normal group-hover:text-white">
                          {team.title}
                        </h3>
                      </div>
                      <p className="text-[15.5px] 2xl:text-[18px] leading-[1.55] text-white/60 pl-[28px] 2xl:pl-[34px]">
                        {team.desc}
                      </p>
                    </div>
                    <div className="mt-6 2xl:mt-8 pl-[28px] 2xl:pl-[34px] font-label text-[12.5px] 2xl:text-[14px] uppercase tracking-[0.06em] text-white/55 group-hover:text-[#f3b23a] transition-colors">
                      Learn more →
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
