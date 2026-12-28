"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "zerodrift-terms", code: "//01", label: "ZeroDrift Terms" },
  { id: "regulation-terms", code: "//02", label: "Regulation Terms" },
  { id: "ai-terms", code: "//03", label: "AI Terms" },
  { id: "explore-more", code: "//04", label: "Explore More" },
];

type Term = {
  term: string;
  def: string;
  href?: string;
};

const ZERODRIFT_TERMS: Term[] = [
  {
    term: "Anchor",
    def: "The compliance enforcement model family.",
    href: "/model/anchor",
  },
  {
    term: "Command",
    def: "Live oversight of every verdict.",
    href: "/platform/command",
  },
  {
    term: "Enforcement API",
    def: "Send any AI output, get a verdict.",
    href: "/developers",
  },
  {
    term: "Guard",
    def: "Enforcement where AI communicates.",
    href: "/platform/guard",
  },
  {
    term: "Policy",
    def: "Where your company's rules live.",
    href: "/platform/policy",
  },
  {
    term: "Rulepack",
    def: "A pre-built, maintained set of enforceable rules for one regulation area.",
    href: "/platform/policy",
  },
  {
    term: "Verdict",
    def: "The runtime's decision on a message: pass, fix, block, or escalate.",
    href: "/platform/overview",
  },
];

const REGULATION_TERMS: Term[] = [
  {
    term: "FINRA 2210",
    def: "FINRA's rule on communications with the public. Every retail communication from a broker-dealer must be fair, balanced, and not misleading: no promissory language, no exaggerated claims, no performance projections.",
    href: "/solutions/financial-services/broker-dealers",
  },
  {
    term: "FINRA 3110 (Supervision)",
    def: "Requires broker-dealers to maintain a supervisory system, including written procedures and review of correspondence and internal communications. Supervision covers an AI-drafted message the same as a human one.",
    href: "/solutions/financial-services/broker-dealers",
  },
  {
    term: "Off-channel communications",
    def: "Business communications sent over channels a company does not capture or supervise, such as personal text, WhatsApp, or an unapproved AI tool. U.S. regulators have levied more than $2.8 billion in penalties for it since 2021.",
    href: "/solutions/financial-services",
  },
  {
    term: "Reg BI",
    def: "The SEC's Regulation Best Interest. When a broker-dealer recommends a security or strategy to a retail customer, the recommendation must be in the customer's best interest, with disclosure, care, and conflict-of-interest obligations attached.",
    href: "/solutions/financial-services/wealth-management",
  },
  {
    term: "SEC 17a-4",
    def: "The SEC's recordkeeping rule for broker-dealers. Business communications must be retained in a compliant, tamper-evident format and produced on request. Most off-channel communications fines cite it.",
    href: "/solutions/financial-services/broker-dealers",
  },
  {
    term: "SEC Marketing Rule",
    def: "Advisers Act Rule 206(4)-1. Governs how registered investment advisers advertise: no untrue or unsubstantiated statements, strict rules on presenting performance, and conditions on testimonials and endorsements.",
    href: "/solutions/financial-services/asset-managers",
  },
  {
    term: "UDAAP",
    def: "Unfair, Deceptive, or Abusive Acts or Practices, enforced by the CFPB under Dodd-Frank. Applies to any consumer-facing financial communication, including an AI chatbot's answer about a fee or a rate.",
    href: "/solutions/financial-services/banks",
  },
  {
    term: "HIPAA marketing rules",
    def: "The HIPAA Privacy Rule limits how protected health information is used for marketing. Most marketing communications need written patient authorization, and paid promotion has to disclose the payment.",
    href: "/solutions/healthcare",
  },
];

const AI_TERMS: Term[] = [
  {
    term: "AI guardrails",
    def: "Filters and classifiers wrapped around a model's inputs and outputs to catch unsafe or off-policy content. Guardrails detect and flag. They do not read a regulation, and they do not fix the message.",
    href: "/platform/overview",
  },
  {
    term: "Examiner-ready evidence",
    def: "A record of an enforcement decision a regulator can review as-is: the message, the rule cited, the verdict, any fix, and the timestamp. Produced at the moment of enforcement, not reconstructed later.",
    href: "/platform/command",
  },
  {
    term: "LLM gateway",
    def: "A proxy between an application and its model providers. It handles routing, keys, logging, rate limits, and pattern-based redaction. A gateway can mask a phone number. It cannot tell whether a sentence violates the Marketing Rule.",
    href: "/developers",
  },
  {
    term: "MNPI",
    def: "Material nonpublic information: facts about a company or security that a reasonable investor would act on and that are not yet public. Sending it outside an information barrier can be insider trading, whether a person or a model wrote the message.",
    href: "/solutions/financial-services",
  },
  {
    term: "Prompt injection",
    def: "An attack that hides instructions inside a model's input, such as a document or web page, to make the model ignore its rules. An enforcement runtime enforces the output, so a hijacked model's message still has to pass before it ships.",
    href: "/solutions/ai-agents-copilots",
  },
  {
    term: "Runtime enforcement",
    def: "Applying written rules to AI behavior while it happens, in the request path, instead of in a review queue or an archive afterward. This is the market category ZeroDrift operates in.",
    href: "/glossary/what-is-an-enforcement-runtime",
  },
  {
    term: "Small language model (SLM)",
    def: "A language model with a fraction of a frontier model's size, post-trained for one job. It is faster and cheaper per call, and more accurate inside its domain. Anchor is an SLM.",
    href: "/model/anchor",
  },
];

