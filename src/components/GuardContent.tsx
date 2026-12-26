"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ZeroDriftMark } from "./Icons";

const GLITCH_CHARS = "!?/\\|][}{><";

function GlitchTypingSpan({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const chars: Array<{ el: HTMLSpanElement; original: string }> = [];
    const existing = Array.from(root.querySelectorAll<HTMLSpanElement>(".ac-char"));

    if (existing.length > 0) {
      existing.forEach((s) => {
        chars.push({ el: s, original: s.dataset.orig ?? s.textContent ?? "" });
      });
    } else {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
      const textNodes: Text[] = [];
      let n: Node | null;
      while ((n = walker.nextNode())) {
        if (n.nodeValue && n.nodeValue.length > 0) textNodes.push(n as Text);
      }
      textNodes.forEach((textNode) => {
        const frag = document.createDocumentFragment();
        const text = textNode.nodeValue ?? "";
        for (let i = 0; i < text.length; i++) {
          const s = document.createElement("span");
          s.className = "ac-char";
          s.textContent = text[i];
          s.dataset.orig = text[i];
          frag.appendChild(s);
          chars.push({ el: s, original: text[i] });
        }
        textNode.parentNode?.replaceChild(frag, textNode);
      });
    }

    if (!chars.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      chars.forEach((c) => c.el.classList.add("is-shown"));
      return;
    }

    const caret = document.createElement("span");
    caret.className = "ac-caret";

    let idx = 0;
    let rafId = 0;
    let holdTimer = 0;
    let glitchTimer = 0;
    let glitchLoop = 0;
    let running = false;

    const clearTimers = () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(glitchTimer);
      window.clearInterval(glitchLoop);
    };

    const reset = () => {
      clearTimers();
      idx = 0;
      for (let i = 0; i < chars.length; i++) {
        chars[i].el.classList.remove("is-shown", "is-glitch");
        chars[i].el.textContent = chars[i].original;
      }
      if (caret.parentNode) caret.parentNode.removeChild(caret);
    };

    const runGlitch = () => {
      if (!running) return;
      if (caret.parentNode) caret.parentNode.removeChild(caret);
      const swaps = Math.max(3, Math.floor(chars.length * 0.06));
      glitchLoop = window.setInterval(() => {
        if (!running) return;
        for (let i = 0; i < swaps; i++) {
          const ch = chars[(Math.random() * chars.length) | 0];
          ch.el.textContent =
            GLITCH_CHARS[(Math.random() * GLITCH_CHARS.length) | 0];
          ch.el.classList.add("is-glitch");
        }
        for (let j = 0; j < swaps; j++) {
          const ch2 = chars[(Math.random() * chars.length) | 0];
          ch2.el.textContent = ch2.original;
        }
      }, 60);
      glitchTimer = window.setTimeout(() => {
        window.clearInterval(glitchLoop);
        if (!running) return;
        reset();
        startTyping();
      }, 900);
    };

    const tick = () => {
      if (!running) return;
      const ch = chars[idx];
      if (ch) {
        ch.el.classList.add("is-shown");
        ch.el.parentNode?.insertBefore(caret, ch.el.nextSibling);
        idx++;
      }
      if (idx < chars.length) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        if (chars.length) chars[chars.length - 1].el.classList.add("is-shown");
        holdTimer = window.setTimeout(runGlitch, 1400);
      }
    };

    const startTyping = () => {
      running = true;
      if (idx === 0 && chars[0]) {
        chars[0].el.parentNode?.insertBefore(caret, chars[0].el);
      }
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      clearTimers();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          reset();
          startTyping();
        } else {
          stop();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(root);

    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  return <span ref={ref}>{children}</span>;
}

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
  const [copiedJson, setCopiedJson] = useState(false);

  const jsonSnippet = `{
  "job_id":"a1b2c3",
  "status":"completed",
  "result": {
    "overall_status":"needs_changes",
    "violations": [{
      "rule_id":"guarantee_of_returns",
      "severity":"send_with_caution",
      "confidence":"high",
      "quote":"Our fund guarantees 18% returns with no downside risk.",
      "fix": { "action":"replace", "suggested_text":"Returns are not guaranteed and involve risk." }
    }]
  }
}`;

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(jsonSnippet);
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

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

            {/* Double-Bordered 6-Row Ruled Controls Table (exact match to Image 2) */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121] divide-y divide-white/[0.07]">
                {ENFORCE_CONTROLS.map((card) => (
                  <div
                    key={card.code}
                    className="grid grid-cols-1 md:grid-cols-[280px_1fr] items-stretch"
                  >
                    <div className="px-6 py-5 md:py-6 md:border-r border-white/[0.07] flex items-start gap-2.5 bg-[#222222]">
                      <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                        {card.code}
                      </span>
                      <h3 className="font-heading text-[21px] leading-[1.15] text-white/85 font-normal">
                        {card.title}
                      </h3>
                    </div>
                    <div className="px-6 py-5 md:py-6 flex items-center">
                      <p className="font-label text-[14.5px] leading-[1.5] text-white/60">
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

            {/* Staggered Overlapping cURL + JSON Windows with Curved Dashed Amber Connectors (exact match to reference) */}
            <div className="relative max-w-[980px] mb-12 pt-2">
              {/* Top-left cURL Window */}
              <div className="relative z-20 w-full md:w-[500px] p-[8px] rounded-[12px] border border-white/[0.06] bg-[#262626]">
                <div className="rounded-[8px] overflow-hidden border border-[#343434] bg-[#222222]">
                  <div className="h-[34px] px-3.5 border-b border-[#343434] bg-[#242424] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/40 hover:text-[#f3b23a] transition-colors cursor-pointer"
                    >
                      {copiedCurl ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-4 sm:p-5 font-label text-[11px] leading-[1.65] text-white/80 whitespace-pre-wrap break-words">
                    <code>
                      <span className="text-[#f3b23a]">curl</span> -X POST https://api.zerodrift.ai/api/v3/content/validate \{"\n"}
                      -H &quot;x-api-key: YOUR_API_KEY&quot; \{"\n"}
                      -H &quot;Content-Type: application/json&quot; \{"\n"}
                      -d &apos;&#123; &quot;content&quot;: &quot;Our fund guarantees 18% returns with no downside risk.&quot;, &quot;model_engine&quot;: &quot;anchor_3_0&quot;, &quot;mode&quot;: &quot;sync&quot;, &quot;validation_scope&quot;: &#123; &quot;rulepacks&quot;: [&quot;zd-us-securities&quot;] &#125; &#125;&apos;{"\n"}
                      <GlitchTypingSpan>
                        <span className="text-white/45"># verdict: pass, fix, block, or escalate</span>
                      </GlitchTypingSpan>
                    </code>
                  </pre>
                </div>
              </div>

              {/* Curved Dashed Amber Connector: Top-Right (flush cURL right edge -> flush JSON top edge) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 110 175"
                fill="none"
                className="hidden md:block pointer-events-none absolute left-[499px] top-[128px] w-[108px] h-[174px] z-20"
              >
                <path
                  d="M0 10 H68 Q84 10 84 26 V164"
                  stroke="#f3b23a"
                  strokeWidth="1.25"
                  strokeDasharray="6 5"
                  opacity="0.75"
                />
                <path
                  d="M80 159 L84 165 L88 159"
                  stroke="#f3b23a"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.75"
                />
              </svg>

              {/* Curved Dashed Amber Connector: Bottom-Left (flush cURL bottom edge -> flush JSON left edge) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                fill="none"
                className="hidden md:block pointer-events-none absolute left-[62px] top-[274px] w-[90px] h-[90px] z-20"
              >
                <path
                  d="M10 0 V56 Q10 72 26 72 H92"
                  stroke="#f3b23a"
                  strokeWidth="1.25"
                  strokeDasharray="6 5"
                  opacity="0.75"
                />
                <path
                  d="M87 68 L93 72 L87 76"
                  stroke="#f3b23a"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  opacity="0.75"
                />
              </svg>

              {/* Bottom-Right Overlapping JSON Window */}
              <div className="relative z-10 mt-6 md:mt-[12px] md:ml-[150px] p-[8px] rounded-[12px] border border-white/[0.06] bg-[#262626]">
                <div className="relative rounded-[8px] overflow-hidden border border-[#343434] bg-[#222222]">
                  <div className="h-[34px] px-3.5 border-b border-[#343434] bg-[#242424] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyJson}
                      className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/40 hover:text-[#f3b23a] transition-colors cursor-pointer"
                    >
                      {copiedJson ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-5 sm:p-6 pb-10 font-label text-[11px] leading-[1.7] text-white/80 whitespace-pre-wrap break-words">
                    <code>
                      &#123;{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;job_id&quot;</span>:&quot;a1b2c3&quot;,{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;status&quot;</span>:&quot;completed&quot;,{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;result&quot;</span>: &#123;{"\n"}
                      {"    "}<span className="text-[#f3b23a]">&quot;overall_status&quot;</span>:&quot;needs_changes&quot;,{"\n"}
                      {"    "}<span className="text-[#f3b23a]">&quot;violations&quot;</span>: [&#123;{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;rule_id&quot;</span>:&quot;guarantee_of_returns&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;severity&quot;</span>:&quot;send_with_caution&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;confidence&quot;</span>:&quot;high&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;quote&quot;</span>:&quot;Our fund guarantees 18% returns with no downside risk.&quot;,{"\n"}
                      {"      "}<GlitchTypingSpan><span className="text-[#f3b23a]">&quot;fix&quot;</span>: &#123; <span className="text-[#f3b23a]">&quot;action&quot;</span>:&quot;replace&quot;, <span className="text-[#f3b23a]">&quot;suggested_text&quot;</span>:&quot;Returns are not guaranteed and involve risk.&quot; &#125;</GlitchTypingSpan>{"\n"}
                      {"    "}&#125;]{"\n"}
                      {"  "}&#125;{"\n"}
                      &#125;
                    </code>
                  </pre>

                  {/* Tiny ZeroDrift mark bottom-right corner */}
                  <span className="pointer-events-none absolute right-4 bottom-3.5 opacity-60">
                    <ZeroDriftMark className="w-3.5 h-3.5 text-white" />
                  </span>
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

            {/* Double-Bordered macOS Window with 4 Centered Provider Cards on Subtle Grid (exact match to Image 2) */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-[#343434] bg-[#1e1e1e]">
                {/* Window Header Dots */}
                <div className="h-[34px] px-4 border-b border-[#343434] bg-[#222222] flex items-center gap-1.5">
                  <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
                  <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
                  <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
                </div>

                {/* Grid Stage */}
                <div
                  className="relative py-14 sm:py-16 px-6 sm:px-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                    backgroundSize: "20px 20px",
                  }}
                >
                  {/* Soft radial vignette over grid */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, transparent 40%, #1e1e1e 95%)",
                    }}
                  />

                  <div className="relative z-10 max-w-[700px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
                    {PROVIDERS.map((prov) => (
                      <div
                        key={prov.title}
                        className="p-[6px] rounded-[10px] border border-white/[0.06] bg-[#262626]/70 flex"
                      >
                        <div className="w-full rounded-[6px] border border-[#343434] bg-[#212121] flex flex-col overflow-hidden">
                          <div className="h-[118px] flex items-center justify-center border-b border-[#343434]">
                            <img
                              src={prov.icon}
                              alt={prov.title}
                              className="w-10 h-10 object-contain opacity-90"
                            />
                          </div>
                          <div className="px-3 py-4 min-h-[56px] flex items-center justify-center text-center bg-[#1f1f1f]">
                            <span className="font-label text-[11px] leading-[1.35] uppercase tracking-[0.04em] text-white/75">
                              {prov.title}
                            </span>
                          </div>
                        </div>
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
