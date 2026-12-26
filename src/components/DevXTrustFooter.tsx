import React from "react";
import Link from "next/link";
import { ArrowRightCircle, ZeroDriftLogo } from "./Icons";

const COMPLIANCE_BADGES = [
  "SOC 2 Type II",
  "ISO 27001",
  "GDPR",
  "HIPAA",
  "SSO",
  "VPC Deployment",
];

const FOOTER_COLS = [
  {
    code: "//01",
    title: "Platform",
    links: ["Overview", "Policy", "Guard", "Command"],
  },
  {
    code: "//02",
    title: "Models",
    links: ["Anchor 3.0", "Benchmark Report"],
  },
  {
    code: "//03",
    title: "Solutions",
    links: [
      "Financial Services",
      "Insurance",
      "Healthcare",
      "AI Platform & Vendors",
      "Compliance",
      "Security",
    ],
  },
  {
    code: "//04",
    title: "Developers",
    links: ["Quickstart", "API Reference", "SDKs", "Integrations", "MCP"],
  },
  {
    code: "//05",
    title: "Company",
    links: ["About", "Security", "Careers", "Resources", "Trust Center", "Press"],
  },
];

export default function DevXTrustFooter() {
  return (
    <>
      {/* Section 7: Developer Experience (exact match to Image 2: #222 canvas, centered heading, staggered overlapping double terminal windows + dashed connectors) */}
      <section
        id="developers"
        className="w-full bg-[#222222] text-white py-24 md:py-32 px-4 md:px-7 overflow-hidden"
      >
        <div className="max-w-[960px] mx-auto">
          {/* Centered Heading + Subtitle */}
          <div className="text-center mb-16 md:mb-20">
            <h2 className="font-heading text-[40px] sm:text-[50px] md:text-[54px] leading-[1.04] tracking-[-0.02em] text-white font-normal">
              Add enforcement to
              <br />
              your stack in minutes.
            </h2>
            <p className="text-[16px] sm:text-[17px] leading-[1.45] text-white/55 max-w-[400px] mx-auto mt-5">
              One API. Send any AI output, get a verdict your application can
              act on. Works with the AI setup you already have. Nothing to
              rebuild.
            </p>
          </div>

          {/* Staggered Overlapping Double Terminal Windows */}
          <div className="relative max-w-[780px] mx-auto">
            {/* Top-Left cURL Window + Right Dashed Curved Connector */}
            <div className="relative flex items-start">
              <div className="relative z-10 w-full max-w-[500px] p-[6px] rounded-[10px] border border-white/[0.08] bg-[#2a2a2a]/60">
                <div className="rounded-[6px] border border-white/[0.1] bg-[#1b1b1b] overflow-hidden">
                  <div className="h-[34px] px-4 border-b border-white/[0.07] flex items-center gap-1.5 bg-[#202020]">
                    <span className="w-[8px] h-[8px] rounded-full border border-white/15" />
                    <span className="w-[8px] h-[8px] rounded-full border border-white/15" />
                    <span className="w-[8px] h-[8px] rounded-full border border-white/15" />
                  </div>
                  <pre className="p-5 pb-6 font-mono-zd text-[11px] leading-[1.7] text-white/70 whitespace-pre-wrap break-words">
                    <code>
                      <span className="text-[#f3b23a]">curl</span>{" "}
                      <span className="text-white/85">-X POST https://api.zerodrift.ai/api/v3/content/validate \</span>
                      {"\n"}
                      <span className="text-white/55">-H </span>
                      <span>&quot;x-api-key: YOUR_API_KEY&quot; \</span>
                      {"\n"}
                      <span className="text-white/55">-H </span>
                      <span>&quot;Content-Type: application/json&quot; \</span>
                      {"\n"}
                      <span className="text-white/55">-d </span>
                      <span>&apos;&#123; &quot;body&quot;: &quot;The fund has beaten the market every quarter.&quot;, &quot;rulepack&quot;: &quot;financial_services_client_communications&quot; &#125;&apos;</span>
                      {"\n"}
                      <span className="text-white/45"># verdict: pass, rewrite, block, or escalate</span>
                    </code>
                  </pre>
                </div>
              </div>

              {/* Curved dashed amber connector (flush from right edge of cURL window down to top edge of JSON window, longer crisp 8px dashes) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 96 196"
                fill="none"
                className="hidden md:block pointer-events-none absolute left-[499px] top-[110px] w-[96px] h-[196px] z-0 text-[#f3b23a]/65"
              >
                <path
                  d="M0 1 H75 Q95 1 95 21 V196"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="8 6"
                />
              </svg>
            </div>

            {/* Bottom-Right JSON Response Window (clean gap, zero overlap!) + Left Dashed Curved Connector */}
            <div className="relative flex items-start mt-6 md:mt-6">
              {/* Curved dashed amber connector (flush from bottom edge of cURL window to left edge of JSON window, longer crisp 8px dashes) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 152 145"
                fill="none"
                className="hidden md:block pointer-events-none absolute left-[72px] -top-[25px] w-[152px] h-[145px] z-0 text-[#f3b23a]/65"
              >
                <path
                  d="M1 0 V124 Q1 144 21 144 H152"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="8 6"
                />
              </svg>

              <div className="relative z-10 w-full max-w-[560px] md:ml-auto p-[6px] rounded-[10px] border border-white/[0.08] bg-[#2a2a2a]/70">
                <div className="rounded-[6px] border border-white/[0.1] bg-[#1b1b1b] overflow-hidden">
                  <div className="h-[34px] px-4 border-b border-white/[0.07] flex items-center gap-1.5 bg-[#202020]">
                    <span className="w-[8px] h-[8px] rounded-full border border-white/15" />
                    <span className="w-[8px] h-[8px] rounded-full border border-white/15" />
                    <span className="w-[8px] h-[8px] rounded-full border border-white/15" />
                  </div>
                  <pre className="p-5 font-mono-zd text-[11px] leading-[1.68] text-white/75 whitespace-pre-wrap break-words">
                    <code>
                      {"{\n"}
                      {"  "}
                      <span className="text-[#f3b23a]">&quot;verdict&quot;</span>: &quot;rewrite&quot;,{"\n"}
                      {"  "}
                      <span className="text-[#f3b23a]">&quot;risk_level&quot;</span>: &quot;high&quot;,{"\n"}
                      {"  "}
                      <span className="text-[#f3b23a]">&quot;violations&quot;</span>: [{"\n"}
                      {"    {\n"}
                      {"      "}
                      <span className="text-[#f3b23a]">&quot;rule_cited&quot;</span>: &quot;FINRA Rule 2210&quot;,{"\n"}
                      {"      "}
                      <span className="text-[#f3b23a]">&quot;policy_match&quot;</span>: &quot;Promissory Performance Language&quot;,{"\n"}
                      {"      "}
                      <span className="text-[#f3b23a]">&quot;explanation&quot;</span>: &quot;The message implies guaranteed safety and performance.&quot;,{"\n"}
                      {"    }\n"}
                      {"  ],\n"}
                      {"  "}
                      <span className="text-[#f3b23a]">&quot;suggested_fix&quot;</span>: &quot;The fund may be appropriate for certain investors depending on objectives, risk tolerance, and time horizon. Past performance does not guarantee future results.&quot;,{"\n"}
                      {"  "}
                      <span className="text-[#f3b23a]">&quot;evidence_id&quot;</span>: &quot;evd_9x2f81&quot;,{"\n"}
                      {"}"}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>

          {/* Centered CTA Button */}
          <div className="mt-14 flex justify-center">
            <a
              href="#contact"
              className="group inline-flex items-center gap-3 h-[50px] px-7 rounded-[6px] bg-[#1a1a1a] hover:bg-[#282828] border border-white/[0.12] text-white text-[14.5px] font-semibold transition-colors"
            >
              <span>Talk to an Engineer</span>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-[5px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  className="w-3 h-3"
                  aria-hidden="true"
                >
                  <path
                    d="M9.5 6H2.5M6.75 3.25L9.5 6L6.75 8.75"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </a>
          </div>

          {/* In the Press Quote */}
          <div className="mt-24 pt-12 border-t border-white/10 grid grid-cols-1 lg:grid-cols-[24%_76%] gap-8 items-start">
            <span className="font-mono-zd text-[11px] uppercase tracking-[0.1em] text-white/45">
              In the Press
            </span>
            <div>
              <blockquote className="font-heading text-[26px] sm:text-[34px] leading-[1.2] text-white/95 mb-6">
                &ldquo;Compliance is about to become the rate-limiting factor
                for AI in the enterprise, and the companies that solve it will
                define the next generation of regulated infrastructure.&rdquo;
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-[14.5px] text-white/65">
                  <span className="text-[#ff7114] mr-2">→</span>
                  Jonathan Lai, General Partner, Andreessen Horowitz
                </span>
                <a
                  href="https://techcrunch.com/2026/06/02/zerodrift-raises-10-million-to-protect-ai-models-from-themselves/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-white hover:text-[#ff7114] transition-colors"
                >
                  <span>Read article</span>
                  <ArrowRightCircle
                    bgClass="bg-[#ff7114] text-black"
                    sizeClass="w-5 h-5"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Trust & Compliance */}
      <section
        id="trust"
        className="w-full bg-white text-black border-b border-black/10"
      >
        <div className="max-w-[1440px] mx-auto px-4 md:px-7 py-20 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-[48%_52%] gap-10 items-center">
            <div>
              <span className="font-mono-zd text-[11px] uppercase tracking-[0.1em] text-[#ff7114] block mb-4">
                // Security &amp; Trust
              </span>
              <h2 className="font-heading text-[40px] sm:text-[50px] leading-[1.04] tracking-[-0.02em] mb-4">
                Built for regulated enterprises.
              </h2>
              <p className="text-[16px] leading-[1.55] text-black/65 mb-7 max-w-[460px]">
                Security, privacy, and deployment controls for the world&apos;s
                most regulated organizations. Per-tenant isolation with
                customer-managed encryption keys. Deployable in your VPC.
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 h-11 px-5 rounded-[4px] bg-black text-white text-[13.5px] font-medium hover:bg-[#ff7114] hover:text-black transition-colors"
              >
                <span>Visit the Trust Center</span>
                <ArrowRightCircle
                  bgClass="bg-white/15 text-white group-hover:bg-black group-hover:text-white"
                  sizeClass="w-5 h-5"
                />
              </a>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {COMPLIANCE_BADGES.map((badge) => (
                <div
                  key={badge}
                  className="h-24 rounded-[6px] border border-black/12 bg-[#fafaf8] flex flex-col items-center justify-center p-4 text-center"
                >
                  <span className="w-2 h-2 rounded-full bg-[#ff7114] mb-2.5" />
                  <span className="font-label text-[13.5px] font-semibold tracking-[-0.01em] text-black">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA + Footer */}
      <footer
        id="contact"
        className="relative w-full bg-[#0a0a0a] text-white overflow-hidden"
      >
        {/* Background Image + Orange Gradient */}
        <div className="absolute inset-0 pointer-events-none select-none">
          <img
            src="/assets/footer-bg.jpg"
            alt=""
            className="w-full h-full object-cover opacity-50 mix-blend-screen"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,10,10,0.92) 0%, rgba(10,10,10,0.65) 55%, rgba(255,113,20,0.22) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 md:px-7 pt-20 pb-12">
          {/* CTA Strip */}
          <div className="pb-16 mb-14 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <h2 className="font-heading text-[44px] sm:text-[60px] leading-[1.02] tracking-[-0.02em] mb-4">
                Enforcement for the AI Era.
              </h2>
              <p className="text-[16px] text-white/65 max-w-[460px]">
                See how ZeroDrift enforces regulations and custom company
                policies on every AI message before it&apos;s sent.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href="mailto:hello@zerodrift.ai"
                className="group h-13 px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[14.5px] font-semibold inline-flex items-center gap-3 transition-colors"
              >
                <span>Get a Demo</span>
                <ArrowRightCircle
                  bgClass="bg-black text-white"
                  sizeClass="w-5 h-5"
                />
              </a>
              <a
                href="#developers"
                className="h-13 px-6 rounded-[4px] bg-black/60 border border-white/20 text-white text-[14.5px] font-medium inline-flex items-center hover:border-white/40 transition-colors"
              >
                Read API Docs
              </a>
            </div>
          </div>

          {/* Multi-Column Links */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[1.4fr_repeat(5,1fr)] gap-10 pb-14 border-b border-white/12">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1">
              <Link href="/" className="inline-flex mb-4">
                <ZeroDriftLogo />
              </Link>
              <p className="text-[13px] text-white/55 leading-relaxed max-w-[220px]">
                4 World Trade Center, 150 Greenwich Street, 29th Floor, New
                York, NY 10007
              </p>
            </div>

            {FOOTER_COLS.map((col) => (
              <div key={col.code}>
                <div className="font-mono-zd text-[10px] text-[#ff7114] mb-1.5">
                  {col.code}
                </div>
                <h3 className="text-[13.5px] font-semibold text-white mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((label) => (
                    <li key={label}>
                      <a
                        href="#contact"
                        className="text-[13px] text-white/60 hover:text-white transition-colors"
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Bottom Legal Row */}
          <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-white/50">
            <div>© 2026 ZeroDrift, Inc. All rights reserved.</div>
            <div className="flex flex-wrap gap-5">
              <span>Privacy Statement</span>
              <span>Cookie Notice</span>
              <span>Data Processing Practices</span>
              <span>Terms of Use</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
