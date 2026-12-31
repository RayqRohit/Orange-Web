"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const INVESTOR_GROUPS = [
  [
    {
      name: "&&",
      src: "/images/assets/andandlogo.svg",
    },
    {
      name: "Atlas SGR",
      src: "/images/assets/atlas.svg",
    },
    {
      name: "Founders Future",
      src: "/images/assets/founders.svg",
    },
  ],
  [
    {
      name: "a16z speedrun",
      src: "/images/assets/speedrin.svg",
    },
    {
      name: "Reign Ventures",
      src: "/assets/investor-reign.png",
    },
    {
      name: "PitchDrive",
      src: "/images/assets/pitchdrive.svg",
    },
  ],
  [
    {
      name: "Active Capital",
      src: "/images/assets/active-capital.svg",
    },
    {
      name: "Geek Ventures",
      src: "/images/assets/geek.svg",
    },
    {
      name: "Converge",
      src: "/images/assets/converge.svg",
    },
  ],
];

const INPUTS = [
  "AI AGENTS",
  "COPILOTS",
  "TOOL CALLS",
  "RAG PIPELINES",
  "CHAT APPS",
  "INTERNAL APIS",
];

const OUTPUTS = [
  "VERIFIED PROMPTS",
  "CLEAN OUTPUTS",
  "SANDBOXED TOOLS",
  "BLOCKED INJECTIONS",
  "REDACTED SECRETS",
  "AUDIT LOGS",
];

const STEP_1_WORDS = "One firewall.".split(" ");
const STEP_2_WORDS = "Every AI surface.".split(" ");

const STATEMENT_WORDS =
  "Ironwall AI is a real-time security firewall: it inspects every prompt, tool call, and model response for injections, jailbreaks, and leaks - and blocks threats before they execute.".split(
    " "
  );

