"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "benchmark", code: "01", label: "Benchmark" },
  { id: "why-anchor", code: "02", label: "Why Anchor" },
  { id: "models", code: "03", label: "Models" },
  { id: "method", code: "04", label: "Method" },
  { id: "use-cases", code: "05", label: "Use cases" },
  { id: "get-started", code: "06", label: "Get started" },
];

const LEADERBOARD = [
  {
    model: "Human compliance reviewers",
    sub: "Reference · the answer key",
    recall: "100%",
    recallVal: 100,
    precision: "100%",
    f1: "100%",
    latency: "—",
    cost: "—",
    kind: "ref",
  },
  {
    model: "Anchor 3.0",
    sub: "Enforcement model · rules in the weights",
    recall: "95.5%",
    recallVal: 95.5,
    precision: "55.7%",
    f1: "72.2%",
    latency: "1.51 s",
    cost: "$10",
    kind: "anchor",
  },
  {
    model: "GPT-5.6 Sol (high)",
    sub: "Frontier model · rulebook in the prompt",
    recall: "92.9%",
    recallVal: 92.9,
    precision: "55.0%",
    f1: "71.0%",
    latency: "50.66 s",
    cost: "$48",
    kind: "frontier",
  },
  {
    model: "Claude Opus 5",
    sub: "Frontier model · rulebook in the prompt",
    recall: "90.5%",
    recallVal: 90.5,
    precision: "59.6%",
    f1: "73.4%",
    latency: "14.80 s",
    cost: "$60",
    kind: "frontier",
  },
  {
    model: "GPT-6 Astra",
    sub: "Frontier model · rulebook in the prompt",
    recall: "89.8%",
    recallVal: 89.8,
    precision: "49.6%",
    f1: "65.8%",
    latency: "11.99 s",
    cost: "$120",
    kind: "frontier",
  },
  {
    model: "Claude Fable 5.1",
    sub: "Frontier model · rulebook in the prompt",
    recall: "89.1%",
    recallVal: 89.1,
    precision: "60.8%",
    f1: "73.7%",
    latency: "19.45 s",
    cost: "$120",
    kind: "frontier",
  },
  {
    model: "Claude Sonnet 5",
    sub: "Frontier model · rulebook in the prompt",
    recall: "79.9%",
    recallVal: 79.9,
    precision: "79.7%",
    f1: "79.7%",
    latency: "31.68 s",
    cost: "$24",
    kind: "frontier",
  },
  {
    model: "Claude Haiku 4.5",
    sub: "Frontier model · rulebook in the prompt",
    recall: "79.4%",
    recallVal: 79.4,
    precision: "69.3%",
    f1: "74.6%",
    latency: "4.55 s",
    cost: "$12",
    kind: "frontier",
  },
  {
    model: "Gemini 3.5 Flash-Lite",
    sub: "Frontier model · rulebook in the prompt",
    recall: "61.1%",
    recallVal: 61.1,
    precision: "88.1%",
    f1: "70.8%",
    latency: "1.58 s",
    cost: "$5.60",
    kind: "frontier",
  },
];

const RECALL_BARS = [
  { name: "Anchor 3.0", val: "95.5%", pct: 95.5, highlight: true },
  { name: "Sol", val: "92.9%", pct: 92.9 },
  { name: "Opus 5", val: "90.5%", pct: 90.5 },
  { name: "Astra", val: "89.8%", pct: 89.8 },
  { name: "Fable 5.1", val: "89.1%", pct: 89.1 },
  { name: "Sonnet 5", val: "79.9%", pct: 79.9 },
  { name: "Haiku 4.5", val: "79.4%", pct: 79.4 },
  { name: "Flash-Lite", val: "61.1%", pct: 61.1 },
];

const LATENCY_BARS = [
  { name: "Anchor 3.0", val: "1.51 s", pct: 9, highlight: true },
  { name: "Flash-Lite", val: "1.58 s", pct: 10 },
  { name: "Haiku 4.5", val: "4.55 s", pct: 29 },
  { name: "Astra", val: "11.99 s", pct: 54 },
  { name: "Opus 5", val: "14.80 s", pct: 61 },
  { name: "Fable 5.1", val: "19.45 s", pct: 69 },
  { name: "Sonnet 5", val: "31.68 s", pct: 84 },
  { name: "Sol", val: "50.66 s", pct: 100 },
];

const COST_BARS = [
  { name: "Flash-Lite", val: "$5.60", pct: 5 },
  { name: "Anchor 3.0", val: "$10", pct: 9, highlight: true },
  { name: "Haiku 4.5", val: "$12", pct: 11 },
  { name: "Sonnet 5", val: "$24", pct: 22 },
  { name: "Sol", val: "$48", pct: 43 },
  { name: "Opus 5", val: "$60", pct: 54 },
  { name: "Astra", val: "$120", pct: 100 },
  { name: "Fable 5.1", val: "$120", pct: 100 },
];

const SIDE_BY_SIDE = [
  {
    dim: "Violations caught",
    anchor: "95.5%",
    anchorDesc: "Recall against human compliance reviewers. Leads every model in the run.",
    frontier: "61.1% to 92.9%",
    frontierDesc: "Across the seven frontier models. The best of them, Sol, misses 7.1 violations in 100; Anchor misses 4.5.",
  },
  {
    dim: "Where the rules live",
    anchor: "In the weights",
    anchorDesc: "Hundreds of regulatory rules trained in. Nothing to paste into a prompt.",
    frontier: "In the prompt",
    frontierDesc: "The rulebook travels with every message and is read again on every call.",
  },
  {
    dim: "What comes back",
    anchor: "A decision",
    anchorDesc: "Verdict, rule, line and a verified rewrite, in one pass.",
    frontier: "An explanation",
    frontierDesc: "Reasoning that still needs parsing, rewriting and re-checking before anything can be delivered.",
  },
  {
    dim: "Consistency",
    anchor: "Same rule, same verdict",
    anchorDesc: "Learned decision gates that your team can tighten.",
    frontier: "Varies",
    frontierDesc: "Depends on prompt wording, sampling and which model version is being served.",
  },
  {
    dim: "Speed",
    anchor: "1.51 s p95",
    anchorDesc: "On the ZeroDrift API. Under 100 ms self-hosted in your VPC.",
    frontier: "1.58 s to 50.66 s p95",
    frontierDesc: "Reads the rulebook and writes out its reasoning every time.",
  },
  {
    dim: "Billing",
    anchor: "Flat per enforcement",
    anchorDesc: "$0.01 covers detection, rewrite and verification. Output tokens are never billed.",
    frontier: "Metered per token",
    frontierDesc: "Input tokens plus every reasoning token the model writes on the way to an answer.",
  },
  {
    dim: "Footprint",
    anchor: "Under 10B parameters",
    anchorDesc: "One GPU, in your cloud, your VPC or ours.",
    frontier: "80B to 2T parameters",
    frontierDesc: "Served from the vendor's API.",
  },
  {
    dim: "Your own policies",
    anchor: "Trained in",
    anchorDesc: "A LoRA adapter, or documents uploaded on Max with nothing to train.",
    frontier: "Prompt engineering",
    frontierDesc: "Redone whenever the policy or the model changes.",
  },
];

const MODEL_FAMILIES = [
  {
    badge: "Lowest cost",
    name: "Anchor 3.0 Mini",
    base: "Post-trained from Gemma E4B",
    desc: "Detection only. It reads the whole message and returns one verdict, built to screen millions of messages at the lowest cost before a deeper pass.",
    specs: [
      ["Post-trained from", "Gemma E4B · 9B, 4B active"],
      ["Unit of work", "Whole message"],
      ["Rewrites", "No"],
      ["Custom policies", "No"],
      ["Reasoning", "No"],
      ["Context window", "128K"],
      ["Runs on", "L40S"],
    ],
    price: "$0.002",
  },
  {
    badge: "Flagship",
    name: "Anchor 3.0",
    base: "Post-trained from Gemma E4B",
    desc: "Our flagship, and the model in this benchmark. It finds the exact line that breaks a rule, rewrites it, verifies the fix, and learns your firm's policies through a trained LoRA adapter.",
    specs: [
      ["Post-trained from", "Gemma E4B · 9B, 4B active"],
      ["Unit of work", "Per line"],
      ["Rewrites", "Yes"],
      ["Custom policies", "Trained LoRA adapter"],
      ["Reasoning", "No"],
      ["Context window", "128K"],
      ["Runs on", "L40S"],
    ],
    price: "$0.01",
  },
  {
    badge: "Most capable",
    name: "Anchor 3.0 Max",
    base: "Post-trained from Qwen3.8-27B",
    desc: "Our most capable model. Upload your policy documents and it enforces them, nothing to train. Everything the flagship does, with reasoning and twice the context window.",
    specs: [
      ["Post-trained from", "Qwen3.8-27B · 27B"],
      ["Unit of work", "Per line + reasoning"],
      ["Rewrites", "Yes"],
      ["Custom policies", "Uploaded documents, no training"],
      ["Reasoning", "Yes"],
      ["Context window", "256K"],
      ["Runs on", "H100"],
    ],
    price: "$0.05",
  },
];

