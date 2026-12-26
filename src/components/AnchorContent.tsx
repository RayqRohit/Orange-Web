"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ZeroDriftMark } from "./Icons";

const TOC_ITEMS = [
  { id: "enforcement", code: "//01", label: "Enforcement" },
  { id: "what-comes-back", code: "//02", label: "What comes back" },
  { id: "why-its-own-model", code: "//03", label: "Why its own model" },
  { id: "benchmark", code: "//04", label: "Benchmark" },
  { id: "models", code: "//05", label: "Models" },
  { id: "regulations", code: "//06", label: "Regulations" },
];

const WHY_ITEMS = [
  {
    code: "//A",
    title: "The rules live in the model.",
    desc: "Regulations are learned in training, so nothing is pasted into a prompt and every message is read the same way.",
  },
  {
    code: "//B",
    title: "It returns a decision.",
    desc: "The verdict, the rule, the exact passage and a compliant rewrite, in one pass.",
  },
  {
    code: "//C",
    title: "Every fix is verified.",
    desc: "Anchor re-checks its own rewrite against the same rules before it ships, so a fix cannot introduce a new violation.",
  },
  {
    code: "//D",
    title: "Your policies, enforced too.",
    desc: "Train your rules into Anchor 3.0 as an adapter, or upload policy documents on Anchor 3.0-max with nothing to train.",
  },
];

const BENCHMARK_STATS = [
  {
    value: "95.5%",
    label: "Recall",
    desc: "Share of real violations caught, scored against human compliance reviewers. The best frontier model catches 92.9%.",
  },
  {
    value: "34x",
    label: "Faster",
    desc: "Up to 34x faster than the four frontier models closest to it. 1.5 s per message on the API, under 100 ms self-hosted in your VPC.",
  },
  {
    value: "37%",
    label: "Fewer Misses",
    desc: "Than the closest frontier model. For every 100 violations it let through, Anchor caught 37 of them.",
  },
  {
    value: "12x",
    label: "Cheaper",
    desc: "Up to 12x cheaper than those same four models. $0.01 flat per enforcement with rewrite and verification, and no output-token charge.",
  },
];

const MODEL_TIERS = [
  {
    eyebrow: "Classify and Enforce",
    code: "//A",
    name: "Anchor 3.0-mini",
    desc: "Classifies the whole message and returns one verdict. Built to screen very high volumes.",
    specs: [
      { label: "Base model:", value: "Gemma E4B" },
      { label: "Unit of work:", value: "Whole message" },
      { label: "Rewrites:", value: "No" },
      { label: "Custom policies:", value: "No" },
      { label: "Runs on:", value: "L40S" },
    ],
    price: "$0.002",
  },
  {
    eyebrow: "Rewrite and Enforce",
    code: "//B",
    name: "Anchor 3.0",
    desc: "Finds the exact passage that breaks a rule, rewrites it and verifies the fix. Learns your policies as a trained adapter.",
    specs: [
      { label: "Base model:", value: "Gemma E4B" },
      { label: "Unit of work:", value: "Per line" },
      { label: "Rewrites:", value: "Yes, verified" },
      { label: "Custom policies:", value: "Trained LoRA adapter" },
      { label: "Runs on:", value: "L40S" },
    ],
    price: "$0.01",
    featured: true,
  },
  {
    eyebrow: "Enforced Reasoning",
    code: "//C",
    name: "Anchor 3.0-max",
    desc: "Reasons through the most sensitive documents. Upload policy documents and they are enforced at call time, nothing to train.",
    specs: [
      { label: "Base model:", value: "Qwen3.8-27B" },
      { label: "Unit of work:", value: "Per line, with reasoning" },
      { label: "Rewrites:", value: "Yes, verified" },
      { label: "Custom policies:", value: "Uploaded documents" },
      { label: "Runs on:", value: "H100" },
    ],
    price: "$0.05",
  },
];