const EXPLORE_MORE = [
  {
    title: "What is an Enforcement Runtime?",
    code: "//01",
    href: "/glossary/what-is-an-enforcement-runtime",
  },
  {
    title: "What is Real-Time AI Compliance?",
    code: "//02",
    href: "/glossary/what-is-real-time-ai-compliance",
  },
  {
    title: "What is AI Enforcement?",
    code: "//03",
    href: "/glossary/what-is-ai-enforcement",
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
        <div className="px-5 py-3.5 flex items-center gap-2.5 border-r border-[#2e2e2e]">
          <img
            src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
            alt=""
            className="w-[14px] h-[14px] object-contain shrink-0"
          />
          <h3 className="font-heading text-[24px] leading-[1.15] text-white/95 font-normal">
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
          item.href ? "grid-cols-[1fr_76px]" : "grid-cols-1"
        }`}
      >
        <div
          className={`px-6 py-6 flex items-center ${
            item.href ? "border-r border-[#2e2e2e]" : ""
          }`}
        >
          <p className="text-[16px] leading-[1.55] text-white/65">{item.def}</p>
        </div>
        {item.href && (
          <div className="flex items-center justify-center p-4 bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]">
            <span className="w-[40px] h-[40px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors flex items-center justify-center">
              <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[11px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </span>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex">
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
    <section className="relative w-full bg-[#222222] text-white pt-12 pb-20 md:pt-12 md:pb-24 px-5 md:px-10 overflow-x-clip">
      {/* Exact reference background image (.glossary-bg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full"
      >
        <img
          src="/images/glossary-bg.png"
          alt=""
          className="w-full min-w-[480px] max-w-none h-auto"
        />
      </div>
      <div className="relative z-10 max-w-[1380px] mx-auto space-y-24 md:space-y-44">
        {/* Featured Definition Card (Exact architectural double-line reference aligned to content column) */}
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-12 lg:gap-14 items-start">
          <div className="hidden lg:block" />
          <div className="space-y-6">
            <div className="relative p-6 md:p-7 rounded-[16px] bg-[#191919]/95 border border-white/[0.06]">
              <Link
                href="/glossary/what-is-an-enforcement-runtime"
                className="relative z-10 group w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col"
              >
                {/* Top row: icon+title | empty #242424 cell */}
                <div className="grid grid-cols-[auto_1fr] items-stretch">
                  <div className="px-6 py-4 flex items-center gap-3 border-r border-[#2e2e2e]">
                    <img
                      src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                      alt=""
                      className="w-[18px] h-[18px] object-contain shrink-0"
                    />
                    <h2 className="font-heading text-[26px] sm:text-[29px] leading-tight text-white/95 font-normal">
                      What is an Enforcement Runtime?
                    </h2>
                  </div>
                  <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                </div>

                {/* Thin horizontal hairline divider bar */}
                <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />

                {/* Bottom row: description | orange square arrow button */}
                <div className="grid grid-cols-[1fr_86px] items-stretch">
                  <div className="px-6 py-6 flex items-center border-r border-[#2e2e2e]">
                    <p className="text-[17px] leading-[1.6] text-white/65 max-w-[780px]">
                      An enforcement runtime is infrastructure that sits in the
                      send path of AI systems and enforces written rules on every
                      output: it passes, fixes, blocks, or escalates each message
                      before delivery, and logs the decision as evidence.
                    </p>
                  </div>
                  <div className="flex items-center justify-center p-4 bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]">
                    <span className="w-[36px] h-[36px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors flex items-center justify-center">
                      <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[11px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
              {/* Bottom fade overlay matching /developers hero card */}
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
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-12 lg:gap-14 items-start">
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
                      <div className="relative w-px h-[48px] ml-[9px] my-1 bg-white/15">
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

          <div className="min-w-0 w-full space-y-24">
            {/* //01 ZeroDrift Terms */}
            <div id="zerodrift-terms" className="scroll-mt-28">
              <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                ZeroDrift Terms
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] leading-[1.06] text-white font-normal mb-8">
                The platform, one term at a time.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ZERODRIFT_TERMS.map((item) => (
                  <TermCard key={item.term} item={item} />
                ))}
              </div>
            </div>

            {/* //02 Regulation Terms */}
            <div id="regulation-terms" className="scroll-mt-28">
              <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                Regulation Terms
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] leading-[1.06] text-white font-normal mb-8">
                The rules the runtime enforces.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {REGULATION_TERMS.map((item) => (
                  <TermCard key={item.term} item={item} />
                ))}
              </div>
            </div>

            {/* //03 AI Terms */}
            <div id="ai-terms" className="scroll-mt-28">
              <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                AI Terms
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] leading-[1.06] text-white font-normal mb-8">
                The vocabulary of enforcement.
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {AI_TERMS.map((item) => (
                  <TermCard key={item.term} item={item} />
                ))}
              </div>
            </div>

            {/* //04 Explore More Terms */}
            <div id="explore-more" className="scroll-mt-28">
              <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                Glossary Resources
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] leading-[1.06] text-white font-normal mb-8">
                Explore More Terms
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {EXPLORE_MORE.map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    className="group p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex"
                  >
                    <div className="w-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] group-hover:border-[#f3b23a]/40 transition-colors overflow-hidden grid grid-cols-[1fr_76px] items-stretch">
                      <div className="px-6 py-5 flex flex-row items-baseline gap-2.5 border-r border-[#2e2e2e]">
                        <span className="font-label text-[10.5px] text-[#f3b23a] shrink-0">
                          {item.code}
                        </span>
                        <span className="font-heading text-[22px] text-white font-normal leading-snug">
                          {item.title}
                        </span>
                      </div>
                      <div className="flex items-center justify-center p-4 bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]">
                        <span className="w-[34px] h-[34px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors flex items-center justify-center shrink-0">
                          <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[11px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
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
