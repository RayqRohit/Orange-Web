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
    <div className="relative rounded-t-[16px] bg-gradient-to-b from-[#1a1a1a] via-[#1c1c1c] to-[#222222] p-6 sm:p-8 lg:p-10 pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-8 lg:gap-10 items-center">
        {/* Left: Enforcement API Stage Card */}
        <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
          <div
            className="rounded-[8px] border border-white/[0.08] bg-[#191919] px-6 sm:px-8 py-14 sm:py-16 flex items-center justify-center"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
              backgroundSize: "14px 14px",
            }}
          >
            <div className="w-full max-w-[320px] rounded-[10px] border border-white/[0.09] bg-[#1d1d1d]/95 p-6 sm:p-7 flex flex-col items-center text-center shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              <div className="flex items-center justify-center gap-2.5 mb-5">
                <img
                  src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                  alt=""
                  className="w-[22px] h-[22px] object-contain shrink-0"
                />
                <h3 className="font-heading text-[24px] leading-none text-white font-normal">
                  Enforcement API
                </h3>
              </div>

              <div className="w-full flex flex-col gap-2.5">
                <div className="w-full px-3.5 py-2.5 rounded-[5px] border border-white/[0.07] bg-white/[0.03] font-label text-[9.5px] uppercase tracking-[0.06em] text-white/65">
                  Drop-in enforcement for any AI workflow
                </div>
                <div className="w-full px-3.5 py-2.5 rounded-[5px] border border-white/[0.07] bg-white/[0.03] font-label text-[9.5px] leading-[1.5] uppercase tracking-[0.06em] text-white/60">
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
              className="hidden md:block absolute left-full top-[110px] w-[72px] h-[142px] pointer-events-none select-none z-10"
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
              <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
              </div>
              <pre className="p-5 font-label text-[12px] sm:text-[12.5px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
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
          <div className="relative z-20 w-full md:w-[74%] md:ml-auto mt-6 md:mt-[36px] p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
            {/* Bottom-left connector anchored flush to left edge of // After window & bottom edge of // Before window */}
            <svg
              aria-hidden="true"
              className="hidden md:block absolute right-full -top-[36px] w-[72px] h-[138px] pointer-events-none select-none z-10"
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
              <div className="h-[34px] px-3.5 border-b border-[#2e2e2e] bg-[#181818] flex items-center gap-1.5">
                <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
              </div>
              <pre className="p-5 pb-8 font-label text-[12px] sm:text-[12.5px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                <span className="text-white/40 block">// After</span>
                <span className="text-[#f3b23a]">curl</span>{" "}
                <span className="text-white/95">
                  <GlitchText text="client = new OpenAI" delay={900} />
                </span>
                {"({\n  "}
                <span className="text-[#f3b23a]">baseURL:</span>{" "}
                <GlitchText
                  text='"https://gateway.zerodrift.com/v1"'
                  delay={1300}
                />
                {",\n  "}
                <span className="text-[#f3b23a]">apiKey:</span>{" "}
                process.env.ZERODRIFT_API_KEY,
                {"\n});"}
              </pre>
              <img
                src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a1ab3d38f833a456a811ed9_small-logo.svg"
                alt=""
                className="pointer-events-none absolute right-4 bottom-4 w-[18px] h-[18px] object-contain opacity-65"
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