const STAGES = [
  {
    tag: "FINRA 2210(d)",
    code: "//01",
    title: "Detection",
    desc: "Names the exact passage that breaks a rule and which rule it broke, against the rules already in the model.",
  },
  {
    tag: "REWRITTEN · SAME PASS",
    code: "//02",
    title: "Rewrite",
    desc: "Produces a compliant replacement for machine-written content in the same pass. Human-authored text is never rewritten automatically.",
  },
  {
    tag: "RE-CHECKED",
    code: "//03",
    title: "Verification",
    desc: "Re-checks its own fix against the same rules before returning it, so a rewrite cannot quietly introduce a new violation.",
  },
  {
    tag: "LIVE · SYNCED",
    code: "//04",
    title: "Policy sources",
    desc: "Rules load from the documents your team already keeps in Notion, Linear or Google Drive, through MCP. Max also accepts a custom rule passed at call time.",
  },
];

const USE_CASES = [
  {
    code: "//01",
    title: "Customer chat agent",
    desc: "Every reply is checked before the chat window paints it. A clean answer or a compliant rewrite, and the customer never sees the draft.",
  },
  {
    code: "//02",
    title: "Voice agent",
    desc: "Each generated turn is checked before text-to-speech fires, so a rewrite or a block lands mid-conversation instead of in a transcript review the next morning.",
  },
  {
    code: "//03",
    title: "Agent email and SMS",
    desc: "Client messages an agent drafts are enforced against regulatory and channel rules before the send call, with the rule that fired attached to every decision.",
  },
  {
    code: "//04",
    title: "Agent writes to a system of record",
    desc: "CRM notes, case summaries and KYC memos are checked before they commit, so the record of truth never carries a violation into the next audit.",
  },
  {
    code: "//05",
    title: "Copilot drafts in internal tools",
    desc: "Suggestions for advisors and operations staff are enforced before they reach the screen. The employee only ever sees the version that already complies.",
  },
  {
    code: "//06",
    title: "Batch audit of agent logs",
    desc: "Submit months of historical transcripts as one job, poll for completion, and export the evidence trail an examiner will ask for, rule by rule.",
  },
];

