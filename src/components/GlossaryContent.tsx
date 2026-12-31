"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "ironwall-terms", code: "//01", label: "Ironwall Terms" },
  { id: "regulation-terms", code: "//02", label: "Threat Terms" },
  { id: "ai-terms", code: "//03", label: "AI Security" },
  { id: "explore-more", code: "//04", label: "Deep Dives" },
];

type Term = {
  term: string;
  def: string;
  href?: string;
};

const IRONWALL_TERMS: Term[] = [
  {
    term: "Sentinel 3.0",
    def: "Ironwall AI's purpose-built security model family for prompt-injection and leak detection.",
    href: "/security/sentinel",
  },
  {
    term: "Dashboard",
    def: "Live visibility across every alert, trace, redaction, and blocked request.",
    href: "/product/dashboard",
  },
  {
    term: "Inspect API",
    def: "Send any prompt, RAG document, or output and get a security verdict in milliseconds.",
    href: "/docs",
  },
  {
    term: "Firewall",
    def: "The inline runtime proxy that blocks attacks before they hit your LLM or tools.",
    href: "/product/firewall",
  },
  {
    term: "Rules",
    def: "Where your custom security, DLP, and tool-safety policies live.",
    href: "/product/rules",
  },
  {
    term: "Detection Pack",
    def: "A maintained bundle of rules covering one threat category like OWASP LLM01 or secret leaks.",
    href: "/product/rules",
  },
  {
    term: "Verdict",
    def: "The firewall's decision on a request: Allow, Redact, Block, or Quarantine.",
    href: "/product/overview",
  },
];

const REGULATION_TERMS: Term[] = [
  {
    term: "OWASP LLM01",
    def: "Prompt Injection: when untrusted input overrides a model's instructions or hijacks an agent's behavior.",
    href: "/teams/security",
  },
  {
    term: "Indirect RAG Poisoning",
    def: "Hidden instructions embedded inside PDFs, emails, tickets, or web pages retrieved by a RAG pipeline.",
    href: "/teams/ai-agents",
  },
  {
    term: "Data Exfiltration",
    def: "Attacks that trick a model into leaking secrets, system prompts, or user records via URLs, Markdown, or tool calls.",
    href: "/teams/security",
  },
  {
    term: "System Prompt Leakage",
    def: "OWASP LLM07: extracting hidden developer prompts, business logic, or internal tool schemas from a live app.",
    href: "/teams/ai-startups",
  },
  {
    term: "Tool Call Abuse",
    def: "When an agent invokes shell, SQL, email, or payment tools with attacker-controlled parameters.",
    href: "/teams/ai-agents",
  },
  {
    term: "NIST AI RMF",
    def: "A risk-management framework for mapping, measuring, and managing AI security and reliability risks.",
    href: "/teams/leadership",
  },
  {
    term: "MITRE ATLAS",
    def: "A knowledge base of adversary tactics and techniques specifically targeting machine learning and LLM systems.",
    href: "/teams/red-teams",
  },
  {
    term: "DLP Redaction",
    def: "Automatically masking API keys, tokens, SSNs, card numbers, and PHI before data leaves your environment.",
    href: "/teams/healthcare",
  },
];

const AI_TERMS: Term[] = [
  {
    term: "AI Firewall",
    def: "A real-time security layer that inspects prompts, context, outputs, and tool calls to block attacks and leaks.",
    href: "/product/overview",
  },
  {
    term: "Red-Teaming",
    def: "Automated adversarial testing that probes your LLMs and agents with thousands of jailbreaks and injections.",
    href: "/teams/red-teams",
  },
  {
    term: "LLM Gateway",
    def: "A proxy between your app and model providers handling routing, keys, rate limits, and inline firewall checks.",
    href: "/docs",
  },
  {
    term: "Zero Retention",
    def: "Security architecture where raw prompts and secrets are inspected in memory and never stored or trained on.",
    href: "/about/trust",
  },
  {
    term: "Encoded Jailbreak",
    def: "Attacks disguised using Base64, hex, homoglyphs, or translation tricks to slip past basic keyword filters.",
    href: "/security/benchmarks",
  },
  {
    term: "Runtime Defense",
    def: "Stopping attacks in the live request path in milliseconds instead of waiting for post-hoc log alerts.",
    href: "/glossary/what-is-an-ai-firewall-runtime",
  },
  {
    term: "Small Language Model (SLM)",
    def: "A fast, compact model trained for a single task. Sentinel 3.0 is an SLM built strictly for AI security.",
    href: "/security/sentinel",
  },
];

const EXPLORE_MORE = [
  {
    title: "What is an AI Firewall Runtime?",
    code: "//01",
    href: "/glossary/what-is-an-ai-firewall-runtime",
  },
  {
    title: "What is Real-Time Prompt Defense?",
    code: "//02",
    href: "/glossary/what-is-real-time-prompt-defense",
  },
  {
    title: "What is AI Red-Teaming?",
    code: "//03",
    href: "/glossary/what-is-ai-red-teaming",
  },
  {
    title: "What Are AI Guardrails?",
    code: "//04",
    href: "/glossary/what-are-ai-guardrails",
  },
];

