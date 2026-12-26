"use client";

import React, { useEffect, useState } from "react";

const TOC_ITEMS = [
  { id: "see-everything", code: "//01", label: "See everything" },
  {
    id: "drill-into-any-decision",
    code: "//02",
    label: "Drill Into Any Decision",
  },
  { id: "act-from-the-dashboard", code: "//03", label: "Act From the Dashboard" },
];

const FILTERS = ["All", "Surface", "Risk", "Rule", "Team", "Verdict"];

const LIVE_FEED = [
  {
    time: "09:41 AM",
    surface: "Wealth Chatbox",
    verdict: "REWRITE",
    risk: "High",
    rule: "FINRA 2210",
    color: "text-[#f3b23a]",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c1ce7c60654d518ae3_command-03.svg",
  },
  {
    time: "09:39 AM",
    surface: "Advisor Email",
    verdict: "PASS",
    risk: "Low",
    rule: "Firm Policy 2.1",
    color: "text-[#2fc91e]",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4060320e5984388e11e_clean.svg",
  },
  {
    time: "09:37 AM",
    surface: "Marketing Agent",
    verdict: "ESCALATE",
    risk: "Medium",
    rule: "Missing Disclosure",
    color: "text-[#f3b23a]",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1c4e6528c89451e44990f8_escalated.svg",
  },
  {
    time: "09:34 AM",
    surface: "Support API",
    verdict: "BLOCK",
    risk: "Critical",
    rule: "Restricted Data",
    color: "text-[#e73c3c]",
    icon: "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1bf4c15999bd422691fea2_command-01.svg",
  },
];

const EVENT_TRAIL = [
  { label: "Surface:", value: "Wealth Management Chatbot" },
  { label: "User Type:", value: "External Client" },
  { label: "Verdict:", value: "REWRITE", color: "text-[#f3b23a]" },
  { label: "Rule Cited:", value: "FINRA Rule 2210" },
  { label: "Policy Match:", value: "Promissory Performance Language" },
  { label: "Original Output:", value: "Safe way to generate strong returns" },
  {
    label: "Final Output:",
    value: "Suitability and risk-aware rewrite delivered",
    color: "text-[#2fc91e]",
  },
  {
    label: "Delivery Status:",
    value: "Safe response delivered",
    color: "text-[#2fc91e]",
  },
  { label: "Evidence Status:", value: "Logged" },
];

const DASHBOARD_ACTIONS = [
  {
    code: "//A",
    title: "Approve and Escalate",
    desc: "Route high-risk content to the right reviewers.",
  },
  {
    code: "//B",
    title: "Block",
    desc: "Stop prohibited outputs before they're sent.",
  },
  {
    code: "//C",
    title: "Adjust Controls",
    desc: "Tune rules, thresholds, and routing live.",
  },
  {
    code: "//D",
    title: "Export Evidence",
    desc: "Package verdicts, rules, and outputs for exams.",
  },
  {
    code: "//E",
    title: "Control Agents",
    desc: "Monitor and pause risky AI communication.",
  },
];

