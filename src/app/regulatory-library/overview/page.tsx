import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import RegulatoryToc from "@/components/RegulatoryToc";
import { FooterSection } from "@/components/DevXTrustFooter";

const OVERVIEW_TOC = [
  { id: "how", code: "//01", label: "How Rulepacks Work" },
  { id: "rulepacks", code: "//02", label: "The Rulepacks" },
  { id: "policies", code: "//03", label: "Your Policies" },
  { id: "resources", code: "//04", label: "Explore More Rules" },
];

export const metadata: Metadata = {
  title: "Regulatory Library | ZeroDrift",
  description:
    "13 rulepacks, built and maintained by ZeroDrift. Activate one in Policy and enforce regulations on everything AI says.",
};

const HOW_STEPS = [
  {
    code: "//A",
    title: "Activate",
    desc: "Pick a rulepack in Policy. Every regulation in it goes live on your AI traffic in one step. No rule writing, no prompt engineering.",
  },
  {
    code: "//B",
    title: "Enforce",
    desc: "Anchor reads every AI-generated message against the rulepack and returns a verdict before it ships: Pass, Fix, Block, or Escalate. Fix means the message goes out compliant instead of being blocked.",
  },
  {
    code: "//C",
    title: "Evidence",
    desc: "Every verdict, with the rule cited, is recorded in Command. When an examiner asks how you supervised AI communications, you already have the answer documented.",
  },
];

const RULEPACKS = [
  { code: "//01", title: "US Securities (SEC, FINRA)", desc: "Broker-dealer and adviser communications, marketing, best interest, recordkeeping.", href: "/regulatory-library/us-securities" },
  { code: "//02", title: "US Banking and Lending", desc: "Consumer lending, deposit and credit advertising, fair lending, collections.", href: "/regulatory-library/us-banking-and-lending" },
  { code: "//03", title: "US Insurance", desc: "Advertising, suitability, unfair trade practices, and state AI bulletins.", href: "/regulatory-library/us-insurance" },
  { code: "//04", title: "US Futures and FX", desc: "CFTC and NFA promotional material, risk disclosure, performance claims." },
  { code: "//05", title: "US Real Estate and Fair Housing", desc: "Fair Housing advertising, RESPA, and mortgage marketing rules." },
  { code: "//06", title: "US Marketing Channels", desc: "TCPA, CAN-SPAM, and FTC advertising and endorsement rules." },
  { code: "//07", title: "EU Promotions", desc: "MiFID II, PRIIPs, consumer marketing, and GDPR consent." },
  { code: "//08", title: "UK Promotions (FCA)", desc: "Financial promotions, Consumer Duty, COBS 4, CAP Code." },
  { code: "//09", title: "APAC and Canada Promos", desc: "CSA and CIRO, MAS, ASIC, and SFC promotion rules." },
  { code: "//10", title: "Digital Assets", desc: "Crypto asset promotions, risk warnings, and market conduct rules." },
  { code: "//11", title: "Cyber and Privacy", desc: "GDPR, CCPA, HIPAA, GLBA. Personal and health data in messages." },
  { code: "//12", title: "AI Governance", desc: "EU AI Act transparency, NIST AI RMF, and state AI disclosure laws." },
  { code: "//13", title: "Core Conduct", desc: "Cross-industry baseline: honesty, no misrepresentation, disclosure, escalation." },
];

