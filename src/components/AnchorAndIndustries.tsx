import React from "react";
import { ZeroDriftMark } from "./Icons";

const LEFT_PILLARS = [
  {
    code: "//01",
    title: "Deterministic where it matters. Intelligent where it needs context.",
    desc: "A rules engine and the Anchor SLM check every message in parallel. One verdict.",
  },
  {
    code: "//02",
    title: "Every verdict is explainable.",
    desc: "Each decision cites the exact rule behind it.",
  },
];

const RIGHT_PILLARS = [
  {
    code: "//03",
    title: "Every rewrite is enforced.",
    desc: "Violations are rewritten, blocked, or escalated. Rewrites are checked again before it's sent.",
  },
  {
    code: "//04",
    title: "Tuned to your company.",
    desc: "Your policies, restricted lists, approval flows, and voice.",
  },
];

const SPEC_GROUPS = [
  {
    heading: "Architecture",
    rows: [
      { label: "Model:", value: "Anchor 3.0" },
      {
        label: "Design:",
        value:
          "An enforcement SLM and a deterministic rules engine. One verdict.",
      },
      { label: "Decisions:", value: "Pass • Rewrite • Block • Escalate" },
    ],
  },
  {
    heading: "Coverage and Trust",
    rows: [
      {
        label: "Coverage:",
        value:
          "Global financial services, insurance, healthcare, and custom company policies",
      },
      {
        label: "Revalidation & Explainability:",
        value:
          "Every rewrite re-checked before it's sent. Every decision cites its rule.",
      },
      { label: "Modality:", value: "Text" },
      {
        label: "Deployment:",
        value: "Cloud or in-VPC. SOC 2 certified. No customer data retained.",
      },
    ],
  },
  {
    heading: "Specs",
    rows: [
      {
        label: "Speed:",
        value:
          "Built for the send path. Checks happen in real time, without slowing conversations down.",
      },
      {
        label: "Accuracy:",
        value:
          "Trained for one job. Anchor catches violations that general-purpose models miss, and every rewrite is checked again.",
      },
      {
        label: "Cost:",
        value:
          "A small model, not a big one. Policies are built in, so every check uses a fraction of the compute of a general-purpose model.",
      },
    ],
  },
];

