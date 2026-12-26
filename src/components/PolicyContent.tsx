"use client";

import React, { useEffect, useState } from "react";
import { ZeroDriftMark } from "./Icons";

const TOC_ITEMS = [
  { id: "pre-built-rulepacks", code: "//01", label: "Pre-Built Rulepacks" },
  { id: "your-policies-on-top", code: "//02", label: "Your Policies, On Top" },
  {
    id: "from-policy-to-enforcement",
    code: "//03",
    label: "From Policy to Enforcement",
  },
  { id: "example-controls", code: "//04", label: "Example Controls" },
];

const RULEPACKS = [
  {
    code: "//01",
    title: "Financial Services",
    status: "Available",
    available: true,
    desc: "SEC Marketing Rule, FINRA Rule 2210, FCA financial promotions, MiFID II, CFTC, NFA, MSRB, and 30+ regimes.",
  },
  {
    code: "//02",
    title: "Insurance",
    status: "Available",
    available: true,
    desc: "NAIC model rules, state communication and advertising regulations, agent and policyholder disclosure rules.",
  },
  {
    code: "//03",
    title: "Healthcare",
    status: "Coming",
    available: false,
    desc: "HIPAA, HITECH, FDA promotional standards, and CMS communication requirements.",
  },
];

const FIRM_POLICIES = [
  {
    code: "//A",
    title: "Firm Policies",
    desc: "Internal standards for communication, disclosures, and approvals.",
  },
  {
    code: "//B",
    title: "AI Policies",
    desc: "Approved use cases, model behavior, and agent rules.",
  },
  {
    code: "//C",
    title: "Restricted Lists",
    desc: "Securities, data, clients, regions, and products.",
  },
  {
    code: "//D",
    title: "Disclosures",
    desc: "Required language, disclaimers, and risk statements.",
  },
  {
    code: "//E",
    title: "Approval Rules",
    desc: "What can pass, what needs review, and what blocks.",
  },
];

const POLICY_STEPS = [
  {
    num: "1",
    title: "Activate Rulepack",
    desc: "Industry regulations mapped to controls",
  },
  {
    num: "2",
    title: "Add firm Policies",
    desc: "Disclosures, restricted lists, approvals, custom rules.",
  },
  {
    num: "3",
    title: "Connect Surfaces",
    desc: "Email, chat, documents, voice, video, agents, and APIs.",
  },
  {
    num: "4",
    title: "Enforce Communications",
    desc: "Every message evaluated in real time.",
  },
];

const EXAMPLE_CONTROLS = [
  {
    rule: "FINRA Rule 2210",
    risk: "Promissory claims",
    enforcement: "Rewrite or block",
  },
  {
    rule: "SEC Marketing Rule",
    risk: "Unbalanced performance",
    enforcement: "Rewrite",
  },
  {
    rule: "Firm AI Policy 4.2",
    risk: "Unapproved AI output",
    enforcement: "Escalate",
  },
  {
    rule: "Restricted Data Class A",
    risk: "Confidential data",
    enforcement: "Block",
  },
  {
    rule: "Marketing Claims Policy",
    risk: "Missing disclosure",
    enforcement: "Rewrite",
  },
  {
    rule: "Advisor Communication Policy",
    risk: "Suitability language",
    enforcement: "Rewrite or escalate",
  },
];

