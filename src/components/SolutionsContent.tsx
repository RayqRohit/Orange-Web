"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const GLYPHS = "!@#$%^&*<>?/\\|[]{}=+-_~01";
const SURFACE_LINE =
  "Ironwall AI stops prompt injections, secret leaks, and unsafe tool calls across every surface where your models run.";

function SurfaceGlitchTyping({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let cancelled = false;
    let rafId = 0;
    let timeoutId = 0;

    let chars = Array.from(el.querySelectorAll<HTMLSpanElement>(".ac-char"));
    if (chars.length === 0) {
      el.textContent = "";
      const frag = document.createDocumentFragment();
      chars = Array.from(text).map((ch) => {
        const span = document.createElement("span");
        span.className = "ac-char";
        span.dataset.orig = ch;
        span.textContent = ch;
        frag.appendChild(span);
        return span;
      });
      const caret = document.createElement("span");
      caret.className = "ac-caret";
      frag.appendChild(caret);
      el.appendChild(frag);
    }

    const caret = el.querySelector<HTMLSpanElement>(".ac-caret");

    const reset = () => {
      chars.forEach((s) => {
        s.textContent = s.dataset.orig ?? "";
        s.className = "ac-char";
      });
      if (caret && chars[0]) el.insertBefore(caret, chars[0]);
    };

    const runType = () => {
      if (cancelled) return;
      reset();
      let i = 0;
      const step = () => {
        if (cancelled) return;
        const s = chars[i];
        if (s) {
          s.textContent = s.dataset.orig ?? "";
          s.classList.add("is-shown");
        }
        i += 1;
        if (caret) {
          if (i < chars.length) el.insertBefore(caret, chars[i]);
          else el.appendChild(caret);
        }
        if (i < chars.length) {
          timeoutId = window.setTimeout(step, 95);
        } else {
          timeoutId = window.setTimeout(runGlitch, 2800);
        }
      };
      timeoutId = window.setTimeout(step, 95);
    };

    const runGlitch = () => {
      if (cancelled) return;
      const start = performance.now();
      const duration = 1800;
      let lastTick = 0;
      const frame = (now: number) => {
        if (cancelled) return;
        const t = (now - start) / duration;
        if (t >= 1) {
          timeoutId = window.setTimeout(runType, 700);
          return;
        }
        if (now - lastTick >= 130) {
          lastTick = now;
          chars.forEach((s) => {
            const orig = s.dataset.orig ?? "";
            if (orig === " ") return;
            if (Math.random() < 0.15) {
              s.textContent = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
              s.classList.add("is-glitch");
            } else {
              s.textContent = orig;
              s.classList.remove("is-glitch");
            }
          });
        }
        rafId = requestAnimationFrame(frame);
      };
      rafId = requestAnimationFrame(frame);
    };

    runType();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(timeoutId);
    };
  }, [text]);

  return (
    <p
      ref={ref}
      aria-label={text}
      className="font-label text-[14px] 2xl:text-[16.5px] leading-[1.65] text-white/85 min-h-[76px] 2xl:min-h-[92px]"
    />
  );
}

const TOC_ITEMS = [
  { id: "choose-your-path", code: "//01", label: "Pick Your Path" },
  { id: "one-runtime", code: "//02", label: "One Firewall Underneath" },
];

const BY_INDUSTRY = [
  {
    code: "//01",
    title: "Finance",
    bullets: [
      "For banks, broker-dealers, hedge funds, fintechs, and trading platforms.",
      "Stop prompt injections, credential leaks, and unauthorized agent tool calls before execution.",
    ],
    href: "/teams/finance",
    cta: "View Finance",
  },
  {
    code: "//02",
    title: "Insurance",
    bullets: [
      "For carriers, brokers, MGAs, and insurtech teams.",
      "Defend claims, underwriting, and policyholder AI bots from social engineering and data theft.",
    ],
    href: "/teams/insurance",
    cta: "View Insurance",
  },
  {
    code: "//03",
    title: "Healthcare",
    bullets: [
      "For hospitals, payers, digital health apps, and medical AI teams.",
      "Prevent PHI leakage and unsafe autonomous actions across clinical copilots and RAG pipelines.",
    ],
    href: "/teams/healthcare",
    cta: "View Healthcare",
  },
  {
    code: "//04",
    title: "AI Startups",
    bullets: [
      "For teams building LLM SaaS products and customer-facing copilots.",
      "Drop inline firewall defense and automated red-teaming straight into your API in minutes.",
    ],
    href: "/teams/ai-startups",
    cta: "View AI Startups",
  },
];