const INDUSTRIES = [
  {
    code: "//01",
    title: "Financial Services",
    line1:
      "Enforces SEC, FINRA, FCA, MiFID II, and 30+ regimes on every AI-generated message.",
    line2:
      "For broker-dealers, RIAs, asset managers, hedge funds, banks, and wealth platforms.",
  },
  {
    code: "//02",
    title: "Insurance",
    line1:
      "Enforces NAIC, state DOI, and market conduct rules on AI-generated communication.",
    line2:
      "For AI agents and copilots across policyholder service, underwriting, and claims.",
  },
  {
    code: "//03",
    title: "Healthcare",
    line1:
      "Enforces HIPAA, CMS, FDA, and healthcare privacy requirements on every AI-generated communication.",
    line2:
      "For providers, payers, digital health platforms, and healthcare AI systems.",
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
      <div className="px-7 py-5 border-b border-white/[0.07] flex items-start gap-2">
        <span className="font-mono-zd text-[8.5px] text-[#f3b23a] pt-[5px] shrink-0">
          {item.code}
        </span>
        <h3 className="font-heading text-[22px] leading-[1.15] text-white font-normal">
          {item.title}
        </h3>
      </div>

      {/* Body Row */}
      <div className="px-7 py-7 bg-[#1d1d1d] border-b border-white/[0.07] text-[15.5px] leading-[1.6] text-white/65 space-y-2.5 flex-1">
        <p>{item.line1}</p>
        <p>{item.line2}</p>
      </div>

      {/* Footer CTA Row */}
      <div className="px-7 py-5 bg-[#1d1d1d]">
        <a
          href="#contact"
          className="group inline-flex items-center gap-2.5 text-[15.5px] font-medium text-white hover:text-[#ff7114] transition-colors"
        >
          <span>Learn more</span>
          <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-[4px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            <svg
              viewBox="0 0 12 12"
              fill="none"
              className="w-3 h-3"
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

export default function AnchorAndIndustries() {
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

        <div className="relative z-10 max-w-[1160px] mx-auto">
          {/* Centered Heading with Orange Selection Bounding Box around "Anchor." */}
          <div className="text-center mb-14 md:mb-16">
            <h2 className="font-heading text-[44px] sm:text-[62px] md:text-[72px] leading-[1.06] tracking-[-0.025em] text-white font-normal inline-flex flex-wrap items-center justify-center gap-x-3">
              <span>Introducing</span>
              <span className="relative inline-block px-2 border border-[#ff7114]/75">
                Anchor.
                {/* 4 tiny orange corner handles */}
                <span className="pointer-events-none absolute -top-[3px] -left-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
                <span className="pointer-events-none absolute -top-[3px] -right-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
                <span className="pointer-events-none absolute -bottom-[3px] -left-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
                <span className="pointer-events-none absolute -bottom-[3px] -right-[3px] w-[5px] h-[5px] bg-[#ff7114]" />
              </span>
            </h2>

            <p className="text-[16px] sm:text-[19px] leading-[1.45] text-white/55 max-w-[540px] mx-auto mt-6">
              Introducing Anchor. The compliance enforcement model. A small
              language model built for one job: enforcing your regulations,
              policies, and security controls on everything AI says. In real
              time.
            </p>
          </div>

          {/* 3-Column Composition: Narrow Left Stack | Center Elevated Spec Window | Narrow Right Stack */}
          <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_470px_1fr] items-start gap-6 lg:gap-0">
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
            <div className="relative z-10 lg:justify-self-end lg:w-[270px] lg:mt-24 rounded-[8px] border border-white/[0.06] bg-[#141414]/92 divide-y divide-white/[0.06] overflow-hidden">
              {LEFT_PILLARS.map((item) => (
                <div key={item.code} className="px-6 py-8">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono-zd text-[9px] text-[#f3b23a] pt-[5px] shrink-0">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-heading text-[18px] leading-[1.28] text-white/85 font-normal mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.5] text-white/50">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Elevated macOS Spec Window (with subtle outer double-border frame) */}
            <div className="relative z-20 p-[10px] rounded-[14px] border border-white/[0.07] bg-[#161616]">
              <div className="rounded-[8px] border border-white/[0.1] bg-[#1c1c1c] overflow-hidden">
                {/* Top Window Bar with 3 Hollow Dots */}
                <div className="h-[36px] px-4 bg-[#202020] border-b border-white/[0.08] flex items-center gap-1.5">
                  <span className="w-[9px] h-[9px] rounded-full border border-white/15" />
                  <span className="w-[9px] h-[9px] rounded-full border border-white/15" />
                  <span className="w-[9px] h-[9px] rounded-full border border-white/15" />
                </div>

                {/* Spec Header */}
                <div className="px-5 py-4 border-b border-white/[0.08] flex items-center gap-2.5 bg-[#1a1a1a]">
                  <img
                    src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                    alt=""
                    aria-hidden="true"
                    className="w-6 h-6 object-contain shrink-0"
                  />
                  <h3 className="font-heading text-[20px] leading-none text-white font-normal">
                    Anchor Model Specifications
                  </h3>
                </div>

                {/* Grouped Spec Rows */}
                <div className="font-label text-[12.5px]">
                  {SPEC_GROUPS.map((group) => (
                    <div key={group.heading}>
                      <div className="px-5 py-2 bg-[#161616] border-b border-white/[0.06] font-mono-zd text-[8.5px] uppercase tracking-[0.1em] text-white/40">
                        {group.heading}
                      </div>
                      {group.rows.map((row) => (
                        <div
                          key={row.label}
                          className="grid grid-cols-[124px_1fr] border-b border-white/[0.06] last:border-b-0"
                        >
                          <div className="px-5 py-3.5 text-white/45 border-r border-white/[0.06] leading-[1.4]">
                            {row.label}
                          </div>
                          <div className="px-4 py-3.5 text-white/80 leading-[1.45]">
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
            <div className="relative z-10 lg:justify-self-start lg:w-[270px] lg:mt-24 rounded-[8px] border border-white/[0.06] bg-[#141414]/92 divide-y divide-white/[0.06] overflow-hidden">
              {RIGHT_PILLARS.map((item) => (
                <div key={item.code} className="px-6 py-8">
                  <div className="flex items-start gap-2.5">
                    <span className="font-mono-zd text-[9px] text-[#f3b23a] pt-[5px] shrink-0">
                      {item.code}
                    </span>
                    <div>
                      <h3 className="font-heading text-[18px] leading-[1.28] text-white/85 font-normal mb-2.5">
                        {item.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.5] text-white/50">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Centered CTA (exact match to Image 2: dark bordered button + orange rounded-square arrow) */}
          <div className="mt-12 flex justify-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3.5 h-[58px] px-9 rounded-[6px] bg-[#1f1f1f] hover:bg-[#282828] border border-white/[0.12] text-white text-[15.5px] font-semibold tracking-[-0.01em] transition-colors"
            >
              <span>Read about Anchor</span>
              <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-[5px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  className="w-3.5 h-3.5"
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
        <div className="max-w-[960px] mx-auto">
          {/* Centered Heading + Subtitle */}
          <div className="text-center mb-14 md:mb-16">
            <h2 className="font-heading text-[38px] sm:text-[48px] md:text-[54px] leading-[1.04] tracking-[-0.02em] text-white font-normal">
              Built for the companies
              <br />
              regulators watch most closely.
            </h2>
            <p className="text-[17.5px] sm:text-[19px] leading-[1.45] text-white/55 max-w-[490px] mx-auto mt-5">
              Deep coverage for the regulatory regimes that govern customer
              communication, marketing, disclosures, and AI-generated outputs.
            </p>
          </div>

          {/* 2x2 Asymmetric Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2">
            <IndustryCard
              item={INDUSTRIES[0]}
              className="rounded-t-[6px] md:rounded-tr-none md:rounded-bl-[6px] md:border-r-0"
            />
            <IndustryCard
              item={INDUSTRIES[1]}
              className="md:rounded-tr-[6px] border-t-0 md:border-t"
            />

            {/* Bottom-Left Subtle Grid Tile with White ZeroDrift Emblem */}
            <div className="hidden md:flex justify-end items-start">
              <div
                className="relative w-[176px] h-[176px] border-l border-b border-white/[0.08] flex items-center justify-center bg-[#252525]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              >
                <div className="w-[54px] h-[54px] rounded-[4px] bg-[#2c2c2c] border border-white/[0.1] flex items-center justify-center">
                  <ZeroDriftMark className="w-6 h-6 text-white" />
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
