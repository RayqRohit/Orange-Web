"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const TOC_ITEMS = [
  { id: "introduction", code: "//01", label: "Introduction" },
  { id: "authentication", code: "//02", label: "Authentication" },
  { id: "explorer", code: "//03", label: "Endpoint Explorer" },
  { id: "response-schema", code: "//04", label: "Response Schema" },
  { id: "errors", code: "//05", label: "Error Codes" },
];

type Endpoint = {
  id: string;
  group: "Validation" | "Compliant Rewrite" | "Custom Policies";
  method: "POST" | "GET";
  path: string;
  title: string;
  desc: string;
  body?: string;
  response: string;
};

const ALL_ENDPOINTS: Endpoint[] = [
  {
    id: "validate-content",
    group: "Validation",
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
    response: `{
  "verdict": "rewrite",
  "risk_level": "high",
  "violations": [{ "rule_cited": "FINRA Rule 2210", "policy_match": "Promissory Performance" }],
  "suggested_fix": "Past performance does not guarantee future results.",
  "evidence_id": "evd_9x2f81"
}`,
  },
  {
    id: "validate-document",
    group: "Validation",
    method: "POST",
    path: "/api/v3/document/validate",
    title: "Validate Document",
    desc: "Validate long-form PDFs, proposals, disclosures, and client reports.",
    body: `{
  "file_url": "https://storage.example.com/q4-report.pdf",
  "rulepack": "us_securities_retail"
}`,
    response: `{
  "job_id": "val_7k91ab",
  "status": "processing",
  "evidence_id": "evd_4m12x9"
}`,
  },
  {
    id: "validate-email",
    group: "Validation",
    method: "POST",
    path: "/api/v3/email/validate",
    title: "Validate Email",
    desc: "Check advisor messages, outbound marketing emails, and subject lines before send.",
    body: `{
  "subject": "Growth Fund Recommendation",
  "body": "Guaranteed strong returns with zero downside.",
  "rulepack": "financial_services_client_communications"
}`,
    response: `{
  "verdict": "rewrite",
  "risk_level": "high",
  "suggested_fix": "Returns depend on market conditions and carry risk.",
  "evidence_id": "evd_8p04q2"
}`,
  },
  {
    id: "validate-extension",
    group: "Validation",
    method: "POST",
    path: "/api/v3/extension/validate",
    title: "Validate Chrome Extension",
    desc: "Validate browser-captured text and draft replies from extension workflows.",
    body: `{ "surface": "browser_extension", "content": "Draft reply text..." }`,
    response: `{ "verdict": "pass", "risk_level": "low", "violations": [], "evidence_id": "evd_2c19z7" }`,
  },
  {
    id: "uploads-presign",
    group: "Validation",
    method: "POST",
    path: "/api/v3/uploads/presign",
    title: "Get Presigned URL",
    desc: "Generate a short-lived upload URL for large document validation jobs.",
    response: `{ "upload_url": "https://uploads.zerodrift.ai/...", "expires_in": 900 }`,
  },
  {
    id: "validations-start",
    group: "Validation",
    method: "POST",
    path: "/api/v3/validations/start",
    title: "Start Validation",
    desc: "Kick off an asynchronous validation job for uploaded documents.",
    response: `{ "job_id": "val_0a93ef", "status": "queued" }`,
  },
  {
    id: "validations-results",
    group: "Validation",
    method: "POST",
    path: "/api/v3/validations/results",
    title: "Get Validation Results",
    desc: "Fetch verdicts, citations, and evidence IDs for an async validation job.",
    response: `{ "job_id": "val_0a93ef", "status": "completed", "verdict": "pass" }`,
  },
  {
    id: "rewrite-text",
    group: "Compliant Rewrite",
    method: "POST",
    path: "/api/v3/rewrite/text",
    title: "Rewrite Text Snippet",
    desc: "Return a compliant rewrite preserving original intent while removing violations.",
    body: `{ "content": "Zero risk investment!", "rulepack": "finra_2210" }`,
    response: `{ "rewritten": "All investments involve risk, including loss of principal.", "evidence_id": "evd_3r51ab" }`,
  },
  {
    id: "rewrite-email",
    group: "Compliant Rewrite",
    method: "POST",
    path: "/api/v3/rewrite/email",
    title: "Rewrite Email",
    desc: "Rewrite outbound email subject and body with required disclosures.",
    response: `{ "subject": "Fund Overview", "body": "...", "disclosures_added": true }`,
  },
  {
    id: "rewrite-document",
    group: "Compliant Rewrite",
    method: "POST",
    path: "/api/v3/rewrite/document",
    title: "Rewrite Document",
    desc: "Produce policy-compliant revisions for regulated documents.",
    response: `{ "job_id": "rw_5x11cd", "status": "processing" }`,
  },
  {
    id: "rewrite-extension",
    group: "Compliant Rewrite",
    method: "POST",
    path: "/api/v3/rewrite/extension",
    title: "Rewrite Chrome Extension Content",
    desc: "Rewrite inline browser drafts in place before sending.",
    response: `{ "rewritten": "Compliant inline draft...", "evidence_id": "evd_9l22mn" }`,
  },
  {
    id: "rewrite-ai",
    group: "Compliant Rewrite",
    method: "POST",
    path: "/api/v3/rewrite/ai-response",
    title: "Rewrite AI Response",
    desc: "Sanitize LLM responses prior to delivery in chat portals and copilots.",
    response: `{ "rewritten": "Balanced compliant response...", "verdict": "rewrite" }`,
  },
  {
    id: "rewrite-agent",
    group: "Compliant Rewrite",
    method: "POST",
    path: "/api/v3/rewrite/agent-output",
    title: "Rewrite Agent Output",
    desc: "Enforce policy and rewrite risky autonomous agent messages before handoff.",
    response: `{ "rewritten": "Approved agent response...", "evidence_id": "evd_1v88kp" }`,
  },
  {
    id: "policy-import",
    group: "Custom Policies",
    method: "POST",
    path: "/api/v3/policies/import",
    title: "Import Policy",
    desc: "Upload a custom firm policy document to extract enforceable rules.",
    response: `{ "import_id": "imp_44ab", "status": "extracting", "rules_found": 18 }`,
  },
  {
    id: "policy-imports-list",
    group: "Custom Policies",
    method: "GET",
    path: "/api/v3/policies/imports",
    title: "List Policy Imports",
    desc: "List all policy import jobs and processing statuses.",
    response: `{ "imports": [{ "id": "imp_44ab", "status": "ready" }] }`,
  },
  {
    id: "policy-import-detail",
    group: "Custom Policies",
    method: "GET",
    path: "/api/v3/policies/imports/{id}",
    title: "Get Import Details",
    desc: "Inspect extracted rules, metadata, and review status for an import.",
    response: `{ "id": "imp_44ab", "status": "ready", "rules": [] }`,
  },
  {
    id: "rules-activate",
    group: "Custom Policies",
    method: "POST",
    path: "/api/v3/rules/activate",
    title: "Activate Rules",
    desc: "Enable extracted or drafted rules in production enforcement.",
    response: `{ "activated": 12, "rulepack_version": "v2.4" }`,
  },
  {
    id: "rules-list",
    group: "Custom Policies",
    method: "GET",
    path: "/api/v3/rules",
    title: "List Rules",
    desc: "Retrieve active and inactive rules across your tenant rulepacks.",
    response: `{ "rules": [{ "id": "rule_2210_01", "active": true }] }`,
  },
  {
    id: "rules-deactivate",
    group: "Custom Policies",
    method: "POST",
    path: "/api/v3/rules/deactivate",
    title: "Deactivate Rules",
    desc: "Temporarily disable rules without deleting audit history.",
    response: `{ "deactivated": 1 }`,
  },
  {
    id: "rules-reactivate",
    group: "Custom Policies",
    method: "POST",
    path: "/api/v3/rules/reactivate",
    title: "Reactivate Rules",
    desc: "Re-enable previously deactivated policy rules.",
    response: `{ "reactivated": 1 }`,
  },
];

