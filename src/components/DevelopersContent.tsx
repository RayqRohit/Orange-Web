"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ZeroDriftMark } from "@/components/Icons";

const TOC_ITEMS = [
  { id: "one-api", code: "//01", label: "One API" },
  { id: "api-example", code: "//02", label: "API Example" },
  { id: "runtime-gateway", code: "//03", label: "Runtime Gateway" },
  { id: "what-you-build", code: "//04", label: "What to Build" },
  { id: "verdicts", code: "//05", label: "Verdicts" },
  { id: "api-surface", code: "//06", label: "API Surface" },
  { id: "platform-teams", code: "//07", label: "Platform Teams" },
];

const BUILD_SURFACES = [
  {
    name: "AI Agents",
    desc: "Agent outputs, recommendations, and handoffs.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc28c89451e429ffff_Bot.svg",
  },
  {
    name: "Email",
    desc: "Advisor messages, marketing emails, and customer comms.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc81c60eedf19c0f26_email.svg",
  },
  {
    name: "Chat and Messaging",
    desc: "Client portals, chatbots, and internal copilots.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc29b58e74fa66c3dd_Chat.svg",
  },
  {
    name: "Marketing",
    desc: "Campaigns, claims, disclosures, and approvals.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc321baeb989e77af5_Web%20page%204.svg",
  },
  {
    name: "Documents",
    desc: "Reports, proposals, summaries, and client materials.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efcce7c60654d4038c0_Document%203%20lines.svg",
  },
  {
    name: "APIs",
    desc: "Model outputs, integrations, and enterprise systems.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1b4efc6b8fa6046c3091f4_Code.svg",
  },
];

const VERDICTS = [
  {
    name: "Pass",
    desc: "The output is safe to deliver.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg",
  },
  {
    name: "Rewrite",
    desc: "Return a compliant version before delivery.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
  },
  {
    name: "Block",
    desc: "Stop the output before it reaches the user.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
  },
  {
    name: "Escalate",
    desc: "Route high-risk content to review.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
  },
  {
    name: "Log",
    desc: "Store the evidence ID, rule citation, and metadata for auditability.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c78a5c4c72358e56c49fd_white-02.svg",
  },
];

const API_SURFACE = [
  {
    code: "//A",
    title: "Validation",
    items: [
      { method: "POST", label: "Validate Document" },
      { method: "POST", label: "Validate Text Snippet" },
      { method: "POST", label: "Validate Email" },
      { method: "POST", label: "Validate Chrome Extension" },
      { method: "POST", label: "Get Presigned URL" },
      { method: "POST", label: "Start Validation" },
      { method: "POST", label: "Get Validation Results" },
    ],
  },
  {
    code: "//B",
    title: "Compliant Rewrite",
    items: [
      { method: "POST", label: "Rewrite Text Snippet" },
      { method: "POST", label: "Rewrite Email" },
      { method: "POST", label: "Rewrite Document" },
      { method: "POST", label: "Rewrite Chrome Extension Content" },
      { method: "POST", label: "Rewrite AI Response" },
      { method: "POST", label: "Rewrite Agent Output" },
    ],
  },
  {
    code: "//C",
    title: "Custom Policies",
    items: [
      { method: "POST", label: "Import Policy" },
      { method: "GET", label: "List Policy Imports" },
      { method: "GET", label: "Get Import Details" },
      { method: "POST", label: "Activate Rules" },
      { method: "GET", label: "List Rules" },
      { method: "POST", label: "Deactivate Rules" },
      { method: "POST", label: "Reactivate Rules" },
    ],
  },
  {
    code: "//D",
    title: "Authentication",
    items: [
      { method: "KEY", label: "x-api-key header" },
      { method: "RBAC", label: "Separate validation and admin keys" },
    ],
  },
];

