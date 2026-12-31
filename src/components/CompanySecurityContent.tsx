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
    title: "Zero Data Retention",
    desc: "Raw prompts, secrets, and retrieved documents are inspected in memory and never stored or used for training.",
  },
  {
    code: "//B",
    title: "Access Control",
    desc: "SSO/SAML, granular RBAC, and scoped API keys across engineering teams, environments, and model gateways.",
  },
  {
    code: "//C",
    title: "Infrastructure Security",
    desc: "Hardened Kubernetes and VPC deployment options with TLS 1.3, BYOK encryption, and immutable security logs.",
  },
  {
    code: "//D",
    title: "Independent Audits",
    desc: "Continuous pen-testing, vulnerability scanning, and compliance readiness aligned to SOC 2, ISO 27001, GDPR, and HIPAA.",
  },
];

const TRUST_ITEMS = [
  "Audit reports (SOC 2 Type II, ISO 27001)",
  "Zero-retention data architecture",
  "Encryption and BYOK whitepaper",
  "Security questionnaires (CAIQ, SIG)",
  "Pen-test summaries and SLAs",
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
    <section className="w-full bg-[#222222] text-white py-14 sm:py-20 md:py-28 2xl:py-32 px-3.5 sm:px-5 md:px-10 2xl:px-14">
      <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] 2xl:grid-cols-[290px_1fr] gap-12 lg:gap-16 2xl:gap-20 items-start">
        {/* Sticky Left TOC Rail */}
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
                      className={`font-label text-[11px] 2xl:text-[12.5px] font-medium ${
                        isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                      }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[17px] 2xl:text-[20px] leading-snug transition-colors ${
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
                    <div className="relative w-px h-[56px] 2xl:h-[68px] ml-[9px] 2xl:ml-[10px] my-1 bg-white/15">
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
        <div className="min-w-0 w-full space-y-20 md:space-y-36 2xl:space-y-44">
          {/* ===== //01 SECURITY PILLARS ===== */}
          <div id="security-pillars" className="scroll-mt-28">
            <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Security Pillars
            </div>
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[780px] 2xl:max-w-[940px]">
              Security controls for production AI.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[680px] 2xl:max-w-[800px] mb-10 2xl:mb-12">
              Ironwall AI&apos;s architecture is built from the ground up to
              pass strict AppSec, CISO, and enterprise vendor reviews.
            </p>

            <div className="p-[8px] 2xl:p-[10px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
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
                    <div className="px-6 2xl:px-7 py-4 2xl:py-5 bg-[#222222] border-b border-[#343434] flex items-baseline gap-2.5">
                      <span className="font-label text-[11px] 2xl:text-[12.5px] text-[#f3b23a] shrink-0">
                        {p.code}
                      </span>
                      <h3 className="font-heading text-[22px] 2xl:text-[26px] text-white font-normal">
                        {p.title}
                      </h3>
                    </div>
                    <div className="px-6 2xl:px-7 py-5 2xl:py-6 pl-[48px] 2xl:pl-[56px] bg-[#1a1a1a] flex-1">
                      <p className="text-[14.5px] 2xl:text-[17px] leading-[1.58] text-white/60">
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
            <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Trust Center
            </div>
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[48px] 2xl:text-[58px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[780px] 2xl:max-w-[940px]">
              Inspect Ironwall AI&apos;s security posture.
            </h2>
            <p className="text-[16.5px] 2xl:text-[19.5px] leading-[1.6] text-white/60 max-w-[680px] 2xl:max-w-[800px] mb-10 2xl:mb-12">
              Security, legal, and procurement teams can request audit reports,
              architecture docs, and pen-test summaries directly from the
              Ironwall Trust Hub.
            </p>

            <div className="p-[8px] 2xl:p-[10px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden grid grid-cols-1 lg:grid-cols-[1.25fr_0.75fr]">
                {/* Left: Trust Center Checklist */}
                <div className="flex flex-col lg:border-r border-[#343434]">
                  <div className="h-[34px] 2xl:h-[40px] px-4 2xl:px-5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                    <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                  </div>
                  <div className="px-6 2xl:px-7 py-2 2xl:py-2.5 border-b border-[#2e2e2e] font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.07em] text-white/40">
                    Security
                  </div>
                  <div className="px-6 2xl:px-7 py-4 2xl:py-5 border-b border-[#2e2e2e] bg-[#222222] flex items-center gap-2.5">
                    <img loading="lazy" decoding="async"
                      src="/images/ironwall-mark.png"
                      alt=""
                      className="w-[16px] h-[16px] 2xl:w-[20px] 2xl:h-[20px] object-contain shrink-0"
                    />
                    <h3 className="font-heading text-[24px] 2xl:text-[28px] text-white font-normal">
                      Ironwall Trust Hub
                    </h3>
                  </div>
                  <div className="h-[14px] w-full border-b border-[#2e2e2e] bg-[#191919]" />
                  <div className="divide-y divide-[#2e2e2e] flex-1">
                    {TRUST_ITEMS.map((item) => (
                      <div
                        key={item}
                        className="px-6 2xl:px-7 py-4 2xl:py-5 flex items-center gap-3 font-label text-[13px] 2xl:text-[15px] text-white/80"
                      >
                        <span className="text-[#f3b23a]">→</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="p-6 2xl:p-7 border-t border-[#2e2e2e]">
                    <Link
                      href="/get-access"
                      className="group inline-flex items-center gap-3 h-[46px] 2xl:h-[52px] px-6 2xl:px-7 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] 2xl:text-[16px] font-medium whitespace-nowrap transition-colors"
                    >
                      <span>Request Docs</span>
                      <span className="transition-transform group-hover:translate-x-0.5">
                        →
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Right: Compliance badges on dark grid */}
                <div
                  className="bg-[#171717] border-t lg:border-t-0 border-[#343434] flex items-center justify-center p-10 2xl:p-12 min-h-[240px]"
                  style={{
                    backgroundImage:
                      "radial-gradient(ellipse 65% 65% at 50% 50%, rgba(255,255,255,0.03) 0%, transparent 75%), linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
                    backgroundSize: "100% 100%, 14px 14px, 14px 14px",
                  }}
                >
                  <div className="flex flex-wrap items-center justify-center gap-5 2xl:gap-6">
                    {[
                      "/images/assets/AICPA.svg",
                      "/images/assets/ISO.svg",
                      "/images/assets/GDPR.svg",
                    ].map((src) => (
                      <div
                        key={src}
                        className="w-[62px] h-[62px] 2xl:w-[74px] 2xl:h-[74px] rounded-[8px] border border-white/[0.09] bg-[#1e1e1e]/95 flex items-center justify-center p-2.5 2xl:p-3"
                      >
                        <img loading="lazy" decoding="async"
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
