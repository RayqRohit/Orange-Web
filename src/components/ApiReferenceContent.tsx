"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "introduction", code: "//01", label: "Introduction" },
  { id: "authentication", code: "//02", label: "Authentication" },
  { id: "validation", code: "//03", label: "Validation" },
  { id: "rewrite", code: "//04", label: "Compliant Rewrite" },
  { id: "policies", code: "//05", label: "Custom Policies" },
  { id: "response-schema", code: "//06", label: "Response Schema" },
  { id: "errors", code: "//07", label: "Error Codes" },
];

type Endpoint = {
  method: "POST" | "GET";
  path: string;
  title: string;
  desc: string;
  body?: string;
};

const VALIDATION_ENDPOINTS: Endpoint[] = [
  {
    method: "POST",
    path: "/api/v3/content/validate",
    title: "Validate Text Snippet",
    desc: "Synchronously or asynchronously check raw text, chat output, or AI-generated copy against active rulepacks.",
    body: `{
  "content": "The fund has beaten the market every quarter.",
  "rulepack": "financial_services_client_communications",
  "model_engine": "anchor_3_0",
  "mode": "sync"
}`,
  },
  {
    method: "POST",
    path: "/api/v3/document/validate",
    title: "Validate Document",
    desc: "Validate long-form PDFs, proposals, disclosures, and client reports.",
    body: `{
  "file_url": "https://storage.example.com/q4-report.pdf",
  "rulepack": "us_securities_retail"
}`,
  },
  {
    method: "POST",
    path: "/api/v3/email/validate",
    title: "Validate Email",
    desc: "Check advisor messages, outbound marketing emails, and subject lines before send.",
    body: `{
  "subject": "Growth Fund Recommendation",
  "body": "Guaranteed strong returns with zero downside.",
  "rulepack": "financial_services_client_communications"
}`,
  },
  {
    method: "POST",
    path: "/api/v3/extension/validate",
    title: "Validate Chrome Extension",
    desc: "Validate browser-captured text and draft replies from extension workflows.",
    body: `{
  "surface": "browser_extension",
  "content": "Draft reply text..."
}`,
  },
  {
    method: "POST",
    path: "/api/v3/uploads/presign",
    title: "Get Presigned URL",
    desc: "Generate a short-lived upload URL for large document validation jobs.",
  },
  {
    method: "POST",
    path: "/api/v3/validations/start",
    title: "Start Validation",
    desc: "Kick off an asynchronous validation job for uploaded documents.",
  },
  {
    method: "POST",
    path: "/api/v3/validations/results",
    title: "Get Validation Results",
    desc: "Fetch verdicts, citations, and evidence IDs for an async validation job.",
  },
];

const REWRITE_ENDPOINTS: Endpoint[] = [
  {
    method: "POST",
    path: "/api/v3/rewrite/text",
    title: "Rewrite Text Snippet",
    desc: "Return a compliant rewrite preserving original intent while removing violations.",
  },
  {
    method: "POST",
    path: "/api/v3/rewrite/email",
    title: "Rewrite Email",
    desc: "Rewrite outbound email subject and body with required disclosures.",
  },
  {
    method: "POST",
    path: "/api/v3/rewrite/document",
    title: "Rewrite Document",
    desc: "Produce policy-compliant revisions for regulated documents.",
  },
  {
    method: "POST",
    path: "/api/v3/rewrite/extension",
    title: "Rewrite Chrome Extension Content",
    desc: "Rewrite inline browser drafts in place before sending.",
  },
  {
    method: "POST",
    path: "/api/v3/rewrite/ai-response",
    title: "Rewrite AI Response",
    desc: "Sanitize LLM responses prior to delivery in chat portals and copilots.",
  },
  {
    method: "POST",
    path: "/api/v3/rewrite/agent-output",
    title: "Rewrite Agent Output",
    desc: "Enforce policy and rewrite risky autonomous agent messages before handoff.",
  },
];

