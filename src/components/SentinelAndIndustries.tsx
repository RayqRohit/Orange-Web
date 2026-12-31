import React from "react";
import { IronwallMark } from "./Icons";

const LEFT_PILLARS = [
  {
    code: "//01",
    title: "Deterministic signatures. Semantic detection.",
    desc: "Fast regex rules and the Sentinel SLM inspect every request in parallel. One verdict.",
  },
  {
    code: "//02",
    title: "Every block is explainable.",
    desc: "Each event cites the exact attack class, OWASP ID, and triggering span.",
  },
];

const RIGHT_PILLARS = [
  {
    code: "//03",
    title: "Built for red-team speed.",
    desc: "Continuously updated against jailbreaks, indirect injections, and encoding bypasses.",
  },
  {
    code: "//04",
    title: "Tuned to your stack.",
    desc: "Your secret patterns, allowed domains, tool permissions, and escalation webhooks.",
  },
];

const SPEC_GROUPS = [
  {
    heading: "Architecture",
    rows: [
      { label: "Model:", value: "Sentinel 3.0" },
      {
        label: "Design:",
        value:
          "A security-tuned SLM and a deterministic rule engine. One verdict.",
      },
      { label: "Actions:", value: "Allow • Redact • Block • Quarantine" },
    ],
  },
  {
    heading: "Coverage and Trust",
    rows: [
      {
        label: "Coverage:",
        value:
          "Prompt injections, jailbreaks, PII/secret exfiltration, tool abuse, and custom rules",
      },
      {
        label: "Explainability & Audit:",
        value:
          "Every blocked payload maps to OWASP LLM Top 10 and MITRE ATLAS techniques.",
      },
      { label: "Modality:", value: "Text, JSON & Tool Calls" },
      {
        label: "Deployment:",
        value: "Cloud, self-hosted, or in-VPC. SOC 2 certified. Zero prompt retention.",
      },
    ],
  },
  {
    heading: "Specs",
    rows: [
      {
        label: "Latency:",
        value:
          "Sub-20ms inline scoring on the request path, without slowing down streaming.",
      },
      {
        label: "Accuracy:",
        value:
          "Adversarially trained on millions of live attacks. Catches multi-turn and obfuscated exploits general LLMs miss.",
      },
      {
        label: "Cost:",
        value:
          "A compact specialized model. Runs at a fraction of the compute cost of calling a frontier LLM as a guard.",
      },
    ],
  },
];

const INDUSTRIES = [
  {
    code: "//01",
    title: "Financial Services",
    line1:
      "Stops prompt injections, secret leakage, and unauthorized trading tool calls across internal AI systems.",
    line2:
      "For banks, broker-dealers, hedge funds, fintechs, and institutional trading desks.",
  },
  {
    code: "//02",
    title: "Insurance",
    line1:
      "Protects underwriting, claims, and policyholder AI agents from social engineering and data exfiltration.",
    line2:
      "For carriers, MGAs, and insurtech teams shipping customer-facing copilots.",
  },
  {
    code: "//03",
    title: "Healthcare",
    line1:
      "Prevents PHI leakage, unsafe tool execution, and adversarial manipulation across clinical AI workflows.",
    line2:
      "For hospitals, payers, digital health platforms, and medical AI vendors.",
  },
];

function IndustryCard({
  item,
  className = "",
}: {
  item: (typeof INDUSTRIES)[number];
  className?: string;
}) {
  return (
    <div
      className={`bg-[#262626] border border-white/[0.08] flex flex-col justify-between ${className}`}
    >
      {/* Header Row */}
      <div className="px-7 2xl:px-9 py-5 2xl:py-6 border-b border-white/[0.07] flex items-start gap-2">
        <span className="font-mono-zd text-[8.5px] 2xl:text-[10.5px] text-[#f3b23a] pt-[5px] shrink-0">
          {item.code}
        </span>
        <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-[1.15] text-white font-normal">
          {item.title}
        </h3>
      </div>

      {/* Body Row */}
      <div className="px-7 2xl:px-9 py-7 2xl:py-9 bg-[#1d1d1d] border-b border-white/[0.07] text-[15.5px] 2xl:text-[17.5px] leading-[1.6] text-white/65 space-y-2.5 flex-1">
        <p>{item.line1}</p>
        <p>{item.line2}</p>
      </div>

      {/* Footer CTA Row */}
      <div className="px-7 2xl:px-9 py-5 2xl:py-6 bg-[#1d1d1d]">
        <a
          href="/get-access"
          className="group inline-flex items-center gap-2.5 text-[15.5px] 2xl:text-[17.5px] font-medium text-white hover:text-[#ff7114] transition-colors"
        >
          <span>View Defenses</span>
          <span className="inline-flex items-center justify-center w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] rounded-[4px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            <svg
              viewBox="0 0 12 12"
              fill="none"
              className="w-3 h-3 2xl:w-3.5 2xl:h-3.5"
              aria-hidden="true"
            >
              <path
                d="M9.5 6H2.5M6.75 3.25L9.5 6L6.75 8.75"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </a>
      </div>
    </div>
  );
}

