"use client";

import React from "react";
import Link from "next/link";

const PLANS = [
  {
    name: "Starter",
    price: "Request pricing",
    billing: "Monthly or annual billing",
    desc: "Ideal for startups, security pilots, or one production AI app.",
    featured: false,
    specs: [
      { label: "Scans", value: "500K a year" },
      { label: "Seats", value: "Unlimited" },
      { label: "Surfaces", value: "All" },
    ],
    includesTitle: "Includes",
    includes: [
      "Sentinel 3.0-mini and Sentinel 3.0",
      "Every OWASP detection pack, auto-updated",
      "Custom rules and secret redaction",
      "Email and Slack support",
    ],
    cta: "Start Free Trial",
    href: "/get-access",
  },
  {
    name: "Business",
    price: "Request pricing",
    billing: "Annual billing",
    desc: "Built for scaling teams running multiple LLM apps and agents.",
    featured: true,
    specs: [
      { label: "Scans", value: "2M a year" },
      { label: "Seats", value: "Unlimited" },
      { label: "Surfaces", value: "All" },
    ],
    includesTitle: "Everything in Starter, plus",
    includes: [
      "Multi-environment workspaces and RBAC",
      "Automated weekly red-team scans",
      "Quarterly threat modeling review",
      "Dedicated Security Success Lead",
    ],
    cta: "Get Access",
    href: "/get-access",
  },
  {
    name: "Enterprise",
    price: "Custom pricing",
    billing: "Annual contract, fixed rate for the term",
    desc: "Your own Sentinel 3.0 Custom firewall deployed inside your VPC or air-gapped cloud.",
    featured: false,
    specs: [
      { label: "Scans", value: "10M+ a year" },
      { label: "Deployment", value: "Cloud or your VPC" },
      { label: "Engineer", value: "Dedicated" },
    ],
    includesTitle: "Everything in Business, plus",
    includes: [
      "Sentinel 3.0 Custom tuned to your threat model",
      "BYOK encryption, SSO/SAML, and custom SLA",
      "Unused scan volume rolls over",
    ],
    cta: "Talk to Sales",
    href: "/about/contact",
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
  { region: "OWASP", code: "LLM01", title: "Prompt Injection", detail: "Direct · Multi-turn" },
  { region: "OWASP", code: "RAG", title: "Indirect RAG Poisoning", detail: "PDFs · Web · Docs" },
  { region: "Red Team", code: "JB", title: "Jailbreaks & Bypasses", detail: "DAN · Roleplay" },
  { region: "DLP", code: "KEY", title: "Secret & Key Leaks", detail: "API Keys · Tokens" },
  { region: "Privacy", code: "PII", title: "PII & PHI Redaction", detail: "SSN · Card · Health" },
  { region: "Agents", code: "TOOL", title: "Tool Call Abuse", detail: "Shell · SQL · Email" },
  { region: "Security", code: "EXF", title: "Data Exfiltration", detail: "URLs · Markdown" },
  { region: "OWASP", code: "LLM07", title: "System Prompt Guard", detail: "Leak · Override" },
  { region: "Red Team", code: "B64", title: "Encoded Attacks", detail: "Base64 · Hex · Rot13" },
  { region: "AppSec", code: "XSS", title: "Unsafe Code & XSS", detail: "Injection · Scripts" },
  { region: "Network", code: "SSRF", title: "SSRF Protection", detail: "Internal IPs · DNS" },
  { region: "Framework", code: "NIST", title: "AI Governance", detail: "NIST AI RMF · ATLAS" },
  { region: "Behavior", code: "SOC", title: "Social Engineering", detail: "Phishing · Pretext" },
  { region: "Yours", code: "+", title: "Your own rules", detail: "Loaded in Rules Studio", custom: true },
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
              Pick a plan by monthly or annual scan volume. Every plan starts
              with a free 30-day trial.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
            {PLANS.map((plan) => (
              <div
                key={plan.name}
                className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex"
              >
                <div
                  className={`w-full rounded-[9px] border overflow-hidden flex flex-col ${
                    plan.featured
                      ? "border-white/[0.14] bg-black"
                      : "border-[#343434] bg-[#1a1a1a]"
                  }`}
                >
                  {/* Header (consistent min-height so spec rows align across all 3 cards) */}
                  <div className="p-6 md:p-7 border-b border-white/[0.08] lg:min-h-[214px] flex flex-col">
                    <div className="font-label text-[11px] uppercase tracking-[0.08em] text-white/50 mb-4">
                      {plan.name}
                    </div>
                    <h3 className="font-heading text-[36px] md:text-[40px] leading-[1.06] text-white font-normal mb-2">
                      {plan.price}
                    </h3>
                    <div className="font-label text-[12px] text-white/45 mb-5">
                      {plan.billing}
                    </div>
                    <p className="text-[14.5px] leading-[1.55] text-white/80">
                      {plan.desc}
                    </p>
                  </div>

                  {/* Key specs */}
                  <div className="divide-y divide-white/[0.08] border-b border-white/[0.08]">
                    {plan.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="px-6 md:px-7 py-4 flex items-center justify-between gap-4 font-label text-[12.5px]"
                      >
                        <span className="text-white/45">{spec.label}</span>
                        <span className="text-white/95 font-medium">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Includes */}
                  <div className="p-6 md:p-7 flex-1 flex flex-col">
                    <div className="font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a] mb-5">
                      {plan.includesTitle}
                    </div>
                    <ul className="space-y-3.5 mb-8 flex-1">
                      {plan.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-white/80"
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
                      className={`group w-full h-[50px] rounded-[4px] inline-flex items-center justify-center gap-2 font-label text-[15px] font-medium transition-colors ${
                        plan.featured
                          ? "bg-[#ff7114] hover:bg-[#ff8330] text-black"
                          : "border border-white/[0.16] bg-[#1e1e1e] hover:bg-white/[0.07] text-white"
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
              Every runtime surface and OWASP detection pack below is included
              on every plan.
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
                  New AI surfaces and gateways are added continuously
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
          <div>
            <div className="pb-3.5 mb-5 border-b border-[#343434] flex flex-wrap items-center justify-between gap-2">
              <span className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a]">
                Detection Packs
              </span>
              <span className="font-label text-[12px] text-white/55">
                13 live · 40+ attack families · auto-updated
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {RULEPACKS.map((rp) => {
                const isCustom = Boolean(rp.custom);
                return (
                  <div
                    key={rp.title}
                    className={`rounded-[8px] border p-4 flex flex-col gap-3 transition-colors ${
                      isCustom
                        ? "border-white/[0.12] bg-black hover:border-[#f3b23a]/40"
                        : "border-white/[0.07] bg-[#1a1a1a] hover:border-white/[0.14]"
                    }`}
                  >
                    <span
                      className={`font-label text-[9.5px] uppercase tracking-[0.07em] ${
                        isCustom ? "text-[#f3b23a]" : "text-white/40"
                      }`}
                    >
                      {rp.region}
                    </span>

                    <div
                      className={`h-[46px] rounded-[5px] border flex items-center justify-center ${
                        isCustom
                          ? "border-white/[0.08] bg-[#0b0b0b] font-label text-[18px] text-white/85"
                          : "border-white/[0.05] bg-[#242424] font-heading text-[21px] text-white/95"
                      }`}
                    >
                      {rp.code}
                    </div>

                    <div className="pt-0.5">
                      <h4 className="text-[13.5px] font-medium leading-snug text-white/90 mb-1">
                        {rp.title}
                      </h4>
                      <div className="font-label text-[9.5px] uppercase tracking-[0.06em] text-white/40">
                        {rp.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