const REG_RESOURCES = [
  { title: "US Securities Rules for AI-Generated Communications", href: "/regulatory-library/us-securities" },
  { title: "US Banking and Lending Rules for AI-Generated Communications", href: "/regulatory-library/us-banking-and-lending" },
  { title: "US Insurance Rules for AI-Generated Communications", href: "/regulatory-library/us-insurance" },
  { title: "FINRA 2210 and AI-Generated Communications", href: "/regulatory-library/finra-2210" },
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
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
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

            <div className="lg:row-span-3 p-4 lg:p-5 flex items-stretch pt-28 lg:pt-5">
              <div className="w-full rounded-[10px] border border-white/[0.12] bg-[#161616]/85 backdrop-blur-md p-6 flex flex-col justify-between gap-6">
                <div>
                  <div className="font-label text-[10px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
                    // Regulatory Library
                  </div>
                  <div className="font-heading text-[26px] leading-[1.15] text-white font-normal mb-5">
                    13 pre-loaded rulepacks.
                  </div>
                  <div className="space-y-3 border-t border-white/[0.08] pt-5 font-label text-[12px]">
                    <a href="#how" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>How Rulepacks Work</span></a>
                    <a href="#rulepacks" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>The 13 Rulepacks</span></a>
                    <a href="#policies" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>Your Policies</span></a>
                    <a href="#resources" className="flex items-start gap-2.5 text-white/80 hover:text-[#f3b23a] transition-colors"><span className="text-[#f3b23a]">→</span><span>Regulatory Resources</span></a>
                  </div>
                </div>
                <div className="border-t border-white/[0.08] pt-4 flex flex-wrap gap-2 font-label text-[10.5px] text-white/80">
                  {["SEC / FINRA", "CFPB", "NAIC", "EU AI Act"].map((b) => (
                    <span key={b} className="px-2.5 py-1 rounded-[4px] border border-white/[0.1] bg-white/[0.04]">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="hidden lg:block lg:row-span-3 border-x border-white/[0.08]" />

            <div className="lg:col-span-3 px-6 md:px-10 py-10 lg:py-14 flex flex-col justify-center border-b border-white/[0.08]">
              <div className="flex flex-wrap items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-3">
                <Link href="/resources" className="text-white/55 hover:text-white transition-colors">
                  Resources
                </Link>
                <span className="text-white/35">/</span>
                <span className="text-[#ff7114]">Regulatory Library</span>
              </div>
              <h1 className="font-heading text-[46px] sm:text-[60px] md:text-[72px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[820px]">
                Every Regulation,
                <br />
                Pre-Loaded
              </h1>
            </div>

            <div className="hidden lg:block lg:col-span-3 h-[16px] border-b border-white/[0.08]" />

            <div className="px-6 md:px-10 py-8 lg:py-10 flex items-center">
              <p className="text-[16px] leading-[1.6] text-white/70 max-w-[540px]">
                13 rulepacks, built and maintained by ZeroDrift. Activate one in
                Policy.
              </p>
            </div>

            <div className="hidden lg:block border-x border-white/[0.08]" />

            <div className="px-6 pb-10 lg:px-6 lg:py-10 flex flex-col items-start lg:items-center justify-center gap-3">
              <Link href="/demo" className="group w-full max-w-[208px] inline-flex items-center justify-center gap-2.5 h-[50px] px-5 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] font-medium transition-colors whitespace-nowrap">
                <span>Get a Demo</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-full bg-black text-[#ff7114] text-[11px] transition-transform duration-200 group-hover:translate-x-0.5 shrink-0">→</span>
              </Link>
              <Link href="/resources" className="w-full max-w-[208px] inline-flex items-center justify-center h-[44px] px-5 rounded-[4px] border border-white/15 bg-black/35 hover:bg-white/10 text-white/85 text-[13.5px] font-medium transition-colors">
                View Resources
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* ===== CONTENT ===== */}
      <section className="relative w-full bg-[#222222] text-white py-16 md:py-24 px-5 md:px-10 overflow-x-clip">
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full">
          <img src="/images/glossary-bg.png" alt="" className="w-full min-w-[480px] max-w-none h-auto" />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 lg:gap-14 items-start">
          <RegulatoryToc items={OVERVIEW_TOC} />
          <div className="min-w-0 w-full space-y-24">
          {/* How Rulepacks Work */}
          <div id="how" className="scroll-mt-28 space-y-8">
            <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
              How Rulepacks Work
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {HOW_STEPS.map((s) => (
                <div key={s.code} className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex">
                  <div className="w-full rounded-[9px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                    <div className="px-5 py-2.5 bg-[#1a1a1a] border-b border-[#2e2e2e] flex items-center justify-between font-label text-[10.5px] uppercase tracking-[0.07em]">
                      <span className="text-white/45">Rulepack</span>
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

          {/* The 13 Rulepacks */}
          <div id="rulepacks" className="scroll-mt-28 space-y-8">
            <div>
              <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
                The Rulepacks
              </h2>
              <p className="text-[16.5px] leading-[1.6] text-white/65 mt-3 max-w-[680px]">
                Thirteen regulation areas, each written as enforceable rules by
                ZeroDrift and kept current as the regulations change.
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
                          <span>View Rulepack</span>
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

          {/* Your Policies */}
          <div id="policies" className="scroll-mt-28">
            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[9px] border border-[#343434] bg-[#1c1c1c] p-7 md:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-2 max-w-[700px]">
                  <div className="font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a]">
                    Your Policies
                  </div>
                  <h2 className="font-heading text-[32px] sm:text-[38px] text-white font-normal">
                    Bring your own rulebook.
                  </h2>
                  <p className="text-[16px] leading-[1.6] text-white/70">
                    Rulepacks cover the regulations. Upload your own policies in
                    Policy, and Anchor enforces them alongside the rulepack on
                    the same message, with the same verdict.
                  </p>
                </div>
                <Link
                  href="/platform/policy"
                  className="shrink-0 h-[46px] px-6 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] font-medium inline-flex items-center gap-2 transition-colors"
                >
                  <span>Explore Policy</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Regulatory Resources */}
          <div id="resources" className="scroll-mt-28 space-y-8">
            <div>
              <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                Explore More Rules
              </div>
              <h2 className="font-heading text-[36px] sm:text-[46px] leading-[1.06] text-white font-normal">
                Regulatory Resources
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                        Learn more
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
        <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] rounded-[16px] overflow-hidden bg-[#ff7114]">
          <video muted loop playsInline autoPlay className="absolute inset-0 w-full h-full object-cover pointer-events-none">
            <source src="https://soulmates-mdb.b-cdn.net/gradient_shape.mp4" type="video/mp4" />
          </video>
          <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center px-6 sm:px-10 md:px-12 py-16 md:py-10">
              <h2 className="font-heading text-[40px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                Every rule, enforced before it ships.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-16 md:py-10">
              <Link href="/demo" className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium transition-colors">
                <span>Get a Demo</span>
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
