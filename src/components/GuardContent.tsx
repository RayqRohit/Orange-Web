"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "runtime-enforcement-flow", code: "//01", label: "Runtime Enforcement Flow" },
  { id: "what-guard-enforces", code: "//02", label: "What Guard Enforces" },
  { id: "example-verdict", code: "//03", label: "Example Verdict" },
  { id: "provider-compatibility", code: "//04", label: "Provider Compatibility" },
];

const FLOW_NODES = [
  { code: "//A", title: "Application\nor Agent" },
  { code: "//B", title: "LLM\nProvider" },
  { code: "//C", title: "ZeroDrift\nGuard" },
  { code: "//D", title: "Enforcement\nResult" },
];

const FLOW_LEGEND = [
  { code: "//A", title: "Application or Agent", desc: "Agent, app, workflow, or integration." },
  { code: "//B", title: "LLM Provider", desc: "OpenAI, Anthropic, or other LLM." },
  {
    code: "//C",
    title: "ZeroDrift Guard",
    desc: "Guard sends the output for enforcement. Anchor checks it against the applicable rules.",
  },
  { code: "//D", title: "Safe Output", desc: "Delivered, blocked, or escalated." },
];

const ENFORCE_CONTROLS = [
  {
    code: "//A",
    title: "Compliance Rules",
    desc: "Regulations, disclosures, and communication standards.",
  },
  {
    code: "//B",
    title: "Company AI Policies",
    desc: "Approved use cases, agent behavior, and output limits.",
  },
  {
    code: "//C",
    title: "Security Controls",
    desc: "Restricted data, unsafe outputs, and high-risk instructions.",
  },
  {
    code: "//D",
    title: "Rewrites",
    desc: "Replace unsafe or non-compliant language.",
  },
  {
    code: "//E",
    title: "Blocks",
    desc: "Stop prohibited outputs before delivery.",
  },
  {
    code: "//F",
    title: "Evidence",
    desc: "Log decisions, rules, reasoning, and final output.",
  },
];

const PROVIDERS = [
  {
    title: "OpenAI",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1ca18d850dcc5431e411dc_gtp.svg",
  },
  {
    title: "Anthropic",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1ca18d29b58e74fa9733f8_Anthropic_Symbol_0%201.svg",
  },
  {
    title: "Other LLM providers",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1ca18dbd358dea9a0e8796_Server%20cloud.svg",
  },
  {
    title: "Internal models",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1ca18d5999bd4226b2343d_Ai%20Chip.svg",
  },
];

function GlossaryCallout({ text, href }: { text: string; href: string }) {
  return (
    <div className="max-w-[640px] p-[8px] rounded-[12px] border border-white/[0.06] bg-[#262626]">
      <div className="rounded-[8px] border border-[#343434] bg-[#222222] overflow-hidden">
        <div className="h-[8px] w-full border-b border-[#343434]" />
        <Link
          href={href}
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
              {text}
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
        <div className="h-[8px] w-full border-t border-[#343434]" />
      </div>
    </div>
  );
}

