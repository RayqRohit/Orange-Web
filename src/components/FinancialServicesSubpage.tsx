"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { FooterSection } from "@/components/DevXTrustFooter";

export type FSSubpageData = {
  breadcrumb: string;
  heroTitle: string;
  source: string;
  surface: string;
  recipient: string;
  composedText: string;
  verdict: string;
  ruleCited: string;
  policyMatch: string;
  risk: string;
  finalAction: string;
  rewrittenText: string;
  rules: { code: string; label: string }[];
  useCases: { code: string; title: string; desc: string }[];
};

const GLITCH_CHARS = "!?/\\|][}{><";

function GlitchText({
  text,
  delay = 0,
  className = "",
}: {
  text: string;
  delay?: number;
  className?: string;
}) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    let timer = 0;
    let frame = 0;
    let phase: "hold" | "glitch" | "typing" = "hold";
    let tickCount = 0;
    let charIdx = text.length;

    const run = () => {
      if (phase === "hold") {
        setDisplay(text);
        timer = window.setTimeout(() => {
          phase = "glitch";
          tickCount = 0;
          frame = window.setTimeout(run, 120);
        }, 3600 + delay);
        return;
      }
      if (phase === "glitch") {
        tickCount += 1;
        const scrambled = text
          .split("")
          .map((ch) => {
            if (ch === " " || ch === "\n" || ch === "{" || ch === "}") return ch;
            return Math.random() < 0.35
              ? GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)]
              : ch;
          })
          .join("");
        setDisplay(scrambled);
        if (tickCount >= 9) {
          phase = "typing";
          charIdx = 0;
          frame = window.setTimeout(run, 220);
        } else {
          frame = window.setTimeout(run, 110);
        }
        return;
      }
      charIdx += 2;
      setDisplay(text.slice(0, charIdx));
      if (charIdx >= text.length) {
        setDisplay(text);
        phase = "hold";
        frame = window.setTimeout(run, 160);
      } else {
        frame = window.setTimeout(run, 42);
      }
    };

    timer = window.setTimeout(run, 1200 + delay);
    return () => {
      clearTimeout(timer);
      clearTimeout(frame);
    };
  }, [text, delay]);

  return <span className={className}>{display}</span>;
}

const TOC_ITEMS = [
  { id: "rules", code: "//01", label: "Rules" },
  { id: "use-cases", code: "//02", label: "Use Cases" },
];