export default function CommandContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>([0, 0, 0]);
  const [activeFilter, setActiveFilter] = useState("All");

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const nextProgresses = [0, 0, 0];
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
          {/* //01 See everything */}
          <div id="see-everything" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              A live feed of every AI message
              <br />
              your company sends.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[600px] mb-10">
              Filter by surface, risk, rule, team, or verdict. Nothing leaves
              the company without a record.
            </p>

            {/* Double-Bordered Command Dashboard Window */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-[#343434] bg-[#1e1e1e]">
                {/* Window Bar */}
                <div className="h-[38px] px-4 border-b border-[#343434] bg-[#222222] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                      <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                    </div>
                    <span className="ml-2 font-label text-[10.5px] uppercase tracking-[0.06em] text-white/50">
                      Command Dashboard
                    </span>
                  </div>
                </div>

                {/* Filter Bar */}
                <div className="px-5 py-3.5 border-b border-[#343434] bg-[#1b1b1b] flex flex-wrap items-center gap-2">
                  <span className="font-label text-[10px] uppercase tracking-[0.06em] text-white/40 mr-2">
                    Filter by:
                  </span>
                  {FILTERS.map((f) => {
                    const active = f === activeFilter;
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setActiveFilter(f)}
                        className={`px-2.5 py-1 rounded-[4px] font-label text-[11px] border transition-colors cursor-pointer ${
                          active
                            ? "border-[#f3b23a]/40 bg-[#f3b23a]/10 text-[#f3b23a]"
                            : "border-white/[0.08] bg-white/[0.03] text-white/60 hover:text-white"
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>

                {/* Ruled Live Feed Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#343434] divide-x divide-[#343434] bg-[#212121]">
                        {["Time", "Surface", "Verdict", "Risk", "Rule"].map(
                          (col) => (
                            <th
                              key={col}
                              className="px-5 py-3.5 font-label text-[10.5px] font-medium uppercase tracking-[0.06em] text-white/45 whitespace-nowrap"
                            >
                              {col}
                            </th>
                          )
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2e2e2e] font-label text-[12.5px]">
                      {LIVE_FEED.map((row) => (
                        <tr
                          key={row.time}
                          className="divide-x divide-[#2e2e2e] hover:bg-white/[0.02] transition-colors"
                        >
                          <td className="px-5 py-4 text-white/55 whitespace-nowrap">
                            {row.time}
                          </td>
                          <td className="px-5 py-4 text-white/85 whitespace-nowrap">
                            {row.surface}
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-2 font-medium ${row.color}`}
                            >
                              <img
                                src={row.icon}
                                alt=""
                                aria-hidden="true"
                                className="w-3.5 h-3.5 object-contain shrink-0"
                              />
                              {row.verdict}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-white/70 whitespace-nowrap">
                            {row.risk}
                          </td>
                          <td className="px-5 py-4 text-white/80 whitespace-nowrap">
                            {row.rule}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* //02 Drill Into Any Decision */}
          <div id="drill-into-any-decision" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Every verdict has a full trail.
            </h2>
            <p className="text-[17px] sm:text-[18px] leading-[1.55] text-white/60 max-w-[620px] mb-10">
              Click any event to see the message, the rule that fired, the
              reasoning, and the final output delivered. This is the trail your
              compliance team hands a regulator.
            </p>

            {/* Double-Bordered Enforcement Event Window (exact 4-col ruled layout matching Image 2) */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] max-w-[920px]">
              <div className="rounded-[8px] overflow-hidden border border-[#343434] bg-[#1e1e1e]">
                {/* Row 0: Dots bar */}
                <div className="h-[34px] px-4 border-b border-[#343434] bg-[#222222] flex items-center gap-1.5">
                  <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                  <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                  <span className="w-[10px] h-[10px] rounded-full border border-white/[0.15]" />
                </div>

                {/* Subhead row */}
                <div className="px-4 py-2.5 border-b border-[#343434] bg-[#212121]">
                  <span className="font-label text-[10px] uppercase tracking-[0.06em] text-white/45">
                    Command Dashboard
                  </span>
                </div>

                {/* Title row */}
                <div className="px-4 py-3.5 border-b border-[#343434] bg-[#212121]">
                  <h3 className="font-heading text-[21px] leading-tight text-white/85 font-normal">
                    Enforcement Event
                  </h3>
                </div>

                {/* 6-Row 4-Column Ruled Table */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse font-label text-[12.5px]">
                    <tbody className="divide-y divide-[#2e2e2e]">
                      <tr className="divide-x divide-[#2e2e2e]">
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap w-[150px]">
                          Surface:
                        </td>
                        <td className="px-4 py-3.5 text-white/85 whitespace-nowrap">
                          Wealth Management Chatbot
                        </td>
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap w-[150px]">
                          User Type:
                        </td>
                        <td className="px-4 py-3.5 text-white/85 whitespace-nowrap">
                          External Client
                        </td>
                      </tr>
                      <tr className="divide-x divide-[#2e2e2e]">
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap">
                          Verdict:
                        </td>
                        <td className="px-4 py-3.5 text-[#f3b23a] font-medium whitespace-nowrap">
                          REWRITE
                        </td>
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap">
                          Rule Cited:
                        </td>
                        <td className="px-4 py-3.5 text-white/85 whitespace-nowrap">
                          FINRA Rule 2210
                        </td>
                      </tr>
                      <tr className="divide-x divide-[#2e2e2e]">
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap">
                          Policy Match:
                        </td>
                        <td colSpan={3} className="px-4 py-3.5 text-white/85">
                          Promissory Performance Language
                        </td>
                      </tr>
                      <tr className="divide-x divide-[#2e2e2e]">
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap">
                          Original Output:
                        </td>
                        <td colSpan={3} className="px-4 py-3.5 text-white/85">
                          Safe way to generate strong returns
                        </td>
                      </tr>
                      <tr className="divide-x divide-[#2e2e2e]">
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap">
                          Final Output:
                        </td>
                        <td colSpan={3} className="px-4 py-3.5 text-[#2fc91e]">
                          Suitability and risk-aware rewrite delivered
                        </td>
                      </tr>
                      <tr className="divide-x divide-[#2e2e2e]">
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap">
                          Delivery Status:
                        </td>
                        <td className="px-4 py-3.5 text-[#2fc91e] whitespace-nowrap">
                          Safe response delivered
                        </td>
                        <td className="px-4 py-3.5 text-white/50 bg-[#212121] whitespace-nowrap">
                          Evidence Status:
                        </td>
                        <td className="px-4 py-3.5 text-white/85 whitespace-nowrap">
                          Logged
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>

          {/* //03 Act From the Dashboard */}
          <div id="act-from-the-dashboard" className="scroll-mt-32">
            <h2 className="font-heading text-[36px] sm:text-[44px] md:text-[48px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-10">
              From visibility to control,
              <br />
              in one place.
            </h2>

            {/* Double-Bordered 5-Row Ruled Actions Table */}
            <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] overflow-hidden border border-white/[0.07] bg-[#212121] divide-y divide-white/[0.07]">
                {DASHBOARD_ACTIONS.map((action) => (
                  <div
                    key={action.code}
                    className="grid grid-cols-1 md:grid-cols-[280px_1fr] items-stretch"
                  >
                    <div className="px-6 py-5 md:py-6 md:border-r border-white/[0.07] flex items-start gap-2.5 bg-[#222222]">
                      <span className="font-label text-[10.5px] font-medium text-[#f3b23a] shrink-0 pt-[3px]">
                        {action.code}
                      </span>
                      <h3 className="font-heading text-[21px] leading-[1.15] text-white/85 font-normal">
                        {action.title}
                      </h3>
                    </div>
                    <div className="px-6 py-5 md:py-6 flex items-center">
                      <p className="font-label text-[14.5px] leading-[1.5] text-white/60">
                        {action.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
