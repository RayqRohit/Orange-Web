import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import RegulatoryToc from "@/components/RegulatoryToc";
import { FooterSection } from "@/components/IronwallFooter";

const OVERVIEW_TOC = [
  { id: "how", code: "//01", label: "How Packs Work" },
  { id: "rulepacks", code: "//02", label: "13 Detection Packs" },
  { id: "policies", code: "//03", label: "Custom Rules" },
  { id: "resources", code: "//04", label: "Deep Dives" },
];

export const metadata: Metadata = {
  title: "Threat Library",
  description:
    "13 OWASP, DLP, and agent-security detection packs built and maintained by Ironwall AI. Enable them in Rules to stop attacks live.",
};

const HOW_STEPS = [
  {
    code: "//A",
    title: "Enable",
    desc: "Turn on a detection pack in Rules Studio. Every attack signature and classifier goes live across your LLM traffic in one click.",
  },
  {
    code: "//B",
    title: "Inspect",
    desc: "Sentinel 3.0 scans every prompt, RAG chunk, output, and tool call in milliseconds and returns Allow, Redact, Block, or Quarantine.",
  },
  {
    code: "//C",
    title: "Trace",
    desc: "Every decision, matched rule ID, and risk score lands in Dashboard and streams straight to your SIEM with zero raw data retention.",
  },
];

const RULEPACKS = [
  { code: "//01", title: "OWASP LLM01: Prompt Injection", desc: "Direct overrides, multi-turn jailbreaks, and delimiter breaks.", href: "/threat-library/prompt-injection" },
  { code: "//02", title: "Secret & PII Redaction (DLP)", desc: "API keys, private certs, SSNs, card numbers, and PHI masking.", href: "/threat-library/dlp-secret-redaction" },
  { code: "//03", title: "Agent Tool Abuse", desc: "Shell, SQL, MCP parameter checks, and human approval gates.", href: "/threat-library/agent-tool-abuse" },
  { code: "//04", title: "Indirect RAG Poisoning", desc: "Hidden prompt attacks inside PDFs, emails, tickets, and web pages.", href: "/threat-library/rag-poisoning" },
  { code: "//05", title: "System Prompt Guard (LLM07)", desc: "Stops extraction of hidden prompts, keys, and tool schemas." },
  { code: "//06", title: "Encoded & Obfuscated Attacks", desc: "Base64, hex, Rot13, Unicode homoglyphs, and cipher bypasses." },
  { code: "//07", title: "Data Exfiltration", desc: "Blocks secret leaks via Markdown images, links, and webhooks." },
  { code: "//08", title: "SSRF Protection", desc: "Prevents agents from probing localhost, cloud metadata, or private IPs." },
  { code: "//09", title: "Unsafe Code & XSS", desc: "Flags insecure generated snippets, script tags, and command injection." },
  { code: "//10", title: "MITRE ATLAS Coverage", desc: "Maps runtime defenses to adversary ML and LLM techniques." },
  { code: "//11", title: "AI Governance (NIST RMF)", desc: "Continuous telemetry and controls mapped to NIST AI RMF." },
  { code: "//12", title: "Social Engineering", desc: "Detects phishing pretexts, impersonation, and credential harvesting." },
  { code: "//13", title: "Core Safety Baseline", desc: "Always-on baseline covering abusive, harmful, and disallowed outputs." },
];

const REG_RESOURCES = [
  { title: "OWASP LLM01: Prompt Injection Defense Guide", href: "/threat-library/prompt-injection" },
  { title: "Secret & PII Redaction (DLP) for LLM Apps", href: "/threat-library/dlp-secret-redaction" },
  { title: "Agent Tool Abuse & MCP Sandboxing", href: "/threat-library/agent-tool-abuse" },
  { title: "Indirect RAG Poisoning Deep Dive", href: "/threat-library/rag-poisoning" },
];

export default function RegulatoryLibraryOverviewPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO ===== */}
      <div className="relative z-20 w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full min-h-[calc(100vh-16px)] rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] flex flex-col">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="/images/hero-bg.webp"
              alt=""
              className="w-full h-full object-cover object-left-bottom opacity-95"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.32) 0%, rgba(16,16,16,0.18) 55%, rgba(16,16,16,0.52) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-[33.5%_16px_1fr_16px_260px] lg:grid-rows-[270px_16px_1fr_16px_minmax(190px,auto)]">
            <div className="hidden lg:block h-[270px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-x border-b border-white/[0.08]" />
            <div className="hidden lg:block h-[270px] border-b border-white/[0.08]" />
            <div className="hidden lg:block lg:col-span-5 h-[16px] border-b border-white/[0.08]" />

            <div className="order-3 lg:order-none lg:row-span-3 px-4 py-2 lg:p-5 flex items-stretch">
              <div className="w-full rounded-[10px] border border-white/[0.12] bg-[#161616]/85 backdrop-blur-md p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
                    // Threat Library
                  </div>
                  <div className="font-heading text-[26px] leading-[1.15] text-white font-normal mb-5">
                    13 pre-loaded detection packs.
                  </div>
                  <div className="space-y-3 border-t border-white/[0.08] pt-5 font-label text-[12px]">
                    <a href="#how" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>How Packs Work</span></a>
                    <a href="#rulepacks" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>13 Detection Packs</span></a>
                    <a href="#policies" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>Custom Rules</span></a>
                    <a href="#resources" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>Deep Dives</span></a>
                  </div>
                </div>
                <div className="border-t border-white/[0.08] pt-4 flex flex-wrap gap-2 font-label text-[10.5px] text-white/80">
                  {["OWASP LLM", "DLP", "MITRE ATLAS", "NIST AI RMF"].map((b) => (
                    <span key={b} className="px-2.5 py-1 rounded-[4px] border border-white/[0.1] bg-white/[0.04]">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:row-span-3 border-x border-white/[0.08]" />

            <div className="order-1 lg:order-none lg:col-span-3 px-5 sm:px-6 md:px-10 pt-28 pb-6 lg:py-14 flex flex-col justify-center border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-3">
                <Link href="/blog" className="text-white/55 hover:text-white transition-colors">
                  Blog
                </Link>
                <span className="text-white/35">/</span>
                <span className="text-[#ff7114]">Threat Library</span>
              </div>
              <h1 className="font-heading text-[38px] sm:text-[60px] md:text-[72px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[820px]">
                Every AI Threat,
                <br />
                Pre-Loaded
              </h1>
            </div>

            <div className="hidden lg:block lg:col-span-3 h-[16px] border-b border-white/[0.08]" />

            <div className="order-2 lg:order-none px-5 sm:px-6 md:px-10 py-5 lg:py-10 flex items-center">
              <p className="text-[16px] leading-[1.6] text-white/70 max-w-[540px]">
                13 OWASP, DLP, and agent-security detection packs maintained by
                Ironwall AI. Enable any pack inside Rules Studio.
              </p>
            </div>

            <div className="hidden lg:block border-x border-white/[0.08]" />

            <div className="order-4 lg:order-none px-5 sm:px-6 pt-3 pb-8 lg:px-6 lg:py-10 flex flex-col items-start lg:items-center justify-center gap-3">
              <Link href="/get-access" className="group w-full lg:max-w-[208px] inline-flex items-center justify-center gap-2.5 h-[50px] px-5 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] font-medium transition-colors whitespace-nowrap">
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-[#ff7114] text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">→</span>
              </Link>
              <Link href="/blog" className="w-full lg:max-w-[208px] inline-flex items-center justify-center h-[44px] px-5 rounded-[4px] border border-white/15 bg-black/35 hover:bg-white/10 text-white/85 text-[13.5px] font-medium whitespace-nowrap transition-colors">
                Read Blog
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ===== CONTENT ===== */}
      <section className="relative w-full bg-[#222222] text-white py-12 sm:py-16 md:py-24 px-3.5 sm:px-5 md:px-10 overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full">
          <img src="/images/glossary-bg.png" alt="" className="w-full md:min-w-[480px] max-w-none h-auto" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 lg:gap-14 items-start">
          <RegulatoryToc items={OVERVIEW_TOC} />
          <div className="min-w-0 w-full space-y-24">
          {/* How Packs Work */}
          <div id="how" className="scroll-mt-28 space-y-8">
            <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
              How Detection Packs Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {HOW_STEPS.map((s) => (
                <div key={s.code} className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex">
                  <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                    <div className="px-5 py-2.5 bg-[#1a1a1a] border-b border-[#2e2e2e] flex items-center justify-between font-label text-[10.5px] uppercase tracking-[0.07em]">
                      <span className="text-white/45">Pack</span>
                      <span className="text-[#f3b23a]">{s.code}</span>
                    </div>
                    <div className="px-6 py-5 border-b border-[#2e2e2e] flex items-center gap-2">
                      <span className="text-[#f3b23a] font-label text-[12px]">→</span>
                      <h3 className="font-heading text-[26px] text-white font-normal">{s.title}</h3>
                    </div>
                    <div className="px-6 py-6 flex-1">
                      <p className="text-[15px] leading-[1.6] text-white/65">{s.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* The 13 Detection Packs */}
          <div id="rulepacks" className="scroll-mt-28 space-y-8">
            <div>
              <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
                The Detection Packs
              </h2>
              <p className="text-[16.5px] leading-[1.6] text-white/65 mt-3 max-w-[680px]">
                Thirteen maintained threat families covering 40+ attack
                techniques, updated continuously as new LLM bypasses emerge.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {RULEPACKS.map((rp) => {
                const inner = (
                  <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] group-hover:border-[#f3b23a]/40 transition-colors overflow-hidden flex flex-col">
                    <div className="grid grid-cols-[auto_1fr] items-stretch">
                      <div className="px-5 py-3.5 flex items-baseline gap-2.5 border-r border-[#2e2e2e]">
                        <span className="font-label text-[10.5px] text-[#f3b23a] shrink-0">{rp.code}</span>
                        <h3 className="font-heading text-[20px] leading-snug text-white/95 font-normal">{rp.title}</h3>
                      </div>
                      <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                    </div>
                    <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <p className="text-[14.5px] leading-[1.55] text-white/65">{rp.desc}</p>
                      {rp.href && (
                        <span className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white group-hover:text-[#f3b23a] transition-colors">
                          <span>Open Pack</span>
                          <span className="w-[18px] h-[18px] rounded-[4px] bg-[#ff7114] text-black flex items-center justify-center text-[11px] font-bold leading-none transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                        </span>
                      )}
                    </div>
                  </div>
                );
                return (
                  <div key={rp.code} className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex">
                    {rp.href ? (
                      <Link href={rp.href} className="group w-full flex">{inner}</Link>
                    ) : inner}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Custom Rules */}
          <div id="policies" className="scroll-mt-28">
            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[9px] border border-[#343434] bg-[#1c1c1c] p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-[700px]">
                  <div className="font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
                    Custom Rules
                  </div>
                  <h2 className="font-heading text-[32px] sm:text-[38px] text-white font-normal">
                    Bring your own security rules.
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-white/70">
                    Detection packs cover common LLM attacks. Add custom rules
                    in Rules Studio and Sentinel 3.0 evaluates them alongside
                    every pack on the same request.
                  </p>
                </div>
                <Link
                  href="/product/rules"
                  className="shrink-0 h-[46px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] font-medium inline-flex items-center gap-2 whitespace-nowrap transition-colors"
                >
                  <span>Open Rules</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Deep Dives */}
          <div id="resources" className="scroll-mt-28 space-y-8">
            <div>
              <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                Explore More Threats
              </div>
              <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
                Threat Guides
              </h2>
            </div>
            {/* Mobile: single stacked card list matching reference */}
            <div className="md:hidden p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[9px] border border-[#343434] bg-[#1c1c1c] divide-y divide-[#2e2e2e] overflow-hidden">
                {REG_RESOURCES.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group block"
                  >
                    <div className="px-4 py-5 flex items-start gap-2.5 border-b border-[#2e2e2e]">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-[10px] h-[10px] rounded-full border-[2px] border-[#f3b23a] border-dashed shrink-0"
                      />
                      <h3 className="font-heading text-[20px] leading-[1.22] text-white font-normal">
                        {item.title}
                      </h3>
                    </div>
                    <div className="px-4 py-3.5">
                      <span className="inline-flex items-center gap-2.5 h-[36px] px-3.5 rounded-[4px] bg-[#ff7114] group-hover:bg-[#ff8330] text-black text-[12.5px] font-medium transition-colors">
                        <span>Read Guide</span>
                        <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[10px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                          →
                        </span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Desktop: 2-column grid */}
            <div className="hidden md:grid md:grid-cols-2 gap-4">
              {REG_RESOURCES.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] group-hover:border-[#f3b23a]/40 transition-colors overflow-hidden grid grid-cols-[1fr_76px] items-stretch">
                    <div className="px-6 py-6 flex flex-col justify-center gap-2 border-r border-[#2e2e2e]">
                      <h3 className="font-heading text-[22px] leading-snug text-white font-normal">
                        {item.title}
                      </h3>
                      <span className="font-label text-[11px] uppercase tracking-[0.06em] text-white/45 group-hover:text-[#f3b23a] transition-colors">
                        Read Guide
                      </span>
                    </div>
                    <div className="flex items-center justify-center p-4 bg-[#1a1a1a]/50 border-l border-[#2e2e2e] ml-[6px]">
                      <span className="w-[34px] h-[34px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors flex items-center justify-center">
                        <span className="w-[18px] h-[18px] rounded-full bg-black text-white flex items-center justify-center text-[11px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">→</span>
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative z-20 w-full bg-[#222222] px-2 pt-4 pb-8">
        <div className="relative z-10 w-full min-h-[420px] md:min-h-[680px] rounded-[16px] overflow-hidden bg-[#ff7114]">
          <video
            preload="metadata"
            muted
            loop
            playsInline
            autoPlay
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="/videos/cta-wave.mp4" type="video/mp4" />
          </video>
          <div className="relative z-10 w-full min-h-[420px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center px-6 sm:px-10 md:px-12 pt-12 pb-8 md:py-10">
              <h2 className="font-heading text-[34px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                Every threat blocked before execution.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-12 md:py-10">
              <Link href="/get-access" className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium whitespace-nowrap transition-colors">
                <span>Get Access</span>
                <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">→</span>
              </Link>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block md:col-span-7 z-20 border-t border-white/25" />
            <div className="hidden md:block md:col-span-7 border-t border-white/25" />
          </div>
        </div>
      </section>

      <div className="relative z-20">
        <FooterSection />
      </div>
    </main>
  );
}