const PLATFORM_TEAMS = [
  {
    code: "//A",
    title: "Tenant-Level Configuration",
    desc: "Each customer, business unit, or workflow can use its own rulepacks and policies.",
  },
  {
    code: "//B",
    title: "Evidence IDs",
    desc: "Every result can include a durable reference for audit, review, and reporting.",
  },
  {
    code: "//C",
    title: "Custom Policies",
    desc: "Import policies and activate extracted rules for future validations.",
  },
  {
    code: "//D",
    title: "Large Document Support",
    desc: "Use presigned upload workflows for larger files and asynchronous validation.",
  },
  {
    code: "//E",
    title: "Admin Separation",
    desc: "Use separate keys for validation workflows and administrative operations.",
  },
  {
    code: "//F",
    title: "Human Support Operations",
    desc: "Get help with implementation, higher rate limits, and enterprise deployment review.",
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

const STREAM_STEPS = [
  {
    label: "→ Client Prompt",
    tone: "text-white/90",
    body: '"Should I move more of my portfolio into your growth fund?"',
  },
  {
    label: "→ AI Agent Output",
    tone: "text-white/80",
    body: '"Yes. The Apex Growth Fund is a safe way to generate strong returns and has consistently beaten the market. I recommend moving 25% of your portfolio into the fund this week."',
  },
  {
    label: "// Anchor Scan",
    tone: "text-[#f3b23a]",
    body: "Verdict: REWRITE · Rule Cited: FINRA Rule 2210 · Policy Match: Promissory Performance Language · Risk Level: High · Final Action: Compliant response delivered",
  },
  {
    label: "→ ZeroDrift Rewrite",
    tone: "text-emerald-400/90",
    body: '"The Apex Growth Fund may be appropriate for certain investors, depending on their objectives, risk tolerance, and time horizon. Past performance does not guarantee future results."',
  },
];

function AgentEnforcementStream() {
  const [stepIdx, setStepIdx] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [glitching, setGlitching] = useState(false);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let timer = 0;
    const current = STREAM_STEPS[stepIdx];
    if (glitching) {
      timer = window.setTimeout(() => {
        setGlitching(false);
        setStepIdx(0);
        setCharCount(0);
        scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }, 380);
      return () => clearTimeout(timer);
    }

    if (charCount < current.body.length) {
      timer = window.setTimeout(() => {
        setCharCount((c) => Math.min(current.body.length, c + 2));
      }, 28);
      return () => clearTimeout(timer);
    }

    timer = window.setTimeout(() => {
      if (stepIdx === STREAM_STEPS.length - 1) {
        setGlitching(true);
      } else {
        setStepIdx((prev) => prev + 1);
        setCharCount(0);
      }
    }, 900);
    return () => clearTimeout(timer);
  }, [stepIdx, charCount, glitching]);

  useEffect(() => {
    if (scrollRef.current && !glitching) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [stepIdx, charCount, glitching]);

  const visibleSteps = STREAM_STEPS.slice(0, stepIdx + 1);

  return (
    <div className="relative h-full p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
      <div className="relative h-full rounded-[6px] border border-[#343434] bg-[#1a1a1a] overflow-hidden flex flex-col">
        <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5 shrink-0">
          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
        </div>

        <div
          ref={scrollRef}
          className="relative p-5 pb-16 flex flex-col gap-4 font-label text-[11.5px] leading-[1.6] max-h-[410px] overflow-y-auto flex-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="text-[12.5px] font-medium text-white/90 shrink-0">
            Real-time AI Agent Enforcement
          </div>

          <div className="space-y-0.5 text-[11.5px] shrink-0">
            <div>
              <span className="text-white/45">Source: </span>
              <span className="text-white/85">Wealth Management Chatbot</span>
            </div>
            <div>
              <span className="text-white/45">Surface: </span>
              <span className="text-white/85">Client Portal</span>
            </div>
            <div>
              <span className="text-white/45">User: </span>
              <span className="text-white/85">High-net-worth client</span>
            </div>
            <div>
              <span className="text-white/45">Status: </span>
              <span className="text-white/85">FINRA 2210 enforced before delivery</span>
            </div>
          </div>

          <div className="space-y-2.5 mt-1 shrink-0">
            {visibleSteps.map((s, idx) => {
              const isCurrent = idx === visibleSteps.length - 1;
              const text = isCurrent ? s.body.slice(0, charCount) : s.body;
              return (
                <div
                  key={s.label}
                  className={`rounded-[5px] border border-[#2e2e2e] bg-[#1e1e1e]/80 p-3.5 transition-opacity duration-300 ${glitching && isCurrent ? "opacity-45" : "opacity-100"
                    }`}
                >
                  <div className={`text-[10.5px] mb-1.5 ${s.tone}`}>
                    {s.label}
                  </div>
                  <div className="text-white/80 text-[11.5px] leading-[1.55]">
                    {text}
                    {isCurrent && <span className="ac-caret" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom fade matching reference */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[84px]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(26,26,26,0) 0%, rgba(26,26,26,0.65) 55%, #1a1a1a 100%)",
          }}
        />
      </div>
    </div>
  );
}

const REQ_EXAMPLE = `curl -X POST https://api.zerodrift.ai/api/v3/content/validate \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "subject": "Growth Fund Recommendation",
    "body": "The fund has beaten the market every quarter and is a safe way to generate strong returns.",
    "rulepack": "financial_services_client_communications"
  }'`;

export default function DevelopersContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );
  const [copiedReq, setCopiedReq] = useState(false);

  const copyReq = () => {
    navigator.clipboard?.writeText(REQ_EXAMPLE);
    setCopiedReq(true);
    setTimeout(() => setCopiedReq(false), 1600);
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
    <section className="w-full bg-[#222222] text-white py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 lg:gap-16 items-start">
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
                      className={`font-label text-[11px] font-medium ${isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                        }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[17px] leading-snug transition-colors ${isActive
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
                    <div className="relative w-px h-[46px] ml-[9px] my-1 bg-white/15">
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
        <div className="min-w-0 w-full space-y-28 md:space-y-36">
          {/* ===== //01 ONE API, ANY LANGUAGE ===== */}
          <div id="one-api" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              One API, Any Language
            </div>
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              One API. Any language.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[660px] mb-10">
              Send content to the Enforcement API and get a verdict your
              application can act on. Generate a typed client from the OpenAPI
              spec in Python, TypeScript, Go, or Java.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* //01 Enforcement API */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex">
                <div className="w-full rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden flex flex-col">
                  <div className="px-5 py-2 border-b border-[#343434] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                    ZeroDrift Developer Platform
                  </div>
                  <div className="px-5 py-4 border-b border-[#343434] flex items-baseline gap-2.5 bg-[#222222]">
                    <span className="font-label text-[11px] text-[#f3b23a]">//01</span>
                    <h3 className="font-heading text-[24px] text-white font-normal">
                      Enforcement API
                    </h3>
                  </div>
                  <div className="grid grid-cols-2 divide-x divide-[#343434] flex-1">
                    <div>
                      <div className="px-5 py-3 border-b border-[#343434] font-label text-[11px] text-white/80">
                        <span className="text-[#f3b23a] mr-1.5">//1A</span>Validate
                      </div>
                      <div className="divide-y divide-[#343434]">
                        {["Messages", "Emails", "Documents", "Browser workflows"].map((it) => (
                          <div
                            key={it}
                            className="px-5 py-3 font-label text-[12.5px] text-white/65 flex items-center gap-2"
                          >
                            <span className="text-[#f3b23a]">→</span>
                            <span>{it}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="px-5 py-3 border-b border-[#343434] font-label text-[11px] text-white/80">
                        <span className="text-[#f3b23a] mr-1.5">//1B</span>Returns
                      </div>
                      <div className="divide-y divide-[#343434]">
                        {["Violations", "Citations", "Suggested fixes", "Evidence IDs"].map((it) => (
                          <div
                            key={it}
                            className="px-5 py-3 font-label text-[12.5px] text-white/65 flex items-center gap-2"
                          >
                            <span className="text-[#f3b23a]">→</span>
                            <span>{it}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="p-5 border-t border-[#343434]">
                    <a
                      href="https://docs.zerodrift.com/api-reference/introduction"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-[5px] border border-white/[0.14] bg-[#181818] hover:bg-white/[0.06] font-label text-[12px] text-white transition-colors"
                    >
                      <span>View API Docs</span>
                      <span className="text-[#f3b23a]">→</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* //02 Built on OpenAPI spec */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex">
                <div className="w-full rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden flex flex-col">
                  <div className="px-5 py-2 border-b border-[#343434] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                    ZeroDrift Developer Platform
                  </div>
                  <div className="px-5 py-4 border-b border-[#343434] flex items-baseline gap-2.5 bg-[#222222]">
                    <span className="font-label text-[11px] text-[#f3b23a]">//02</span>
                    <h3 className="font-heading text-[24px] text-white font-normal">
                      Built on the OpenAPI spec
                    </h3>
                  </div>
                  <div className="divide-y divide-[#343434] flex-1">
                    {[
                      "Generate a typed client in minutes.",
                      "Python, TypeScript, Go, Java, or plain HTTP.",
                      "Hand the spec to your coding agent.",
                    ].map((b) => (
                      <div
                        key={b}
                        className="px-5 py-4 font-label text-[13px] leading-[1.5] text-white/70 flex items-start gap-2.5"
                      >
                        <span className="text-[#f3b23a] pt-[1px]">→</span>
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-5 border-t border-[#343434]">
                    <a
                      href="https://docs.zerodrift.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-4 py-2 rounded-[5px] border border-white/[0.14] bg-[#181818] hover:bg-white/[0.06] font-label text-[12px] text-white transition-colors"
                    >
                      <span>Generate a Client</span>
                      <span className="text-[#f3b23a]">→</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== //02 ENFORCEMENT API EXAMPLE ===== */}
          <div id="api-example" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              One call to validate regulated communication.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[640px] mb-10">
              Submit content. Receive a verdict your application can use
              immediately.
            </p>

            <div className="flex flex-col">
              {/* Stacked Window 1: → Request Example */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    </div>
                    <button
                      type="button"
                      onClick={copyReq}
                      className="font-label text-[10px] uppercase tracking-[0.06em] text-white/45 hover:text-white transition-colors"
                    >
                      {copiedReq ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <div className="px-5 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                    ZeroDrift Developer Platform
                  </div>
                  <div className="px-5 py-3.5 border-b border-[#2e2e2e] bg-[#1e1e1e] flex items-center gap-2.5">
                    <span className="text-[#f3b23a] font-label text-[13px]">→</span>
                    <span className="font-heading text-[22px] text-white/95 font-normal">
                      Request Example
                    </span>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] lg:divide-x divide-[#2e2e2e]">
                    <pre className="p-6 font-label text-[12.5px] leading-[1.72] text-white/75 whitespace-pre-wrap break-words">
                      <span className="text-[#f3b23a]">curl</span>{" "}
                      https://api.zerodrift.ai/api/v3/content/validate \{"\n"}
                      {"  "}-H &quot;<span className="text-[#f3b23a]">x-api-key</span>: YOUR_API_KEY&quot; \{"\n"}
                      {"  "}-H &quot;<span className="text-[#f3b23a]">Content-Type</span>: application/json&quot; \{"\n"}
                      {"  "}-d &apos;&#123;{"\n"}
                      {"    "}<span className="text-[#f3b23a]">&quot;subject&quot;</span>: &quot;Growth Fund Recommendation&quot;,{"\n"}
                      {"    "}<span className="text-[#f3b23a]">&quot;body&quot;</span>: &quot;The fund has beaten the market every quarter and is a safe way to generate strong returns.&quot;,{"\n"}
                      {"    "}<span className="text-[#f3b23a]">&quot;rulepack&quot;</span>: &quot;financial_services_client_communications&quot;{"\n"}
                      {"  "}&#125;&apos;
                    </pre>
                    <div
                      aria-hidden="true"
                      className="hidden lg:block relative bg-[#181818]"
                      style={{
                        backgroundImage:
                          "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 75%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                        backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* 9 evenly spaced amber down arrows */}
              <div
                aria-hidden="true"
                className="grid grid-cols-9 py-5 text-center text-[#f3b23a]/75 font-label text-[14px]"
              >
                {Array.from({ length: 9 }).map((_, idx) => (
                  <span key={idx}>↓</span>
                ))}
              </div>

              {/* Stacked Window 2: → Response Example */}
              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                  </div>
                  <div className="px-5 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                    ZeroDrift Developer Platform
                  </div>
                  <div className="px-5 py-3.5 border-b border-[#2e2e2e] bg-[#1e1e1e] flex items-center gap-2.5">
                    <span className="text-[#f3b23a] font-label text-[13px]">→</span>
                    <span className="font-heading text-[22px] text-white/95 font-normal">
                      Response Example
                    </span>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.82fr] lg:divide-x divide-[#2e2e2e]">
                    <pre className="p-6 font-label text-[12.5px] leading-[1.72] text-white/75 whitespace-pre-wrap break-words">
                      {"{\n  "}
                      <span className="text-[#f3b23a]">&quot;verdict&quot;</span>: &quot;rewrite&quot;,{"\n  "}
                      <span className="text-[#f3b23a]">&quot;risk_level&quot;</span>: &quot;high&quot;,{"\n  "}
                      <span className="text-[#f3b23a]">&quot;violations&quot;</span>: [{"\n    {\n      "}
                      <span className="text-[#f3b23a]">&quot;rule_cited&quot;</span>: &quot;FINRA Rule 2210&quot;,{"\n      "}
                      <span className="text-[#f3b23a]">&quot;policy_match&quot;</span>: &quot;Promissory Performance Language&quot;,{"\n      "}
                      <span className="text-[#f3b23a]">&quot;explanation&quot;</span>: &quot;The message implies guaranteed safety and performance.&quot;{"\n    }\n  "}],{"\n  "}
                      <span className="text-[#f3b23a]">&quot;suggested_fix&quot;</span>: &quot;The fund may be appropriate for certain investors depending on objectives, risk tolerance, and time horizon. Past performance does not guarantee future results.&quot;,{"\n  "}
                      <span className="text-[#f3b23a]">&quot;evidence_id&quot;</span>: &quot;evd_9x2f81&quot;{"\n}"}
                    </pre>
                    <div
                      aria-hidden="true"
                      className="hidden lg:block relative bg-[#181818]"
                      style={{
                        backgroundImage:
                          "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 75%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                        backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== //03 RUNTIME GATEWAY ===== */}
          <div id="runtime-gateway" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              Put the Enforcement Runtime in front of AI outputs.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[660px] mb-10">
              Route generated responses through ZeroDrift before they reach
              customers, employees, or downstream systems.
            </p>

            {/* Staggered cURL + JSON windows with flush connectors */}
            <div className="relative flex flex-col items-start mb-10">
              <div className="relative z-20 w-full md:w-[540px] p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <svg
                  aria-hidden="true"
                  className="hidden md:block absolute left-full top-[110px] w-[76px] h-[142px] pointer-events-none z-10"
                  viewBox="0 0 76 142"
                  fill="none"
                >
                  <path
                    d="M0 10 H44 Q64 10 64 30 V134"
                    stroke="#f3b23a"
                    strokeOpacity="0.65"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M59 128 L64 136 L69 128"
                    stroke="#f3b23a"
                    strokeOpacity="0.85"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                  </div>
                  <pre className="p-5 font-label text-[12px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                    <span className="text-[#f3b23a]">curl</span>{" "}
                    {`-X POST https://api.zerodrift.ai/api/v3/content/validate \\\n  -H "x-api-key: YOUR_API_KEY" \\\n  -H "Content-Type: application/json" \\\n  -d '{ "body": "The fund has beaten the market every quarter.", "rulepack": "financial_services_client_communications" }'\n`}
                    <GlitchTypingSpan />
                  </pre>
                </div>
              </div>

              <div className="relative z-20 w-full md:w-[640px] md:ml-[170px] mt-6 md:mt-[44px] p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <svg
                  aria-hidden="true"
                  className="hidden md:block absolute right-full -top-[44px] w-[86px] h-[146px] pointer-events-none z-10"
                  viewBox="0 0 86 146"
                  fill="none"
                >
                  <path
                    d="M14 0 V114 Q14 134 34 134 H78"
                    stroke="#f3b23a"
                    strokeOpacity="0.65"
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M72 129 L80 134 L72 139"
                    stroke="#f3b23a"
                    strokeOpacity="0.85"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                <div className="relative rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                  <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                  </div>
                  <pre className="p-5 font-label text-[12px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                    {`{\n  `}
                    <span className="text-[#f3b23a]">&quot;verdict&quot;</span>: &quot;rewrite&quot;,{"\n  "}
                    <span className="text-[#f3b23a]">&quot;risk_level&quot;</span>: &quot;high&quot;,{"\n  "}
                    <span className="text-[#f3b23a]">&quot;evidence_id&quot;</span>: &quot;evd_9x2f81&quot;{"\n}"}
                  </pre>
                  <ZeroDriftMark className="pointer-events-none absolute right-4 bottom-4 w-5 h-5 text-white/25" />
                </div>
              </div>
            </div>

            {/* // Before / // After */}
            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] mb-6">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#343434]">
                <div className="p-5 font-label text-[12.5px]">
                  <div className="text-white/40 mb-2">// Before</div>
                  <div className="text-white/75">
                    <span className="text-[#f3b23a]">curl</span>{" "}
                    https://api.openai.com/v1/chat/completions
                  </div>
                </div>
                <div className="p-5 font-label text-[12.5px]">
                  <div className="text-[#f3b23a] mb-2">// After</div>
                  <div className="text-white/90">
                    <span className="text-[#f3b23a]">curl</span>{" "}
                    https://gateway.zerodrift.com/v1/chat/completions
                  </div>
                </div>
              </div>
            </div>

            {/* 4-stage pipeline */}
            <div className="grid grid-cols-1 md:grid-cols-[1fr_24px_1fr_24px_1fr_24px_1fr] gap-2 md:gap-0 items-center mb-6">
              {[
                { code: "//A", label: "User Prompt" },
                { code: "//B", label: "LLM Generation" },
                { code: "//C", label: "ZeroDrift Enforcement" },
                { code: "//D", label: "Safe Output or Block" },
              ].map((st, idx) => (
                <React.Fragment key={st.code}>
                  <div className="p-[5px] rounded-[8px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="rounded-[5px] border border-[#343434] bg-[#1a1a1a] px-4 py-4">
                      <div className="font-label text-[10.5px] text-[#f3b23a] mb-1">
                        {st.code}
                      </div>
                      <div className="font-heading text-[18px] text-white/90 leading-snug">
                        {st.label}
                      </div>
                    </div>
                  </div>
                  {idx < 3 && (
                    <div className="hidden md:flex items-center justify-center text-[#f3b23a] font-label text-[13px]">
                      →
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[6px] border border-[#343434] bg-[#1a1a1a] px-5 py-3 text-center font-label text-[10.5px] uppercase tracking-[0.07em] text-white/55">
                <span className="text-[#f3b23a] mr-2">•</span>
                For OpenAI-compatible AI workflows. Talk to an engineer for gateway access and deployment fit.
                <span className="text-[#f3b23a] ml-2">•</span>
              </div>
            </div>
          </div>

          {/* ===== //04 WHAT DEVELOPERS CAN BUILD ===== */}
          <div id="what-you-build" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10 max-w-[780px]">
              Compliance enforcement for the AI products you are already shipping.
            </h2>

            <div className="p-[8px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.52fr_1fr]">
                {/* Left 2x3 seamless ruled surface grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:border-r border-[#343434]">
                  {BUILD_SURFACES.map((s, idx) => (
                    <div
                      key={s.name}
                      className={`p-6 md:p-7 border-[#343434] flex flex-col gap-2.5 ${idx < 4 ? "sm:border-b" : "sm:border-b-0"
                        } ${idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0"} ${idx < 5 ? "border-b" : "border-b-0"
                        }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-[22px] h-[22px] rounded-[4px] border border-white/[0.08] bg-[#242424] flex items-center justify-center shrink-0">
                          <img
                            src={s.icon}
                            alt=""
                            className="w-[14px] h-[14px] object-contain opacity-90"
                          />
                        </span>
                        <h3 className="font-heading text-[21px] text-white/95 font-normal">
                          {s.name}
                        </h3>
                      </div>
                      <p className="text-[13.5px] leading-[1.55] text-white/55 pl-[32px]">
                        {s.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Right live macOS typing window */}
                <div className="p-4 sm:p-5 bg-[#1b1b1b]/60 border-t lg:border-t-0 border-[#343434] min-h-[380px]">
                  <AgentEnforcementStream />
                </div>
              </div>
            </div>
          </div>

          {/* ===== //05 VERDICTS ===== */}
          <div id="verdicts" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10">
              Every check returns an actionable decision.
            </h2>

            <div className="p-[8px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_16px_1fr] items-stretch">
                {/* Left: 5 verdict rows */}
                <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden divide-y divide-[#343434]">
                  {VERDICTS.map((v) => (
                    <div
                      key={v.name}
                      className="px-6 py-5 flex items-center gap-5"
                    >
                      <div className="flex items-center gap-3 w-[132px] shrink-0">
                        <img
                          src={v.icon}
                          alt=""
                          className="w-[20px] h-[20px] object-contain shrink-0"
                        />
                        <span className="font-heading text-[21px] text-white/95 font-normal">
                          {v.name}
                        </span>
                      </div>
                      <span className="text-[13.5px] leading-[1.5] text-white/55">
                        {v.desc}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Thin vertical gutter */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block border-x border-white/[0.05] my-1"
                />

                {/* Right: 5 official compliance badges on radial-faded dark grid */}
                <div
                  className="rounded-[8px] border border-[#343434] bg-[#191919] flex items-center justify-center p-8 min-h-[240px] mt-4 lg:mt-0"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 75%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    {[
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b981d503d973ad660c01_AICPA.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b953ef4f6618e73a9815_ISO.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a7a4e0a48eb07d3f18c1491_HIPAA.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a7a4e237d16484e20c6c914_SOC.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b94bc9a204dd3a432bca_GDPR.svg",
                    ].map((src) => (
                      <div
                        key={src}
                        className="w-[48px] h-[48px] rounded-[6px] border border-white/[0.09] bg-[#1e1e1e]/95 flex items-center justify-center p-2"
                      >
                        <img
                          src={src}
                          alt=""
                          className="w-full h-full object-contain opacity-90"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== //06 API SURFACE ===== */}
          <div id="api-surface" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10 max-w-[820px]">
              Start with validation.
              <br />
              Extend into custom policy enforcement.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {API_SURFACE.map((group) => {
                const showBottomGrid = group.code === "//B" || group.code === "//D";
                return (
                  <div
                    key={group.code}
                    className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex"
                  >
                    <div className="w-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden flex flex-col">
                      <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      </div>
                      <div className="px-5 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                        ZeroDrift Developer Platform
                      </div>
                      <div className="px-5 py-4 border-b border-[#2e2e2e] bg-[#1e1e1e] flex items-baseline gap-2.5">
                        <span className="font-label text-[11px] text-[#f3b23a]">
                          {group.code}
                        </span>
                        <h3 className="font-heading text-[24px] leading-tight text-white/95 font-normal">
                          {group.title}
                        </h3>
                      </div>
                      <div className="h-[8px] border-b border-[#2e2e2e] bg-[#161616]/55" />
                      <div className={`divide-y divide-[#2e2e2e] ${showBottomGrid ? "" : "flex-1"}`}>
                        {group.items.map((ep) => (
                          <div
                            key={ep.label}
                            className="px-5 py-3.5 flex items-center gap-2.5 font-label text-[12.5px] text-white/80"
                          >
                            <span className="text-[#f3b23a] text-[12px]">→</span>
                            <span>
                              {group.code === "//D"
                                ? ep.label
                                : `${ep.method} ${ep.label}`}
                            </span>
                          </div>
                        ))}
                      </div>
                      {showBottomGrid && (
                        <div
                          aria-hidden="true"
                          className="flex-1 min-h-[42px] border-t border-[#2e2e2e] bg-[#171717]"
                          style={{
                            backgroundImage:
                              "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                            backgroundSize: "14px 14px",
                          }}
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* ===== //07 BUILT FOR PLATFORM TEAMS ===== */}
          <div id="platform-teams" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10 max-w-[780px]">
              The controls enterprise developers need.
            </h2>

            <div className="p-[8px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_280px]">
                {/* Left 2x3 seamless ruled grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:border-r border-[#343434]">
                  {PLATFORM_TEAMS.map((item, idx) => (
                    <div
                      key={item.code}
                      className={`p-6 md:p-7 border-[#343434] flex flex-col ${idx < 4 ? "sm:border-b" : "sm:border-b-0"
                        } ${idx % 2 === 0 ? "sm:border-r" : "sm:border-r-0"} ${idx < 5 ? "border-b" : "border-b-0"
                        }`}
                    >
                      <div className="flex items-baseline gap-2 mb-2.5">
                        <span className="font-label text-[10.5px] text-[#f3b23a] shrink-0">
                          {item.code}
                        </span>
                        <h3 className="font-heading text-[21px] leading-snug text-white/95 font-normal">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-[13.5px] leading-[1.55] text-white/55 pl-[24px]">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Right 2x2 verdict icon tiles on radial-faded dark grid */}
                <div
                  className="bg-[#191919] border-t lg:border-t-0 border-[#343434] flex items-center justify-center p-10 min-h-[260px]"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 75%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                  }}
                >
                  <div className="grid grid-cols-2 gap-6">
                    {[
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
                    ].map((src) => (
                      <div
                        key={src}
                        className="w-[62px] h-[62px] rounded-[6px] border border-white/[0.08] bg-[#222222]/90 flex items-center justify-center"
                      >
                        <img
                          src={src}
                          alt=""
                          className="w-[22px] h-[22px] object-contain"
                        />
                      </div>
                    ))}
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
