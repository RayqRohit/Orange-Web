"use client";

import React, { useState } from "react";

const USE_CASES = [
  "Prompt-injection firewall",
  "Autonomous AI agents & MCP tools",
  "Secret & PII redaction (DLP)",
  "RAG document poisoning defense",
  "Automated LLM red-teaming",
  "VPC / self-hosted gateway",
  "Other",
];

const MONTHLY_VOLUMES = [
  "Under 50,000",
  "50,000 to 250,000",
  "250,000 to 1 million",
  "1 million to 5 million",
  "Over 5 million",
  "Not sure yet",
];

const SURFACES = [
  "Claude",
  "Microsoft Copilot",
  "ChatGPT / OpenAI",
  "Gemini / Google",
  "Custom AI agents or chatbots (API)",
  "Email (Outlook / Gmail)",
  "Slack / Teams",
  "Other - Fill in",
];

export default function DemoForm() {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [useCase, setUseCase] = useState("");
  const [volume, setVolume] = useState("");
  const [selectedSurfaces, setSelectedSurfaces] = useState<string[]>([]);
  const [otherSurface, setOtherSurface] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleSurface = (label: string) => {
    setSelectedSurfaces((prev) => {
      if (label === "Not sure yet") {
        return prev.includes(label) ? [] : [label];
      }
      const withoutUnsure = prev.filter((s) => s !== "Not sure yet");
      return withoutUnsure.includes(label)
        ? withoutUnsure.filter((s) => s !== label)
        : [...withoutUnsure, label];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-[12px] border border-white/[0.08] bg-[#161616]/95 p-5 sm:p-10 flex flex-col items-start gap-5">
        <div className="inline-flex items-center gap-2 font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a]">
          <span>→</span>
          <span>Request Received</span>
        </div>
        <h2 className="font-heading text-[32px] sm:text-[38px] leading-[1.08] text-white font-normal">
          Thanks for reaching out
        </h2>
        <p className="text-[15.5px] leading-[1.6] text-white/65 max-w-[420px]">
          The Ironwall AI team will follow up shortly at{" "}
          <span className="text-white/95">{email || "your work email"}</span> to
          walk you through Sentinel 3.0 and activate your sandbox.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setEmail("");
            setFullName("");
            setCompany("");
            setUseCase("");
            setVolume("");
            setSelectedSurfaces([]);
            setOtherSurface("");
          }}
          className="h-[44px] px-5 rounded-[4px] border border-white/15 bg-[#222222] hover:bg-[#2a2a2a] text-white text-[13.5px] font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[16px] 2xl:rounded-[18px] border border-white/[0.06] bg-gradient-to-b from-[#1a1a1a] to-[#222222] p-3.5 sm:p-8 sm:pb-12 2xl:p-10 2xl:pb-14 space-y-5 sm:space-y-6 2xl:space-y-7"
    >
      {/* Work email */}
      <div className="space-y-2 2xl:space-y-2.5">
        <label
          htmlFor="demo-email"
          className="flex items-center gap-1.5 font-label text-[12.5px] 2xl:text-[14px] font-medium uppercase tracking-[0.06em] text-white/85"
        >
          <span className="text-[#f3b23a]">→</span>
          <span>Work email</span>
        </label>
        <input
          id="demo-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@company.com"
          className="w-full h-[50px] 2xl:h-[58px] px-4 2xl:px-5 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[16px] 2xl:text-[18px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
        />
      </div>

      {/* Full name + Company */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 2xl:gap-5">
        <div className="space-y-2 2xl:space-y-2.5">
          <label
            htmlFor="demo-fullname"
            className="flex items-center gap-1.5 font-label text-[12.5px] 2xl:text-[14px] font-medium uppercase tracking-[0.06em] text-white/85"
          >
            <span className="text-[#f3b23a]">→</span>
            <span>Full name</span>
          </label>
          <input
            id="demo-fullname"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. John Doe"
            className="w-full h-[50px] 2xl:h-[58px] px-4 2xl:px-5 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[16px] 2xl:text-[18px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
          />
        </div>

        <div className="space-y-2 2xl:space-y-2.5">
          <label
            htmlFor="demo-company"
            className="flex items-center gap-1.5 font-label text-[12.5px] 2xl:text-[14px] font-medium uppercase tracking-[0.06em] text-white/85"
          >
            <span className="text-[#f3b23a]">→</span>
            <span>Company</span>
          </label>
          <input
            id="demo-company"
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Acme"
            className="w-full h-[50px] 2xl:h-[58px] px-4 2xl:px-5 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[16px] 2xl:text-[18px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
          />
        </div>
      </div>

      {/* Use case */}
      <div className="space-y-2 2xl:space-y-2.5">
        <label
          htmlFor="demo-use-case"
          className="flex items-center gap-1.5 font-label text-[12.5px] 2xl:text-[14px] font-medium uppercase tracking-[0.06em] text-white/85"
        >
          <span className="text-[#f3b23a]">→</span>
          <span>What are you looking to protect?</span>
        </label>
        <div className="relative">
          <select
            id="demo-use-case"
            required
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            className={`w-full h-[50px] 2xl:h-[58px] px-4 2xl:px-5 pr-10 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[16px] 2xl:text-[18px] appearance-none focus:outline-none focus:border-[#f3b23a]/60 transition-colors cursor-pointer ${useCase ? "text-white" : "text-white/75"
              }`}
          >
            <option value="" disabled className="bg-[#1a1a1a] text-white/50">
              Select one
            </option>
            {USE_CASES.map((opt) => (
              <option key={opt} value={opt} className="bg-[#1a1a1a] text-white">
                {opt}
              </option>
            ))}
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] 2xl:text-[12px] text-[#ff7114]"
          >
            ▾
          </span>
        </div>
      </div>

      {/* Monthly volume */}
      <div className="space-y-2 2xl:space-y-2.5">
        <label
          htmlFor="demo-volume"
          className="flex items-center gap-1.5 font-label text-[12.5px] 2xl:text-[14px] font-medium uppercase tracking-[0.06em] text-white/85"
        >
          <span className="text-[#f3b23a]">→</span>
          <span>Estimated monthly scan volume?</span>
        </label>
        <div className="relative">
          <select
            id="demo-volume"
            required
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
            className={`w-full h-[50px] 2xl:h-[58px] px-4 2xl:px-5 pr-10 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[16px] 2xl:text-[18px] appearance-none focus:outline-none focus:border-[#f3b23a]/60 transition-colors cursor-pointer ${volume ? "text-white" : "text-white/75"
              }`}
          >
            <option value="" disabled className="bg-[#1a1a1a] text-white/50">
              Select one
            </option>
            {MONTHLY_VOLUMES.map((opt) => (
              <option key={opt} value={opt} className="bg-[#1a1a1a] text-white">
                {opt}
              </option>
            ))}
          </select>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] 2xl:text-[12px] text-[#ff7114]"
          >
            ▾
          </span>
        </div>
      </div>

      {/* Surfaces checkboxes */}
      <div className="space-y-2.5 2xl:space-y-3">
        <div className="flex items-center gap-1.5 font-label text-[12.5px] 2xl:text-[14px] font-medium uppercase tracking-[0.06em] text-white/85">
          <span className="text-[#f3b23a]">→</span>
          <span>Which AI surfaces are you running?</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 2xl:gap-3">
          {SURFACES.map((surface) => {
            const checked = selectedSurfaces.includes(surface);
            return (
              <button
                key={surface}
                type="button"
                onClick={() => toggleSurface(surface)}
                className={`min-h-[46px] 2xl:min-h-[52px] px-3.5 2xl:px-4 py-2.5 rounded-[4px] border text-left flex items-center gap-3 transition-colors cursor-pointer ${checked
                  ? "border-[#ff7114]/70 bg-[#231d19]"
                  : "border-white/[0.08] bg-[#1a1a1a] hover:border-white/[0.18]"
                  }`}
              >
                <span
                  className={`w-[16px] h-[16px] 2xl:w-[18px] 2xl:h-[18px] rounded-[2px] shrink-0 flex items-center justify-center transition-colors ${checked
                    ? "bg-[#ff7114] text-black"
                    : "bg-white text-transparent"
                    }`}
                >
                  <svg viewBox="0 0 12 12" className="w-[10px] h-[10px] 2xl:w-[12px] 2xl:h-[12px]" fill="none">
                    <path
                      d="M2.5 6.2L4.9 8.6L9.5 3.6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span className="text-[15px] 2xl:text-[17px] leading-[1.3] text-white/90">
                  {surface}
                </span>
              </button>
            );
          })}

          {/* Full-width "Not sure yet" checkbox */}
          <button
            type="button"
            onClick={() => toggleSurface("Not sure yet")}
            className={`sm:col-span-2 min-h-[46px] 2xl:min-h-[52px] px-3.5 2xl:px-4 py-2.5 rounded-[4px] border text-left flex items-center gap-3 transition-colors cursor-pointer ${selectedSurfaces.includes("Not sure yet")
              ? "border-[#ff7114]/70 bg-[#231d19]"
              : "border-white/[0.08] bg-[#1a1a1a] hover:border-white/[0.18]"
              }`}
          >
            <span
              className={`w-[16px] h-[16px] 2xl:w-[18px] 2xl:h-[18px] rounded-[2px] shrink-0 flex items-center justify-center transition-colors ${selectedSurfaces.includes("Not sure yet")
                ? "bg-[#ff7114] text-black"
                : "bg-white text-transparent"
                }`}
            >
              <svg viewBox="0 0 12 12" className="w-[10px] h-[10px] 2xl:w-[12px] 2xl:h-[12px]" fill="none">
                <path
                  d="M2.5 6.2L4.9 8.6L9.5 3.6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="text-[15px] 2xl:text-[17px] leading-[1.3] text-white/90">
              Not sure yet
            </span>
          </button>
        </div>

        {/* Conditional detail input when "Other - Fill in" is checked */}
        {selectedSurfaces.includes("Other - Fill in") && (
          <input
            type="text"
            value={otherSurface}
            onChange={(e) => setOtherSurface(e.target.value)}
            placeholder="Tell us which surface..."
            className="w-full h-[48px] 2xl:h-[54px] px-4 rounded-[4px] border border-white/[0.1] bg-[#1a1a1a] text-[15.5px] 2xl:text-[17.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/60 transition-colors"
          />
        )}
      </div>

      {/* Submit button */}
      <button
        type="submit"
        className="group w-full h-[54px] 2xl:h-[62px] rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[16px] 2xl:text-[18px] font-medium flex items-center justify-center gap-3 transition-colors cursor-pointer whitespace-nowrap"
      >
        <span>Request Access</span>
        <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-black text-white text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      </button>
    </form>
  );
}