export default function SentinelAndIndustries() {
  return (
    <>
      {/* Section 5: Introducing Anchor (exact Webflow .anchor_bg-gradient + experience-grid.png) */}
      <section
        id="anchor"
        className="relative w-full bg-[#222222] text-white overflow-hidden py-24 md:py-32 px-4 md:px-7"
      >
        {/* Exact .anchor_bg-gradient */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(#000, #080808 25%, #111 50%, #1a1a1a 75%, #222)",
          }}
        />

        <div className="relative z-10 max-w-[1160px] 2xl:max-w-[1440px] mx-auto">
          {/* Centered Heading with Orange Selection Bounding Box around "Sentinel." */}
          <div data-ab-anim="1" className="text-center mb-10 md:mb-16 2xl:mb-20">
            <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[68px] leading-[1.06] tracking-[-0.025em] text-white font-normal inline-flex flex-wrap items-center justify-center gap-x-3">
              <span>Introducing</span>
              <span className="relative inline-block px-2 border border-[#ff7114]/75">
                Sentinel.
                {/* 4 tiny orange corner handles */}
                <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
                <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
                <span className="pointer-events-none absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
                <span className="pointer-events-none absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
              </span>
            </h2>

            <p className="text-[16px] sm:text-[18px] 2xl:text-[21px] leading-[1.45] text-white/55 max-w-[540px] 2xl:max-w-[660px] mx-auto mt-6">
              Meet Sentinel 3.0. A purpose-built security SLM engineered for one
              mission: stopping prompt injections, jailbreaks, and secret leaks
              across every AI agent in real time.
            </p>
          </div>

          {/* 3-Column Composition: Narrow Left Stack | Center Elevated Spec Window | Narrow Right Stack */}
          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_470px_1fr] 2xl:grid-cols-[1fr_560px_1fr] items-start gap-6 lg:gap-0">
            {/* Crisp radial-masked vector square grid ABOVE section gradient (z-0, behind cards z-10 & window z-20) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute z-0"
              style={{
                width: "130%",
                height: "130%",
                top: "-32%",
                left: "-15%",
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.14) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
                maskImage:
                  "radial-gradient(ellipse 58% 54% at 50% 48%, black 18%, transparent 78%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 58% 54% at 50% 48%, black 18%, transparent 78%)",
              }}
            />
            {/* Left Floating Card Stack (//01 & //02) */}
            <div
              data-ab-disable="tablet"
              data-ab-anim="5"
              data-ab-delay="0.4"
              className="order-2 lg:order-none relative z-10 lg:justify-self-end lg:w-[270px] 2xl:w-[340px] lg:mt-24 rounded-[8px] border border-white/[0.06] bg-[#141414]/92 divide-y divide-white/[0.06] overflow-hidden"
            >
              {LEFT_PILLARS.map((item) => (
                <div key={item.code} className="px-6 2xl:px-8 py-8 2xl:py-10">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono-zd text-[9px] 2xl:text-[11px] text-[#f3b23a] pt-[5px] shrink-0">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-heading text-[18px] 2xl:text-[21px] leading-[1.28] text-white/85 font-normal mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.5] text-white/50">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Elevated macOS Spec Window (with subtle outer double-border frame) */}
            <div
              data-ab-anim="3"
              className="order-1 lg:order-none relative z-20 p-[6px] sm:p-[10px] rounded-[14px] border border-white/[0.07] bg-[#161616]"
            >
              <div className="rounded-[8px] border border-white/[0.1] bg-[#1c1c1c] overflow-hidden">
                {/* Top Window Bar with 3 Hollow Dots */}
                <div className="h-[36px] 2xl:h-[42px] px-4 2xl:px-5 bg-[#202020] border-b border-white/[0.08] flex items-center gap-1.5">
                  <span className="w-[9px] h-[9px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/15" />
                  <span className="w-[9px] h-[9px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/15" />
                  <span className="w-[9px] h-[9px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/15" />
                </div>

                {/* Spec Header */}
                <div className="px-5 2xl:px-6 py-4 2xl:py-5 border-b border-white/[0.08] flex items-center gap-2.5 bg-[#1a1a1a]">
                  <img loading="lazy" decoding="async"
                    src="/images/ironwall-mark.png"
                    alt=""
                    aria-hidden="true"
                    className="w-6 h-6 2xl:w-7 2xl:h-7 object-contain shrink-0"
                  />
                  <h3 className="font-heading text-[20px] 2xl:text-[23px] leading-none text-white font-normal">
                    Sentinel Model Specifications
                  </h3>
                </div>

                {/* Grouped Spec Rows */}
                <div className="font-label text-[12.5px] 2xl:text-[14.5px]">
                  {SPEC_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <div className="px-5 2xl:px-6 py-2 2xl:py-2.5 bg-[#161616] border-b border-white/[0.06] font-mono-zd text-[8.5px] 2xl:text-[10.5px] uppercase tracking-[0.1em] text-white/40">
                        {group.heading}
                      </div>
                      {group.rows.map((row) => (
                        <div
                          key={row.label}
                          className="grid grid-cols-[124px_1fr] 2xl:grid-cols-[150px_1fr] border-b border-white/[0.06] last:border-b-0"
                        >
                          <div className="px-5 2xl:px-6 py-3.5 2xl:py-4 text-white/45 border-r border-white/[0.06] leading-[1.4]">
                            {row.label}
                          </div>
                          <div className="px-4 2xl:px-5 py-3.5 2xl:py-4 text-white/80 leading-[1.45]">
                            {row.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Floating Card Stack (//03 & //04) */}
            <div
              data-ab-disable="tablet"
              data-ab-anim="4"
              data-ab-delay="0.4"
              className="order-3 lg:order-none relative z-10 lg:justify-self-start lg:w-[270px] 2xl:w-[340px] lg:mt-24 rounded-[8px] border border-white/[0.06] bg-[#141414]/92 divide-y divide-white/[0.06] overflow-hidden"
            >
              {RIGHT_PILLARS.map((item) => (
                <div key={item.code} className="px-6 2xl:px-8 py-8 2xl:py-10">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono-zd text-[9px] 2xl:text-[11px] text-[#f3b23a] pt-[5px] shrink-0">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-heading text-[18px] 2xl:text-[21px] leading-[1.28] text-white/85 font-normal mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] 2xl:text-[15.5px] leading-[1.5] text-white/50">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Centered CTA (exact match to Image 2: dark bordered button + orange rounded-square arrow) */}
          <div className="mt-12 2xl:mt-16 flex justify-center">
            <a
              data-ab-button=""
              href="/get-access"
              className="group inline-flex items-center gap-3.5 h-[58px] 2xl:h-[64px] px-9 2xl:px-10 rounded-[6px] bg-[#1f1f1f] hover:bg-[#282828] border border-white/[0.12] text-white text-[15.5px] 2xl:text-[17.5px] font-semibold tracking-[-0.01em] transition-colors"
            >
              <span>Inspect Sentinel Specs</span>
              <span
                data-ab-arrow=""
                className="inline-flex items-center justify-center w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] rounded-[5px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  className="w-3.5 h-3.5 2xl:w-4 2xl:h-4"
                  aria-hidden="true"
                >
                  <path
                    d="M9.5 6H2.5M6.75 3.25L9.5 6L6.75 8.75"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 6: Built for Regulated Industries (exact match to Image 2: dark #222, centered heading, 2x2 asymmetric grid) */}
      <section
        id="industries"
        className="w-full bg-[#222222] text-white py-24 md:py-32 px-4 md:px-7"
      >
        <div className="max-w-[960px] 2xl:max-w-[1220px] mx-auto">
          {/* Centered Heading + Subtitle */}
          <div className="text-center mb-14 md:mb-16 2xl:mb-20">
            <h2
              data-ab-anim="1"
              className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[66px] leading-[1.04] tracking-[-0.02em] text-white font-normal"
            >
              Built for teams that
              <br />
              can&apos;t afford an AI breach.
            </h2>
            <p className="text-[16px] sm:text-[18px] 2xl:text-[21px] leading-[1.45] text-white/55 max-w-[490px] 2xl:max-w-[600px] mx-auto mt-5">
              Hardened defenses for high-stakes industries deploying autonomous
              agents, copilots, and customer-facing LLMs at scale.
            </p>
          </div>

          {/* 2x2 Asymmetric Grid */}
          <div data-ab-anim="6" className="grid grid-cols-1 md:grid-cols-2">
            <IndustryCard
              item={INDUSTRIES[0]}
              className="rounded-t-[6px] md:rounded-tr-none md:rounded-bl-[6px] md:border-r-0"
            />
            <IndustryCard
              item={INDUSTRIES[1]}
              className="md:rounded-tr-[6px] border-t-0 md:border-t"
            />

            {/* Bottom-Left Subtle Grid Tile with White Ironwall Emblem */}
            <div className="hidden md:flex justify-end items-start">
              <div
                className="relative w-[176px] h-[176px] 2xl:w-[216px] 2xl:h-[216px] border-l border-b border-white/[0.08] flex items-center justify-center bg-[#252525]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              >
                <div className="w-[54px] h-[54px] 2xl:w-[66px] 2xl:h-[66px] rounded-[4px] bg-[#2c2c2c] border border-white/[0.1] flex items-center justify-center">
                  <IronwallMark className="w-6 h-6 2xl:w-7 2xl:h-7 text-white" />
                </div>
              </div>
            </div>

            <IndustryCard
              item={INDUSTRIES[2]}
              className="rounded-b-[6px] md:rounded-bl-none md:rounded-br-[6px] border-t-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