function TermCard({ item }: { item: Term }) {
  const card = (
    <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
      {/* Top row: icon+title | empty #242424 fill cell */}
      <div className="grid grid-cols-[auto_1fr] items-stretch">
        <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 flex items-center gap-2.5 2xl:gap-3 border-r border-[#2e2e2e]">
          <img loading="lazy" decoding="async"
            src="/images/ironwall-mark.png"
            alt=""
            className="w-[14px] h-[14px] 2xl:w-[18px] 2xl:h-[18px] object-contain shrink-0"
          />
          <h3 className="font-heading text-[24px] 2xl:text-[28px] leading-[1.15] text-white/95 font-normal">
            {item.term}
          </h3>
        </div>
        <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
      </div>

      {/* Thin horizontal hairline divider bar */}
      <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />

      {/* Bottom row: description | optional orange square arrow button */}
      <div
        className={`grid items-stretch flex-1 ${
          item.href ? "grid-cols-1 md:grid-cols-[1fr_76px] 2xl:grid-cols-[1fr_88px]" : "grid-cols-1"
        }`}
      >
        <div
          className={`px-5 sm:px-6 2xl:px-7 py-5 sm:py-6 2xl:py-7 flex items-center ${
            item.href ? "md:border-r border-[#2e2e2e]" : ""
          }`}
        >
          <p className="text-[15.5px] sm:text-[16px] 2xl:text-[18.5px] leading-[1.55] text-white/65">{item.def}</p>
        </div>
        {item.href && (
          <div className="flex items-center justify-start md:justify-center px-5 py-4 md:p-4 bg-[#1a1a1a]/50 border-t md:border-t-0 md:border-l border-[#2e2e2e] md:ml-[6px]">
            <span className="md:hidden inline-flex items-center gap-2.5 h-[40px] px-4 rounded-[5px] bg-[#ff7114] text-black text-[13.5px] font-medium">
              <span>Learn more</span>
              <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[10px] leading-none">
                →
              </span>
            </span>
            <span className="hidden md:flex w-[40px] h-[40px] 2xl:w-[46px] 2xl:h-[46px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors items-center justify-center">
              <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-full bg-black text-white flex items-center justify-center text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02] flex">
      {item.href ? (
        <Link href={item.href} className="group w-full flex">
          {card}
        </Link>
      ) : (
        card
      )}
    </div>
  );
}

export default function GlossaryContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );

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
    <section className="relative w-full bg-[#222222] text-white pt-10 pb-20 md:pt-12 md:pb-24 2xl:pt-14 2xl:pb-28 px-2.5 sm:px-5 md:px-10 2xl:px-14 overflow-x-clip">
      {/* Exact reference background image (.glossary-bg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full"
      >
        <img loading="lazy" decoding="async"
          src="/images/glossary-bg.png"
          alt=""
          className="w-full md:min-w-[480px] max-w-none h-auto"
        />
      </div>
      <div className="relative z-10 max-w-[1380px] 2xl:max-w-[1680px] mx-auto space-y-24 md:space-y-44 2xl:space-y-52">
        {/* Featured Definition Card (Exact architectural double-line reference aligned to content column) */}
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] 2xl:grid-cols-[280px_1fr] gap-12 lg:gap-14 2xl:gap-20 items-start">
          <div className="hidden lg:block" />
          <div className="space-y-6">
            <div className="relative p-2 sm:p-4 md:p-7 2xl:p-9 rounded-[16px] 2xl:rounded-[18px] bg-[#191919]/95 border border-white/[0.06]">
              <Link
                href="/glossary/what-is-an-ai-firewall-runtime"
                className="relative z-10 group w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col"
              >
                {/* Top row: icon+title | empty #242424 cell */}
                <div className="grid grid-cols-[auto_1fr] items-stretch">
                  <div className="px-4 sm:px-6 2xl:px-7 py-4 2xl:py-5 flex items-center gap-2.5 sm:gap-3 border-r border-[#2e2e2e]">
                    <img loading="lazy" decoding="async"
                      src="/images/ironwall-mark.png"
                      alt=""
                      className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] 2xl:w-[22px] 2xl:h-[22px] object-contain shrink-0"
                    />
                    <h2 className="font-heading text-[21px] sm:text-[29px] 2xl:text-[36px] leading-tight text-white/95 font-normal">
                      What is an AI Firewall Runtime?
                    </h2>
                  </div>
                  <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                </div>

                {/* Thin horizontal hairline divider bar */}
                <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />

                {/* Bottom row: description | orange square arrow button */}
                <div className="grid grid-cols-1 md:grid-cols-[1fr_86px] 2xl:grid-cols-[1fr_100px] items-stretch">
                  <div className="px-5 sm:px-6 2xl:px-7 py-5 sm:py-6 2xl:py-7 flex items-center md:border-r border-[#2e2e2e]">
                    <p className="text-[15.5px] sm:text-[17px] 2xl:text-[20px] leading-[1.6] text-white/65 max-w-[780px] 2xl:max-w-[920px]">
                      An AI firewall runtime sits directly in the path of your
                      LLMs and agents, inspecting every prompt, document, and
                      tool call to Allow, Redact, Block, or Quarantine threats
                      in milliseconds before they execute.
                    </p>
                  </div>
                  <div className="flex items-center justify-start md:justify-center px-5 py-4 md:p-4 bg-[#1a1a1a]/50 border-t md:border-t-0 md:border-l border-[#2e2e2e] md:ml-[6px]">
                    <span className="md:hidden inline-flex items-center gap-2.5 h-[40px] px-4 rounded-[5px] bg-[#ff7114] text-black text-[13.5px] font-medium">
                      <span>Learn more</span>
                      <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[10px] leading-none">
                        →
                      </span>
                    </span>
                    <span className="hidden md:flex w-[36px] h-[36px] 2xl:w-[44px] 2xl:h-[44px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors items-center justify-center">
                      <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-full bg-black text-white flex items-center justify-center text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
              {/* Bottom fade overlay matching /docs hero card */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-x-[1px] -bottom-[1px] h-[110px] z-30"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(34,34,34,0) 0%, rgba(34,34,34,0.35) 35%, rgba(34,34,34,0.85) 75%, #222222 100%)",
                }}
              />
            </div>
          </div>
        </div>

        {/* Sticky Left TOC + Terms */}
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] 2xl:grid-cols-[280px_1fr] gap-12 lg:gap-14 2xl:gap-20 items-start">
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
                        className={`font-label text-[11px] 2xl:text-[12.5px] font-medium ${isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                          }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`font-heading text-[17px] 2xl:text-[20px] leading-snug transition-colors ${isActive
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
                      <div className="relative w-px h-[48px] 2xl:h-[60px] ml-[9px] 2xl:ml-[10px] my-1 bg-white/15">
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

          <div className="min-w-0 w-full space-y-24 2xl:space-y-32">
            {/* //01 Ironwall Terms */}
            <div id="ironwall-terms" className="scroll-mt-28">
              <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                Ironwall AI Terms
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal mb-8 2xl:mb-10">
                The platform, one term at a time.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                {IRONWALL_TERMS.map((item) => (
                  <TermCard key={item.term} item={item} />
                ))}
              </div>
            </div>

            {/* //02 Threat Terms */}
            <div id="regulation-terms" className="scroll-mt-28">
              <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                Threat Terms
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal mb-8 2xl:mb-10">
                The attacks and frameworks we cover.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                {REGULATION_TERMS.map((item) => (
                  <TermCard key={item.term} item={item} />
                ))}
              </div>
            </div>

            {/* //03 AI Security Terms */}
            <div id="ai-terms" className="scroll-mt-28">
              <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                AI Security
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal mb-8 2xl:mb-10">
                The vocabulary of runtime defense.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                {AI_TERMS.map((item) => (
                  <TermCard key={item.term} item={item} />
                ))}
              </div>
            </div>

            {/* //04 Explore More Terms */}
            <div id="explore-more" className="scroll-mt-28">
              <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                Glossary Resources
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal mb-8 2xl:mb-10">
                Explore More Terms
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 2xl:gap-5">
                {EXPLORE_MORE.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex"
                  >
                    <div className="w-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] group-hover:border-[#f3b23a]/40 transition-colors overflow-hidden grid grid-cols-1 md:grid-cols-[1fr_76px] 2xl:grid-cols-[1fr_88px] items-stretch">
                      <div className="px-5 sm:px-6 2xl:px-7 py-5 2xl:py-6 flex flex-row items-baseline gap-2.5 md:border-r border-[#2e2e2e]">
                        <span className="font-label text-[10.5px] 2xl:text-[12px] text-[#f3b23a] shrink-0">
                          {item.code}
                        </span>
                        <span className="font-heading text-[21px] sm:text-[22px] 2xl:text-[26px] text-white font-normal leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <div className="flex items-center justify-start md:justify-center px-5 py-3.5 md:p-4 bg-[#1a1a1a]/50 border-t md:border-t-0 md:border-l border-[#2e2e2e] md:ml-[6px]">
                        <span className="md:hidden inline-flex items-center gap-2.5 h-[38px] px-4 rounded-[5px] bg-[#ff7114] text-black text-[13px] font-medium">
                          <span>Learn more</span>
                          <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[10px] leading-none">
                            →
                          </span>
                        </span>
                        <span className="hidden md:flex w-[34px] h-[34px] 2xl:w-[40px] 2xl:h-[40px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors items-center justify-center shrink-0">
                          <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-full bg-black text-white flex items-center justify-center text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                            →
                          </span>
                        </span>
                      </div>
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