const POLICY_ENDPOINTS: Endpoint[] = [
  { method: "POST", path: "/api/v3/policies/import", title: "Import Policy", desc: "Upload a custom firm policy document to extract enforceable rules." },
  { method: "GET", path: "/api/v3/policies/imports", title: "List Policy Imports", desc: "List all policy import jobs and processing statuses." },
  { method: "GET", path: "/api/v3/policies/imports/{id}", title: "Get Import Details", desc: "Inspect extracted rules, metadata, and review status for an import." },
  { method: "POST", path: "/api/v3/rules/activate", title: "Activate Rules", desc: "Enable extracted or drafted rules in production enforcement." },
  { method: "GET", path: "/api/v3/rules", title: "List Rules", desc: "Retrieve active and inactive rules across your tenant rulepacks." },
  { method: "POST", path: "/api/v3/rules/deactivate", title: "Deactivate Rules", desc: "Temporarily disable rules without deleting audit history." },
  { method: "POST", path: "/api/v3/rules/reactivate", title: "Reactivate Rules", desc: "Re-enable previously deactivated policy rules." },
];

const ERROR_CODES = [
  { code: "400", name: "Bad Request", desc: "Malformed JSON payload or missing required parameter." },
  { code: "401", name: "Unauthorized", desc: "Missing or invalid x-api-key header." },
  { code: "403", name: "Forbidden", desc: "Key lacks scope (e.g., validation key used on an admin policy route)." },
  { code: "429", name: "Rate Limited", desc: "Too many requests in the current window. Retry with exponential backoff." },
  { code: "500", name: "Server Error", desc: "Unexpected enforcement runtime failure. Contact support with the request ID." },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      onClick={() => {
        navigator.clipboard?.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="font-label text-[10px] uppercase tracking-[0.06em] text-white/45 hover:text-white transition-colors"
    >
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function EndpointGroup({
  endpoints,
  interactive = false,
}: {
  endpoints: Endpoint[];
  interactive?: boolean;
}) {
  const [selected, setSelected] = useState(0);
  const active = endpoints[selected];

  const curlSnippet = active
    ? `curl -X ${active.method} "https://api.zerodrift.ai${active.path}" \\\n  -H "x-api-key: $ZERODRIFT_API_KEY" \\\n  -H "Content-Type: application/json"${
        active.body ? ` \\\n  -d '${active.body}'` : ""
      }`
    : "";

  return (
    <div className="space-y-4">
      <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
        <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] divide-y divide-[#343434] overflow-hidden">
          {endpoints.map((ep, idx) => {
            const isSelected = interactive && idx === selected;
            return (
              <div
                key={ep.path}
                onClick={() => interactive && setSelected(idx)}
                className={`px-5 py-4 flex flex-col md:flex-row md:items-center gap-2 md:gap-4 transition-colors ${
                  interactive ? "cursor-pointer hover:bg-white/[0.025]" : ""
                } ${isSelected ? "bg-[#221e16]" : ""}`}
              >
                <div className="flex items-center gap-3 shrink-0 md:w-[320px]">
                  <span
                    className={`font-label text-[9.5px] px-2 py-0.5 rounded-[3px] border w-[46px] text-center shrink-0 ${
                      ep.method === "GET"
                        ? "border-emerald-500/35 text-emerald-400 bg-emerald-500/10"
                        : "border-[#f3b23a]/35 text-[#f3b23a] bg-[#f3b23a]/10"
                    }`}
                  >
                    {ep.method}
                  </span>
                  <code className="font-label text-[12px] text-white/90 truncate">
                    {ep.path}
                  </code>
                </div>
                <div className="min-w-0">
                  <div className="font-label text-[12.5px] text-white/85">
                    {ep.title}
                  </div>
                  <div className="text-[12.5px] text-white/50 mt-0.5">
                    {ep.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {interactive && active && (
        <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
          <div className="rounded-[8px] border border-[#343434] bg-[#181818] overflow-hidden">
            <div className="h-[36px] px-4 border-b border-[#2e2e2e] bg-[#1e1e1e] flex items-center justify-between">
              <span className="font-label text-[10.5px] text-white/65">
                <span className="text-[#f3b23a] mr-2">{active.method}</span>
                {active.path}
              </span>
              <CopyButton text={curlSnippet} />
            </div>
            <pre className="p-5 font-label text-[12px] leading-[1.7] text-white/80 whitespace-pre-wrap break-words">
              {curlSnippet}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ApiReferenceContent() {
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
                    <div className="relative w-px h-[46px] ml-[9px] my-1 bg-white/15">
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
        <div className="min-w-0 w-full space-y-24 md:space-y-32">
          {/* ===== //01 INTRODUCTION ===== */}
          <div id="introduction" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[48px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              ZeroDrift Enforcement API Reference.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[680px] mb-8">
              Every endpoint accepts and returns JSON over HTTPS. Generate a
              typed client from the OpenAPI spec in Python, TypeScript, Go, or
              Java, or call the HTTP routes directly.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/developers/quickstart"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[5px] border border-white/[0.14] bg-[#1a1a1a] hover:bg-white/[0.06] font-label text-[12px] text-white transition-colors"
              >
                <span>Open Quickstart</span>
                <span className="text-[#f3b23a]">→</span>
              </Link>
              <div className="px-4 py-2.5 rounded-[5px] border border-[#343434] bg-[#181818] font-label text-[12px] text-white/65">
                Base URL:{" "}
                <span className="text-[#f3b23a]">https://api.zerodrift.ai</span>
              </div>
            </div>
          </div>

          {/* ===== //02 AUTHENTICATION ===== */}
          <div id="authentication" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-5">
              Authentication.
            </h2>
            <p className="text-[16px] leading-[1.6] text-white/60 max-w-[660px] mb-8">
              Pass your API key on every request using the{" "}
              <code className="font-label text-[#f3b23a]">x-api-key</code> HTTP
              header. Validation keys and administrative policy keys are scoped
              separately.
            </p>
            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#181818] overflow-hidden">
                <div className="h-[34px] px-4 border-b border-[#2e2e2e] bg-[#1e1e1e] flex items-center justify-between">
                  <span className="font-label text-[10px] uppercase tracking-[0.06em] text-white/45">
                    HTTP Header
                  </span>
                  <CopyButton text='x-api-key: YOUR_API_KEY' />
                </div>
                <pre className="p-5 font-label text-[12.5px] text-white/85">
                  <span className="text-[#f3b23a]">x-api-key</span>: YOUR_API_KEY
                </pre>
              </div>
            </div>
          </div>

          {/* ===== //03 VALIDATION ENDPOINTS ===== */}
          <div id="validation" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-3">
              Validation Endpoints.
            </h2>
            <p className="text-[15.5px] text-white/55 mb-8">
              Click any route below to inspect the live cURL request.
            </p>
            <EndpointGroup endpoints={VALIDATION_ENDPOINTS} interactive />
          </div>

          {/* ===== //04 REWRITE ENDPOINTS ===== */}
          <div id="rewrite" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8">
              Compliant Rewrite Endpoints.
            </h2>
            <EndpointGroup endpoints={REWRITE_ENDPOINTS} />
          </div>

          {/* ===== //05 CUSTOM POLICIES ===== */}
          <div id="policies" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8">
              Custom Policy Endpoints.
            </h2>
            <EndpointGroup endpoints={POLICY_ENDPOINTS} />
          </div>

          {/* ===== //06 RESPONSE SCHEMA ===== */}
          <div id="response-schema" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8">
              Response Schema.
            </h2>
            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] divide-y divide-[#343434] overflow-hidden">
                {[
                  { field: "verdict", type: "string", desc: "Actionable result: pass, rewrite, needs_changes, block, do_not_use, or escalate." },
                  { field: "risk_level", type: "string", desc: "Risk classification: low, medium, high, or critical." },
                  { field: "violations", type: "array", desc: "List of matched rules with rule_cited, policy_match, and explanation." },
                  { field: "suggested_fix", type: "string", desc: "Compliant rewritten output ready to deliver to the end user." },
                  { field: "evidence_id", type: "string", desc: "Durable audit identifier logged in Command (e.g., evd_9x2f81)." },
                ].map((f) => (
                  <div
                    key={f.field}
                    className="px-6 py-4 grid grid-cols-1 sm:grid-cols-[170px_90px_1fr] gap-2 sm:gap-4 items-baseline"
                  >
                    <code className="font-label text-[12.5px] text-[#f3b23a]">
                      {f.field}
                    </code>
                    <span className="font-label text-[11px] text-white/40">
                      {f.type}
                    </span>
                    <span className="text-[13.5px] text-white/65">{f.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //07 ERROR CODES ===== */}
          <div id="errors" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8">
              Error Codes.
            </h2>
            <div className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] divide-y divide-[#343434] overflow-hidden">
                {ERROR_CODES.map((e) => (
                  <div
                    key={e.code}
                    className="px-6 py-4 grid grid-cols-1 sm:grid-cols-[80px_170px_1fr] gap-2 sm:gap-4 items-baseline"
                  >
                    <code className="font-label text-[12.5px] text-[#e73c3c] font-semibold">
                      {e.code}
                    </code>
                    <span className="font-label text-[12.5px] text-white/90">
                      {e.name}
                    </span>
                    <span className="text-[13.5px] text-white/60">{e.desc}</span>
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