const BY_ROLE = [
  {
    code: "//01",
    title: "Security",
    bullets: [
      "For AppSec engineers, SOC analysts, and CISOs.",
      "Block jailbreaks, indirect injections, and exfiltration payloads in 14 ms inline.",
    ],
    href: "/teams/security",
    cta: "For Security",
  },
  {
    code: "//02",
    title: "Leadership",
    bullets: [
      "For Heads of AI, VPs of Engineering, and founders.",
      "See every model, agent, and blocked threat across your entire org from one console.",
    ],
    href: "/teams/leadership",
    cta: "For Leadership",
  },
  {
    code: "//03",
    title: "Engineers",
    bullets: [
      "For backend, ML, and platform engineering teams.",
      "Swap one base URL in front of OpenAI, Anthropic, or Gemini. Zero architecture rewrites.",
    ],
    href: "/teams/engineers",
    cta: "For Engineers",
  },
  {
    code: "//04",
    title: "Red Teams",
    bullets: [
      "For offensive security and AI evaluation teams.",
      "Run continuous adversarial probes across 40+ attack families before every model deploy.",
    ],
    href: "/teams/red-teams",
    cta: "For Red Teams",
  },
];

const BY_SURFACE = [
  {
    label: "AI Agents",
    icon: "/images/assets/Bot.svg",
  },
  {
    label: "Copilots",
    icon: "/images/assets/email.svg",
  },
  {
    label: "Chat Apps",
    icon: "/images/assets/Chat.svg",
  },
  {
    label: "RAG Pipelines",
    icon: "/images/assets/Web-page-4.svg",
  },
  {
    label: "Tool Calls",
    icon: "/images/assets/Document-3-lines.svg",
  },
  {
    label: "Model APIs",
    icon: "/images/assets/Code.svg",
  },
];

const RUNTIME_STEPS = [
  { code: "//01", title: "Intercept", desc: "Inbound prompt or tool call" },
  { code: "//02", title: "Inspect", desc: "Sentinel 3.0 + regex DLP" },
  { code: "//03", title: "Decide", desc: "Allow, redact, block, quarantine" },
  { code: "//04", title: "Protect", desc: "Safe traffic forwarded live" },
  { code: "//05", title: "Trace", desc: "OWASP ID logged to SIEM" },
];