export default function PolicyContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>([0, 0, 0, 0]);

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
        {/* ===== LEFT STICKY TOC RAIL (live scroll progress fill) ===== */}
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
          {/* //01 Pre-Built Rulepacks */}
          <div id="pre-built-rulepacks" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Activate your industry&apos;s regulations in one click.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.5] text-white/55 max-w-[540px] mb-10">
              ZeroDrift maintains the rulepacks. You activate them.
              <br />
              Coverage stays current as regulations change.
            </p>

            {/* 2-Column Asymmetric Connected Rulepack Grid (exact match to Image 2) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0 mb-10">
              {/* Row 1, Col 1: //01 Financial Services */}
              <div className="rounded-t-[8px] md:rounded-tr-none md:rounded-l-[8px] bg-[#212121] border border-white/[0.06] overflow-hidden flex flex-col">
                <div className="px-7 pt-6 pb-8 border-b border-white/[0.06] bg-[#232323] flex items-start gap-2.5">
                  <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                    {RULEPACKS[0].code}
                  </span>
                  <h3 className="font-heading text-[24px] sm:text-[25px] leading-[1.1] text-white font-normal">
                    {RULEPACKS[0].title}
                  </h3>
                </div>
                <div className="px-7 py-2.5 border-b border-white/[0.06]">
                  <span className="font-label text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#2fc91e]">
                    {RULEPACKS[0].status}
                  </span>
                </div>
                <div className="px-7 py-7 flex-1">
                  <p className="font-label text-[14.5px] sm:text-[15px] leading-[1.6] text-white/60 max-w-[430px]">
                    {RULEPACKS[0].desc}
                  </p>
                </div>
              </div>

              {/* Row 1, Col 2: //02 Insurance */}
              <div className="md:rounded-tr-[8px] bg-[#212121] border border-t-0 md:border-t md:border-l-0 border-white/[0.06] overflow-hidden flex flex-col">
                <div className="px-7 pt-6 pb-8 border-b border-white/[0.06] bg-[#232323] flex items-start gap-2.5">
                  <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                    {RULEPACKS[1].code}
                  </span>
                  <h3 className="font-heading text-[24px] sm:text-[25px] leading-[1.1] text-white font-normal">
                    {RULEPACKS[1].title}
                  </h3>
                </div>
                <div className="px-7 py-2.5 border-b border-white/[0.06]">
                  <span className="font-label text-[9.5px] font-medium uppercase tracking-[0.06em] text-[#2fc91e]">
                    {RULEPACKS[1].status}
                  </span>
                </div>
                <div className="px-7 py-7 flex-1">
                  <p className="font-label text-[14.5px] sm:text-[15px] leading-[1.6] text-white/60 max-w-[430px]">
                    {RULEPACKS[1].desc}
                  </p>
                </div>
              </div>

              {/* Row 2, Col 1: Right-aligned Grid Emblem Tile (exact match to Image 2) */}
              <div className="hidden md:flex justify-end items-start relative">
                {/* Tiny intersection dot where Financial Services / Insurance / Healthcare meet */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[4px] -right-[4px] z-20 w-[7px] h-[7px] rounded-full bg-[#4a4a4a] ring-2 ring-[#222222]"
                />
                <div
                  className="w-[158px] h-[158px] rounded-bl-[8px] border-l border-b border-white/[0.06] flex items-center justify-center bg-[#1c1c1c]"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
                    backgroundSize: "19px 19px",
                  }}
                >
                  <span className="w-[58px] h-[58px] rounded-[6px] bg-[#1f1f1f] border border-white/[0.06] flex items-center justify-center">
                    <ZeroDriftMark className="w-[24px] h-[24px] text-white" />
                  </span>
                </div>
              </div>

              {/* Row 2, Col 2: //03 Healthcare */}
              <div className="rounded-b-[8px] md:rounded-bl-none md:rounded-br-[8px] bg-[#212121] border border-t-0 border-white/[0.06] overflow-hidden flex flex-col">
                <div className="px-7 pt-6 pb-8 border-b border-white/[0.06] bg-[#232323] flex items-start gap-2.5">
                  <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                    {RULEPACKS[2].code}
                  </span>
                  <h3 className="font-heading text-[24px] sm:text-[25px] leading-[1.1] text-white font-normal">
                    {RULEPACKS[2].title}
                  </h3>
                </div>
                <div className="px-7 py-2.5 border-b border-white/[0.06]">
                  <span className="font-label text-[12px] font-medium uppercase tracking-[0.04em] text-white/50">
                    {RULEPACKS[2].status}
                  </span>
                </div>
                <div className="px-7 py-7 flex-1">
                  <p className="font-label text-[14.5px] sm:text-[15px] leading-[1.6] text-white/60 max-w-[430px]">
                    {RULEPACKS[2].desc}
                  </p>
                </div>
              </div>
            </div>

            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/55 max-w-[580px]">
              Each rulepack is built and maintained by ZeroDrift&apos;s
              regulatory team and mapped directly to enforcement actions. When a
              regulation changes, the rulepack updates automatically across
              every connected surface.
            </p>
          </div>

          {/* //02 Your Policies, On Top */}
          <div id="your-policies-on-top" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Layer your firm&apos;s rules over the regulatory baseline.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/55 max-w-[540px] mb-10">
              Connect your existing policy library or build custom rules.
              Everything you add layers on top of the activated rulepacks, so
              firm-specific controls and regulatory coverage enforce together.
            </p>

            {/* Double-Bordered 5-Row Ruled Policy Table (exact match to Image 2) */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121] divide-y divide-white/[0.07]">
                {FIRM_POLICIES.map((pol) => (
                  <div
                    key={pol.code}
                    className="grid grid-cols-1 md:grid-cols-[240px_1fr] items-stretch"
                  >
                    <div className="px-6 py-5 md:py-6 md:border-r border-white/[0.07] flex items-start gap-2.5 bg-[#222222]">
                      <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                        {pol.code}
                      </span>
                      <h3 className="font-heading text-[21px] leading-[1.15] text-white/90 font-normal">
                        {pol.title}
                      </h3>
                    </div>
                    <div className="px-6 py-5 md:py-6 flex items-center">
                      <p className="font-label text-[14.5px] leading-[1.5] text-white/55">
                        {pol.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* //03 From Policy to Enforcement */}
          <div id="from-policy-to-enforcement" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10">
              From regulations and policies
              <br />
              to real-time enforcement.
            </h2>

            {/* 4 Stacked Double-Bordered Step Cards with Amber Down-Arrow Rows (exact match to Image 2) */}
            <div className="flex flex-col max-w-[900px]">
              {POLICY_STEPS.map((step, idx) => (
                <React.Fragment key={step.num}>
                  <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                    <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] items-stretch rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121]">
                      {/* Left cell: Number badge + Title */}
                      <div className="px-6 py-5 md:border-r border-white/[0.07] flex items-center gap-4 bg-[#222222]">
                        <span className="inline-flex items-center justify-center w-[42px] h-[42px] rounded-[4px] border border-[#f3b23a]/25 bg-[#f3b23a]/[0.08] font-label text-[16px] font-medium text-[#f3b23a] shrink-0">
                          {step.num}
                        </span>
                        <h3 className="font-heading text-[20px] leading-[1.15] text-white/85 font-normal">
                          {step.num === "1" ? (
                            <>
                              Activate
                              <br />
                              Rulepack
                            </>
                          ) : step.num === "2" ? (
                            <>
                              Add firm
                              <br />
                              Policies
                            </>
                          ) : step.num === "3" ? (
                            <>
                              Connect
                              <br />
                              Surfaces
                            </>
                          ) : (
                            "Enforce Communications"
                          )}
                        </h3>
                      </div>

                      {/* Right cell: Description */}
                      <div className="px-6 py-5 flex items-center border-t md:border-t-0 border-white/[0.07]">
                        <p className="font-label text-[14.5px] leading-[1.5] text-white/60">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Row of 9 amber downward arrows between cards */}
                  {idx < POLICY_STEPS.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="flex items-center justify-between px-8 py-5"
                    >
                      {Array.from({ length: 9 }).map((_, aIdx) => (
                        <img
                          key={aIdx}
                          src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c92ef8def5a8ce090cc44_e2557beae0767ef66ae8d5f20e63cc59_arrow-down.svg"
                          alt=""
                          className="w-3.5 h-3.5 object-contain opacity-65"
                        />
                      ))}
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* //04 Example Controls */}
          <div id="example-controls" className="scroll-mt-32">
            <h2 className="font-heading text-[38px] sm:text-[48px] md:text-[52px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5">
              Every rule maps to a verdict.
            </h2>
            <p className="text-[17px] sm:text-[18.5px] leading-[1.55] text-white/60 max-w-[600px] mb-12">
              Every rule in Policy maps to an enforcement action: pass, rewrite,
              block, or escalate. Here is what that looks like.
            </p>

            {/* Double-Bordered Controls Mapping Table */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-[#2b2b2b] bg-[#1b1b1b]">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#2b2b2b] bg-[#222222] divide-x divide-[#2b2b2b]">
                        <th className="px-6 py-4 font-label text-[11px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Rule
                        </th>
                        <th className="px-6 py-4 font-label text-[11px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Risk
                        </th>
                        <th className="px-6 py-4 font-label text-[11px] font-medium uppercase tracking-[0.06em] text-white/50">
                          Enforcement
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2b2b2b] font-label text-[13px]">
                      {EXAMPLE_CONTROLS.map((row) => (
                        <tr
                          key={row.rule}
                          className="divide-x divide-[#2b2b2b] hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="px-6 py-4 text-white/90 whitespace-nowrap">
                            <span className="text-[#f3b23a] mr-2.5">→</span>
                            {row.rule}
                          </td>
                          <td className="px-6 py-4 text-white/65 whitespace-nowrap">
                            <span className="text-[#f3b23a] mr-2.5">→</span>
                            {row.risk}
                          </td>
                          <td className="px-6 py-4 text-white/85 whitespace-nowrap">
                            <span className="text-[#f3b23a] mr-2.5">→</span>
                            {row.enforcement}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