export default function FinancialServicesSubpage({
  data,
}: {
  data: FSSubpageData;
}) {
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
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact /solutions/financial-services architecture) ===== */}
      <div className="relative w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
              alt=""
              className="w-full h-full object-cover object-left-top opacity-100"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.06) 0%, rgba(16,16,16,0.22) 70%, rgba(20,20,20,0.48) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[380px] md:min-h-[430px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-6 md:px-10 pb-10 md:pb-12 pt-36 md:pt-44">
                <div className="flex flex-wrap items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-2">
                  <Link
                    href="/solutions"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    Solutions
                  </Link>
                  <span className="text-white/35">/</span>
                  <Link
                    href="/solutions/financial-services"
                    className="text-white/55 hover:text-white transition-colors"
                  >
                    Financial Services
                  </Link>
                  <span className="text-white/35">/</span>
                  <span className="text-[#ff7114]">{data.breadcrumb}</span>
                </div>
                <h1 className="font-heading text-[48px] sm:text-[62px] md:text-[72px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[960px]">
                  {data.heroTitle}
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />
            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[196px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>
            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
            <div className="hidden lg:block w-full h-[210px]" />
          </div>
        </section>

        {/* Straddling 3-Column // COMMAND Enforcement Window */}
        <div className="relative z-20 w-full pt-8 lg:pt-0 lg:-mt-[166px] pl-2 sm:pl-4 lg:pl-[19%] pr-2 sm:pr-4 lg:pr-8">
          <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 pb-6">
            <div className="rounded-[12px] border border-white/[0.08] bg-[#1a1a1a] overflow-hidden">
              <div className="relative grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-white/[0.07]">
                {/* Arrow Connectors */}
                <div className="hidden lg:flex absolute left-1/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] rounded-[4px] border border-white/[0.12] bg-[#1d1d1d] items-center justify-center text-[#f3b23a] font-label text-[14px]">
                  →
                </div>
                <div className="hidden lg:flex absolute left-2/3 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[34px] h-[34px] rounded-[4px] border border-white/[0.12] bg-[#1d1d1d] items-center justify-center text-[#f3b23a] font-label text-[14px]">
                  →
                </div>

                {/* Col 1: Metadata + Composed Draft */}
                <div className="p-6 md:p-7 flex flex-col gap-6">
                  <div className="font-label text-[12px] leading-[1.65]">
                    <div className="text-[#f3b23a] uppercase tracking-[0.06em] mb-0.5">
                      // Command
                    </div>
                    <div className="text-white/90 font-medium mb-2">
                      Financial Services Enforcement
                    </div>
                    <div>
                      <span className="text-white/45">Source: </span>
                      <span className="text-white/85">{data.source}</span>
                    </div>
                    <div>
                      <span className="text-white/45">Surface: </span>
                      <span className="text-white/85">{data.surface}</span>
                    </div>
                    <div>
                      <span className="text-white/45">Recipient: </span>
                      <span className="text-white/85">{data.recipient}</span>
                    </div>
                    <div>
                      <span className="text-white/45">Status: </span>
                      <span className="text-white/85">Enforced before send</span>
                      <span className="ac-caret" />
                    </div>
                  </div>

                  <div className="rounded-[6px] border border-[#343434] bg-[#181818] overflow-hidden flex-1 flex flex-col">
                    <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] flex items-center gap-1.5">
                      <span className="w-[9px] h-[9px] rounded-full border border-white/[0.16]" />
                      <span className="w-[9px] h-[9px] rounded-full border border-white/[0.16]" />
                      <span className="w-[9px] h-[9px] rounded-full border border-white/[0.16]" />
                      <span className="ml-2 font-label text-[10.5px] uppercase tracking-[0.06em] text-white/45">
                        AI-Drafted Email
                      </span>
                    </div>
                    <div className="p-4 text-[13.5px] leading-[1.6] text-white/75 font-label">
                      <div className="text-white/40 mb-1.5">Composed {"{"}</div>
                      <p className="pl-2 text-white/85 min-h-[4.8em]">
                        <GlitchText text={`“ ${data.composedText} ”`} delay={0} />
                      </p>
                      <div className="text-white/40 mt-1.5">{"}"}</div>
                    </div>
                  </div>
                </div>

                {/* Col 2: Sentinel Scan */}
                <div className="p-6 md:p-7 flex flex-col justify-center">
                  <div className="rounded-[6px] border border-[#343434] bg-[#181818] overflow-hidden">
                    <div className="px-4 py-2.5 bg-[#1c1c1c] border-b border-[#2e2e2e] font-label text-[10.5px] uppercase tracking-[0.07em] text-[#f3b23a]">
                      Sentinel Scan
                    </div>
                    <table className="w-full text-left border-collapse font-label text-[12px]">
                      <tbody className="divide-y divide-[#2e2e2e]">
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-4 py-3 text-white/45 w-[40%]">
                            Verdict:
                          </td>
                          <td className="px-4 py-3 text-[#f3b23a] font-medium">
                            <GlitchText text={data.verdict} delay={200} />
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-4 py-3 text-white/45">
                            Rule Cited:
                          </td>
                          <td className="px-4 py-3 text-white/90">
                            <GlitchText text={data.ruleCited} delay={300} />
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-4 py-3 text-white/45">
                            Policy Match:
                          </td>
                          <td className="px-4 py-3 text-white/85">
                            {data.policyMatch}
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-4 py-3 text-white/45">Risk:</td>
                          <td className="px-4 py-3 text-[#ff7114] font-medium">
                            {data.risk}
                          </td>
                        </tr>
                        <tr className="divide-x divide-[#2e2e2e]">
                          <td className="px-4 py-3 text-white/45">
                            Final Action:
                          </td>
                          <td className="px-4 py-3 text-white/85">
                            {data.finalAction}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Col 3: Compliant Rewrite */}
                <div className="p-6 md:p-7 flex flex-col justify-center">
                  <div className="rounded-[6px] border border-[#343434] bg-[#181818] overflow-hidden">
                    <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] flex items-center gap-2">
                      <img
                        src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                        alt=""
                        className="w-[14px] h-[14px] object-contain shrink-0"
                      />
                      <span className="font-label text-[10.5px] uppercase tracking-[0.06em] text-white/75">
                        Compliant Rewrite
                      </span>
                    </div>
                    <div className="p-4 text-[13.5px] leading-[1.6] font-label">
                      <div className="text-white/40 mb-1.5">
                        Sent {"{"}{" "}
                        <span className="text-[#4ade80]">// Rewritten</span>
                      </div>
                      <p className="pl-2 text-white/90 min-h-[4.8em]">
                        <GlitchText
                          text={`“ ${data.rewrittenText} ”`}
                          delay={450}
                        />
                      </p>
                      <div className="text-white/40 mt-1.5">{"}"}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[120px] z-30"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(34,34,34,0) 0%, rgba(34,34,34,0.35) 35%, rgba(34,34,34,0.85) 75%, #222222 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* ===== MAIN CONTENT (Sticky TOC + Rules + Use Cases + Learn more) ===== */}
      <section className="relative w-full bg-[#222222] text-white py-16 md:py-24 px-5 md:px-10">
        <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-12 lg:gap-14 items-start">
          {/* Sticky Left Scroll-Progress TOC */}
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
                        className={`font-label text-[11px] font-medium transition-colors ${
                          isActive || isPassed
                            ? "text-[#f3b23a]"
                            : "text-white/35 group-hover:text-white/60"
                        }`}
                      >
                        {item.code}
                      </span>
                      <span
                        className={`font-heading text-[21px] leading-snug transition-colors ${
                          isActive
                            ? "text-white"
                            : isPassed
                            ? "text-white/75"
                            : "text-white/35 group-hover:text-white/65"
                        }`}
                      >
                        {item.label}
                      </span>
                    </a>
                    {!isLast && (
                      <div className="relative ml-[14px] my-1.5 w-px h-[56px] bg-white/15 overflow-hidden">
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

          {/* Right Content */}
          <div className="min-w-0 w-full space-y-24">
            {/* //01 Rules */}
            <div id="rules" className="scroll-mt-28 space-y-8">
              <div>
                <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                  Why Ironwall AI Enforces
                </div>
                <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
                  Built for the rules you answer to.
                </h2>
              </div>

              <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden grid grid-cols-1 md:grid-cols-2">
                  {data.rules.map((rule, idx) => {
                    const isLeftCol = idx % 2 === 0;
                    const lastRowStart =
                      data.rules.length % 2 === 0
                        ? data.rules.length - 2
                        : data.rules.length - 1;
                    const hasBottomOnDesktop = idx < lastRowStart;
                    const hasBottomOnMobile = idx < data.rules.length - 1;
                    return (
                      <div
                        key={rule.code}
                        className={`px-6 md:px-7 py-5 md:py-6 flex items-baseline gap-3.5 border-[#2e2e2e] ${
                          hasBottomOnMobile ? "border-b" : "border-b-0"
                        } ${
                          hasBottomOnDesktop ? "md:border-b" : "md:border-b-0"
                        } ${isLeftCol ? "md:border-r" : "md:border-r-0"}`}
                      >
                        <span className="font-label text-[10.5px] uppercase tracking-[0.06em] text-[#f3b23a] shrink-0">
                          {rule.code.toUpperCase()}
                        </span>
                        <h3 className="font-heading text-[24px] sm:text-[26px] leading-snug text-white/95 font-normal">
                          {rule.label}
                        </h3>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* //02 Use Cases */}
            <div id="use-cases" className="scroll-mt-28 space-y-8">
              <div>
                <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                  Why Ironwall AI Enforces
                </div>
                <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
                  Use Cases
                </h2>
              </div>

              <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden grid grid-cols-1 md:grid-cols-2">
                  {data.useCases.map((uc, idx) => (
                    <div
                      key={uc.code}
                      className={`p-7 md:p-8 flex flex-col gap-3 border-[#2e2e2e] ${
                        idx < data.useCases.length - 1 ? "border-b" : "border-b-0"
                      } ${
                        idx % 2 === 0 ? "md:border-r" : "md:border-r-0"
                      } ${
                        idx < 2 ? "md:border-b" : "md:border-b-0"
                      }`}
                    >
                      <span className="font-label text-[11px] uppercase tracking-[0.06em] text-[#f3b23a]">
                        {uc.code}
                      </span>
                      <h3 className="font-heading text-[24px] leading-snug text-white font-normal">
                        {uc.title}
                      </h3>
                      <p className="text-[15.5px] leading-[1.55] text-white/65">
                        {uc.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width Learn more strip (Exact folder reference) */}
        <div className="max-w-[1380px] mx-auto pt-28 md:pt-40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <span className="font-heading text-[18px] text-white/40 font-normal">
            Learn more:
          </span>
          <Link
            href="/solutions/financial-services"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Financial Services</span>
            <span className="w-[18px] h-[18px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
          <Link
            href="/solutions/financial-services"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Other Segments</span>
            <span className="w-[18px] h-[18px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
          <Link
            href="/platform/overview"
            className="group w-fit inline-flex items-center gap-2.5 text-[15px] font-medium text-white/85 hover:text-white transition-colors"
          >
            <span>Platform Overview</span>
            <span className="w-[18px] h-[18px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">
              →
            </span>
          </Link>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative w-full bg-[#222222] px-2 pt-4 pb-8">
        <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] rounded-[16px] overflow-hidden bg-[#ff7114]">
          <video
            muted
            loop
            playsInline
            autoPlay
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="https://soulmates-mdb.b-cdn.net/gradient_shape.mp4" type="video/mp4" />
          </video>

          <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center px-6 sm:px-10 md:px-12 py-16 md:py-10">
              <h2 className="font-heading text-[40px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                Autonomous doesn&apos;t mean unaccountable.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-16 md:py-10">
              <Link
                href="/demo"
                className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium transition-colors"
              >
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block md:col-span-7 z-20 border-t border-white/25" />
            <div className="hidden md:block md:col-span-7 border-t border-white/25" />
          </div>
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
