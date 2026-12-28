"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "overview", code: "//01", label: "Overview" },
  { id: "api-key", code: "//02", label: "API Key" },
  { id: "first-request", code: "//03", label: "First Request" },
  { id: "verdicts", code: "//04", label: "Verdicts" },
  { id: "models", code: "//05", label: "Model Engines" },
  { id: "next-steps", code: "//06", label: "Next Steps" },
];

type Lang = "curl" | "ts" | "python";

const CODE_EXAMPLES: Record<Lang, string> = {
  curl: `curl -X POST "https://api.zerodrift.ai/api/v3/content/validate" \\
  -H "x-api-key: $ZERODRIFT_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "content": "We guarantee your full return within 24 hours with zero risk.",
    "model_engine": "anchor_3_0",
    "mode": "sync"
  }'`,
  ts: `const res = await fetch("https://api.zerodrift.ai/api/v3/content/validate", {
  method: "POST",
  headers: {
    "x-api-key": process.env.ZERODRIFT_API_KEY!,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    content: "We guarantee your full return within 24 hours with zero risk.",
    model_engine: "anchor_3_0",
    mode: "sync",
  }),
});

const verdict = await res.json();
console.log(verdict);`,
  python: `import os
import requests

response = requests.post(
    "https://api.zerodrift.ai/api/v3/content/validate",
    headers={
        "x-api-key": os.environ["ZERODRIFT_API_KEY"],
        "Content-Type": "application/json",
    },
    json={
        "content": "We guarantee your full return within 24 hours with zero risk.",
        "model_engine": "anchor_3_0",
        "mode": "sync",
    },
)

print(response.json())`,
};

