"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IronwallMark } from "@/components/Icons";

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
      }, 65);
      glitchTimer = window.setTimeout(() => {
        window.clearInterval(glitchLoop);
        if (!running) return;
        reset();
        startTyping();
      }, 1000);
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
        holdTimer = window.setTimeout(runGlitch, 1600);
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
  { id: "why-it-matters", code: "//01", label: "Why It Matters" },
  { id: "how-it-works", code: "//02", label: "How It Works" },
  { id: "controls", code: "//03", label: "Controls" },
  { id: "developer-api", code: "//04", label: "Developer API" },
  { id: "built-for-you", code: "//05", label: "Built For You" },
  { id: "products-used", code: "//06", label: "Products Used" },
];

const BUYER_CARDS = [
  {
    code: "//A",
    title: "What Your Buyer Asks",
    bullets: [
      "How does your AI stay compliant?",
      "Security review and vendor questionnaires",
      "CISO signoff before go-live",
      "Who is liable when your AI is wrong?",
      "Evidence for their examiner",
    ],
  },
  {
    code: "//B",
    title: "What You Answer",
    bullets: [
      "Enforcement inside the product",
      "Every output checked before it's delivered",
      "Their rules, enforced per tenant",
      "A logged verdict for every message",
      "Evidence they can hand their examiner",
    ],
  },
];

const LAYER_CARDS = [
  {
    code: "//A",
    title: "Your Product",
    bullets: [
      "Chat features",
      "Copilots",
      "Agents",
      "Generated content",
      "Automations",
    ],
  },
  {
    code: "//B",
    title: "Ironwall AI",
    bullets: [
      "Checks every output",
      "Pass, rewrite, block, escalate",
      "Rule cited on every verdict",
      "Per-tenant rulepacks",
      "Every decision logged",
    ],
  },
  {
    code: "//C",
    title: "Your Customers",
    bullets: [
      "Regulated enterprises",
      "Their end clients",
      "Their examiners",
      "Their security reviews",
    ],
  },
];