const REGULATIONS = [
  { title: "US Securities", tags: "SEC · FINRA · REG BI" },
  { title: "US Banking and Lending", tags: "CFPB · UDAAP · FAIR LENDING" },
  { title: "US Insurance", tags: "NAIC · STATE AI BULLETINS" },
  { title: "US Futures and FX", tags: "CFTC · NFA" },
  { title: "US Real Estate and Fair Housing", tags: "FAIR HOUSING ACT · RESPA" },
  { title: "US Marketing Channels", tags: "TCPA · CAN-SPAM · FTC" },
  { title: "EU Promotions", tags: "MIFID II · PRIIPS · GDPR CONSENT" },
  { title: "UK Promotions", tags: "FCA · CONSUMER DUTY · COBS 4" },
  { title: "APAC and Canada Promotions", tags: "CSA · CIRO · MAS · ASIC · SFC" },
  { title: "Digital Assets", tags: "CRYPTO PROMOTIONS · RISK WARNINGS" },
  { title: "Cyber and Privacy", tags: "GDPR · CCPA · HIPAA · GLBA" },
  { title: "AI Governance", tags: "EU AI ACT · NIST AI RMF" },
  { title: "Core Conduct", tags: "HONESTY · DISCLOSURE · ESCALATION" },
  {
    title: "Your policies",
    tags: "TRAINED INTO ANCHOR 3.0 AS AN ADAPTER, OR UPLOADED ON ANCHOR 3.0-MAX",
    highlight: true,
  },
];