function CharRevealText({
  words,
}: {
  words: string[];
  group?: string;
}) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const chars = Array.from(
      el.querySelectorAll<HTMLSpanElement>("[data-char]")
    );
    if (!chars.length) return;

    let rafId = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Progress 0 when top hits 85% viewport -> 1 when bottom hits 42% viewport
      const start = vh * 0.92;
      const end = vh * 0.48;
      const total = start - end + rect.height;
      const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(total, 1)));

      const count = chars.length;
      const spread = 0.22; // smooth feathered transition across adjacent letters
      for (let i = 0; i < count; i++) {
        const charStart = (i / count) * (1 - spread);
        const t = Math.min(1, Math.max(0, (progress - charStart) / spread));
        const op = 0.16 + t * 0.84;
        chars[i].style.opacity = op.toFixed(3);
      }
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
    <span ref={containerRef} className="inline">
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          className="inline-block whitespace-nowrap mr-[0.22em] last:mr-0"
        >
          {word.split("").map((ch, cIdx) => (
            <span
              key={cIdx}
              data-char
              className="inline-block will-change-[opacity]"
              style={{ opacity: 0.16 }}
            >
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

export default function InvestorsAndRuntime() {
  const [groupIdx, setGroupIdx] = useState(0);
  const runtimeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setGroupIdx((prev) => (prev + 1) % INVESTOR_GROUPS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const section = runtimeRef.current;
    if (!section) return;

    const line1 = section.querySelector<HTMLElement>("[data-fw-line-1]");
    const line2 = section.querySelector<HTMLElement>("[data-fw-line-fill]");
    let rafId = 0;

    const updateLine = (el: HTMLElement | null | undefined) => {
      if (!el || !el.parentElement) return;
      const rect = el.parentElement.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.65;
      const progress = Math.min(
        1,
        Math.max(0, (triggerY - rect.top) / Math.max(rect.height, 1))
      );
      el.style.transform = `scaleY(${progress.toFixed(4)})`;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        updateLine(line1);
        updateLine(line2);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      section.querySelectorAll<HTMLElement>("[data-fw-fade]").forEach((inner) => {
        gsap.fromTo(
          inner,
          { scale: 0.92, filter: "blur(14px)", autoAlpha: 0 },
          {
            scale: 1,
            filter: "blur(0px)",
            autoAlpha: 1,
            duration: 1.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: inner,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, section);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ctx.revert();
    };
  }, []);

  const visibleCards = [
    ...INVESTOR_GROUPS[groupIdx],
    ...INVESTOR_GROUPS[(groupIdx + 1) % INVESTOR_GROUPS.length],
  ];

  return (
    <>
      {/* Section 2: Investors & Team Pedigree (exact match to Image 2: dark #222, 40/60 split, 3x2 grid with corner dots) */}
      <section
        id="investors"
        className="w-full text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #222222 0%, #222222 72%, #1f1f1f 88%, #1c1c1c 100%)",
        }}
      >
        <div className="max-w-[1600px] 2xl:max-w-[1840px] mx-auto px-5 sm:px-6 md:px-14 2xl:px-16 py-16 sm:py-24 md:py-32 2xl:py-36">
          <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-8 sm:gap-12 lg:gap-10 items-center">
            {/* Left Copy Column */}
            <div className="max-w-[400px] 2xl:max-w-[480px]">
              <h2
                data-ab-anim="1"
                className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.06] tracking-[-0.02em] text-white font-normal"
              >
                Backed by leading
                <br />
                security &amp; AI
                <br />
                venture investors.
              </h2>
              <p className="font-heading text-[16px] sm:text-[18px] 2xl:text-[21px] leading-[1.45] text-white/50 mt-4 sm:mt-5 max-w-[330px] 2xl:max-w-[410px]">
                Built by security researchers and engineers from Google,
                Cloudflare, Microsoft, and GitHub.
              </p>
            </div>

            {/* Right 3x2 Investor Card Grid with Subtle Background Grid & Corner Dots */}
            <div className="relative p-5 sm:p-14 md:p-16 2xl:p-20 border border-white/[0.035]">
              {/* Subtle square grid background (shifted -1px so outer top/left lines never double up) */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                  backgroundPosition: "-1px -1px",
                }}
              />

              {/* 4 Corner Dots (vector SVG for mathematically perfect crisp circles at any zoom) */}
              {[
                "-top-[10px] -left-[10px]",
                "-top-[10px] -right-[10px]",
                "-bottom-[10px] -left-[10px]",
                "-bottom-[10px] -right-[10px]",
              ].map((pos) => (
                <svg
                  key={pos}
                  viewBox="0 0 20 20"
                  width="20"
                  height="20"
                  aria-hidden="true"
                  className={`pointer-events-none absolute ${pos} w-[20px] h-[20px] z-20`}
                >
                  <circle cx="10" cy="10" r="10" fill="#222222" />
                  <circle cx="10" cy="10" r="5" fill="#4d4d4d" />
                </svg>
              ))}

              {/* 3x2 Dark Logo Cards (auto-cycling all 9 investors like Webflow __AB_LOGO_LOOP_INIT__) */}
              <div className="relative z-10 grid grid-cols-3 gap-3 sm:gap-8 lg:gap-11 2xl:gap-12">
                {visibleCards.map((card, i) => (
                  <div
                    key={`${card.name}-${i}`}
                    className="h-[88px] sm:h-[136px] 2xl:h-[168px] rounded-[4px] bg-[#262626] border border-white/[0.08] flex items-center justify-center px-2.5 sm:px-6 hover:bg-[#2d2d2d] transition-all duration-500"
                  >
                    <img loading="lazy" decoding="async"
                      src={card.src}
                      alt={card.name}
                      className="max-w-[85%] sm:max-w-[78%] 2xl:max-w-[82%] max-h-[48%] sm:max-h-[42%] 2xl:max-h-[46%] object-contain opacity-95 transition-opacity duration-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: One Runtime. Every AI Surface. (exact match to Image 2 placement & rail geometry) */}
      <section
        ref={runtimeRef}
        id="runtime"
        className="w-full text-white overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #1c1c1c 0%, #191919 25%, #161616 55%, #131313 80%, #101010 100%)",
        }}
      >
        {/* Uses the EXACT same max-w-[1600px] 2xl:max-w-[1840px] px-14 2xl:px-16 grid-cols-[40%_60%] gap-10 as Investors above so //01 aligns straight under the corner dot! */}
        <div className="w-full max-w-[1600px] 2xl:max-w-[1840px] mx-auto px-5 sm:px-6 md:px-14 2xl:px-16 py-16 sm:py-24 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] lg:gap-10">
            <div className="hidden lg:block" />
            {/* Vertical Timeline Grid: Left rail (-ml-[18px] centers dot/line directly under the Investors corner dot) | Right content */}
            <div className="grid grid-cols-[28px_1fr] sm:grid-cols-[36px_1fr] gap-x-4 sm:gap-x-7 lg:-ml-[18px]">
              {/* ===== //01 One runtime. ===== */}
              <div className="relative flex flex-col items-center pt-1">
                <span className="font-mono-zd text-[9px] 2xl:text-[11px] text-[#f3b23a] leading-none mb-2">
                //01
                </span>
                <span className="w-[5px] h-[5px] 2xl:w-[7px] 2xl:h-[7px] rounded-full bg-[#f3b23a] shrink-0" />
                {/* Muted base line + scroll-linked amber fill connecting //01 down to //02 */}
                <div className="relative w-px flex-1 bg-white/15 mt-1.5 mb-2 min-h-[80px] sm:min-h-[120px] overflow-hidden">
                  <div
                    data-fw-line-1
                    className="absolute inset-x-0 top-0 bottom-0 bg-[#f3b23a] origin-top"
                  />
                </div>
              </div>

              <div className="pb-14 sm:pb-24">
                <h2
                  data-scrub-trigger="1"
                  className="font-heading text-[36px] sm:text-[60px] md:text-[68px] 2xl:text-[84px] leading-[0.98] tracking-[-0.025em] text-white font-normal"
                >
                  <CharRevealText words={STEP_1_WORDS} group="1" />
                </h2>
              </div>

              {/* ===== //02 Every AI surface. + INPUTS Card ===== */}
              <div className="relative flex flex-col items-center pt-1">
                <span className="font-mono-zd text-[9px] 2xl:text-[11px] text-[#f3b23a] leading-none mb-2">
                //02
                </span>
                <span className="w-[5px] h-[5px] 2xl:w-[7px] 2xl:h-[7px] rounded-full bg-[#f3b23a] shrink-0" />
                {/* Muted base line + scroll-linked amber fill connecting //02 down to //03 */}
                <div className="relative w-px flex-1 bg-white/15 mt-1.5 mb-2 min-h-[220px] sm:min-h-[300px] overflow-hidden">
                  <div
                    data-fw-line-fill
                    className="absolute inset-x-0 top-0 bottom-0 bg-[#f3b23a] origin-top"
                  />
                </div>
                <span className="w-[5px] h-[5px] 2xl:w-[7px] 2xl:h-[7px] rounded-full bg-[#f3b23a] shrink-0" />
              </div>

              <div data-fw-fade className="pb-14 sm:pb-24">
                <h2
                  data-scrub-trigger="2"
                  className="font-heading text-[36px] sm:text-[60px] md:text-[68px] 2xl:text-[84px] leading-[0.98] tracking-[-0.025em] text-white font-normal mb-7 sm:mb-12"
                >
                  <CharRevealText words={STEP_2_WORDS} group="2" />
                </h2>

                {/* INPUTS Double-Bordered Grid Card */}
                <div className="max-w-[540px] 2xl:max-w-[660px] p-[5px] rounded-[8px] border border-white/[0.08] bg-[#161616]">
                  <div
                    className="relative rounded-[5px] border border-white/[0.06] px-4 sm:px-6 2xl:px-8 py-4 sm:py-5 2xl:py-7 bg-[#191919]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  >
                    <div className="font-mono-zd text-[10px] sm:text-[11px] 2xl:text-[12.5px] font-semibold uppercase tracking-[0.12em] text-white/55 pb-3 sm:pb-4 mb-4 sm:mb-5 border-b border-white/[0.06]">
                      Inputs
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-3.5 sm:gap-y-5">
                      {INPUTS.map((label) => (
                        <div key={label} className="flex items-center gap-2 sm:gap-2.5">
                          <span className="w-[16px] h-[16px] sm:w-[18px] sm:h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-[3px] bg-[#f3b23a]/15 border border-[#f3b23a]/40 text-[#f3b23a] font-mono-zd text-[7px] sm:text-[7.5px] 2xl:text-[9px] font-medium flex items-center justify-center shrink-0">
                            AI
                          </span>
                          <span className="font-label text-[10px] sm:text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.04em] text-white/85 whitespace-nowrap">
                            {label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* ===== //03 Enforcement Statement + OUTPUTS Card ===== */}
              <div className="relative flex flex-col items-center pt-3">
                <span className="font-mono-zd text-[9px] 2xl:text-[11px] text-white/45 leading-none">
                //03
                </span>
              </div>

              <div data-fw-fade>
                <h3
                  data-scrub-trigger="3"
                  className="font-heading text-[22px] sm:text-[30px] md:text-[31px] 2xl:text-[38px] leading-[1.3] tracking-[-0.015em] text-white font-normal mb-8 sm:mb-14 max-w-[820px] 2xl:max-w-[960px]"
                >
                  <CharRevealText words={STATEMENT_WORDS} group="3" />
                </h3>

                {/* OUTPUTS Double-Bordered Grid Card */}
                <div
                  data-fw-outputs
                  className="max-w-[540px] 2xl:max-w-[660px] p-[5px] rounded-[8px] border border-white/[0.08] bg-[#161616]"
                >
                  <div
                    className="relative rounded-[5px] border border-white/[0.06] px-4 sm:px-6 2xl:px-8 py-4 sm:py-5 2xl:py-7 bg-[#191919]"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
                      backgroundSize: "18px 18px",
                    }}
                  >
                    <div className="font-mono-zd text-[10px] sm:text-[11px] 2xl:text-[12.5px] font-semibold uppercase tracking-[0.12em] text-white/55 pb-3 sm:pb-4 mb-4 sm:mb-5 border-b border-white/[0.06]">
                      Outputs
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-3.5 sm:gap-y-5">
                      {OUTPUTS.map((label) => (
                        <div key={label} className="flex items-center gap-2 sm:gap-2.5">
                          <span className="text-[#f3b23a] text-[10px] sm:text-[11px] 2xl:text-[13px] leading-none shrink-0">
                            →
                          </span>
                          <span className="font-label text-[10px] sm:text-[11px] 2xl:text-[12.5px] font-medium uppercase tracking-[0.04em] text-white/85 whitespace-nowrap">
                            {label}
                          </span>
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
    </>
  );
}
