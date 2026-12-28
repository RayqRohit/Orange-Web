"use client";

import React from "react";
import Link from "next/link";

const PLANS = [
  {
    name: "Starter",
    price: "Request pricing",
    billing: "Monthly or annual billing",
    desc: "Teams of up to about 15 people, or one AI agent.",
    featured: false,
    specs: [
      { label: "Messages", value: "500K a year" },
      { label: "Users", value: "Unlimited" },
      { label: "Surfaces", value: "All" },
    ],
    includesTitle: "Includes",
    includes: [
      "Anchor 3.0 and Anchor 3.0 Max",
      "Every rulepack, always current",
      "Bring your own policies",
      "Email and Slack support",
    ],
    cta: "Get a Demo",
    href: "/#contact",
  },
  {
    name: "Business",
    price: "Request pricing",
    billing: "Annual billing",
    desc: "Teams of up to about 50 people, or a few AI agents.",
    featured: true,
    specs: [
      { label: "Messages", value: "2M a year" },
      { label: "Users", value: "Unlimited" },
      { label: "Surfaces", value: "All" },
    ],
    includesTitle: "Everything in Starter, plus",
    includes: [
      "Multiple workspaces and roles",
      "Policies trained with our help",
      "Quarterly policy review",
      "Dedicated Customer Success Manager",
    ],
    cta: "Get a Demo",
    href: "/#contact",
  },
  {
    name: "Enterprise",
    price: "Custom pricing",
    billing: "One annual price, locked for the term",
    desc: "Your own Anchor 3.0 Custom model, built and run for you. Everything in Business included.",
    featured: false,
    specs: [
      { label: "Messages", value: "10M+ a year" },
      { label: "Deployment", value: "Cloud or your VPC" },
      { label: "Engineer", value: "Dedicated" },
    ],
    includesTitle: "Everything in Business, plus",
    includes: [
      "Anchor 3.0 Custom, trained on your policies",
      "Custom integrations and SLA",
      "Unused messages roll over",
    ],
    cta: "Contact us",
    href: "/#contact",
  },
];