const CONTROLS = [
  {
    code: "//A",
    title: "Per-Tenant Rulepacks",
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

const BUILT_FOR_YOU = [
  {
    code: "//A",
    title: "Embedded Enforcement",
    desc: "One integration makes every AI feature enforceable.",
  },
  {
    code: "//B",
    title: "Compliance as a Selling Point",
    desc: "Answer the hardest procurement question before it's asked.",
  },
  {
    code: "//C",
    title: "Per-Tenant Rulepacks",
    desc: "Each customer's rules enforced on their traffic.",
  },
  {
    code: "//D",
    title: "OEM and Resell",
    desc: "Embed Ironwall AI under your brand, with published API pricing to build against.",
  },
  {
    code: "//E",
    title: "Customer-facing AI",
    desc: "Every answer enforced before it reaches their clients.",
  },
  {
    code: "//F",
    title: "Faster Procurement",
    desc: "Evidence and documentation that shortens security review.",
  },
];

const PRODUCTS_USED = [
  { code: "//A", title: "Sentinel", role: "Enforcement model", href: "/security/sentinel" },
  { code: "//B", title: "Policy", role: "Rules & rulepacks", href: "/product/rules" },
  { code: "//C", title: "Guard", role: "Runtime gateway", href: "/product/firewall" },
  { code: "//D", title: "Command", role: "Live oversight", href: "/product/dashboard" },
  { code: "//E", title: "General", role: "Platform overview", href: "/product/overview" },
];

const CURL_SNIPPET = `curl -X POST https://api.ironwall.ai/v1/firewall/inspect \\
  -H "x-api-key: YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "body": "The fund has beaten the market every quarter.", "rulepack": "financial_services_client_communications" }'

# verdict: pass, rewrite, block, or escalate`;

export default function AiPlatformsVendorsContent() {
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
                    <div className="relative w-px h-[52px] 2xl:h-[64px] ml-[9px] my-1 bg-white/15">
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
            <span className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-3">
              Why It Matters
            </span>
            <h2 className="font-heading text-[34px] sm:text-[46px] md:text-[52px] 2xl:text-[62px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[780px] 2xl:max-w-[940px]">
              The hardest procurement question, answered.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
              {BUYER_CARDS.map((card) => (
                <div
                  key={card.code}
                  className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[6px] border border-white/[0.08] bg-[#1e1e1e] overflow-hidden flex flex-col">
                    <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-white/[0.07] bg-[#1b1b1b] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    </div>
                    <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-white/[0.07] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                      AI Platforms &amp; Vendors
                    </div>
                    <div className="px-4 2xl:px-5 py-3.5 2xl:py-4 border-b border-white/[0.07] flex items-baseline gap-2">
                      <span className="font-label text-[11px] 2xl:text-[12.5px] text-[#f3b23a] shrink-0">
                        {card.code}
                      </span>
                      <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-tight text-white/90 font-normal">
                        {card.title}
                      </h3>
                    </div>
                    <div className="h-[8px] w-full border-b border-white/[0.07] bg-[#1a1a1a]/60" />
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

          {/* ===== //02 HOW IT WORKS (Exact stacked horizontal cards + 9 amber down arrows matching Image 2) ===== */}
          <div id="how-it-works" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[46px] md:text-[52px] 2xl:text-[62px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[600px] 2xl:max-w-[740px]">
              One enforcement layer inside your product
            </h2>

            <div className="flex flex-col">
              {LAYER_CARDS.map((card, cardIdx) => {
                const padded = [...card.bullets];
                while (padded.length % 3 !== 0) padded.push("");
                return (
                  <React.Fragment key={card.code}>
                    <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                      <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden">
                        <div className="px-5 2xl:px-6 py-2 2xl:py-2.5 border-b border-[#2e2e2e] bg-[#212121] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                          AI Platforms &amp; Vendors
                        </div>
                        <div className="px-5 2xl:px-6 py-4 2xl:py-5 border-b border-[#2e2e2e] flex items-baseline gap-2.5">
                          <span className="font-label text-[11px] 2xl:text-[12.5px] text-[#f3b23a] shrink-0">
                            {card.code}
                          </span>
                          <h3 className="font-heading text-[24px] 2xl:text-[28px] leading-tight text-white/90 font-normal">
                            {card.title}
                          </h3>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3">
                          {padded.map((b, idx) => (
                            <div
                              key={`${card.code}-${idx}`}
                              className={`px-5 2xl:px-6 py-3.5 2xl:py-4 border-[#2e2e2e] flex items-center gap-2.5 font-label text-[13px] 2xl:text-[15px] text-white/65 min-h-[48px] 2xl:min-h-[56px] ${
                                idx < padded.length - 3 ? "border-b" : ""
                              } ${(idx + 1) % 3 !== 0 ? "sm:border-r" : ""} ${
                                idx < padded.length - 1 ? "border-b sm:border-b-0" : ""
                              } ${idx < padded.length - 3 ? "sm:border-b" : ""}`}
                            >
                              {b ? (
                                <>
                                  <span className="text-[#f3b23a] text-[12px] 2xl:text-[14px]">→</span>
                                  <span>{b}</span>
                                </>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {cardIdx < LAYER_CARDS.length - 1 && (
                      <div
                        aria-hidden="true"
                        className="py-5 2xl:py-6 grid grid-cols-9 text-center text-[#f3b23a]/80 font-label text-[14px] 2xl:text-[16px]"
                      >
                        {Array.from({ length: 9 }).map((_, i) => (
                          <span key={i}>↓</span>
                        ))}
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* ===== //03 CONTROLS ===== */}
          <div id="controls" className="scroll-mt-28">
            <span className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-3">
              Why Ironwall AI Enforces
            </span>
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-4 2xl:mb-5 max-w-[780px] 2xl:max-w-[940px]">
              Controls for high-volume AI output.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[740px] mb-10 2xl:mb-12">
              Ironwall AI applies policy enforcement to the outputs your agents,
              copilots, and applications generate.
            </p>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {CONTROLS.map((c, idx) => (
                  <div
                    key={c.code}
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

          {/* ===== //04 DEVELOPER IMPLEMENTATION (Exact staggered windows + glitch typing matching Image 2) ===== */}
          <div id="developer-api" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[44px] md:text-[50px] 2xl:text-[60px] leading-[1.06] tracking-[-0.02em] text-white font-normal max-w-[640px] 2xl:max-w-[780px] mb-6 2xl:mb-8">
              Add enforcement without rebuilding your AI stack.
            </h2>
            <Link
              href="/get-access"
              className="group inline-flex items-center gap-3 2xl:gap-4 h-[52px] 2xl:h-[60px] px-6 2xl:px-8 rounded-[4px] border border-white/[0.16] bg-[#1a1a1a] hover:border-[#f3b23a]/50 text-white text-[15px] 2xl:text-[17.5px] font-medium transition-colors mb-12 2xl:mb-14"
            >
              <span>Talk to an Engineer</span>
              <span className="inline-flex items-center justify-center w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </Link>

            {/* Staggered cURL + JSON Windows with Curved Dashed Amber Connectors (zero overlap) */}
            <div className="relative max-w-[980px] 2xl:max-w-[1160px] mb-12 2xl:mb-14 pt-2">
              {/* Top-left cURL Window */}
              <div className="relative z-20 w-full md:w-[540px] 2xl:w-[640px] p-[8px] rounded-[12px] border border-white/[0.06] bg-[#262626]">
                <div className="rounded-[8px] overflow-hidden border border-[#343434] bg-[#222222]">
                  <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#343434] bg-[#242424] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    </div>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.06em] text-white/40 hover:text-[#f3b23a] transition-colors cursor-pointer"
                    >
                      {copied ? "Copied" : "Copy"}
                    </button>
                  </div>
                  <pre className="p-4 sm:p-5 2xl:p-6 font-label text-[11px] 2xl:text-[13.5px] leading-[1.68] text-white/80 whitespace-pre-wrap break-words">
                    <code>
                      <span className="text-[#f3b23a]">curl</span> -X POST https://api.ironwall.ai/v1/firewall/inspect \{"\n"}
                      -H &quot;x-api-key: YOUR_API_KEY&quot; \{"\n"}
                      -H &quot;Content-Type: application/json&quot; \{"\n"}
                      -d &apos;&#123; &quot;body&quot;: &quot;The fund has beaten the market every quarter.&quot;, &quot;rulepack&quot;: &quot;financial_services_client_communications&quot; &#125;&apos;{"\n"}
                      <GlitchTypingSpan>
                        <span className="text-white/45"># verdict: pass, rewrite, block, or escalate</span>
                      </GlitchTypingSpan>
                    </code>
                  </pre>
                </div>
              </div>

              {/* Curved Dashed Amber Connector: Top-Right (cURL right edge -> JSON top border) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 110 175"
                fill="none"
                className="hidden md:block pointer-events-none absolute left-[539px] 2xl:left-[639px] top-[118px] 2xl:top-[136px] w-[108px] 2xl:w-[125px] h-[160px] 2xl:h-[185px] z-20"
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

              {/* Curved Dashed Amber Connector: Bottom-Left (cURL bottom border -> JSON left border) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                fill="none"
                className="hidden md:block pointer-events-none absolute left-[62px] 2xl:left-[75px] top-[236px] 2xl:top-[276px] w-[96px] 2xl:w-[110px] h-[110px] 2xl:h-[125px] z-20"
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

              {/* Bottom-right Staggered JSON Response Window (clean gap, no overlap) */}
              <div className="relative z-10 w-full md:w-[640px] 2xl:w-[760px] md:ml-[155px] 2xl:ml-[185px] mt-8 md:mt-[44px] 2xl:mt-[52px] p-[8px] rounded-[12px] border border-white/[0.06] bg-[#262626]">
                <div className="relative rounded-[8px] overflow-hidden border border-[#343434] bg-[#202020]">
                  <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#343434] bg-[#242424] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                    </div>
                  </div>
                  <pre className="p-5 sm:p-6 2xl:p-7 font-label text-[11.5px] 2xl:text-[13.5px] leading-[1.72] text-white/80 whitespace-pre-wrap break-words">
                    <code>
                      &#123;{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;verdict&quot;</span>: &quot;rewrite&quot;,{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;risk_level&quot;</span>: &quot;high&quot;,{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;violations&quot;</span>: [{"\n"}
                      {"    "}&#123;{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;rule_cited&quot;</span>: &quot;OWASP LLM01:2025&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;policy_match&quot;</span>: &quot;Direct Prompt Injection&quot;,{"\n"}
                      {"      "}<span className="text-[#f3b23a]">&quot;explanation&quot;</span>: &quot;The message implies guaranteed safety and performance.&quot;,{"\n"}
                      {"    "}&#125;{"\n"}
                      {"  "}],{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;suggested_fix&quot;</span>: &quot;The fund may be appropriate for certain investors depending on objectives, risk tolerance, and time horizon. Past performance does not guarantee future results.&quot;,{"\n"}
                      {"  "}<span className="text-[#f3b23a]">&quot;evidence_id&quot;</span>: &quot;evd_9x2f81&quot;,{"\n"}
                      &#125;
                    </code>
                  </pre>
                  <div className="absolute right-4 bottom-4 opacity-45 pointer-events-none">
                    <IronwallMark className="w-[14px] h-[14px] 2xl:w-4 2xl:h-4 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Before / After one call strip */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 rounded-[8px] border border-[#343434] bg-[#161616] divide-y md:divide-y-0 md:divide-x divide-[#2e2e2e] font-label text-[12px] 2xl:text-[14px]">
                <div className="p-5 2xl:p-6">
                  <span className="text-white/40 block mb-1.5">// Before</span>
                  <code className="text-white/75 break-all">
                    curl https://api.openai.com/v1/chat/completions
                  </code>
                </div>
                <div className="p-5 2xl:p-6">
                  <span className="text-[#f3b23a] block mb-1.5">
                    // Add one call before you ship the output
                  </span>
                  <code className="text-white/85 break-all">
                    curl https://api.ironwall.ai/v1/firewall/inspect -d &apos;&#123; &quot;body&quot;: &quot;...&quot;, &quot;rulepack&quot;: &quot;...&quot; &#125;&apos;
                  </code>
                </div>
              </div>
            </div>

            <div className="p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[6px] border border-[#343434] bg-[#1e1e1e] px-5 2xl:px-6 py-3.5 2xl:py-4 text-center font-label text-[10px] 2xl:text-[12px] uppercase tracking-[0.06em] text-white/60 leading-[1.6]">
                <span className="text-[#f3b23a] mr-2">•</span>
                For every team shipping AI agents, copilots, and chatbots in
                regulated environments.
                <span className="text-[#f3b23a] ml-2">•</span>
              </div>
            </div>
          </div>

          {/* ===== //05 BUILT FOR YOU ===== */}
          <div id="built-for-you" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10 2xl:mb-12 max-w-[780px] 2xl:max-w-[940px]">
              Built for the AI products regulated buyers are evaluating.
            </h2>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {BUILT_FOR_YOU.map((item, idx) => (
                  <div
                    key={item.code}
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
                        {item.code}
                      </span>
                      <h3 className="font-heading text-[21px] 2xl:text-[25px] leading-snug text-white/90 font-normal">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.55] text-white/55 pl-[24px] 2xl:pl-[28px]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //06 PRODUCTS USED (Redesigned rich interactive cards) ===== */}
          <div id="products-used" className="scroll-mt-28">
            <span className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-3">
              Ironwall AI Stack
            </span>
            <h2 className="font-heading text-[36px] md:text-[44px] 2xl:text-[54px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-3">
              Products Used
            </h2>
            <p className="text-[15.5px] 2xl:text-[18.5px] leading-[1.55] text-white/55 mb-9 2xl:mb-11 max-w-[560px] 2xl:max-w-[680px]">
              Every product connects through one runtime API  -  start with a
              single endpoint and expand as your customers require it.
            </p>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#181818] p-4 2xl:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 2xl:gap-4">
                {PRODUCTS_USED.map((p) => (
                  <Link
                    key={p.code}
                    href={p.href}
                    className="group rounded-[6px] border border-[#343434] bg-[#1f1f1f] hover:border-[#f3b23a]/45 hover:bg-[#242019] transition-all duration-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#2e2e2e] bg-[#222222] group-hover:bg-[#2b241a] transition-colors flex items-center justify-between font-label text-[10.5px] 2xl:text-[12px]">
                        <span className="text-[#f3b23a]">{p.code}</span>
                        <span className="w-[6px] h-[6px] rounded-full bg-white/20 group-hover:bg-[#f3b23a] transition-colors" />
                      </div>
                      <div className="px-4 2xl:px-5 pt-5 2xl:pt-6 pb-4 2xl:pb-5">
                        <h3 className="font-heading text-[24px] 2xl:text-[28px] leading-tight text-white/90 group-hover:text-white font-normal mb-1.5">
                          {p.title}
                        </h3>
                        <p className="font-label text-[11px] 2xl:text-[12.5px] text-white/45 group-hover:text-white/65 transition-colors">
                          {p.role}
                        </p>
                      </div>
                    </div>
                    <div className="px-4 2xl:px-5 py-3 2xl:py-3.5 border-t border-[#2e2e2e] flex items-center justify-between font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.06em] text-white/45 group-hover:text-[#f3b23a] transition-colors">
                      <span>Explore</span>
                      <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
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