export default function GuardContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>([0, 0, 0, 0]);
  const [copiedCurl, setCopiedCurl] = useState(false);

  const curlSnippet = `curl -X POST https://api.zerodrift.ai/api/v3/content/validate \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "content": "Our fund guarantees 18% returns with no downside risk.", "model_engine": "anchor_3_0", "mode": "sync", "validation_scope": { "rulepacks": ["zd-us-securities"] } }'`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(curlSnippet);
      setCopiedCurl(true);
      setTimeout(() => setCopiedCurl(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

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
        {/* ===== LEFT STICKY TOC RAIL ===== */}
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
          {/* //01 Runtime Enforcement Flow */}
          <div id="runtime-enforcement-flow" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10 max-w-[700px]">
              One check between your model and the outside world.
            </h2>

            {/* 4-Node Horizontal Flow Diagram */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] mb-8">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-stretch rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121]">
                {FLOW_NODES.map((node, idx) => (
                  <React.Fragment key={node.code}>
                    <div className="flex flex-col">
                      <div className="px-5 py-3 border-b border-white/[0.07] bg-[#242424]">
                        <span className="font-label text-[10.5px] font-medium text-[#f3b23a]">
                          {node.code}
                        </span>
                      </div>
                      <div className="px-5 py-6 flex-1 flex items-center">
                        <h3 className="font-heading text-[19px] leading-[1.2] text-white/90 font-normal whitespace-pre-line">
                          {node.title}
                        </h3>
                      </div>
                    </div>

                    {idx < FLOW_NODES.length - 1 && (
                      <div className="flex items-center justify-center px-3 py-3 md:py-0 border-y md:border-y-0 md:border-x border-white/[0.07] bg-[#1d1d1d]">
                        <span className="w-7 h-7 rounded-[4px] border border-white/[0.08] bg-[#222222] flex items-center justify-center rotate-90 md:rotate-0">
                          <img
                            src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b943e91ceb202c650580_Arrow%20-%20Right.svg"
                            alt=""
                            aria-hidden="true"
                            className="w-3 h-3 object-contain opacity-80"
                          />
                        </span>
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[640px] mb-10">
              Guard adds an enforcement check after your model generates a
              response and before your application sends it. Based on the
              verdict, your application can send the approved response, use the
              fixed version, block the message, or route it for human review.
            </p>

            {/* 4-Row Legend Table */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] mb-10">
              <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121] divide-y divide-white/[0.07]">
                {FLOW_LEGEND.map((item) => (
                  <div
                    key={item.code}
                    className="grid grid-cols-1 md:grid-cols-[240px_1fr] items-stretch"
                  >
                    <div className="px-6 py-5 md:border-r border-white/[0.07] bg-[#222222] flex items-start gap-2.5">
                      <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                        {item.code}
                      </span>
                      <h3 className="font-heading text-[19px] leading-tight text-white/90 font-normal">
                        {item.title}
                      </h3>
                    </div>
                    <div className="px-6 py-5 flex items-center">
                      <p className="font-label text-[14px] leading-[1.5] text-white/60">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <GlossaryCallout
              text="Learn more about AI agents and copilots."
              href="/#platform"
            />
          </div>

          {/* //02 What Guard Enforces */}
          <div id="what-guard-enforces" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Policy-level controls at runtime.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[620px] mb-10">
              Guard enforces the regulations and company policies that apply to
              each AI communication, including disclosure requirements,
              restricted claims, sensitive data, and approved agent behavior.
            </p>

            {/* 3x2 Double-Bordered Connected Cards */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-0 rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121]">
                {ENFORCE_CONTROLS.map((card, idx) => (
                  <div
                    key={card.code}
                    className={`p-6 sm:p-7 flex flex-col justify-between ${
                      idx < 3 ? "border-b border-white/[0.07]" : ""
                    } ${idx % 3 !== 2 ? "md:border-r border-white/[0.07]" : ""} ${
                      idx >= 3 && idx < 5 ? "border-b md:border-b-0 border-white/[0.07]" : ""
                    }`}
                  >
                    <div>
                      <span className="font-label text-[10.5px] font-medium text-[#f3b23a] block mb-4">
                        {card.code}
                      </span>
                      <h3 className="font-heading text-[22px] leading-[1.2] text-white font-normal mb-2">
                        {card.title}
                      </h3>
                      <p className="font-label text-[14px] leading-[1.55] text-white/60">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* //03 Example Verdict */}
          <div id="example-verdict" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              A verdict your application can act on.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[640px] mb-10">
              This example shows how ZeroDrift checks an AI-generated investment
              claim against a financial-services rulepack and returns a verdict
              with the rule cited, a suggested fix, and a job ID.
            </p>

            {/* Request cURL Window */}
            <div className="space-y-4 mb-10">
              <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#161616]">
                  <div className="h-[38px] px-4 border-b border-white/[0.07] bg-[#1c1c1c] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="ml-2 font-label text-[10px] uppercase tracking-[0.06em] text-white/45">
                        Request · cURL
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="font-label text-[10px] uppercase tracking-[0.06em] text-white/55 hover:text-[#f3b23a] transition-colors cursor-pointer"
                    >
                      {copiedCurl ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-5 overflow-x-auto font-label text-[12.5px] leading-[1.65] text-white/85">
                    <code>
                      <span className="text-[#f3b23a]">curl</span> -X POST{" "}
                      <span className="text-[#2fc91e]">
                        https://api.zerodrift.ai/api/v3/content/validate
                      </span>{" "}
                      \{"\n"}
                      {"  "}-H <span className="text-white/70">&quot;x-api-key: YOUR_API_KEY&quot;</span> \{"\n"}
                      {"  "}-H <span className="text-white/70">&quot;Content-Type: application/json&quot;</span> \{"\n"}
                      {"  "}-d{" "}
                      <span className="text-white/70">
                        &apos;&#123; &quot;content&quot;: &quot;Our fund guarantees 18% returns with no downside risk.&quot;, &quot;model_engine&quot;: &quot;anchor_3_0&quot;, &quot;mode&quot;: &quot;sync&quot;, &quot;validation_scope&quot;: &#123; &quot;rulepacks&quot;: [&quot;zd-us-securities&quot;] &#125; &#125;&apos;
                      </span>
                    </code>
                  </pre>
                </div>
              </div>

              {/* Response JSON Window */}
              <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#161616]">
                  <div className="h-[38px] px-4 border-b border-white/[0.07] bg-[#1c1c1c] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      <span className="ml-2 font-label text-[10px] uppercase tracking-[0.06em] text-white/45">
                        Response · JSON
                      </span>
                    </div>
                    <span className="font-label text-[10px] text-white/40">
                      # verdict: pass, fix, block, or escalate
                    </span>
                  </div>
                  <pre className="p-5 overflow-x-auto font-label text-[12.5px] leading-[1.65] text-white/85">
                    <code>
                      &#123;{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;job_id&quot;</span>: &quot;a1b2c3&quot;,{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;status&quot;</span>: <span className="text-[#2fc91e]">&quot;completed&quot;</span>,{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;result&quot;</span>: &#123;{"\n"}
                      {"    "}<span className="text-[#f3b23a]">&quot;overall_status&quot;</span>: &quot;needs_changes&quot;,{"\n"}
                      {"    "}<span className="text-[#f3b23a]">&quot;violations&quot;</span>: [&#123;{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;rule_id&quot;</span>: &quot;guarantee_of_returns&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;severity&quot;</span>: &quot;send_with_caution&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;confidence&quot;</span>: &quot;high&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;quote&quot;</span>: &quot;Our fund guarantees 18% returns with no downside risk.&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;fix&quot;</span>: &#123;{"\n"}
                      {"        "}<span className="text-[#f3b23a]">&quot;action&quot;</span>: &quot;replace&quot;,{"\n"}
                      {"        "}<span className="text-[#f3b23a]">&quot;suggested_text&quot;</span>: <span className="text-[#2fc91e]">&quot;Returns are not guaranteed and involve risk.&quot;</span>{"\n"}
                      {"      "}&#125;{"\n"}
                      {"    "}&#125;]{"\n"}
                      {"  "}&#125;{"\n"}
                      &#125;
                    </code>
                  </pre>
                </div>
              </div>
            </div>

            <GlossaryCallout
              text="See the Enforcement API reference for implementation details."
              href="/#developers"
            />
          </div>

          {/* //04 Provider Compatibility */}
          <div id="provider-compatibility" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Works with the LLM stack
              <br />
              your team already uses.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[600px] mb-10">
              Guard works with outputs from any model provider: frontier APIs,
              internal models, and enterprise AI integrations. No rebuild
              required.
            </p>

            {/* 4-Card Connected Provider Grid */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121]">
                {PROVIDERS.map((prov, idx) => (
                  <div
                    key={prov.title}
                    className={`p-7 flex flex-col items-start gap-5 ${
                      idx < 3
                        ? "border-b lg:border-b-0 lg:border-r border-white/[0.07]"
                        : ""
                    } ${idx % 2 === 0 ? "sm:border-r border-white/[0.07]" : ""}`}
                  >
                    <span className="w-11 h-11 rounded-[6px] border border-white/[0.08] bg-[#1a1a1a] flex items-center justify-center">
                      <img
                        src={prov.icon}
                        alt={prov.title}
                        className="w-5 h-5 object-contain opacity-90"
                      />
                    </span>
                    <h3 className="font-heading text-[20px] leading-tight text-white font-normal">
                      {prov.title}
                    </h3>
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