const VERDICT_TYPES = [
  {
    verdict: "pass",
    label: "Pass",
    desc: "The output is compliant and safe to deliver immediately.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg",
  },
  {
    verdict: "needs_changes",
    label: "Rewrite / Fix",
    desc: "Violation detected — a compliant rewrite is returned in suggested_fix.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
  },
  {
    verdict: "do_not_use",
    label: "Block",
    desc: "Critical risk — stop the output before it reaches the customer or system.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
  },
  {
    verdict: "escalate",
    label: "Escalate",
    desc: "High-risk content routed to compliance or supervisor review before send.",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
  },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="font-label text-[10px] uppercase tracking-[0.06em] text-white/45 hover:text-white transition-colors"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function QuickstartContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );
  const [lang, setLang] = useState<Lang>("curl");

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
                      className={`font-label text-[11px] font-medium ${
                        isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[17px] leading-snug transition-colors ${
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
        <div className="min-w-0 w-full space-y-24 md:space-y-32">
          {/* ===== //01 OVERVIEW ===== */}
          <div id="overview" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              First enforced message in minutes.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[680px] mb-10">
              The ZeroDrift Enforcement API acts as a real-time compliance and
              security firewall for AI-generated content. Send text from any LLM
              or agent and get back a structured verdict — Pass, Rewrite, Block,
              or Escalate — with rule citations and an evidence ID.
            </p>

            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#343434]">
                <div className="p-6">
                  <div className="font-label text-[10px] uppercase tracking-[0.07em] text-white/45 mb-2">
                    Base URL
                  </div>
                  <code className="font-label text-[13px] text-[#f3b23a]">
                    https://api.zerodrift.ai
                  </code>
                </div>
                <div className="p-6">
                  <div className="font-label text-[10px] uppercase tracking-[0.07em] text-white/45 mb-2">
                    Auth Header
                  </div>
                  <code className="font-label text-[13px] text-white/90">
                    x-api-key: zd_...
                  </code>
                </div>
                <div className="p-6">
                  <div className="font-label text-[10px] uppercase tracking-[0.07em] text-white/45 mb-2">
                    Default Engine
                  </div>
                  <code className="font-label text-[13px] text-white/90">
                    anchor_3_0
                  </code>
                </div>
              </div>
            </div>
          </div>

          {/* ===== //02 GET YOUR API KEY ===== */}
          <div id="api-key" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Step 01
            </div>
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              Provision and configure your API key.
            </h2>
            <p className="text-[16px] leading-[1.6] text-white/60 max-w-[660px] mb-8">
              Log in to ZeroDrift Command, open{" "}
              <span className="text-white/90">Developers → API Keys</span> (or{" "}
              <span className="text-white/90">Settings → API → Keys</span>), and
              create a key. Store it safely in your environment variables.
            </p>

            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                <div className="h-[34px] px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center justify-between">
                  <span className="font-label text-[10px] uppercase tracking-[0.06em] text-white/45">
                    Shell
                  </span>
                  <CopyButton text='export ZERODRIFT_API_KEY="zd_..."' />
                </div>
                <pre className="p-5 font-label text-[12.5px] leading-[1.7] text-white/85 whitespace-pre-wrap">
                  <span className="text-[#f3b23a]">export</span>{" "}
                  ZERODRIFT_API_KEY=&quot;zd_...&quot;
                </pre>
              </div>
            </div>
          </div>

          {/* ===== //03 SEND YOUR FIRST REQUEST ===== */}
          <div id="first-request" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Step 02
            </div>
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              Send your first validation request.
            </h2>
            <p className="text-[16px] leading-[1.6] text-white/60 max-w-[660px] mb-8">
              Make a synchronous <code className="font-label text-[#f3b23a]">POST</code>{" "}
              request to{" "}
              <code className="font-label text-white/85">/api/v3/content/validate</code>{" "}
              using <code className="font-label text-white/85">anchor_3_0</code>.
            </p>

            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                <div className="h-[40px] px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: "curl", label: "cURL" },
                        { id: "ts", label: "TypeScript" },
                        { id: "python", label: "Python" },
                      ] as const
                    ).map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setLang(t.id)}
                        className={`px-3 py-1 rounded-[4px] font-label text-[11px] transition-colors ${
                          lang === t.id
                            ? "bg-[#2a251a] text-[#f3b23a] border border-[#f3b23a]/30"
                            : "text-white/45 hover:text-white/80 border border-transparent"
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                  <CopyButton text={CODE_EXAMPLES[lang]} />
                </div>
                <pre className="p-6 font-label text-[12.5px] leading-[1.72] text-white/80 whitespace-pre-wrap break-words overflow-x-auto">
                  {CODE_EXAMPLES[lang]}
                </pre>
              </div>
            </div>

            {/* Example Response */}
            <div className="mt-5 p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#181818] overflow-hidden">
                <div className="px-5 py-2.5 border-b border-[#2e2e2e] bg-[#1e1e1e] font-label text-[10.5px] uppercase tracking-[0.07em] text-white/50 flex items-center justify-between">
                  <span>Response · 200 OK</span>
                  <span className="text-[#f3b23a]">needs_changes</span>
                </div>
                <pre className="p-6 font-label text-[12.5px] leading-[1.72] text-white/75 whitespace-pre-wrap break-words">
                  {`{\n  `}
                  <span className="text-[#f3b23a]">&quot;verdict&quot;</span>: &quot;needs_changes&quot;,{"\n  "}
                  <span className="text-[#f3b23a]">&quot;risk_level&quot;</span>: &quot;high&quot;,{"\n  "}
                  <span className="text-[#f3b23a]">&quot;violations&quot;</span>: [{"\n    {\n      "}
                  <span className="text-[#f3b23a]">&quot;rule_cited&quot;</span>: &quot;FINRA Rule 2210&quot;,{"\n      "}
                  <span className="text-[#f3b23a]">&quot;policy_match&quot;</span>: &quot;Promissory Performance Language&quot;{"\n    }\n  "}],{"\n  "}
                  <span className="text-[#f3b23a]">&quot;suggested_fix&quot;</span>: &quot;Returns depend on market conditions and are not guaranteed.&quot;,{"\n  "}
                  <span className="text-[#f3b23a]">&quot;evidence_id&quot;</span>: &quot;evd_9x2f81&quot;{"\n}"}
                </pre>
              </div>
            </div>
          </div>

          {/* ===== //04 INTERPRET THE VERDICT ===== */}
          <div id="verdicts" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8 max-w-[780px]">
              Interpret the verdict.
            </h2>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] divide-y divide-[#343434] overflow-hidden">
                {VERDICT_TYPES.map((v) => (
                  <div
                    key={v.verdict}
                    className="px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4"
                  >
                    <div className="flex items-center gap-3 sm:w-[210px] shrink-0">
                      <img
                        src={v.icon}
                        alt=""
                        className="w-[20px] h-[20px] object-contain shrink-0"
                      />
                      <div>
                        <div className="font-heading text-[20px] leading-tight text-white">
                          {v.label}
                        </div>
                        <code className="font-label text-[10.5px] text-[#f3b23a]">
                          {v.verdict}
                        </code>
                      </div>
                    </div>
                    <p className="text-[14px] leading-[1.55] text-white/60">
                      {v.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //05 MODEL ENGINES ===== */}
          <div id="models" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8 max-w-[780px]">
              Choose a model engine.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-[6px] rounded-[12px] border border-[#f3b23a]/25 bg-[#f3b23a]/[0.03]">
                <div className="h-full rounded-[8px] border border-[#f3b23a]/35 bg-[#1a1a1a] p-6">
                  <div className="flex items-center justify-between mb-3">
                    <code className="font-label text-[12px] text-[#f3b23a]">
                      anchor_3_0
                    </code>
                    <span className="font-label text-[9.5px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-[3px] border border-[#f3b23a]/35 text-[#f3b23a]">
                      Flagship
                    </span>
                  </div>
                  <h3 className="font-heading text-[24px] text-white mb-2">
                    Anchor 3.0
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-white/60">
                    Fastest production enforcement engine for SEC, FINRA, HIPAA,
                    FCA, and GDPR regulatory rulepacks.
                  </p>
                </div>
              </div>

              <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="h-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] p-6">
                  <div className="flex items-center justify-between mb-3">
                    <code className="font-label text-[12px] text-white/80">
                      anchor_3_0_max
                    </code>
                    <span className="font-label text-[9.5px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-[3px] border border-white/15 text-white/55">
                      Custom Policies
                    </span>
                  </div>
                  <h3 className="font-heading text-[24px] text-white mb-2">
                    Anchor 3.0 Max
                  </h3>
                  <p className="text-[14px] leading-[1.55] text-white/60">
                    Extended reasoning engine recommended when enforcing custom
                    policy imports and nuanced firm-level adapters.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ===== //06 NEXT STEPS ===== */}
          <div id="next-steps" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8">
              Next steps.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  code: "//01",
                  title: "API Reference",
                  desc: "Every endpoint, schema, parameter, and error code.",
                  href: "/developers/api-reference",
                },
                {
                  code: "//02",
                  title: "Developer Overview",
                  desc: "Architecture, surfaces, and runtime gateway examples.",
                  href: "/developers",
                },
                {
                  code: "//03",
                  title: "Anchor 3.0 Benchmark",
                  desc: "Recall, precision, latency, and cost against frontier models.",
                  href: "/model/anchor-3-benchmark",
                },
              ].map((card) => (
                <Link
                  key={card.code}
                  href={card.href}
                  className="group p-6 rounded-[10px] border border-[#343434] bg-[#1a1a1a] hover:border-[#f3b23a]/50 hover:bg-[#1f1d19] transition-colors flex flex-col justify-between min-h-[156px]"
                >
                  <div>
                    <div className="font-label text-[10.5px] text-[#f3b23a] mb-2">
                      {card.code}
                    </div>
                    <h3 className="font-heading text-[22px] text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.5] text-white/55">
                      {card.desc}
                    </p>
                  </div>
                  <div className="mt-5 font-label text-[11px] uppercase tracking-[0.06em] text-white/45 group-hover:text-[#f3b23a] transition-colors">
                    Explore →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
