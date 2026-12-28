"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "security-pillars", code: "//01", label: "Security Pillars" },
  { id: "trust-center", code: "//02", label: "Trust Center" },
];

const PILLARS = [
  {
    code: "//A",
    title: "Data Protection",
    desc: "Encryption, isolation, and privacy controls designed to protect customer data across regulated workflows.",
  },
  {
    code: "//B",
    title: "Access Control",
    desc: "Identity, permissions, and enterprise access management across teams, environments, and integrations.",
  },
  {
    code: "//C",
    title: "Infrastructure Security",
    desc: "Secure cloud infrastructure with monitoring, logging, and operational controls.",
  },
  {
    code: "//D",
    title: "Compliance Operations",
    desc: "Continuous review, documentation, and audit readiness aligned to SOC 2, ISO 27001, GDPR, and HIPAA.",
  },
];

const TRUST_ITEMS = [
  "Compliance reports (SOC 2, ISO 27001)",
  "Security policies",
  "Privacy documentation",
  "Vendor questionnaires",
  "Supporting security materials",
];

export default function CompanySecurityContent() {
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
    <section className="w-full bg-[#222222] text-white py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 lg:gap-16 items-start">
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
                      className={`font-label text-[11px] font-medium ${
                        isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[17px] leading-snug transition-colors ${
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
                    <div className="relative w-px h-[56px] ml-[9px] my-1 bg-white/15">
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
        <div className="min-w-0 w-full space-y-28 md:space-y-36">
          {/* ===== //01 SECURITY PILLARS ===== */}
          <div id="security-pillars" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Security Pillars
            </div>
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              Security controls for enterprise deployment.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[680px] mb-10">
              ZeroDrift&apos;s security program is built to support enterprise AI
              deployment, vendor review, and regulated customer requirements.
            </p>

            <div className="p-[8px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 md:grid-cols-2">
                {PILLARS.map((p, idx) => (
                  <div
                    key={p.code}
                    className={`flex flex-col border-[#343434] ${
                      idx < 2 ? "border-b" : "border-b md:border-b-0"
                    } ${idx === 3 ? "border-b-0" : ""} ${
                      idx % 2 === 0 ? "md:border-r" : "md:border-r-0"
                    }`}
                  >
                    <div className="px-6 py-4 bg-[#222222] border-b border-[#343434] flex items-baseline gap-2.5">
                      <span className="font-label text-[11px] text-[#f3b23a] shrink-0">
                        {p.code}
                      </span>
                      <h3 className="font-heading text-[22px] text-white font-normal">
                        {p.title}
                      </h3>
                    </div>
                    <div className="px-6 py-5 pl-[48px] bg-[#1a1a1a] flex-1">
                      <p className="text-[14.5px] leading-[1.58] text-white/60">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //02 TRUST CENTER ===== */}
          <div id="trust-center" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Trust Center
            </div>
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              Review ZeroDrift&apos;s security posture.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[680px] mb-10">
              Security, legal, and procurement teams can access compliance
              reports, policies, and supporting documentation through the
              ZeroDrift Trust Center.
            </p>

            <div className="p-[8px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
                {/* Left: Trust Center Checklist */}
                <div className="flex flex-col lg:border-r border-[#343434]">
                  <div className="h-[34px] px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                  </div>
                  <div className="px-6 py-2 border-b border-[#2e2e2e] font-label text-[10px] uppercase tracking-[0.07em] text-white/40">
                    Security
                  </div>
                  <div className="px-6 py-4 border-b border-[#2e2e2e] bg-[#222222] flex items-center gap-2.5">
                    <img
                      src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                      alt=""
                      className="w-[16px] h-[16px] object-contain shrink-0"
                    />
                    <h3 className="font-heading text-[24px] text-white font-normal">
                      ZeroDrift Trust Center
                    </h3>
                  </div>
                  <div className="h-[14px] w-full border-b border-[#2e2e2e] bg-[#191919]" />
                  <div className="divide-y divide-[#2e2e2e] flex-1">
                    {TRUST_ITEMS.map((item) => (
                      <div
                        key={item}
                        className="px-6 py-4 flex items-center gap-3 font-label text-[13px] text-white/80"
                      >
                        <span className="text-[#f3b23a]">→</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 border-t border-[#2e2e2e]">
                    <Link
                      href="/#contact"
                      className="group inline-flex items-center gap-3 h-[46px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] font-medium transition-colors"
                    >
                      <span>Get a Demo</span>
                      <span className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Right: Compliance badges on dark grid */}
                <div
                  className="bg-[#171717] border-t lg:border-t-0 border-[#343434] flex items-center justify-center p-10 min-h-[240px]"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 75%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-center gap-5">
                    {[
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b981d503d973ad660c01_AICPA.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b953ef4f6618e73a9815_ISO.svg",
                      "https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a19b94bc9a204dd3a432bca_GDPR.svg",
                    ].map((src) => (
                      <div
                        key={src}
                        className="w-[62px] h-[62px] rounded-[8px] border border-white/[0.09] bg-[#1e1e1e]/95 flex items-center justify-center p-2.5"
                      >
                        <img
                          src={src}
                          alt=""
                          className="w-full h-full object-contain opacity-90"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