const SURFACES = [
  { name: "Claude", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff670297ed6103a8e0a6_zd-surface-claude.png" },
  { name: "Claude Code", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff68e0afb851eccc5cfa_zd-surface-claude-code.png" },
  { name: "Codex", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6983c68ab4f0779b31_zd-surface-codex.png" },
  { name: "ChatGPT", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff690297ed6103a8e0fa_zd-surface-chatgpt.png" },
  { name: "Copilot", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff69eb2678b37622761f_zd-surface-copilot.png" },
  { name: "Gemini", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6ad509977f05114a1e_zd-surface-gemini.png" },
  { name: "Gmail", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6bd509977f05114a80_zd-surface-gmail.png" },
  { name: "Outlook", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6bd509977f05114ab0_zd-surface-outlook.png" },
  { name: "Slack", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6c9fa8955d9cf85f6e_zd-surface-slack.png" },
  { name: "Teams", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6cb3ce0ff7f426df71_zd-surface-teams.png" },
  { name: "Workspace", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6c84e7ff9e17ab1535_zd-surface-workspace.png" },
  { name: "Microsoft 365", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6cd8298818a1c714dd_zd-surface-microsoft-365.png" },
  { name: "API", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6c0297ed6103a8e32f_zd-surface-api.png" },
  { name: "SDKs", icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6af0ff6c0297ed6103a8e342_zd-surface-sdks.png" },
];

const RULEPACKS = [
  { region: "US", code: "SEC", title: "US Securities", detail: "SEC · FINRA" },
  { region: "US", code: "CFPB", title: "US Banking and Lending", detail: "CFPB · FDIC · UDAAP" },
  { region: "US", code: "NAIC", title: "US Insurance", detail: "NAIC · State DOI" },
  { region: "US", code: "CFTC", title: "US Futures", detail: "CFTC · NFA" },
  { region: "US", code: "FHA", title: "US Real Estate and Fair Housing", detail: "FHA · RESPA" },
  { region: "US", code: "FTC", title: "US Marketing Channels", detail: "FTC · TCPA" },
  { region: "EU", code: "MiFID II", title: "EU Promotions", detail: "PRIIPs · MAR · SFDR" },
  { region: "UK", code: "FCA", title: "UK Promotions", detail: "COBS 4 · Consumer Duty" },
  { region: "APAC", code: "ASIC", title: "APAC and Canada Promotions", detail: "ASIC · MAS · SFC · CIRO" },
  { region: "Global", code: "MiCA", title: "Digital Assets", detail: "SEC · CFTC · MAS" },
  { region: "General", code: "Conduct", title: "Core Communication Conduct", detail: "Always on" },
  { region: "General", code: "Privacy", title: "Cyber Incident and Data Privacy", detail: "NYDFS · GDPR" },
  { region: "General", code: "AI Act", title: "AI Governance and Transparency", detail: "EU AI Act · FINRA 24-09" },
  { region: "Yours", code: "+", title: "Your own policies", detail: "Loaded in Policy Studio", custom: true },
];

export default function PricingContent() {
  return (
    <section className="w-full bg-[#222222] text-white py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-[1380px] mx-auto space-y-24 md:space-y-32">
        {/* ===== PLANS ===== */}
        <div>
          <div className="mb-12">
            <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[54px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-4">
              Plans.
            </h2>
            <p className="text-[17px] leading-[1.55] text-white/60 max-w-[600px]">
              Pick a plan by messages a year. Every plan starts with a free
              30-day trial.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`p-[6px] rounded-[14px] flex ${
                  plan.featured
                    ? "border border-[#f3b23a]/35 bg-[#f3b23a]/[0.04]"
                    : "border border-white/[0.06] bg-white/[0.02]"
                }`}
              >
                <div
                  className={`w-full rounded-[9px] border overflow-hidden flex flex-col ${
                    plan.featured
                      ? "border-[#f3b23a]/40 bg-[#1a1813]"
                      : "border-[#343434] bg-[#1a1a1a]"
                  }`}
                >
                  {/* Header */}
                  <div className="p-6 md:p-7 border-b border-[#2e2e2e]">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h3 className="font-heading text-[30px] leading-none text-white font-normal">
                        {plan.name}
                      </h3>
                      {plan.featured && (
                        <span className="font-label text-[10px] uppercase tracking-[0.07em] px-2.5 py-1 rounded-[4px] border border-[#f3b23a]/35 bg-[#f3b23a]/10 text-[#f3b23a]">
                          Popular
                        </span>
                      )}
                    </div>
                    <div className="font-heading text-[24px] text-white/95 mb-1">
                      {plan.price}
                    </div>
                    <div className="font-label text-[11.5px] text-white/45 mb-4">
                      {plan.billing}
                    </div>
                    <p className="text-[14.5px] leading-[1.55] text-white/60">
                      {plan.desc}
                    </p>
                  </div>

                  {/* Key specs */}
                  <div className="divide-y divide-[#2e2e2e] border-b border-[#2e2e2e]">
                    {plan.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="px-6 md:px-7 py-3.5 flex items-center justify-between gap-4 font-label text-[12.5px]"
                      >
                        <span className="text-white/45">{spec.label}</span>
                        <span className="text-white/90 font-medium">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Includes */}
                  <div className="p-6 md:p-7 flex-1 flex flex-col">
                    <div className="font-label text-[10.5px] uppercase tracking-[0.07em] text-white/45 mb-4">
                      {plan.includesTitle}
                    </div>
                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-white/75"
                        >
                          <span className="text-[#f3b23a] font-label text-[12px] pt-[1px] shrink-0">
                            →
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href={plan.href}
                      className={`group w-full h-[46px] rounded-[6px] inline-flex items-center justify-center gap-2 font-label text-[12.5px] font-medium transition-colors ${
                        plan.featured
                          ? "bg-[#ff7114] hover:bg-[#ff8330] text-black"
                          : "border border-white/[0.14] bg-[#222222] hover:bg-white/[0.07] text-white"
                      }`}
                    >
                      <span>{plan.cta}</span>
                      <span className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ===== WHAT IS COVERED ===== */}
        <div className="space-y-12">
          <div>
            <h2 className="font-heading text-[40px] sm:text-[48px] md:text-[54px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-4">
              What is covered.
            </h2>
            <p className="text-[17px] leading-[1.55] text-white/60 max-w-[600px]">
              Every surface and rulepack below is included on every plan.
            </p>
          </div>

          {/* Surfaces (14) */}
          <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
            <div className="rounded-[9px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#2e2e2e] bg-[#202020] flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-heading text-[24px] text-white font-normal">
                  Surfaces
                </h3>
                <span className="font-label text-[11.5px] text-white/45">
                  New surfaces are added as they launch
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
                {SURFACES.map((s, idx) => (
                  <div
                    key={s.name}
                    className={`p-5 border-[#2e2e2e] flex flex-col items-center justify-center gap-3 text-center hover:bg-white/[0.02] transition-colors border-b ${
                      idx >= 7 ? "lg:border-b-0" : "lg:border-b"
                    } ${(idx + 1) % 7 !== 0 ? "lg:border-r" : "lg:border-r-0"} ${
                      idx % 2 === 0 ? "border-r sm:border-r-0" : "border-r-0"
                    }`}
                  >
                    <img
                      src={s.icon}
                      alt={s.name}
                      className="w-[34px] h-[34px] object-contain"
                    />
                    <span className="font-label text-[12px] text-white/80">
                      {s.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Rulepacks (13 live + Your own policies) */}
          <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
            <div className="rounded-[9px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#2e2e2e] bg-[#202020] flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-heading text-[24px] text-white font-normal">
                  Rulepacks
                </h3>
                <span className="font-label text-[11.5px] text-[#f3b23a]">
                  13 live · about 325 rules · always current
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {RULEPACKS.map((rp, idx) => {
                  const isCustom = Boolean(rp.custom);
                  return (
                    <div
                      key={rp.title}
                      className={`p-6 border-[#2e2e2e] flex flex-col gap-2.5 border-b ${
                        idx >= 12 ? "lg:border-b-0" : "lg:border-b"
                      } ${(idx + 1) % 3 !== 0 ? "lg:border-r" : "lg:border-r-0"} ${
                        idx % 2 === 0 ? "sm:border-r lg:border-r-auto" : "sm:border-r-0"
                      } ${isCustom ? "bg-[#221e16]/70" : ""}`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`font-label text-[10px] uppercase tracking-[0.06em] px-2 py-0.5 rounded-[3px] border ${
                            isCustom
                              ? "border-[#f3b23a]/40 text-[#f3b23a] bg-[#f3b23a]/10"
                              : "border-white/10 text-white/50 bg-white/[0.03]"
                          }`}
                        >
                          {rp.region}
                        </span>
                        <span
                          className={`font-label text-[11.5px] font-medium ${
                            isCustom ? "text-[#f3b23a]" : "text-white/85"
                          }`}
                        >
                          {rp.code}
                        </span>
                      </div>
                      <h4 className="font-heading text-[21px] leading-snug text-white font-normal">
                        {rp.title}
                      </h4>
                      <div className="font-label text-[12px] text-white/45">
                        {rp.detail}
                      </div>
                    </div>
                  );
                })}
                {/* Empty filler cell on 3-col desktop grid for 14 items */}
                <div className="hidden lg:block bg-[#161616]/50" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
