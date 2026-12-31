"use client";

import React, { useEffect, useState } from "react";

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

export default function EngineeringHeroVisual() {
  return (
    <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-2.5 sm:p-8 lg:p-10 2xl:p-12 pb-6 sm:pb-8 2xl:pb-10">
      <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-5 sm:gap-8 lg:gap-10 2xl:gap-12 items-center">
        {/* Left: Enforcement API Stage Card */}
        <div className="p-[4px] sm:p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
          <div
            className="rounded-[8px] border border-white/[0.08] bg-[#191919] px-3.5 sm:px-8 py-8 sm:py-16 2xl:py-20 flex items-center justify-center"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          >
            <div className="w-full max-w-[320px] 2xl:max-w-[380px] rounded-[10px] border border-white/[0.09] bg-[#1d1d1d]/95 p-4 sm:p-7 2xl:p-8 flex flex-col items-center text-center shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-center gap-2.5 mb-5">
                <img loading="lazy" decoding="async"
                  src="/images/ironwall-mark.png"
                  alt=""
                  className="w-[22px] h-[22px] 2xl:w-[26px] 2xl:h-[26px] object-contain shrink-0"
                />
                <h3 className="font-heading text-[24px] 2xl:text-[28px] leading-none text-white font-normal">
                  Enforcement API
                </h3>
              </div>

              <div className="w-full flex flex-col gap-2.5 2xl:gap-3">
                <div className="w-full px-3.5 2xl:px-4 py-2.5 2xl:py-3 rounded-[5px] border border-white/[0.07] bg-white/[0.03] font-label text-[9.5px] 2xl:text-[11px] uppercase tracking-[0.06em] text-white/65">
                  Drop-in enforcement for any AI workflow
                </div>
                <div className="w-full px-3.5 2xl:px-4 py-2.5 2xl:py-3 rounded-[5px] border border-white/[0.07] bg-white/[0.03] font-label text-[9.5px] 2xl:text-[11px] leading-[1.5] uppercase tracking-[0.06em] text-white/60">
                  One call. Every output checked, validated,
                  <br />
                  and logged. No rebuilds.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Staggered // Before & // After Code Windows with Flush Connectors */}
        <div className="relative flex flex-col items-start py-2 lg:py-4">
          {/* // Before Window */}
          <div className="relative z-20 w-full md:w-[74%] p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
            {/* Top-right connector anchored flush to right edge of // Before window */}
            <svg
              aria-hidden="true"
              className="hidden md:block absolute left-full top-[110px] 2xl:top-[128px] w-[72px] 2xl:w-[84px] h-[142px] 2xl:h-[164px] pointer-events-none select-none z-10"
              viewBox="0 0 72 142"
              fill="none"
            >
              <path
                d="M0 10 H42 Q62 10 62 30 V134"
                stroke="#f3b23a"
                strokeOpacity="0.65"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <path
                d="M57 128 L62 136 L67 128"
                stroke="#f3b23a"
                strokeOpacity="0.85"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
              <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
              </div>
              <pre className="p-5 2xl:p-6 font-label text-[12px] sm:text-[12.5px] 2xl:text-[14.5px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                <span className="text-white/40 block">// Before</span>
                <span className="text-[#f3b23a]">curl</span>{" "}
                <span className="text-white/95">
                  <GlitchText text="client = new OpenAI" delay={0} />
                </span>
                {"({\n  "}
                <span className="text-[#f3b23a]">baseURL:</span>{" "}
                <GlitchText text='"https://api.openai.com/v1"' delay={400} />
                {",\n  "}
                <span className="text-[#f3b23a]">apiKey:</span>{" "}
                process.env.OPENAI_API_KEY,
                {"\n});"}
              </pre>
            </div>
          </div>

          {/* // After Window */}
          <div className="relative z-20 w-full md:w-[74%] md:ml-auto mt-6 md:mt-[36px] 2xl:mt-[44px] p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
            {/* Bottom-left connector anchored flush to left edge of // After window & bottom edge of // Before window */}
            <svg
              aria-hidden="true"
              className="hidden md:block absolute right-full -top-[36px] 2xl:-top-[44px] w-[72px] 2xl:w-[84px] h-[138px] 2xl:h-[160px] pointer-events-none select-none z-10"
              viewBox="0 0 72 138"
              fill="none"
            >
              <path
                d="M12 0 V106 Q12 126 32 126 H64"
                stroke="#f3b23a"
                strokeOpacity="0.65"
                strokeWidth="1.25"
                strokeDasharray="4 4"
              />
              <path
                d="M58 121 L66 126 L58 131"
                stroke="#f3b23a"
                strokeOpacity="0.85"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

            <div className="relative rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
              <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] 2xl:w-[11px] 2xl:h-[11px] rounded-full border border-white/[0.16]" />
              </div>
              <pre className="p-5 2xl:p-6 pb-8 2xl:pb-10 font-label text-[12px] sm:text-[12.5px] 2xl:text-[14.5px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                <span className="text-white/40 block">// After</span>
                <span className="text-[#f3b23a]">curl</span>{" "}
                <span className="text-white/95">
                  <GlitchText text="client = new OpenAI" delay={900} />
                </span>
                {"({\n  "}
                <span className="text-[#f3b23a]">baseURL:</span>{" "}
                <GlitchText
                  text='"https://gateway.ironwall.ai/v1"'
                  delay={1300}
                />
                {",\n  "}
                <span className="text-[#f3b23a]">apiKey:</span>{" "}
                process.env.IRONWALL_API_KEY,
                {"\n});"}
              </pre>
              <img loading="lazy" decoding="async"
                src="/images/ironwall-mark.png"
                alt=""
                className="pointer-events-none absolute right-4 bottom-4 w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] object-contain opacity-65"
              />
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
  );
}