export default function SolutionsContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const first = document.getElementById(TOC_ITEMS[0].id);
      const second = document.getElementById(TOC_ITEMS[1].id);
      if (!first) return;
      const firstRect = first.getBoundingClientRect();
      const p = Math.min(
        1,
        Math.max(0, (anchorY - firstRect.top) / Math.max(firstRect.height, 1))
      );
      setProgress(p);
      if (second && second.getBoundingClientRect().top <= anchorY) {
        setActiveIdx(1);
      } else {
        setActiveIdx(0);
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
    <section className="w-full bg-[#222222] text-white py-14 sm:py-20 md:py-28 2xl:py-32 px-3.5 sm:px-5 md:px-10 2xl:px-14">
      <div className="max-w-[1440px] 2xl:max-w-[1720px] mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] 2xl:grid-cols-[310px_1fr] gap-12 lg:gap-16 2xl:gap-20 items-start">
        {/* Sticky Left TOC Rail (exact live amber progress line) */}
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
                      className={`font-label text-[11px] 2xl:text-[12.5px] font-medium ${isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                        }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[18px] 2xl:text-[21px] leading-snug transition-colors ${isActive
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
                    <div className="relative w-px h-[68px] 2xl:h-[80px] ml-[9px] my-1.5 bg-white/15">
                      <div
                        className="absolute inset-x-0 top-0 bottom-0 bg-[#f3b23a] origin-top"
                        style={{ transform: `scaleY(${progress.toFixed(4)})` }}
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
          {/* ===== //01 CHOOSE YOUR PATH ===== */}
          <div id="choose-your-path" className="scroll-mt-28 space-y-14 md:space-y-24 2xl:space-y-28">
            <div>
              <span className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-3">
                Pick Your Path
              </span>
              <h2 className="font-heading text-[34px] sm:text-[48px] md:text-[52px] 2xl:text-[64px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[680px] 2xl:max-w-[840px]">
                Start where your AI attack surface is widest.
              </h2>
              <p className="text-[16px] sm:text-[18px] 2xl:text-[20.5px] leading-[1.6] text-white/60 max-w-[600px] 2xl:max-w-[740px]">
                Pick your industry, your role, or the runtime surface you run.
                Every path sits on the same Sentinel 3.0 firewall.
              </p>
            </div>

            {/* //A By Industry */}
            <div id="by-industry" className="scroll-mt-28">
              <div className="flex items-baseline gap-3 mb-7 2xl:mb-9 pb-4 2xl:pb-5 border-b border-white/[0.08]">
                <span className="font-label text-[11px] 2xl:text-[13px] text-[#f3b23a]">{"//A"}</span>
                <h3 className="font-heading text-[28px] md:text-[32px] 2xl:text-[38px] text-white font-normal">
                  By Industry
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                {BY_INDUSTRY.map((item) => (
                  <div
                    key={item.code}
                    className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex"
                  >
                    <div className="w-full rounded-[8px] border border-[#343434] bg-[#1e1e1e] flex flex-col justify-between overflow-hidden">
                      <div>
                        <div className="px-6 2xl:px-7 py-3 2xl:py-3.5 border-b border-[#343434] bg-[#222222] flex items-center justify-between font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.08em]">
                          <span className="text-white/45">Ironwall AI</span>
                          <span className="text-[#f3b23a]">{item.code}</span>
                        </div>
                        <div className="p-6 md:p-7 2xl:p-9">
                          <h4 className="font-heading text-[22px] md:text-[24px] 2xl:text-[28px] leading-[1.18] text-white font-normal mb-5">
                            {item.title}
                          </h4>
                          <ul className="space-y-3 2xl:space-y-3.5">
                            {item.bullets.map((b) => (
                              <li
                                key={b}
                                className="grid grid-cols-[18px_1fr] gap-2 text-[14.5px] 2xl:text-[16.5px] leading-[1.58] text-white/60"
                              >
                                <span className="text-[#f3b23a] font-label">→</span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="px-6 md:px-7 2xl:px-9 py-4 2xl:py-5 border-t border-[#2e2e2e] bg-[#1a1a1a] flex items-center justify-between">
                        <Link
                          href={item.href}
                          className="group inline-flex items-center gap-2 text-[14px] 2xl:text-[16px] font-medium text-white/85 hover:text-[#f3b23a] transition-colors"
                        >
                          <span>{item.cta}</span>
                          <span className="transition-transform duration-200 group-hover:translate-x-1">
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* //B By Role */}
            <div id="by-role" className="scroll-mt-28">
              <div className="flex items-baseline gap-3 mb-7 2xl:mb-9 pb-4 2xl:pb-5 border-b border-white/[0.08]">
                <span className="font-label text-[11px] 2xl:text-[13px] text-[#f3b23a]">{"//B"}</span>
                <h3 className="font-heading text-[28px] md:text-[32px] 2xl:text-[38px] text-white font-normal">
                  By Role
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-5">
                {BY_ROLE.map((item) => (
                  <div
                    key={item.code}
                    className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex"
                  >
                    <div className="w-full rounded-[8px] border border-[#343434] bg-[#1e1e1e] flex flex-col justify-between overflow-hidden">
                      <div>
                        <div className="px-6 2xl:px-7 py-3 2xl:py-3.5 border-b border-[#343434] bg-[#222222] flex items-center justify-between font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.08em]">
                          <span className="text-white/45">Ironwall AI</span>
                          <span className="text-[#f3b23a]">{item.code}</span>
                        </div>
                        <div className="p-6 md:p-7 2xl:p-9">
                          <h4 className="font-heading text-[22px] md:text-[24px] 2xl:text-[28px] leading-[1.18] text-white font-normal mb-5">
                            {item.title}
                          </h4>
                          <ul className="space-y-3 2xl:space-y-3.5">
                            {item.bullets.map((b) => (
                              <li
                                key={b}
                                className="grid grid-cols-[18px_1fr] gap-2 text-[14.5px] 2xl:text-[16.5px] leading-[1.58] text-white/60"
                              >
                                <span className="text-[#f3b23a] font-label">→</span>
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="px-6 md:px-7 2xl:px-9 py-4 2xl:py-5 border-t border-[#2e2e2e] bg-[#1a1a1a] flex items-center justify-between">
                        <Link
                          href={item.href}
                          className="group inline-flex items-center gap-2 text-[14px] 2xl:text-[16px] font-medium text-white/85 hover:text-[#f3b23a] transition-colors"
                        >
                          <span>{item.cta}</span>
                          <span className="transition-transform duration-200 group-hover:translate-x-1">
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* //C By AI Surface (Exact unified 3-col layout matching Image 2) */}
            <div id="by-surface" className="scroll-mt-28">
              <div className="flex items-baseline gap-3 mb-7 2xl:mb-9 pb-4 2xl:pb-5 border-b border-white/[0.08]">
                <span className="font-label text-[11px] 2xl:text-[13px] text-[#f3b23a]">{"//C"}</span>
                <h3 className="font-heading text-[28px] md:text-[32px] 2xl:text-[38px] text-white font-normal">
                  By AI Surface
                </h3>
              </div>

              <div className="p-[8px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
                <div className="rounded-[8px] border border-[#343434] bg-[#1e1e1e] overflow-hidden grid grid-cols-1 lg:grid-cols-[1fr_1fr_1.05fr]">
                  {/* Left 2 Columns: Seamless 2x3 Ruled Surface Grid */}
                  <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2">
                    {BY_SURFACE.map((s, idx) => (
                      <div
                        key={s.label}
                        className={`flex flex-col border-[#343434] ${idx % 2 === 0 ? "sm:border-r" : ""
                          } ${idx < 4 ? "border-b" : idx === 4 ? "border-b sm:border-b-0" : ""}`}
                      >
                        <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-[#343434] bg-[#212121] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.07em] text-white/40">
                          Ironwall AI
                        </div>
                        <div className="px-5 2xl:px-6 py-7 md:py-8 2xl:py-10 flex items-center gap-3.5 2xl:gap-4 flex-1">
                          <div className="w-[30px] h-[30px] 2xl:w-[36px] 2xl:h-[36px] rounded-[4px] border border-[#f3b23a]/20 bg-[#f3b23a]/[0.08] flex items-center justify-center flex-none">
                            <img loading="lazy" decoding="async"
                              src={s.icon}
                              alt={s.label}
                              className="w-[17px] h-[17px] 2xl:w-[20px] 2xl:h-[20px] object-contain"
                            />
                          </div>
                          <h4 className="font-heading text-[20px] md:text-[21px] 2xl:text-[25px] leading-tight text-white font-normal">
                            {s.label}
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Right Column: Embedded macOS Terminal Window */}
                  <div className="border-t lg:border-t-0 lg:border-l border-[#343434] bg-[#1b1b1b] p-5 md:p-6 2xl:p-7 flex">
                    <div className="w-full rounded-[6px] border border-[#343434] bg-[#181818] flex flex-col overflow-hidden">
                      <div className="h-[36px] 2xl:h-[42px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] flex items-center gap-1.5">
                        <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                        <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                        <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.15]" />
                      </div>
                      <div className="p-5 md:p-6 2xl:p-7 flex flex-col items-start gap-7 2xl:gap-9 flex-1">
                        <SurfaceGlitchTyping text={SURFACE_LINE} />
                        <Link
                          href="/product/overview"
                          className="group inline-flex items-center justify-between gap-5 h-[56px] 2xl:h-[64px] px-7 2xl:px-9 rounded-[4px] border border-white/[0.16] bg-[#141414] hover:border-[#f3b23a]/50 text-white text-[15.5px] 2xl:text-[18px] font-semibold transition-colors"
                        >
                          <span>Explore Firewall</span>
                          <span className="inline-flex items-center justify-center w-[24px] h-[24px] 2xl:w-[28px] 2xl:h-[28px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                            →
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== //02 ONE FIREWALL UNDERNEATH ===== */}
          <div id="one-runtime" className="scroll-mt-28 pt-12 2xl:pt-16 border-t border-white/[0.08]">
            <div className="mb-10 2xl:mb-12">
              <span className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] block mb-3">
                One Firewall Underneath
              </span>
              <h2 className="font-heading text-[34px] sm:text-[46px] md:text-[52px] 2xl:text-[64px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[660px] 2xl:max-w-[820px]">
                Every team runs on the same inline defense layer.
              </h2>
              <p className="text-[16.5px] md:text-[17.5px] 2xl:text-[20.5px] leading-[1.6] text-white/60 max-w-[580px] 2xl:max-w-[720px] mb-6 2xl:mb-8">
                Ironwall AI sits directly between your users, agents, and models
                - stopping prompt injections, jailbreaks, and secret leaks in
                milliseconds before damage happens.
              </p>
              <Link
                href="/product/overview"
                className="group inline-flex items-center gap-2.5 text-[15px] 2xl:text-[17.5px] font-medium text-white hover:text-[#f3b23a] transition-colors"
              >
                <span>Explore Firewall</span>
                <span className="inline-flex items-center justify-center w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>

            {/* Redesigned 5-step horizontal runtime flow */}
            <div className="p-[10px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] p-5 md:p-6 2xl:p-8">
                <div className="flex items-center justify-between gap-3 pb-4 2xl:pb-5 mb-5 2xl:mb-6 border-b border-white/[0.07]">
                  <span className="font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.08em] text-white/45">
                    How inspection works
                  </span>
                  <span className="font-label text-[10.5px] 2xl:text-[12px] uppercase tracking-[0.08em] text-[#f3b23a]">
                    5-stage firewall pipeline
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_26px_1fr_26px_1fr_26px_1fr_26px_1fr] gap-3 lg:gap-0 items-stretch">
                  {RUNTIME_STEPS.map((step, idx) => (
                    <React.Fragment key={step.code}>
                      <div className="rounded-[6px] border border-[#343434] bg-[#202020] overflow-hidden flex flex-col">
                        <div className="px-4 2xl:px-5 py-2.5 2xl:py-3 border-b border-[#2e2e2e] bg-[#242424] flex items-center justify-between font-label text-[10.5px] 2xl:text-[12px]">
                          <span className="text-[#f3b23a]">{step.code}</span>
                          <span className="w-[6px] h-[6px] rounded-full bg-[#f3b23a]/60" />
                        </div>
                        <div className="p-4 md:p-5 2xl:p-6 flex-1 flex flex-col justify-start">
                          <h3 className="font-heading text-[22px] 2xl:text-[26px] leading-tight text-white font-normal mb-2">
                            {step.title}
                          </h3>
                          <p className="text-[13px] 2xl:text-[15px] leading-[1.5] text-white/55">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                      {idx < RUNTIME_STEPS.length - 1 && (
                        <div className="hidden lg:flex items-center justify-center text-[#f3b23a] font-label text-[14px] 2xl:text-[16px]">
                          →
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