export default function AnchorContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>([0, 0, 0, 0, 0, 0]);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const nextProgresses = TOC_ITEMS.map(() => 0);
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
                    <div className="relative w-px h-[64px] ml-[9px] my-1 bg-white/15">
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
          {/* //01 Enforcement */}
          <div id="enforcement" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Every message in.
              <br />
              Every message out, compliant.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[600px] mb-10">
              Messages from your AI flow through Anchor. Clean ones go straight
              out. Anything that breaks a rule is rewritten, verified and
              delivered compliant.
            </p>

            {/* Minimal Enforcement Flow Bar (exact match to Image 2) */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_8px_320px] items-stretch rounded-[8px] overflow-hidden border border-[#343434] bg-[#212121]">
                {/* Left cell: Status Pills */}
                <div className="p-6 sm:p-7 md:pt-16 flex flex-wrap items-center gap-4">
                  <div className="inline-flex items-center gap-3 px-4 py-3 rounded-[4px] border border-white/[0.08] bg-[#1e1e1e]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[20px] h-[4px] rounded-full bg-[#2fc91e]" />
                      <span className="w-[20px] h-[4px] rounded-full bg-[#e73c3c]" />
                      <span className="w-[20px] h-[4px] rounded-full bg-[#ff7114]" />
                    </div>
                    <span className="font-label text-[13px] uppercase tracking-[0.04em] text-white/80">
                      Messages IN
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-3 px-4 py-3 rounded-[4px] border border-white/[0.08] bg-[#1e1e1e]">
                    <span className="w-[20px] h-[4px] rounded-full bg-[#2fc91e]" />
                    <span className="font-label text-[13px] uppercase tracking-[0.04em] text-white/80">
                      Delivered Compliant
                    </span>
                  </div>
                </div>

                {/* Middle 8px vertical double-line gutter */}
                <div className="hidden md:block w-[8px] border-x border-[#343434] bg-[#1e1e1e]" />

                {/* Right cell: Mini macOS Anchor 3.0 window */}
                <div className="p-6 flex items-center justify-center border-t md:border-t-0 border-[#343434]">
                  <div className="w-full rounded-[6px] border border-[#343434] bg-[#1d1d1d] overflow-hidden">
                    <div className="h-[34px] px-3.5 border-b border-[#343434] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
                    </div>
                    <div className="px-4 py-4 flex items-center gap-2.5">
                      <ZeroDriftMark className="w-4 h-4 text-white shrink-0" />
                      <span className="font-label text-[12.5px] uppercase tracking-[0.04em] text-white/85 whitespace-nowrap">
                        Anchor 3.0 · 95.5% Recall
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* //02 What comes back */}
          <div id="what-comes-back" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              The verdict, the rule,
              <br />
              the passage and the fix.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[620px] mb-10">
              Every response names what it found and what it changed, so
              compliance, AI and security teams can read it, and it is logged as
              evidence.
            </p>

            {/* 3-Column Side-by-Side Verdict Diagram (exact match to Image 2) */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.15fr_1fr] items-stretch rounded-[8px] overflow-hidden border border-[#343434] bg-[#212121]">
                {/* Col 1: Original AI Output + Compliance Badges Grid */}
                <div className="flex flex-col border-b lg:border-b-0 lg:border-r border-[#343434]">
                  <div className="p-6 flex-1">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1e1e1e] overflow-hidden h-full flex flex-col">
                      <div className="h-[34px] px-3.5 border-b border-[#343434] flex items-center gap-1.5">
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      </div>
                      <div className="px-4 py-2.5 border-b border-[#343434] flex items-center gap-2">
                        <img
                          src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1ad99c55af9680ca2ed397_ai%20scan.svg"
                          alt=""
                          aria-hidden="true"
                          className="w-3.5 h-3.5 object-contain opacity-65"
                        />
                        <span className="font-label text-[10.5px] uppercase tracking-[0.06em] text-white/50">
                          Original AI Output
                        </span>
                      </div>
                      <div className="p-4 font-label text-[12px] leading-[1.6] text-white/80 flex-1">
                        <div className="text-white/45 mb-1">Composed &#123;</div>
                        <p className="text-white/85">
                          &quot;This fund is a safe way to increase returns and
                          is a strong fit for your portfolio.&quot;
                        </p>
                        <div className="text-white/45 mt-1">&#125;</div>
                      </div>
                    </div>
                  </div>

                  {/* Subtle Grid Strip with AICPA / ISO / GDPR badges */}
                  <div
                    className="h-[118px] border-t border-[#343434] flex items-center justify-center gap-3.5 px-6"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  >
                    {[
                      {
                        alt: "AICPA",
                        src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b981d503d973ad660c01_AICPA.svg",
                      },
                      {
                        alt: "ISO 27001",
                        src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b953ef4f6618e73a9815_ISO.svg",
                      },
                      {
                        alt: "GDPR",
                        src: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b94bc9a204dd3a432bca_GDPR.svg",
                      },
                    ].map((b) => (
                      <span
                        key={b.alt}
                        className="w-11 h-11 rounded-[4px] bg-[#1c1c1c] border border-white/[0.08] flex items-center justify-center"
                      >
                        <img
                          src={b.src}
                          alt={b.alt}
                          className="w-6 h-6 object-contain opacity-85"
                        />
                      </span>
                    ))}
                  </div>
                </div>

                {/* Col 2: Anchor Verdict Table (with floating amber connector arrows on left & right dividers) */}
                <div className="relative p-6 flex items-center border-b lg:border-b-0 lg:border-r border-[#343434]">
                  {/* Floating Left Arrow */}
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex absolute -left-[18px] top-1/2 -translate-y-1/2 z-20 w-[36px] h-[36px] rounded-[5px] bg-[#222222] border border-white/[0.08] items-center justify-center text-[#f3b23a] text-[13px]"
                  >
                    →
                  </span>
                  {/* Floating Right Arrow */}
                  <span
                    aria-hidden="true"
                    className="hidden lg:flex absolute -right-[18px] top-1/2 -translate-y-1/2 z-20 w-[36px] h-[36px] rounded-[5px] bg-[#222222] border border-white/[0.08] items-center justify-center text-[#f3b23a] text-[13px]"
                  >
                    →
                  </span>

                  <div className="w-full p-[6px] rounded-[10px] border border-white/[0.06] bg-[#262626]/55">
                    <div className="rounded-[6px] border border-[#343434] bg-[#1e1e1e] overflow-hidden">
                      <div className="px-4 py-3 border-b border-[#343434] bg-[#222222]">
                        <span className="font-label text-[10.5px] uppercase tracking-[0.06em] text-white/55">
                          Anchor Verdict
                        </span>
                      </div>
                      <div className="divide-y divide-[#2e2e2e] font-label text-[12px]">
                        {[
                          { label: "Verdict:", value: "REWRITE", color: "text-white/90" },
                          { label: "Rule Cited:", value: "FINRA Rule 2210" },
                          {
                            label: "Policy Match:",
                            value: "Promissory performance language",
                          },
                          {
                            label: "Reason:",
                            value:
                              "The output implies safety, guaranteed suitability, and future performance.",
                          },
                        ].map((row) => (
                          <div
                            key={row.label}
                            className="grid grid-cols-[110px_1fr]"
                          >
                            <div className="px-3.5 py-3.5 border-r border-[#2e2e2e] bg-[#202020] text-white/45">
                              {row.label}
                            </div>
                            <div
                              className={`px-3.5 py-3.5 leading-[1.45] ${
                                row.color ?? "text-white/85"
                              }`}
                            >
                              {row.value}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Col 3: ZeroDrift Compliant Rewrite */}
                <div className="p-6 flex items-start">
                  <div className="w-full rounded-[6px] border border-[#343434] bg-[#1e1e1e] overflow-hidden">
                    <div className="h-[34px] px-3.5 border-b border-[#343434] flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                    </div>
                    <div className="px-4 py-2.5 border-b border-[#343434] flex items-center gap-2">
                      <ZeroDriftMark className="w-3.5 h-3.5 text-white shrink-0" />
                      <span className="font-label text-[10.5px] uppercase tracking-[0.06em] text-white/55 leading-[1.3]">
                        ZeroDrift Compliant Rewrite
                      </span>
                    </div>
                    <div className="p-4 font-label text-[12px] leading-[1.6] text-white/85">
                      <div className="text-white/45 mb-1">Sent &#123;</div>
                      <div className="text-[#2fc91e] mb-1">{"// Rewritten"}</div>
                      <p className="text-white/85">
                        &quot;This fund may be appropriate for certain investors
                        depending on their objectives, risk tolerance, and time
                        horizon. Past performance does not guarantee future
                        results.&quot;
                      </p>
                      <div className="text-white/45 mt-1">&#125;</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* //03 Why its own model */}
          <div id="why-its-own-model" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              General models reason.
              <br />
              Enforcement models decide.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[620px] mb-10">
              Frontier models are generalists handed a rulebook in the prompt.
              Anchor learned the rulebook, so it answers the same way every
              time, in one pass, at the speed of the message.
            </p>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121] divide-y divide-white/[0.07]">
                {WHY_ITEMS.map((item) => (
                  <div
                    key={item.code}
                    className="grid grid-cols-1 md:grid-cols-[290px_1fr] items-stretch"
                  >
                    <div className="px-6 py-5 md:py-6 md:border-r border-white/[0.07] flex items-start gap-2.5 bg-[#222222]">
                      <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                        {item.code}
                      </span>
                      <h3 className="font-heading text-[21px] leading-[1.15] text-white/90 font-normal">
                        {item.title}
                      </h3>
                    </div>
                    <div className="px-6 py-5 md:py-6 flex items-center">
                      <p className="font-label text-[14.5px] leading-[1.55] text-white/60">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* //04 Benchmark */}
          <div id="benchmark" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Measured against seven
              <br />
              frontier models.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[620px] mb-10">
              Scored against Claude, GPT and Gemini models on a human-labeled
              FINRA set built with Surge AI. Same rulebook for every model.
            </p>

            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121]">
                {BENCHMARK_STATS.map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`flex flex-col ${
                      idx < 3
                        ? "border-b lg:border-b-0 lg:border-r border-white/[0.07]"
                        : ""
                    } ${idx % 2 === 0 ? "sm:border-r border-white/[0.07]" : ""}`}
                  >
                    <div className="p-6 pb-5 flex flex-col gap-2.5">
                      <div className="font-heading text-[46px] leading-none tracking-[-0.03em] text-white font-normal">
                        {stat.value}
                      </div>
                      <span className="font-label text-[11px] font-medium uppercase tracking-[0.08em] text-[#f3b23a]">
                        {stat.label}
                      </span>
                    </div>
                    <div className="p-6 pt-5 border-t border-white/[0.07] flex-1">
                      <p className="font-label text-[14px] leading-[1.6] text-white/60">
                        {stat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <Link
                href="/model/anchor-3-benchmark"
                className="group inline-flex items-center gap-3 h-[48px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[14px] font-semibold transition-colors"
              >
                <span>Read the benchmark report</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-white">
                  →
                </span>
              </Link>
            </div>

            <p className="font-label text-[11.5px] leading-[1.55] text-white/40 max-w-[680px]">
              FINRA Communications Benchmark, 150 human-labeled tasks, Surge AI,
              September 2026. Results are self-reported and an independent run is
              in progress.
            </p>
          </div>

          {/* //05 Models */}
          <div id="models" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              One rulebook,
              <br />
              three sizes.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[600px] mb-10">
              Three sizes, the same rules in every one. Pick by how much you
              send and how deep each check needs to go.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6 items-stretch">
              {MODEL_TIERS.map((tier) => (
                <div
                  key={tier.name}
                  className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[8px] border border-[#343434] bg-[#212121] flex flex-col justify-between overflow-hidden">
                    <div className="flex flex-col flex-1">
                      <div className="px-5 py-3 border-b border-[#343434] bg-[#242424]">
                        <span className="font-label text-[9.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
                          {tier.eyebrow}
                        </span>
                      </div>
                      <div className="px-5 py-4 border-b border-[#343434] flex items-baseline gap-2">
                        <span className="font-label text-[10.5px] text-[#f3b23a]">
                          {tier.code}
                        </span>
                        <h3 className="font-heading text-[22px] leading-tight text-white font-normal">
                          {tier.name}
                        </h3>
                      </div>
                      <p className="px-5 pt-5 pb-4 border-b border-[#343434] font-label text-[12.5px] leading-[1.55] text-white/65 flex-1 min-h-[112px]">
                        {tier.desc}
                      </p>
                      <div className="divide-y divide-[#2e2e2e] font-label text-[11.5px]">
                        {tier.specs.map((spec) => (
                          <div
                            key={spec.label}
                            className="grid grid-cols-[120px_1fr] items-stretch"
                          >
                            <span className="px-4 py-3 border-r border-[#2e2e2e] bg-[#1f1f1f] text-white/45 flex items-center">
                              {spec.label}
                            </span>
                            <span className="px-4 py-3 text-white/85 flex items-center">
                              {spec.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="px-5 py-5 border-t border-[#343434] bg-[#1c1c1c] flex items-baseline gap-2">
                      <span className="font-heading text-[32px] leading-none text-white font-normal">
                        {tier.price}
                      </span>
                      <span className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/45">
                        per enforcement
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="font-label text-[12px] leading-[1.55] text-white/45 max-w-[700px]">
              One enforcement is one message up to 2,000 tokens, with rewrite
              and verification included. Output tokens are never billed. New
              accounts start with $10 in free credits.
            </p>
          </div>

          {/* //06 Regulations */}
          <div id="regulations" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Every regulation,
              <br />
              built into the weights.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[600px] mb-10">
              Thirteen regulation areas are learned in training and ready on day
              one. Activate the ones you need in Policy and add your own rules
              on top.
            </p>

            {/* 3-Column Individual Double-Bordered Regulation Cards (exact match to Image 2) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {REGULATIONS.map((reg) => (
                <div
                  key={reg.title}
                  className={`p-[6px] rounded-[10px] border border-white/[0.06] bg-white/[0.02] flex ${
                    reg.highlight ? "sm:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`w-full rounded-[6px] border ${
                      reg.highlight ? "border-[#f3b23a]/30" : "border-[#343434]"
                    } bg-[#212121] flex flex-col justify-between overflow-hidden`}
                  >
                    <div className="px-4 pt-4 pb-6 flex items-start gap-2 flex-1">
                      <span className="text-[#f3b23a] text-[10px] leading-none pt-[5px] shrink-0">
                        →
                      </span>
                      <h3 className="text-[19px] leading-[1.2] text-white/90 font-normal tracking-[-0.015em]">
                        {reg.title}
                      </h3>
                    </div>
                    <div
                      className={`px-4 py-2.5 border-t ${
                        reg.highlight
                          ? "border-[#f3b23a]/20"
                          : "border-[#2e2e2e]"
                      } bg-[#1d1d1d]`}
                    >
                      <p className="font-label text-[10px] uppercase tracking-[0.04em] text-white/45 leading-[1.4]">
                        {reg.tags}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