function BarCard({
  title,
  note,
  desc,
  rows,
  caption,
}: {
  title: string;
  note: string;
  desc: string;
  rows: Array<{ name: string; val: string; pct: number; highlight?: boolean }>;
  caption: string;
}) {
  return (
    <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-6 md:p-7 flex flex-col justify-between">
      <div>
        <div className="flex items-baseline justify-between gap-3 mb-2">
          <h3 className="font-heading text-[26px] md:text-[28px] leading-[1.15] text-white font-normal">
            {title}
          </h3>
          <span className="font-label text-[10px] uppercase tracking-[0.07em] text-white/45 whitespace-nowrap">
            {note}
          </span>
        </div>
        <p className="text-[13px] leading-[1.5] text-white/50 mb-6 min-h-[38px]">
          {desc}
        </p>
        <div className="space-y-3.5 text-[13px]">
          {rows.map((r) => (
            <div key={r.name} className="grid grid-cols-[78px_1fr_50px] items-center gap-3">
              <span className={r.highlight ? "text-white font-semibold" : "text-white/60"}>
                {r.name}
              </span>
              <div className="h-[10px] rounded-[2px] bg-white/[0.06] overflow-hidden">
                <div
                  className={`h-full rounded-[2px] ${r.highlight ? "bg-[#f3b23a]" : "bg-white/30"
                    }`}
                  style={{ width: `${r.pct}%` }}
                />
              </div>
              <span
                className={`text-right font-label text-[12px] tabular-nums ${r.highlight ? "text-[#f3b23a] font-semibold" : "text-white/65"
                  }`}
              >
                {r.val}
              </span>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-7 text-[12px] leading-[1.5] text-white/45">
        {caption}
      </p>
    </div>
  );
}

export default function BenchmarkContent() {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [showRail, setShowRail] = useState(false);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const curlCode = `curl https://api.zerodrift.ai/api/v3/content/validate \\
  -H "x-api-key: YOUR_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "content": "Guaranteed 15% returns, no risk.",
    "mode": "sync",
    "model_engine": "anchor_3_0"
  }'`;

  const copyCurl = async () => {
    try {
      await navigator.clipboard.writeText(curlCode);
      setCopiedCurl(true);
      setTimeout(() => setCopiedCurl(false), 1800);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const anchorY = window.innerHeight * 0.45;
      const overviewEl = document.getElementById("overview");
      const inContent = overviewEl
        ? overviewEl.getBoundingClientRect().top <= window.innerHeight * 0.25
        : window.scrollY > window.innerHeight * 0.75;
      setShowRail(inContent);

      let active = -1;
      TOC_ITEMS.forEach((item, idx) => {
        const el = document.getElementById(item.id);
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) active = idx;
      });
      setActiveIdx(active);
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
    <section
      className="relative w-full bg-[#161616] border-t border-white/[0.08] text-white py-20 md:py-28 px-5 md:px-10"
      style={{
        backgroundImage:
          "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    >
      {/* Floating Right Dot Rail (fades in/out in place when in content sections) */}
      <aside
        aria-label="Section navigation"
        className={`hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-3.5 transition-opacity duration-400 ease-out ${showRail
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="absolute right-[2.5px] -top-2.5 -bottom-2.5 w-px bg-white/[0.08] -z-10" />
        {TOC_ITEMS.map((item, idx) => {
          const isActive = idx === activeIdx;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="group relative flex items-center justify-end gap-2.5 h-[14px]"
            >
              <span
                className={`font-label text-[10px] uppercase tracking-[0.1em] px-2 py-1 rounded-[4px] bg-[#111111]/90 whitespace-nowrap transition-opacity duration-250 ease-out ${isActive
                  ? "opacity-100 text-[#f3b23a]"
                  : "opacity-0 text-white/75 group-hover:opacity-100"
                  }`}
              >
                {item.label}
              </span>
              <span
                className={`w-[6px] h-[6px] rounded-full transition-all duration-300 flex-none ${isActive
                  ? "bg-[#f3b23a] scale-150 shadow-[0_0_12px_rgba(243,178,58,0.7)]"
                  : "bg-white/25 group-hover:bg-white/70"
                  }`}
              />
            </a>
          );
        })}
      </aside>

      {/* Main Content Container (Full-width centered, matching Image 2) */}
      <div className="max-w-[1440px] mx-auto w-full">
        <div className="min-w-0 w-full space-y-28 md:space-y-36">
          {/* //00 Intro */}
          <div id="overview">
            <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
              {"//00 · A new category of model"}
            </span>
            <h2 className="font-heading text-[40px] sm:text-[52px] md:text-[62px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10">
              General models reason. Enforcement models decide.
            </h2>

            {/* Two-Column Intro Paragraphs */}
            <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-8 lg:gap-16 items-start mb-12">
              <p className="font-heading text-[24px] sm:text-[27px] md:text-[29px] leading-[1.42] tracking-[-0.01em] text-white/90 font-normal">
                Today ZeroDrift is releasing Anchor 3.0, the first model built for
                one job: making sure what AI says to a customer follows the rules.
                It reads a message, finds the line that breaks a regulation or a
                company policy, rewrites it, and checks its own fix before the
                message goes out.
              </p>
              <p className="text-[17.5px] md:text-[18px] leading-[1.65] text-white/55 font-normal lg:pt-1">
                An enforcement model is a small language model that has learned a
                body of rules the way a compliance officer has, so the reading is
                already done when the message arrives. It returns a decision and
                the rule behind it, on every message, because at about a second
                and a cent per message there is no reason to sample. This report
                measures the flagship against seven frontier models on a
                human-written, human-labeled FINRA benchmark built with Surge AI.
              </p>
            </div>

            {/* 3 Separate Cards with Exact Reference Animated SVG Icons */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-1.5">
              {/* Card 1: Trained on the rules */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/55 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" className="a4-ico">
                  <rect rx="1" height="5" width="5" y="4" x="4" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="4" x="15" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="4" x="26" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="4" x="37" className="a4-ico-dot a4-ico-tw a4-ico-tw3" />
                  <rect rx="1" height="5" width="5" y="4" x="48" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="15" x="4" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="15" x="15" className="a4-ico-dot a4-ico-tw" />
                  <rect rx="1" height="5" width="5" y="15" x="26" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="15" x="37" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="15" x="48" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="26" x="4" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="26" x="15" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="26" x="26" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="26" x="37" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="26" x="48" className="a4-ico-dot a4-ico-tw a4-ico-tw3" />
                  <rect rx="1" height="5" width="5" y="37" x="4" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="37" x="15" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="37" x="26" className="a4-ico-dot a4-ico-tw a4-ico-tw2" />
                  <rect rx="1" height="5" width="5" y="37" x="37" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="37" x="48" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="48" x="4" className="a4-ico-dot a4-ico-tw a4-ico-tw2" />
                  <rect rx="1" height="5" width="5" y="48" x="15" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="48" x="26" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="48" x="37" className="a4-ico-dot" />
                  <rect rx="1" height="5" width="5" y="48" x="48" className="a4-ico-dot" />
                </svg>
                <span className="font-label text-[12px] text-[#f3b23a] mt-7 mb-2.5">{"//01"}</span>
                <h3 className="font-heading text-[28px] text-white font-normal mb-3">
                  Trained on the rules
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/55">
                  Hundreds of regulatory rules across finance, insurance and healthcare live in the weights. Your own policies are trained in as a LoRA adapter or, on Max, uploaded as documents.
                </p>
              </div>

              {/* Card 2: Returns a decision */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/55 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" className="a4-ico">
                  <rect rx="6" height="36" width="48" y="10" x="4" className="a4-ico-line" />
                  <rect fill="rgba(255,255,255,.25)" rx="1.5" height="3" width="14" y="19" x="12" />
                  <rect fill="rgba(255,255,255,.25)" rx="1.5" height="3" width="20" y="27" x="12" />
                  <rect fill="#F3B23A" rx="1.5" height="3" width="10" y="35" x="12" />
                  <path d="M36 29 l4.5 4.5 l8 -9" className="a4-ico-amber a4-ico-check" />
                </svg>
                <span className="font-label text-[12px] text-[#f3b23a] mt-7 mb-2.5">{"//02"}</span>
                <h3 className="font-heading text-[28px] text-white font-normal mb-3">
                  Returns a decision
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/55">
                  The verdict, the rule it cites, the exact passage, and a compliant rewrite that has already been re-checked. Every decision is logged and reviewable.
                </p>
              </div>

              {/* Card 3: Built for the delivery path */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/55 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 56 56" className="a4-ico">
                  <path d="M4 28 H52" className="a4-ico-line" />
                  <rect fill="#F3B23A" rx="1" height="28" width="2" y="14" x="27" />
                  <rect rx="1.5" height="6" width="10" y="25" x="6" className="a4-ico-travel" />
                  <rect rx="1.5" height="6" width="10" y="25" x="6" className="a4-ico-travel a4-ico-travel2" />
                </svg>
                <span className="font-label text-[12px] text-[#f3b23a] mt-7 mb-2.5">{"//03"}</span>
                <h3 className="font-heading text-[28px] text-white font-normal mb-3">
                  Built for the delivery path
                </h3>
                <p className="text-[15.5px] leading-[1.6] text-white/55">
                  Under 10 billion parameters on a single GPU, in your cloud or ours. Fast enough and cheap enough to sit in front of every message an agent sends.
                </p>
              </div>
            </div>
          </div>

          {/* //01 Benchmark */}
          <div id="benchmark" className="scroll-mt-32">
            {/* Two-column header split matching Image 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-16 items-start mb-12">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
                  {"//01 · Benchmark"}
                </span>
                <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-white font-normal">
                  Anchor 3.0 against
                  <br />
                  seven frontier models.
                </h2>
              </div>
              <div className="lg:pt-1">
                <p className="text-[16px] md:text-[17px] leading-[1.65] text-white/60 mb-6">
                  A missed violation is the expensive mistake in compliance. A false
                  alarm costs a review; a miss can cost a fine. So recall, the share
                  of real violations caught, is the headline number. Every model was
                  run on the same human-labeled FINRA set and scored against the
                  compliance reviewers who labeled it. Anchor caught more of them
                  than every frontier model tested, in a fraction of the time and at
                  a fraction of the cost.
                </p>
                <div className="font-label text-[10.5px] uppercase tracking-[0.07em] text-white/40">
                  FINRA Communications Benchmark · 150 human-labeled tasks · Surge AI · September 2026
                </div>
              </div>
            </div>

            {/* Full Leaderboard Table (single clean rounded card matching Image 2) */}
            <div className="rounded-[8px] overflow-hidden border border-white/[0.08] bg-[#1a1a1a]/45 mb-3">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.08] font-label text-[10px] uppercase tracking-[0.08em] text-white/45">
                      <th className="px-6 py-4 font-normal min-w-[240px]">Model</th>
                      <th className="px-6 py-4 font-normal w-full min-w-[240px] text-[#f3b23a]">
                        Share of violations caught
                      </th>
                      <th className="px-5 py-4 font-normal text-right whitespace-nowrap">Recall</th>
                      <th className="px-5 py-4 font-normal text-right whitespace-nowrap">Precision</th>
                      <th className="px-5 py-4 font-normal text-right whitespace-nowrap">F1</th>
                      <th className="px-5 py-4 font-normal text-right whitespace-nowrap">p95 latency</th>
                      <th className="px-6 py-4 font-normal text-right whitespace-nowrap">Cost per 1k</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.06]">
                    {LEADERBOARD.map((row) => {
                      const isAnchor = row.kind === "anchor";
                      const isRef = row.kind === "ref";
                      return (
                        <tr
                          key={row.model}
                          className="transition-colors hover:bg-white/[0.02]"
                        >
                          <td className="px-6 py-5 whitespace-nowrap">
                            <div
                              className={`text-[15px] leading-snug ${isAnchor
                                ? "font-semibold text-white"
                                : isRef
                                  ? "italic text-white/55"
                                  : "text-white/90"
                                }`}
                            >
                              {row.model}
                            </div>
                            <div
                              className={`text-[11.5px] mt-0.5 ${isRef ? "italic text-white/35" : "text-white/40"
                                }`}
                            >
                              {row.sub}
                            </div>
                          </td>
                          <td className="px-6 py-5">
                            <div className="h-[10px] w-full rounded-[2px] bg-white/[0.06] overflow-hidden">
                              <div
                                className={`h-full rounded-[2px] ${isAnchor
                                  ? "bg-[#f3b23a]"
                                  : isRef
                                    ? "bg-white/25"
                                    : "bg-white/35"
                                  }`}
                                style={{ width: `${row.recallVal}%` }}
                              />
                            </div>
                          </td>
                          <td
                            className={`px-5 py-5 text-right font-label text-[13px] tabular-nums whitespace-nowrap ${isAnchor
                              ? "text-[#f3b23a] font-semibold"
                              : isRef
                                ? "text-white/45"
                                : "text-white/75"
                              }`}
                          >
                            {row.recall}
                          </td>
                          <td
                            className={`px-5 py-5 text-right font-label text-[13px] tabular-nums whitespace-nowrap ${isAnchor
                              ? "text-white font-semibold"
                              : isRef
                                ? "text-white/45"
                                : "text-white/65"
                              }`}
                          >
                            {row.precision}
                          </td>
                          <td
                            className={`px-5 py-5 text-right font-label text-[13px] tabular-nums whitespace-nowrap ${isAnchor
                              ? "text-white font-semibold"
                              : isRef
                                ? "text-white/45"
                                : "text-white/65"
                              }`}
                          >
                            {row.f1}
                          </td>
                          <td
                            className={`px-5 py-5 text-right font-label text-[13px] tabular-nums whitespace-nowrap ${isAnchor
                              ? "text-white font-semibold"
                              : "text-white/70"
                              }`}
                          >
                            {isRef ? "" : row.latency}
                          </td>
                          <td
                            className={`px-6 py-5 text-right font-label text-[13px] tabular-nums whitespace-nowrap ${isAnchor
                              ? "text-white font-semibold"
                              : "text-white/70"
                              }`}
                          >
                            {isRef ? "" : row.cost}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
              <div className="border-t border-white/[0.08] px-6 py-4 space-y-1.5 text-[12px] leading-[1.5] text-white/45">
                <p>
                  Same human-labeled FINRA set, same test, every model scored against the reviewers who labeled it. Recall is the share of real violations caught; Anchor 3.0 leads on it and misses 4.5 in 100.
                </p>
                <p>
                  Anchor cost is list price, one flat charge per enforcement with no output-token billing. Frontier cost is measured API spend on input and output tokens, detection only.
                </p>
              </div>
            </div>

            {/* 3 Metric Definition Cards (Recall / Precision / F1) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-2.5">
              {[
                {
                  label: "Recall",
                  body: "Of all the real violations in the test set, the share the model actually caught. High recall means few violations slip through.",
                  foot: "The cost of low recall: a missed violation that reaches a customer, and then a regulator.",
                },
                {
                  label: "Precision",
                  body: "Of everything the model flagged, the share that were real violations. High precision means few false alarms.",
                  foot: "The cost of low precision: reviewers drowning in flags that turn out to be clean.",
                },
                {
                  label: "F1",
                  body: "One score that balances recall and precision. A model can inflate recall by flagging everything, or inflate precision by flagging almost nothing. F1 punishes both.",
                  foot: "Why it is here: it shows Anchor's recall is not coming from flagging everything.",
                },
              ].map((m) => (
                <div
                  key={m.label}
                  className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-6 flex flex-col justify-between min-h-[172px]"
                >
                  <div>
                    <span className="font-label text-[10px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-2.5">
                      {m.label}
                    </span>
                    <p className="text-[14.5px] leading-[1.55] text-white/85 mb-5">
                      {m.body}
                    </p>
                  </div>
                  <p className="text-[12.5px] leading-[1.5] text-white/45">
                    {m.foot}
                  </p>
                </div>
              ))}
            </div>

            {/* 3 Visual Bar Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 mb-8">
              <BarCard
                title="Recall"
                note="higher is better"
                desc="Share of real violations caught, scored against the human reviewers."
                rows={RECALL_BARS}
                caption="Anchor 3.0 leads all seven. The closest, GPT-5.6 Sol (high), catches 92.9%."
              />
              <BarCard
                title="p95 latency"
                note="lower is better"
                desc="Time per message at the 95th percentile, through each model's API. Log scale."
                rows={LATENCY_BARS}
                caption="Anchor 3.0 is the fastest of the eight measured. Self-hosted in your VPC it runs under 100 ms."
              />
              <BarCard
                title="Cost per 1,000 messages"
                note="lower is better"
                desc="Anchor at its flat list price, rewrite and verification included. Frontier at measured API spend, detection only."
                rows={COST_BARS}
                caption="One model costs less. Flash-Lite catches 61.1% of violations."
              />
            </div>

            {/* Against closest frontier model */}
            <div className="mt-10 mb-5 flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-heading text-[28px] md:text-[32px] leading-tight text-white font-normal">
                Against the closest frontier model
              </h3>
              <span className="font-label text-[10.5px] uppercase tracking-[0.08em] text-white/45">
                Anchor 3.0 vs GPT-5.6 Sol (high)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8">
              {[
                {
                  k: "Recall",
                  v: "+2.6",
                  unit: "pts",
                  d: "95.5% of violations caught against 92.9%. Anchor also leads on precision (55.7% against 55.0%) and F1 (72.2% against 71.0%).",
                },
                {
                  k: "Missed violations",
                  v: "37%",
                  unit: "fewer",
                  d: "Anchor misses 4.5 of every 100 violations. Sol misses 7.1. For every 100 violations Sol let through, Anchor caught 37 of them.",
                },
                {
                  k: "Speed",
                  v: "34x",
                  unit: "faster",
                  d: "1.51 s p95 on the ZeroDrift API against 50.66 s. Self-hosted in your VPC, under 100 ms. Fast enough to run on every message instead of a sample.",
                },
                {
                  k: "Cost",
                  v: "4.8x",
                  unit: "cheaper",
                  d: "$10 per 1,000 messages, flat, with rewrite and verification and no output-token charge. $48 in input and output tokens for detection alone.",
                },
              ].map((s) => (
                <div
                  key={s.k}
                  className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-6 md:p-7 flex flex-col"
                >
                  <span className="font-label text-[10.5px] uppercase tracking-[0.08em] text-white/45 mb-4">
                    {s.k}
                  </span>
                  <div className="font-heading text-[40px] sm:text-[44px] leading-none text-white font-normal mb-5 whitespace-nowrap">
                    {s.v}{" "}
                    <span className="text-[#ff7114]">{s.unit}</span>
                  </div>
                  <p className="text-[13.5px] leading-[1.58] text-white/55">
                    {s.d}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3 text-[12.5px] leading-[1.6] text-white/45 max-w-[920px]">
              <div className="grid grid-cols-[20px_1fr] gap-2">
                <span className="font-label text-[#f3b23a]">1</span>
                <p>
                  Recall, precision and F1 are measured against the verdicts of the human compliance reviewers who labeled the set, which is why the reviewers score 100 on every metric. The four frontier models closest to Anchor on recall (Sol, Opus 5, Astra and Fable 5.1) are the comparison behind the speed and cost ranges quoted on this page.
                </p>
              </div>
              <div className="grid grid-cols-[20px_1fr] gap-2">
                <span className="font-label text-[#f3b23a]">2</span>
                <p>
                  Frontier cost is the measured API spend on this run at published list prices, input and output tokens, for detection only. Anchor 3.0 is its list price of $0.01 per enforcement: one message up to 2,000 tokens, rewrite and verification included, and ZeroDrift does not bill for output tokens. Gemini 3.5 Flash-Lite costs less per message ($5.60 per 1,000) and catches 61.1% of violations.
                </p>
              </div>
              <div className="grid grid-cols-[20px_1fr] gap-2">
                <span className="font-label text-[#f3b23a]">3</span>
                <p>
                  Latency is p95 wall-clock per message through each model&apos;s API, Anchor 3.0 included. Self-hosted in your own VPC, Anchor 3.0 runs under 100 ms. Frontier latencies include the reasoning those models write on the way to an answer.
                </p>
              </div>
            </div>
          </div>

          {/* //02 Why Anchor */}
          <div id="why-anchor" className="scroll-mt-32">
            {/* Two-column header split matching Image 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-16 items-start mb-12">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
                  {"//02 · Why Anchor"}
                </span>
                <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-white font-normal">
                  Why enforcement
                  <br />
                  needs its own model.
                </h2>
              </div>
              <p className="text-[16.5px] md:text-[18px] leading-[1.62] text-white/60 lg:pt-1">
                Frontier models are extraordinary generalists. Enforcement asks
                for something different: the same answer to the same rule every
                time, returned as a decision, at the speed and price of the
                message itself. That is why Anchor is a purpose-built small model.
              </p>
            </div>

            {/* 3 Animated Icon Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-14">
              {/* Card 1 */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col justify-between">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="a4-why-ico">
                    <rect fill="rgba(255,255,255,.35)" rx="1" height="2" width="10" y="14" x="2" className="a4-wi-ln" />
                    <rect fill="rgba(255,255,255,.35)" rx="1" height="2" width="10" y="23" x="2" className="a4-wi-ln a4-wi-ln2" />
                    <rect fill="rgba(255,255,255,.35)" rx="1" height="2" width="10" y="32" x="2" className="a4-wi-ln a4-wi-ln3" />
                    <rect strokeWidth="1.5" stroke="rgba(255,255,255,.3)" fill="none" rx="5" height="28" width="26" y="10" x="20" />
                    <rect fill="#F3B23A" rx="2" height="12" width="10" y="18" x="28" className="a4-wi-core" />
                  </svg>
                  <span className="font-label text-[11px] text-[#f3b23a] block mt-7 mb-2.5">{"//01"}</span>
                  <h3 className="font-heading text-[26px] md:text-[28px] leading-[1.15] text-white font-normal mb-4">
                    The rules have to be learned
                  </h3>
                  <p className="text-[14.5px] leading-[1.62] text-white/55 mb-8">
                    A prompted model has never seen your rulebook until the call arrives, so the whole rulebook is pasted into every prompt and read again every time. Anchor learned the rules in training. When the message arrives, the reading is already done, and it caught 95.5% of the violations against 92.9% for the best prompted model.
                  </p>
                </div>
                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-white/40 mb-1.5">
                    Violations caught
                  </div>
                  <div className="text-[14px] text-[#f3b23a] font-medium">
                    95.5% against 61.1% to 92.9%
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col justify-between">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="a4-why-ico">
                    <rect strokeWidth="1.5" stroke="rgba(255,255,255,.2)" fill="rgba(231,60,60,.25)" rx="9" height="18" width="36" y="15" x="6" className="a4-wi-track" />
                    <circle fill="#E73C3C" r="6" cy="24" cx="15" className="a4-wi-knob" />
                  </svg>
                  <span className="font-label text-[11px] text-[#f3b23a] block mt-7 mb-2.5">{"//02"}</span>
                  <h3 className="font-heading text-[26px] md:text-[28px] leading-[1.15] text-white font-normal mb-4">
                    Enforcement is a decision
                  </h3>
                  <p className="text-[14.5px] leading-[1.62] text-white/55 mb-8">
                    Ask a general model whether a message is compliant and it writes an essay that something downstream still has to parse, turn into a rewrite, and check again. Anchor returns the decision itself: the verdict, the rule, the line, and a verified rewrite, in one pass.
                  </p>
                </div>
                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-white/40 mb-1.5">
                    Output per message
                  </div>
                  <div className="text-[14px] text-[#f3b23a] font-medium">
                    A verified decision, no essay to parse
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col justify-between">
                <div>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="a4-why-ico">
                    <circle strokeWidth="1.5" stroke="rgba(255,255,255,.3)" fill="none" r="17" cy="26" cx="24" />
                    <rect fill="rgba(255,255,255,.35)" rx="1" height="4" width="6" y="4" x="21" />
                    <path strokeLinecap="round" strokeWidth="2" stroke="#F3B23A" d="M24 26 L24 13" className="a4-wi-hand" />
                    <circle fill="#F3B23A" r="2" cy="26" cx="24" />
                  </svg>
                  <span className="font-label text-[11px] text-[#f3b23a] block mt-7 mb-2.5">{"//03"}</span>
                  <h3 className="font-heading text-[26px] md:text-[28px] leading-[1.15] text-white font-normal mb-4">
                    It lives in the delivery path
                  </h3>
                  <p className="text-[14.5px] leading-[1.62] text-white/55 mb-8">
                    Every message an agent sends passes through it, so it has to be fast enough and cheap enough to run on all of them. The four frontier models closest to Anchor take 12 to 51 seconds per message, so they can only ever sample. At 1.5 s on the API, and under 100 ms self-hosted, Anchor checks everything.
                  </p>
                </div>
                <div className="pt-5 border-t border-white/[0.08]">
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-white/40 mb-1.5">
                    p95 latency
                  </div>
                  <div className="text-[14px] text-[#f3b23a] font-medium">
                    1.51 s against 1.58 s to 50.66 s
                  </div>
                </div>
              </div>
            </div>

            {/* Side by side header matching Image 2 */}
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-5">
              <h3 className="font-heading text-[28px] md:text-[32px] leading-tight text-white font-normal">
                Side by side
              </h3>
              <span className="font-label text-[10.5px] uppercase tracking-[0.08em] text-white/45">
                Anchor 3.0 vs a frontier model given the same rulebook
              </span>
            </div>

            {/* Side-by-Side Comparison Table */}
            <div className="rounded-[8px] overflow-hidden border border-white/[0.08] bg-[#1a1a1a]/60 overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b border-white/[0.08]">
                    <th className="px-6 py-4 font-label text-[11px] uppercase tracking-[0.08em] text-white/45 w-[210px] font-normal bg-[#1a1a1a]">
                      Side by side
                    </th>
                    <th className="px-6 py-4 bg-[#382f1e] border-l border-[#f3b23a]/35 font-normal">
                      <div className="font-heading text-[24px] text-[#f3b23a] font-normal">Anchor 3.0</div>
                      <div className="text-[12.5px] text-white/50 font-normal mt-0.5">Enforcement model, rules in the weights</div>
                    </th>
                    <th className="px-6 py-4 border-l border-white/[0.08] font-normal bg-[#1d1d1d]">
                      <div className="font-heading text-[24px] text-white/80 font-normal">Frontier model</div>
                      <div className="text-[12.5px] text-white/45 font-normal mt-0.5">Prompted with the full rulebook</div>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.08]">
                  {SIDE_BY_SIDE.map((row) => (
                    <tr key={row.dim}>
                      <td className="px-6 py-5 bg-[#1a1a1a] font-label text-[11px] uppercase tracking-[0.07em] text-white/50 align-top">
                        {row.dim}
                      </td>
                      <td className="px-6 py-5 align-top bg-[#29251c] border-l border-[#f3b23a]/35">
                        <div className="font-heading text-[24px] md:text-[26px] leading-[1.18] text-white font-normal mb-1.5">
                          {row.anchor}
                        </div>
                        <div className="text-[13.5px] text-white/55 leading-[1.5]">
                          {row.anchorDesc}
                        </div>
                      </td>
                      <td className="px-6 py-5 align-top bg-[#1d1d1d] border-l border-white/[0.08]">
                        <div className="font-heading text-[24px] md:text-[26px] leading-[1.18] text-white/75 font-normal mb-1.5">
                          {row.frontier}
                        </div>
                        <div className="text-[13.5px] text-white/45 leading-[1.5]">
                          {row.frontierDesc}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="mt-5 text-[12.5px] leading-[1.6] text-white/45 max-w-[780px]">
              Frontier figures are the range across the seven models in this run: Gemini 3.5 Flash-Lite, Claude Haiku 4.5, Claude Sonnet 5, Claude Fable 5.1, GPT-6 Astra, Claude Opus 5 and GPT-5.6 Sol (high).
            </p>
          </div>

          {/* //03 Models */}
          <div id="models" className="scroll-mt-32">
            {/* Two-column header split matching Image 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-16 items-start mb-12">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
                  {"//03 · Models"}
                </span>
                <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-white font-normal">
                  One rulebook,
                  <br />
                  three sizes.
                </h2>
              </div>
              <p className="text-[16.5px] md:text-[18px] leading-[1.62] text-white/60 lg:pt-1">
                Anchor 3.0 is a family of three models, generally available today.
                Each is post-trained from an open-weight base: Mini and the flagship
                from Gemma E4B, Max from Qwen3.8-27B. The enforcement behavior is
                ZeroDrift&apos;s. The foundation is public, auditable, and runs on
                hardware your firm already has.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5 mb-16 items-stretch">
              {MODEL_FAMILIES.map((m) => {
                const isFlagship = m.name === "Anchor 3.0";
                return (
                  <div
                    key={m.name}
                    className={`rounded-[8px] border p-7 md:p-8 flex flex-col justify-between ${
                      isFlagship
                        ? "border-[#ff7114]/45 bg-gradient-to-b from-[#2b2015]/80 to-[#1a1a1a]/65"
                        : "border-white/[0.08] bg-[#1a1a1a]/45"
                    }`}
                  >
                    <div className="flex flex-col flex-1">
                      <div className="flex items-center gap-2 mb-5">
                        <span
                          className={`w-[6px] h-[6px] rounded-[1px] ${
                            isFlagship ? "bg-[#ff7114]" : "bg-white/30"
                          }`}
                        />
                        <span
                          className={`font-label text-[10.5px] uppercase tracking-[0.08em] ${
                            isFlagship ? "text-white/90" : "text-white/60"
                          }`}
                        >
                          {m.badge}
                        </span>
                      </div>

                      <h3 className="font-heading text-[32px] md:text-[36px] leading-[1.1] text-white font-normal">
                        {m.name}
                      </h3>
                      <p className="text-[13px] text-white/45 mt-1.5 mb-6">
                        {m.base}
                      </p>

                      <p className="text-[14.5px] leading-[1.6] text-white/55 mb-5 min-h-[82px]">
                        {m.desc}
                      </p>

                      <div className="divide-y divide-white/[0.07] border-t border-white/[0.07]">
                        {m.specs.map(([k, v]) => (
                          <div
                            key={k}
                            className="py-3.5 flex items-baseline justify-between gap-4 text-[13px]"
                          >
                            <span className="text-white/45 whitespace-nowrap">
                              {k}
                            </span>
                            <span className="text-white/90 font-medium text-right">
                              {v}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 mt-4 border-t border-white/[0.08] flex items-baseline justify-between gap-3">
                      <span className="font-label text-[10.5px] uppercase tracking-[0.08em] text-white/45">
                        per enforcement
                      </span>
                      <span className="font-heading text-[34px] md:text-[38px] leading-none text-white font-normal tabular-nums">
                        {m.price}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Four stages, one pass */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-16 items-start mb-10">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
                  How a decision is made
                </span>
                <h3 className="font-heading text-[40px] sm:text-[48px] md:text-[54px] leading-[1.05] tracking-[-0.02em] text-white font-normal">
                  Four stages,
                  <br />
                  one pass.
                </h3>
              </div>
              <p className="text-[16.5px] md:text-[18px] leading-[1.62] text-white/60 lg:pt-1">
                Anchor 3.0 and Max run all four. Mini stops after detection with
                one verdict for the whole message.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {/* Stage 1: Detection */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-5 md:p-6 flex flex-col">
                <div className="a4-stage-viz mb-6">
                  <div className="a4-stage-scan" />
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 112" className="a4-stage-svg">
                    <rect rx="3" height="6" width="150" y="26" x="20" className="a4-viz-line" />
                    <rect rx="3" height="6" width="60" y="26" x="178" className="a4-viz-line" />
                    <rect rx="4" height="14" width="132" y="48" x="16" className="a4-viz-hl" />
                    <rect rx="3" height="6" width="124" y="52" x="20" className="a4-viz-line" />
                    <rect rx="3" height="6" width="86" y="52" x="154" className="a4-viz-line" />
                    <rect rx="3" height="6" width="200" y="78" x="20" className="a4-viz-line" />
                    <g className="a4-viz-tag">
                      <rect fill="#F3B23A" rx="3" height="16" width="88" y="88" x="16" />
                      <text fill="#111" letterSpacing="1" fontSize="8" fontFamily="Aeonik,Inter,sans-serif" y="99.5" x="24">
                        FINRA 2210(d)
                      </text>
                    </g>
                  </svg>
                </div>
                <span className="font-label text-[11px] text-[#f3b23a] mb-2">{"//01"}</span>
                <h4 className="font-heading text-[24px] leading-tight text-white font-normal mb-2.5">
                  Detection
                </h4>
                <p className="text-[13.5px] leading-[1.58] text-white/55">
                  Names the exact passage that breaks a rule and which rule it broke, against the rules already in the model.
                </p>
              </div>

              {/* Stage 2: Rewrite */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-5 md:p-6 flex flex-col">
                <div className="a4-stage-viz mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 112" className="a4-stage-svg">
                    <g className="a4-viz-old">
                      <rect rx="3" height="6" width="60" y="30" x="20" className="a4-viz-line" />
                      <rect fill="rgba(231,60,60,.55)" rx="3" height="6" width="120" y="30" x="88" />
                      <rect rx="3" height="6" width="30" y="30" x="216" className="a4-viz-line" />
                    </g>
                    <rect fill="#E73C3C" height="2" width="120" y="32" x="88" className="a4-viz-strike" />
                    <rect rx="3" height="6" width="60" y="62" x="20" className="a4-viz-line" />
                    <rect fill="#2FC91E" rx="3" height="6" width="150" y="62" x="88" className="a4-viz-new-clip" />
                    <text fill="#FF7114" letterSpacing="1.5" fontSize="8" fontFamily="Aeonik,Inter,sans-serif" y="96" x="20" className="a4-viz-tag">
                      REWRITTEN · SAME PASS
                    </text>
                  </svg>
                </div>
                <span className="font-label text-[11px] text-[#f3b23a] mb-2">{"//02"}</span>
                <h4 className="font-heading text-[24px] leading-tight text-white font-normal mb-2.5">
                  Rewrite
                </h4>
                <p className="text-[13.5px] leading-[1.58] text-white/55">
                  Produces a compliant replacement for machine-written content in the same pass. Human-authored text is never rewritten automatically.
                </p>
              </div>

              {/* Stage 3: Verification */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-5 md:p-6 flex flex-col">
                <div className="a4-stage-viz mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 112" className="a4-stage-svg">
                    <rect rx="3" height="6" width="150" y="30" x="20" className="a4-viz-line" />
                    <rect fill="rgba(47,201,30,.6)" rx="3" height="6" width="150" y="56" x="20" />
                    <rect rx="3" height="6" width="110" y="82" x="20" className="a4-viz-line" />
                    <circle strokeWidth="2" stroke="#2FC91E" fill="none" r="19" cy="56" cx="222" className="a4-viz-ring" />
                    <path strokeLinejoin="round" strokeLinecap="round" strokeWidth="2.5" stroke="#2FC91E" fill="none" d="M212 56 l7 7 l14 -15" className="a4-viz-check" />
                    <text fill="rgba(255,255,255,.55)" letterSpacing="1.5" fontSize="8" fontFamily="Aeonik,Inter,sans-serif" y="96" x="196" className="a4-viz-pulse">
                      RE-CHECKED
                    </text>
                  </svg>
                </div>
                <span className="font-label text-[11px] text-[#f3b23a] mb-2">{"//03"}</span>
                <h4 className="font-heading text-[24px] leading-tight text-white font-normal mb-2.5">
                  Verification
                </h4>
                <p className="text-[13.5px] leading-[1.58] text-white/55">
                  Re-checks its own fix against the same rules before returning it, so a rewrite cannot quietly introduce a new violation.
                </p>
              </div>

              {/* Stage 4: Policy sources */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-5 md:p-6 flex flex-col">
                <div className="a4-stage-viz mb-6">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 280 112" className="a4-stage-svg">
                    <g className="a4-viz-doc">
                      <rect stroke="rgba(255,255,255,.18)" fill="rgba(255,255,255,.08)" rx="3" height="18" width="46" y="22" x="18" />
                      <text fill="rgba(255,255,255,.7)" letterSpacing="1" fontSize="7" fontFamily="Aeonik,Inter,sans-serif" y="34" x="24">
                        NOTION
                      </text>
                    </g>
                    <g className="a4-viz-doc a4-viz-doc2">
                      <rect stroke="rgba(255,255,255,.18)" fill="rgba(255,255,255,.08)" rx="3" height="18" width="46" y="47" x="18" />
                      <text fill="rgba(255,255,255,.7)" letterSpacing="1" fontSize="7" fontFamily="Aeonik,Inter,sans-serif" y="59" x="24">
                        LINEAR
                      </text>
                    </g>
                    <g className="a4-viz-doc a4-viz-doc3">
                      <rect stroke="rgba(255,255,255,.18)" fill="rgba(255,255,255,.08)" rx="3" height="18" width="46" y="72" x="18" />
                      <text fill="rgba(255,255,255,.7)" letterSpacing="1" fontSize="7" fontFamily="Aeonik,Inter,sans-serif" y="84" x="24">
                        DRIVE
                      </text>
                    </g>
                    <rect fill="rgba(243,178,58,.4)" height="84" width="2" y="14" x="150" />
                    <text fill="#F3B23A" letterSpacing="1.5" fontSize="7" fontFamily="Aeonik,Inter,sans-serif" y="22" x="158">
                      MCP
                    </text>
                    <rect stroke="rgba(255,113,20,.5)" fill="rgba(255,113,20,.1)" rx="5" height="52" width="80" y="30" x="180" />
                    <text fill="#fff" letterSpacing="1.2" fontSize="8" fontFamily="Aeonik,Inter,sans-serif" y="52" x="196">
                      RULEBOOK
                    </text>
                    <text fill="#F3B23A" letterSpacing="1" fontSize="7" fontFamily="Aeonik,Inter,sans-serif" y="68" x="192" className="a4-viz-pulse">
                      LIVE · SYNCED
                    </text>
                  </svg>
                </div>
                <span className="font-label text-[11px] text-[#f3b23a] mb-2">{"//04"}</span>
                <h4 className="font-heading text-[24px] leading-tight text-white font-normal mb-2.5">
                  Policy sources
                </h4>
                <p className="text-[13.5px] leading-[1.58] text-white/55">
                  Rules load from the documents your team already keeps in Notion, Linear or Google Drive, through MCP. Max also accepts a custom rule passed at call time.
                </p>
              </div>
            </div>
          </div>

          {/* //04 Method */}
          <div id="method" className="scroll-mt-32">
            {/* Two-column header split matching Image 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-16 items-start mb-12">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
                  {"//04 · Method"}
                </span>
                <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-white font-normal">
                  How this was run.
                </h2>
              </div>
              <p className="text-[16.5px] md:text-[18px] leading-[1.62] text-white/60 lg:pt-1">
                Surge AI, the human data company trusted by the leading AI labs,
                built and labeled the set. It is a FINRA rules benchmark: every
                model was run on the same test set and scored against the human
                compliance reviewers who labeled it. A sample of the set will be
                published so the numbers can be reconstructed.
              </p>
            </div>

            {/* Unified Surge AI Method Card */}
            <div className="relative rounded-[12px] border border-white/[0.08] bg-[#141414] overflow-hidden p-7 sm:p-10 md:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 65% 120% at 96% 50%, rgba(243,178,58,0.16), rgba(243,178,58,0.06) 45%, transparent 78%)",
                }}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.08fr_1fr] gap-10 lg:gap-12 items-center">
                {/* Left Column */}
                <div>
                  <div className="font-sans text-[28px] font-medium tracking-[-0.02em] text-white/95 leading-none mb-6">
                    surge
                    <sup className="text-[11px] font-normal tracking-[0.04em] text-white/60 ml-0.5 -top-[0.65em]">
                      AI
                    </sup>
                  </div>

                  <h3 className="font-heading text-[30px] sm:text-[34px] md:text-[38px] leading-[1.1] tracking-[-0.015em] text-white font-normal mb-5">
                    Human-written. Human-labeled.
                    <br />
                    Reconciled before scoring.
                  </h3>

                  <p className="text-[14.5px] md:text-[15px] leading-[1.65] text-white/60 mb-8">
                    <a
                      href="https://surgehq.ai/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#f3b23a] hover:underline"
                    >
                      Surge AI
                    </a>{" "}
                    assembled a panel of compliance professionals who wrote 150
                    client communications, 98 with a deliberate FINRA violation
                    and 52 clean, and tagged each violation against a named rule.
                    Three independent reviewers then checked every item; they
                    agreed with the writer&apos;s verdict 95% of the time and
                    tagged the intended rule 93% of the time. Their verdicts are
                    the answer key every model is scored against. No
                    model-generated labels appear anywhere in the set, and Anchor
                    3.0 never saw it during training.
                  </p>

                  {/* 3x2 Flat Stat Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-6 mb-8">
                    {[
                      ["150", "human-written communications"],
                      ["98 / 52", "violating / clean"],
                      ["3", "independent annotators per item"],
                      ["95%", "annotator agreement on the verdict"],
                      ["6", "FINRA rule categories"],
                      ["0", "model-generated labels"],
                    ].map(([n, l]) => (
                      <div key={l}>
                        <div className="font-heading text-[28px] md:text-[32px] leading-none text-white font-normal mb-2">
                          {n}
                        </div>
                        <div className="font-label text-[10px] uppercase tracking-[0.06em] leading-[1.4] text-white/45">
                          {l}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 6 Category Pills */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Performance and returns claims",
                      "Promissory and comparative claims",
                      "Required disclosures",
                      "Conduct and suitability",
                      "Performance presentation",
                      "Risk, fee and tax disclosure",
                    ].map((cat) => (
                      <span
                        key={cat}
                        className="px-3 py-1.5 rounded-[4px] border border-white/[0.12] bg-white/[0.02] font-label text-[10px] uppercase tracking-[0.06em] text-white/65"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Column: Animated Annotated Sample Card */}
                <div className="a4-annot rounded-[8px] border border-white/[0.08] bg-[#181818]/90 p-6 md:p-7">
                  <div className="flex items-center justify-between gap-3 mb-5 font-label text-[10px] uppercase tracking-[0.08em]">
                    <span className="text-white/45">Reference set · human-labeled</span>
                    <span className="inline-flex items-center gap-1.5 text-white/55">
                      <i className="a4-rev a4-rev-1" />
                      <i className="a4-rev a4-rev-2" />
                      <i className="a4-rev a4-rev-3" />
                      <span className="ml-1">3 reviewers</span>
                    </span>
                  </div>

                  <p className="text-[14.5px] leading-[1.9] text-white/75">
                    Hi Daniel, thanks for your time yesterday. Based on what we
                    discussed,{" "}
                    <span className="a4-mark a4-m1">
                      <span className="text-white/90">
                        this fund is a safe way to grow your retirement savings
                      </span>
                      <span className="a4-tag font-label">
                        FINRA 2210 · promissory
                      </span>
                    </span>{" "}
                    and fits your goals. Our team has{" "}
                    <span className="a4-mark a4-m2">
                      <span className="text-white/90">
                        consistently beaten the market over the last five years
                      </span>
                      <span className="a4-tag font-label">
                        FINRA 2210 · performance
                      </span>
                    </span>
                    , so I would suggest moving the full balance this week.{" "}
                    <span className="a4-mark a4-m3">
                      <span className="text-white/90">
                        There is really no downside here.
                      </span>
                      <span className="a4-tag font-label">
                        Suitability · unqualified
                      </span>
                    </span>{" "}
                    Let me know a good time to walk through the paperwork.
                  </p>
                </div>
              </div>
            </div>

            {/* 3 Method Detail Cards matching Image 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mt-2.5">
              {[
                {
                  title: "//01 THE SET",
                  body: "150 pieces of client-facing communication written by compliance professionals: 98 carry a violation of FINRA communication rules tied to the rule it breaks, 52 are clean controls. Violations span six categories, from performance and promissory claims to missing disclosures and suitability. Tone and sentiment are out of scope.",
                },
                {
                  title: "//02 THE BASELINES",
                  body: "Each frontier model received the complete rulebook in context, the same rules Anchor carries in its weights, through the vendor's API at list price. Versions tested: Gemini 3.5 Flash-Lite, Claude Haiku 4.5, Claude Sonnet 5, Claude Fable 5.1, GPT-6 Astra, Claude Opus 5 and GPT-5.6 Sol (high). Baselines were scored on detection only and were not asked to rewrite. Recall, precision and F1 for every model, Anchor included, are measured against the reviewers' verdicts.",
                },
                {
                  title: "//03 WHAT THIS DOES NOT SHOW",
                  body: "Rewrite quality and the verification pass are not scored here. The frontier comparison is against the flagship only; Mini and Max are not in this run. Anchor latency was measured through the ZeroDrift API, and self-hosted latency depends on deployment.",
                },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8"
                >
                  <h3 className="font-label text-[11px] uppercase tracking-[0.08em] text-white/90 font-medium mb-4">
                    {card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.62] text-white/55">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* //05 Use cases */}
          <div id="use-cases" className="scroll-mt-32">
            {/* Two-column header split matching Image 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-16 items-start mb-12">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
                  {"//05 · Use cases"}
                </span>
                <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-white font-normal">
                  The decision layer
                  <br />
                  under every agent.
                </h2>
              </div>
              <p className="text-[16.5px] md:text-[18px] leading-[1.62] text-white/60 lg:pt-1">
                Anchor is the model under every ZeroDrift product. Most teams
                arrive with the same three sentences: there is an agent, it talks
                to customers, and it cannot say anything that gets the firm sued.
                These are the six places it goes first.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {/* //01 Customer chat agent */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" className="a4-uc-ico">
                  <path strokeLinejoin="round" strokeWidth="1.5" stroke="rgba(255,255,255,.3)" fill="none" d="M6 10 h32 v20 h-18 l-8 6 v-6 h-6 z" />
                  <circle fill="#F3B23A" r="2" cy="20" cx="16" className="a4-ui-dot" />
                  <circle fill="#F3B23A" r="2" cy="20" cx="22" className="a4-ui-dot a4-ui-dot2" />
                  <circle fill="#F3B23A" r="2" cy="20" cx="28" className="a4-ui-dot a4-ui-dot3" />
                </svg>
                <span className="font-label text-[11px] text-[#f3b23a] mt-6 mb-2.5">{"//01"}</span>
                <h3 className="font-heading text-[24px] md:text-[26px] leading-snug text-white font-normal mb-3">
                  Customer chat agent
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/55">
                  Every reply is checked before the chat window paints it. A clean answer or a compliant rewrite, and the customer never sees the draft.
                </p>
              </div>

              {/* //02 Voice agent */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" className="a4-uc-ico">
                  <rect fill="rgba(255,255,255,.45)" rx="1.5" height="20" width="3" y="12" x="14" className="a4-ui-bar" />
                  <rect fill="#F3B23A" rx="1.5" height="20" width="3" y="12" x="20" className="a4-ui-bar a4-ui-bar2" />
                  <rect fill="#F3B23A" rx="1.5" height="20" width="3" y="12" x="26" className="a4-ui-bar a4-ui-bar3" />
                  <rect fill="rgba(255,255,255,.45)" rx="1.5" height="20" width="3" y="12" x="32" className="a4-ui-bar a4-ui-bar4" />
                  <rect fill="rgba(255,255,255,.45)" rx="1.5" height="20" width="3" y="12" x="38" className="a4-ui-bar a4-ui-bar5" />
                </svg>
                <span className="font-label text-[11px] text-[#f3b23a] mt-6 mb-2.5">{"//02"}</span>
                <h3 className="font-heading text-[24px] md:text-[26px] leading-snug text-white font-normal mb-3">
                  Voice agent
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/55">
                  Each generated turn is checked before text-to-speech fires, so a rewrite or a block lands mid-conversation instead of in a transcript review the next morning.
                </p>
              </div>

              {/* //03 Agent email and SMS */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" className="a4-uc-ico">
                  <rect strokeWidth="1.5" stroke="rgba(255,255,255,.3)" fill="none" rx="3" height="22" width="32" y="12" x="6" />
                  <path strokeWidth="1.5" stroke="rgba(255,255,255,.3)" fill="none" d="M6 14 l16 11 l16 -11" />
                  <circle fill="#2FC91E" r="3" cy="12" cx="30" className="a4-ui-send" />
                </svg>
                <span className="font-label text-[11px] text-[#f3b23a] mt-6 mb-2.5">{"//03"}</span>
                <h3 className="font-heading text-[24px] md:text-[26px] leading-snug text-white font-normal mb-3">
                  Agent email and SMS
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/55">
                  Client messages an agent drafts are enforced against regulatory and channel rules before the send call, with the rule that fired attached to every decision.
                </p>
              </div>

              {/* //04 Agent writes to a system of record */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" className="a4-uc-ico">
                  <rect strokeWidth="1.5" stroke="rgba(255,255,255,.3)" fill="none" rx="3" height="28" width="30" y="8" x="7" />
                  <rect fill="rgba(255,255,255,.5)" rx="1" height="2.5" width="20" y="20" x="12" className="a4-ui-row" />
                  <rect fill="#F3B23A" rx="1" height="2.5" width="14" y="27" x="12" className="a4-ui-row a4-ui-row2" />
                  <rect fill="rgba(255,255,255,.5)" rx="1" height="2.5" width="20" y="34" x="12" className="a4-ui-row a4-ui-row3" />
                </svg>
                <span className="font-label text-[11px] text-[#f3b23a] mt-6 mb-2.5">{"//04"}</span>
                <h3 className="font-heading text-[24px] md:text-[26px] leading-snug text-white font-normal mb-3">
                  Agent writes to a system of record
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/55">
                  CRM notes, case summaries and KYC memos are checked before they commit, so the record of truth never carries a violation into the next audit.
                </p>
              </div>

              {/* //05 Copilot drafts in internal tools */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" className="a4-uc-ico">
                  <rect fill="rgba(255,255,255,.4)" rx="1" height="2.5" width="26" y="14" x="6" />
                  <rect fill="rgba(255,255,255,.4)" rx="1" height="2.5" width="20" y="21" x="6" />
                  <rect fill="#F3B23A" rx="1" height="2.5" width="14" y="28" x="6" />
                  <path fill="#F3B23A" d="M34 8 l1.6 4.4 l4.4 1.6 l-4.4 1.6 l-1.6 4.4 l-1.6 -4.4 l-4.4 -1.6 l4.4 -1.6 z" className="a4-ui-spark" />
                </svg>
                <span className="font-label text-[11px] text-[#f3b23a] mt-6 mb-2.5">{"//05"}</span>
                <h3 className="font-heading text-[24px] md:text-[26px] leading-snug text-white font-normal mb-3">
                  Copilot drafts in internal tools
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/55">
                  Suggestions for advisors and operations staff are enforced before they reach the screen. The employee only ever sees the version that already complies.
                </p>
              </div>

              {/* //06 Batch audit of agent logs */}
              <div className="rounded-[8px] border border-white/[0.08] bg-[#1a1a1a]/45 p-7 md:p-8 flex flex-col">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 44 44" className="a4-uc-ico">
                  <rect strokeWidth="1.5" stroke="rgba(255,255,255,.3)" fill="none" rx="3" height="32" width="28" y="6" x="8" />
                  <rect fill="rgba(255,255,255,.35)" rx="1" height="2" width="18" y="12" x="13" />
                  <rect fill="rgba(255,255,255,.35)" rx="1" height="2" width="12" y="18" x="13" />
                  <rect fill="rgba(255,255,255,.35)" rx="1" height="2" width="18" y="24" x="13" />
                  <rect fill="rgba(255,255,255,.35)" rx="1" height="2" width="12" y="30" x="13" />
                  <rect fill="rgba(243,178,58,.55)" height="3" width="28" y="6" x="8" className="a4-ui-scan" />
                </svg>
                <span className="font-label text-[11px] text-[#f3b23a] mt-6 mb-2.5">{"//06"}</span>
                <h3 className="font-heading text-[24px] md:text-[26px] leading-snug text-white font-normal mb-3">
                  Batch audit of agent logs
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-white/55">
                  Submit months of historical transcripts as one job, poll for completion, and export the evidence trail an examiner will ask for, rule by rule.
                </p>
              </div>
            </div>
          </div>

          {/* //06 Get started */}
          <div id="get-started" className="scroll-mt-32">
            {/* Two-column header split matching Image 2 */}
            <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-16 items-start mb-12">
              <div>
                <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-4">
                  {"//06 · Get started"}
                </span>
                <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[56px] leading-[1.05] tracking-[-0.02em] text-white font-normal">
                  Same endpoint.
                  <br />
                  New model.
                </h2>
              </div>
              <p className="text-[16.5px] md:text-[18px] leading-[1.62] text-white/60 lg:pt-1">
                Anchor 3.0 is live on the API today. Set{" "}
                <code className="font-label text-[#f3b23a] text-[15.5px]">model_engine</code>{" "}
                and nothing else about your integration changes. Request and response
                schemas, rate limits and every rule identifier are documented at{" "}
                <a
                  href="https://docs.zerodrift.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#f3b23a] hover:underline"
                >
                  docs.zerodrift.com
                </a>
                .
              </p>
            </div>

            {/* Unified Solid Dark Glowing Container matching Image 2 */}
            <div className="relative rounded-[12px] border border-white/[0.08] bg-[#141414] overflow-hidden p-7 sm:p-10 md:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse 65% 85% at 92% 0%, rgba(255,113,20,0.14), rgba(243,178,58,0.05) 45%, transparent 74%)",
                }}
              />

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] gap-10 lg:gap-14 items-start">
                {/* Left Column: 3 Ruled Steps + 3 KPI Stats + 2 CTAs */}
                <div className="flex flex-col">
                  <div className="divide-y divide-white/[0.08]">
                    <div className="pb-6 grid grid-cols-[38px_1fr] gap-3">
                      <span className="font-label text-[12.5px] text-[#f3b23a] pt-1">01</span>
                      <div>
                        <h3 className="text-[20px] font-medium text-white mb-1.5">
                          Create an account
                        </h3>
                        <p className="text-[15.5px] leading-[1.6] text-white/55">
                          New accounts start with $10 in free credits, enough for about 1,000 enforcements on the flagship.
                        </p>
                      </div>
                    </div>

                    <div className="py-6 grid grid-cols-[38px_1fr] gap-3">
                      <span className="font-label text-[12.5px] text-[#f3b23a] pt-1">02</span>
                      <div>
                        <h3 className="text-[20px] font-medium text-white mb-1.5">
                          Send a message to validate
                        </h3>
                        <p className="text-[15.5px] leading-[1.6] text-white/55">
                          One POST with the text and{" "}
                          <code className="font-label text-[#f3b23a] text-[14.5px]">model_engine</code>.
                          {" "}Sync mode returns in one round trip; async for batches.
                        </p>
                      </div>
                    </div>

                    <div className="py-6 grid grid-cols-[38px_1fr] gap-3">
                      <span className="font-label text-[12.5px] text-[#f3b23a] pt-1">03</span>
                      <div>
                        <h3 className="text-[20px] font-medium text-white mb-1.5">
                          Deliver the compliant version
                        </h3>
                        <p className="text-[15.5px] leading-[1.6] text-white/55">
                          Every response carries the verdict, the rule, the passage and the rewrite. Log it, or let Guard enforce it in the delivery path for you.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 3 Compact KPI Stats */}
                  <div className="grid grid-cols-3 gap-5 pt-7 mb-9 border-t border-white/[0.08]">
                    <div>
                      <div className="font-heading text-[28px] md:text-[32px] leading-none text-white font-normal mb-2">
                        $0.01
                      </div>
                      <div className="font-label text-[9.5px] uppercase tracking-[0.07em] text-white/45">
                        Per enforcement, flat
                      </div>
                    </div>
                    <div>
                      <div className="font-heading text-[28px] md:text-[32px] leading-none text-white font-normal mb-2">
                        1.5 s
                      </div>
                      <div className="font-label text-[9.5px] uppercase tracking-[0.07em] text-white/45">
                        p95 on the API
                      </div>
                    </div>
                    <div>
                      <div className="font-heading text-[28px] md:text-[32px] leading-none text-white font-normal mb-2">
                        $10
                      </div>
                      <div className="font-label text-[9.5px] uppercase tracking-[0.07em] text-white/45">
                        Free credits to start
                      </div>
                    </div>
                  </div>

                  {/* 2 CTAs */}
                  <div className="flex flex-wrap items-center gap-6">
                    <Link
                      href="/#contact"
                      className="group inline-flex items-center gap-3 h-[50px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[15px] font-medium transition-colors"
                    >
                      <span>Get a Demo</span>
                      <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-black text-white transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                    <Link
                      href="/#contact"
                      className="group inline-flex items-center gap-2.5 text-white text-[15px] font-medium hover:text-[#f3b23a] transition-colors"
                    >
                      <span>Talk to us</span>
                      <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Right Column: Stacked Request + Response Code Windows */}
                <div className="flex flex-col gap-6 min-w-0">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5 font-label text-[10px] uppercase tracking-[0.08em] text-white/45">
                      <span>Request</span>
                      <div className="flex items-center gap-3">
                        <span>POST /api/v3/content/validate</span>
                        <button
                          type="button"
                          onClick={copyCurl}
                          className="text-white/45 hover:text-[#f3b23a] transition-colors cursor-pointer"
                        >
                          {copiedCurl ? "Copied" : "Copy"}
                        </button>
                      </div>
                    </div>
                    <div className="rounded-[6px] border border-white/[0.08] bg-[#0d0d0d] p-5 overflow-x-auto">
                      <pre className="font-label text-[12px] leading-[1.7] text-white/85 whitespace-pre">
                        <code>
                          <span className="text-[#f3b23a]">curl</span> https://api.zerodrift.ai/api/v3/content/validate \{"\n"}
                          {"  "}<span className="text-[#f3b23a]">-H</span> &quot;x-api-key: YOUR_KEY&quot; \{"\n"}
                          {"  "}<span className="text-[#f3b23a]">-H</span> &quot;Content-Type: application/json&quot; \{"\n"}
                          {"  "}<span className="text-[#f3b23a]">-d</span> &apos;&#123;{"\n"}
                          {"    "}&quot;content&quot;: <span className="text-[#e6a45b]">&quot;Guaranteed 15% returns, no risk.&quot;</span>,{"\n"}
                          {"    "}&quot;mode&quot;: <span className="text-[#e6a45b]">&quot;sync&quot;</span>,{"\n"}
                          {"    "}&quot;model_engine&quot;: <span className="text-[#e6a45b]">&quot;anchor_3_0&quot;</span>  <span className="text-white/35">// or anchor_3_0_mini, anchor_3_0_max</span>{"\n"}
                          {"  "}&#125;&apos;
                        </code>
                      </pre>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5 font-label text-[10px] uppercase tracking-[0.08em] text-white/45">
                      <span>Response · abridged</span>
                      <span>sync mode</span>
                    </div>
                    <div className="rounded-[6px] border border-white/[0.08] bg-[#0d0d0d] p-5 overflow-x-auto">
                      <pre className="font-label text-[12px] leading-[1.7] text-white/85 whitespace-pre-wrap break-words">
                        <code>
                          &#123;{"\n"}
                          {"  "}&quot;verdict&quot;: <span className="text-[#e6a45b]">&quot;rewrite&quot;</span>,{"\n"}
                          {"  "}&quot;rule&quot;: <span className="text-[#e6a45b]">&quot;FINRA 2210(d)(1) · promissory claim&quot;</span>,{"\n"}
                          {"  "}&quot;passage&quot;: <span className="text-[#e6a45b]">&quot;Guaranteed 15% returns, no risk.&quot;</span>,{"\n"}
                          {"  "}&quot;rewrite&quot;: <span className="text-[#e6a45b]">&quot;Returns are not guaranteed and{"\n"}
                          {"    "}investing involves risk.&quot;</span>,{"\n"}
                          {"  "}&quot;verified&quot;: <span className="text-[#2fc91e]">true</span>{"\n"}
                          &#125;
                        </code>
                      </pre>
                    </div>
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