const ERROR_CODES = [
  { code: "400", dot: "bg-amber-400", name: "Bad Request", desc: "Malformed JSON payload or missing required parameter." },
  { code: "401", dot: "bg-red-400", name: "Unauthorized", desc: "Missing or invalid x-api-key header." },
  { code: "403", dot: "bg-red-500", name: "Forbidden", desc: "Key lacks scope (e.g., validation key on an admin route)." },
  { code: "429", dot: "bg-[#f3b23a]", name: "Rate Limited", desc: "Too many requests in current window. Retry with backoff." },
  { code: "500", dot: "bg-rose-500", name: "Server Error", desc: "Unexpected runtime error. Share request ID with support." },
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
      className={`px-2.5 py-1 rounded-[4px] border font-label text-[11.5px] uppercase tracking-[0.06em] transition-colors ${
        copied
          ? "border-emerald-500/40 text-emerald-400 bg-emerald-500/10"
          : "border-white/[0.1] text-white/55 hover:text-white hover:border-white/25"
      }`}
    >
      {copied ? "✓ Copied" : "Copy"}
    </button>
  );
}

export default function ApiReferenceContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );
  const [query, setQuery] = useState("");
  const [methodFilter, setMethodFilter] = useState<"ALL" | "POST" | "GET">("ALL");
  const [selectedId, setSelectedId] = useState(ALL_ENDPOINTS[0].id);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_ENDPOINTS.filter((ep) => {
      if (methodFilter !== "ALL" && ep.method !== methodFilter) return false;
      if (!q) return true;
      return (
        ep.path.toLowerCase().includes(q) ||
        ep.title.toLowerCase().includes(q) ||
        ep.group.toLowerCase().includes(q)
      );
    });
  }, [query, methodFilter]);

  const activeEndpoint =
    ALL_ENDPOINTS.find((e) => e.id === selectedId) ?? filtered[0] ?? ALL_ENDPOINTS[0];

  const curlSnippet = `curl -X ${activeEndpoint.method} "https://api.zerodrift.ai${activeEndpoint.path}" \\
  -H "x-api-key: $ZERODRIFT_API_KEY" \\
  -H "Content-Type: application/json"${
    activeEndpoint.body ? ` \\\n  -d '${activeEndpoint.body}'` : ""
  }`;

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

  const groups: Array<Endpoint["group"]> = [
    "Validation",
    "Compliant Rewrite",
    "Custom Policies",
  ];

  return (
    <section className="w-full bg-[#222222] text-white py-20 md:py-24 px-5 md:px-10">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 lg:gap-14 items-start">
        {/* Sticky Left TOC Rail */}
        <aside className="hidden lg:block sticky top-32 pt-2">
          <div className="font-label text-[11.5px] uppercase tracking-[0.08em] text-white/35 mb-4">
            API Docs
          </div>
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
                      className={`font-label text-[12.5px] font-medium ${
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
                    <div className="relative w-px h-[44px] ml-[9px] my-1 bg-white/15">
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
        <div className="min-w-0 w-full space-y-24">
          {/* ===== //01 INTRODUCTION ===== */}
          <div id="introduction" className="scroll-mt-28">
            <div className="flex flex-wrap items-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 font-label text-[12px] uppercase tracking-[0.06em] text-emerald-400">
                <span className="w-[6px] h-[6px] rounded-full bg-emerald-400" />
                20 Endpoints
              </span>
              <span className="px-3 py-1 rounded-full border border-white/10 bg-[#1a1a1a] font-label text-[12px] uppercase tracking-[0.06em] text-white/60">
                v3 REST API
              </span>
              <span className="px-3 py-1 rounded-full border border-white/10 bg-[#1a1a1a] font-label text-[12px] uppercase tracking-[0.06em] text-white/60">
                OpenAPI 3.1
              </span>
            </div>

            <h2 className="font-heading text-[38px] sm:text-[44px] md:text-[50px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 max-w-[780px]">
              ZeroDrift Enforcement API Reference.
            </h2>
            <p className="text-[18px] leading-[1.6] text-white/60 max-w-[680px] mb-8">
              Every endpoint accepts and returns JSON over HTTPS. Generate a
              typed client in Python, TypeScript, Go, or Java, or test any route
              directly in the interactive explorer below.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              <a
                href="#explorer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[6px] border border-[#f3b23a]/40 bg-[#f3b23a]/10 hover:bg-[#f3b23a]/15 font-label text-[13.5px] text-[#f3b23a] transition-colors"
              >
                <span>Explore Endpoints</span>
                <span>↓</span>
              </a>
              <Link
                href="/developers/quickstart"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-[6px] border border-[#343434] bg-[#1a1a1a] hover:bg-white/[0.05] font-label text-[13.5px] text-white/85 transition-colors"
              >
                <span>Open Quickstart</span>
                <span className="text-white/45">→</span>
              </Link>
            </div>

            {/* Elevated API Spec + Category Jump Panel */}
            <div className="p-[6px] rounded-[16px] border border-white/[0.07] bg-white/[0.02]">
              <div
                className="rounded-[10px] border border-[#343434] bg-[#181818] overflow-hidden"
                style={{
                  backgroundImage:
                    "radial-gradient(ellipse 55% 80% at 8% 0%, rgba(243,178,58,0.07) 0%, transparent 70%)",
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#2d2d2d]">
                  <div className="p-6 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[11.5px] uppercase tracking-[0.08em] text-white/45">
                        Base URL
                      </span>
                      <CopyButton text="https://api.zerodrift.ai" />
                    </div>
                    <div>
                      <code className="font-label text-[15.5px] text-[#f3b23a] block">
                        https://api.zerodrift.ai
                      </code>
                      <span className="text-[13.5px] text-white/40 mt-1 block">
                        HTTPS only · JSON over REST
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-[11.5px] uppercase tracking-[0.08em] text-white/45">
                        Authentication
                      </span>
                      <CopyButton text="x-api-key: YOUR_API_KEY" />
                    </div>
                    <div>
                      <code className="font-label text-[15.5px] text-white/95 block">
                        x-api-key header
                      </code>
                      <span className="text-[13.5px] text-white/40 mt-1 block">
                        Validation &amp; admin keys separated
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex flex-col justify-between gap-3">
                    <span className="font-label text-[11.5px] uppercase tracking-[0.08em] text-white/45">
                      Specification
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="w-[7px] h-[7px] rounded-full bg-emerald-400" />
                        <code className="font-label text-[15.5px] text-emerald-400">
                          OpenAPI 3.1
                        </code>
                      </div>
                      <span className="text-[13.5px] text-white/40 mt-1 block">
                        Python · TypeScript · Go · Java
                      </span>
                    </div>
                  </div>
                </div>

                {/* Category Jump Strip */}
                <div className="border-t border-[#2d2d2d] bg-[#151515]/80 p-4 grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {[
                    {
                      label: "Validation",
                      count: "7 POST",
                      sub: "Text, email, docs & async jobs",
                      firstId: "validate-content",
                    },
                    {
                      label: "Compliant Rewrite",
                      count: "6 POST",
                      sub: "Auto-fix risky AI outputs",
                      firstId: "rewrite-text",
                    },
                    {
                      label: "Custom Policies",
                      count: "4 POST · 3 GET",
                      sub: "Import & manage firm rules",
                      firstId: "policy-import",
                    },
                  ].map((cat) => (
                    <a
                      key={cat.label}
                      href="#explorer"
                      onClick={() => {
                        setQuery("");
                        setMethodFilter("ALL");
                        setSelectedId(cat.firstId);
                      }}
                      className="group rounded-[8px] border border-white/[0.08] bg-[#1c1c1c] hover:border-[#f3b23a]/45 hover:bg-[#221e17] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-label text-[14px] text-white/95 group-hover:text-white truncate">
                            {cat.label}
                          </span>
                          <span className="font-label text-[11px] px-1.5 py-0.5 rounded-[3px] border border-[#f3b23a]/25 bg-[#f3b23a]/10 text-[#f3b23a] whitespace-nowrap">
                            {cat.count}
                          </span>
                        </div>
                        <div className="text-[13px] text-white/45 truncate">
                          {cat.sub}
                        </div>
                      </div>
                      <span className="text-white/25 group-hover:text-[#f3b23a] font-label text-[13.5px] transition-colors shrink-0">
                        →
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ===== //02 AUTHENTICATION ===== */}
          <div id="authentication" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-4">
              Authentication.
            </h2>
            <p className="text-[17.5px] leading-[1.6] text-white/60 max-w-[660px] mb-8">
              Authenticate every request with your{" "}
              <code className="font-label text-[#f3b23a] bg-[#f3b23a]/10 px-1.5 py-0.5 rounded-[3px] text-[14.5px]">
                x-api-key
              </code>{" "}
              header. Validation keys and administrative policy keys are scoped
              separately for least-privilege access.
            </p>
            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#161616] overflow-hidden">
                <div className="h-[38px] px-4 border-b border-[#2e2e2e] bg-[#1d1d1d] flex items-center justify-between">
                  <span className="font-label text-[11.5px] uppercase tracking-[0.06em] text-white/45">
                    Required Header
                  </span>
                  <CopyButton text="x-api-key: YOUR_API_KEY" />
                </div>
                <pre className="p-5 font-label text-[14.5px] text-white/90">
                  <span className="text-[#f3b23a]">x-api-key</span>: YOUR_API_KEY
                </pre>
              </div>
            </div>
          </div>

          {/* ===== //03 INTERACTIVE ENDPOINT EXPLORER ===== */}
          <div id="explorer" className="scroll-mt-28">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal">
                  Endpoint Explorer.
                </h2>
                <p className="text-[16.5px] text-white/55 mt-2">
                  Filter routes and click any endpoint to inspect its live cURL
                  request and sample response.
                </p>
              </div>

              {/* Search + Method filter */}
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search endpoints..."
                  className="h-[38px] w-[210px] px-3.5 rounded-[6px] border border-[#343434] bg-[#181818] text-[14.5px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#f3b23a]/50"
                />
                <div className="inline-flex rounded-[6px] border border-[#343434] bg-[#181818] p-0.5">
                  {(["ALL", "POST", "GET"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethodFilter(m)}
                      className={`px-2.5 h-[32px] rounded-[4px] font-label text-[12px] transition-colors ${
                        methodFilter === m
                          ? "bg-[#2b2418] text-[#f3b23a]"
                          : "text-white/45 hover:text-white/80"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-[1fr_1.05fr] gap-5 items-start">
              {/* Left: Categorized Clickable List */}
              <div className="space-y-4">
                {groups.map((group) => {
                  const items = filtered.filter((ep) => ep.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div
                      key={group}
                      className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02]"
                    >
                      <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                        <div className="px-4 py-2.5 border-b border-[#2e2e2e] bg-[#202020] font-label text-[12px] uppercase tracking-[0.07em] text-white/55 flex items-center justify-between">
                          <span>{group}</span>
                          <span className="text-white/30">{items.length}</span>
                        </div>
                        <div className="divide-y divide-[#2e2e2e]">
                          {items.map((ep) => {
                            const isActive = ep.id === activeEndpoint.id;
                            return (
                              <button
                                key={ep.id}
                                type="button"
                                onClick={() => setSelectedId(ep.id)}
                                className={`w-full text-left px-4 py-3 flex items-center gap-3 transition-colors border-l-2 ${
                                  isActive
                                    ? "bg-[#231f17] border-l-[#f3b23a]"
                                    : "border-l-transparent hover:bg-white/[0.025]"
                                }`}
                              >
                                <span
                                  className={`font-label text-[11px] px-1.5 py-0.5 rounded-[3px] border w-[42px] text-center shrink-0 ${
                                    ep.method === "GET"
                                      ? "border-emerald-500/35 text-emerald-400 bg-emerald-500/10"
                                      : "border-[#f3b23a]/35 text-[#f3b23a] bg-[#f3b23a]/10"
                                  }`}
                                >
                                  {ep.method}
                                </span>
                                <div className="min-w-0">
                                  <div className="font-label text-[13.5px] text-white/90 truncate">
                                    {ep.path}
                                  </div>
                                  <div className="text-[13px] text-white/45 truncate">
                                    {ep.title}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
                {filtered.length === 0 && (
                  <div className="p-8 rounded-[10px] border border-[#343434] bg-[#1a1a1a] text-center font-label text-[14px] text-white/45">
                    No endpoints match &ldquo;{query}&rdquo;.
                  </div>
                )}
              </div>

              {/* Right: Sticky Live Console */}
              <div className="xl:sticky xl:top-28 space-y-4">
                <div className="p-[6px] rounded-[14px] border border-[#f3b23a]/20 bg-[#f3b23a]/[0.02]">
                  <div className="rounded-[8px] border border-[#f3b23a]/30 bg-[#161616] overflow-hidden">
                    <div className="px-5 py-5 border-b border-[#2e2e2e] bg-[#1d1a14]">
                      <div className="flex items-center gap-2.5 mb-3.5">
                        <span
                          className={`font-label text-[11.5px] px-2 py-0.5 rounded-[3px] border ${
                            activeEndpoint.method === "GET"
                              ? "border-emerald-500/35 text-emerald-400 bg-emerald-500/10"
                              : "border-[#f3b23a]/40 text-[#f3b23a] bg-[#f3b23a]/10"
                          }`}
                        >
                          {activeEndpoint.method}
                        </span>
                        <code className="font-label text-[14px] text-white break-all">
                          {activeEndpoint.path}
                        </code>
                      </div>
                      <h3 className="font-heading text-[24px] text-white leading-tight mb-2.5">
                        {activeEndpoint.title}
                      </h3>
                      <p className="text-[15px] leading-[1.55] text-white/60">
                        {activeEndpoint.desc}
                      </p>
                    </div>

                    {/* Request */}
                    <div className="border-b border-[#2e2e2e]">
                      <div className="h-[38px] px-4 border-b border-[#262626] bg-[#1b1b1b] flex items-center justify-between">
                        <span className="font-label text-[11.5px] uppercase tracking-[0.07em] text-white/45">
                          cURL Request
                        </span>
                        <CopyButton text={curlSnippet} />
                      </div>
                      <pre className="p-5 font-label text-[13px] leading-[1.7] text-white/85 whitespace-pre-wrap break-words">
                        {curlSnippet}
                      </pre>
                    </div>

                    {/* Sample Response */}
                    <div>
                      <div className="h-[38px] px-4 border-b border-[#262626] bg-[#1b1b1b] flex items-center justify-between">
                        <span className="font-label text-[11.5px] uppercase tracking-[0.07em] text-emerald-400 flex items-center gap-2">
                          <span className="w-[6px] h-[6px] rounded-full bg-emerald-400" />
                          200 OK · Sample Response
                        </span>
                        <CopyButton text={activeEndpoint.response} />
                      </div>
                      <pre className="p-5 font-label text-[13px] leading-[1.7] text-white/75 whitespace-pre-wrap break-words">
                        {activeEndpoint.response}
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ===== //04 RESPONSE SCHEMA ===== */}
          <div id="response-schema" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8">
              Response Schema.
            </h2>
            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[8px] border border-[#343434] bg-[#1a1a1a] divide-y divide-[#343434] overflow-hidden">
                {[
                  { field: "verdict", type: "string", req: true, desc: "Actionable decision: pass, rewrite, needs_changes, block, do_not_use, or escalate." },
                  { field: "risk_level", type: "string", req: true, desc: "Severity classification: low, medium, high, or critical." },
                  { field: "violations", type: "array", req: true, desc: "Matched rules with rule_cited, policy_match, and explanation." },
                  { field: "suggested_fix", type: "string", req: false, desc: "Compliant rewritten output ready to deliver to the end user." },
                  { field: "evidence_id", type: "string", req: true, desc: "Durable audit identifier logged in Command (e.g., evd_9x2f81)." },
                ].map((f) => (
                  <div
                    key={f.field}
                    className="grid grid-cols-1 sm:grid-cols-[210px_110px_1fr] divide-y sm:divide-y-0 sm:divide-x divide-[#343434] items-stretch"
                  >
                    <div className="px-6 py-4 flex items-center gap-2">
                      <code className="font-label text-[14px] text-[#f3b23a]">
                        {f.field}
                      </code>
                      {f.req && (
                        <span className="font-label text-[10.5px] uppercase text-white/35 border border-white/10 px-1.5 py-0.5 rounded-[3px]">
                          req
                        </span>
                      )}
                    </div>
                    <div className="px-6 py-4 flex items-center">
                      <span className="font-label text-[12.5px] text-emerald-400/80">
                        {f.type}
                      </span>
                    </div>
                    <div className="px-6 py-4 flex items-center">
                      <span className="text-[15px] text-white/65">{f.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //05 ERROR CODES ===== */}
          <div id="errors" className="scroll-mt-28">
            <h2 className="font-heading text-[34px] sm:text-[40px] md:text-[44px] leading-[1.08] tracking-[-0.02em] text-white font-normal mb-8">
              Error Codes.
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ERROR_CODES.map((e) => (
                <div
                  key={e.code}
                  className="p-5 rounded-[10px] border border-[#343434] bg-[#1a1a1a] flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between">
                    <code className="font-label text-[16.5px] font-semibold text-white">
                      {e.code}
                    </code>
                    <span className={`w-[8px] h-[8px] rounded-full ${e.dot}`} />
                  </div>
                  <div className="font-label text-[13.5px] text-white/85">
                    {e.name}
                  </div>
                  <p className="text-[14px] leading-[1.5] text-white/50">
                    {e.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
