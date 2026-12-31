"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

type Category = "All" | "Product Launch" | "Security & Trust";

type Article = {
  slug: string;
  category: Exclude<Category, "All">;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  thumbnail: string;
};

const ARTICLES: Article[] = [
  {
    slug: "introducing-ironwall-for-microsoft-365",
    category: "Product Launch",
    date: "December 17, 2026",
    readTime: "3 min",
    title: "Introducing Ironwall AI for Microsoft 365",
    excerpt:
      "Block prompt injections and secret leaks across Copilot, Teams, and Outlook from a single security layer.",
    thumbnail:
      "/images/blog/blog-m365.webp",
  },
  {
    slug: "introducing-ironwall-for-google-workspace",
    category: "Product Launch",
    date: "December 17, 2026",
    readTime: "3 min",
    title: "Introducing Ironwall AI for Google Workspace",
    excerpt:
      "Real-time PII redaction and prompt defense directly inside Gemini, Gmail, and Google Docs.",
    thumbnail:
      "/images/blog/blog-workspace.webp",
  },
  {
    slug: "introducing-ironwall-audit",
    category: "Product Launch",
    date: "December 10, 2026",
    readTime: "3 min",
    title: "Introducing Ironwall AI Audit",
    excerpt:
      "Continuously trace every prompt, RAG chunk, and tool call to spot shadow AI and hidden vulnerabilities.",
    thumbnail:
      "/images/blog/blog-audit.webp",
  },
  {
    slug: "introducing-sentinel-redact",
    category: "Product Launch",
    date: "December 3, 2026",
    readTime: "3 min",
    title: "Introducing Sentinel Redact",
    excerpt:
      "Strip API keys, tokens, SSNs, and sensitive customer records before they ever reach an external LLM.",
    thumbnail:
      "/images/blog/blog-redact.webp",
  },
  {
    slug: "introducing-ironwall-for-claude",
    category: "Product Launch",
    date: "December 1, 2026",
    readTime: "3 min",
    title: "Introducing Ironwall AI for Claude",
    excerpt: "Enforce your security rules and secret redaction on every Claude prompt and agent session.",
    thumbnail:
      "/images/blog/blog-claude.webp",
  },
  {
    slug: "introducing-ironwall-for-slack",
    category: "Product Launch",
    date: "December 1, 2026",
    readTime: "3 min",
    title: "Introducing Ironwall AI for Slack",
    excerpt: "Catch leaked keys, internal links, and risky prompts across every Slack bot and channel.",
    thumbnail:
      "/images/blog/blog-slack.webp",
  },
  {
    slug: "introducing-ironwall-for-chatgpt-and-codex",
    category: "Product Launch",
    date: "November 29, 2026",
    readTime: "3 min",
    title: "Introducing Ironwall AI for ChatGPT and Codex",
    excerpt:
      "Let engineers ship with ChatGPT and Codex while blocking unsafe shell commands and secret leaks.",
    thumbnail:
      "/images/blog/blog-chatgpt.webp",
  },
  {
    slug: "why-ironwall-built-a-specialized-slm-for-ai-security",
    category: "Product Launch",
    date: "November 18, 2026",
    readTime: "8 min",
    title: "Why Ironwall AI Built a Specialized SLM for AI Security",
    excerpt:
      "Sentinel 3.0 is our dedicated small language model for prompt-injection defense. Here is why it runs 34x faster and catches 96.4% of attacks.",
    thumbnail: "/images/blog/blog-slm.webp",
  },
  {
    slug: "introducing-firewall-for-agents",
    category: "Product Launch",
    date: "November 18, 2026",
    readTime: "5 min",
    title: "Introducing Firewall for Agents",
    excerpt:
      "Put Ironwall AI directly in front of autonomous agents with our low-latency Inspect API, OpenAPI spec, and MCP guardrails.",
    thumbnail:
      "/images/blog/blog-agents.webp",
  },
  {
    slug: "introducing-dashboard-ironwall-console",
    category: "Product Launch",
    date: "September 3, 2026",
    readTime: "8 min",
    title: "Introducing Dashboard: Ironwall AI's console for live AI security.",
    excerpt:
      "Monitor blocked injections, tune custom rules, and inspect full request traces in milliseconds from one console.",
    thumbnail:
      "/images/blog/blog-dashboard.webp",
  },
  {
    slug: "soc-2-type-ii-iso-27001-hipaa-and-gdpr-what-this-means-for-you",
    category: "Security & Trust",
    date: "August 11, 2026",
    readTime: "5 min",
    title:
      "Four security certifications earned in a single audit cycle - zero exceptions.",
    excerpt:
      "SOC 2 Type II, ISO 27001, HIPAA, and GDPR - verified end to end for zero-retention AI security.",
    thumbnail:
      "/images/blog/blog-trust.webp",
  },
];

export default function ResourcesContent() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featured = ARTICLES[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARTICLES.filter((a) => {
      if (category !== "All" && a.category !== category) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <section className="w-full bg-[#222222] text-white py-16 md:py-24 2xl:py-28 px-5 md:px-10 2xl:px-14">
      <div className="max-w-[1380px] 2xl:max-w-[1680px] mx-auto space-y-16 md:space-y-20 2xl:space-y-24">
        {/* ===== FEATURED ARTICLE (Exact borderless split reference) ===== */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_1fr] gap-8 lg:gap-14 2xl:gap-18 items-center">
          <Link
            href={`/blog/${featured.slug}`}
            className="group p-[6px] 2xl:p-[8px] rounded-[16px] 2xl:rounded-[18px] border border-white/[0.08] bg-white/[0.02] block"
          >
            <div className="aspect-[16/10.5] w-full rounded-[11px] overflow-hidden border border-white/[0.08] bg-[#141414]">
              <img loading="lazy" decoding="async"
                src={featured.thumbnail}
                alt={featured.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </Link>

          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-3 2xl:gap-4 font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.06em] mb-4 2xl:mb-5">
              <span className="text-[#f3b23a]">// {featured.category}</span>
              <span className="text-white/40">// {featured.date}</span>
              <span className="text-white/40">// {featured.readTime}</span>
            </div>
            <h2 className="font-heading text-[34px] sm:text-[42px] md:text-[46px] 2xl:text-[58px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-5 2xl:mb-6 max-w-[520px] 2xl:max-w-[660px]">
              <Link
                href={`/blog/${featured.slug}`}
                className="hover:text-[#f3b23a] transition-colors"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="text-[16px] 2xl:text-[19px] leading-[1.6] text-white/60 mb-8 2xl:mb-10 max-w-[500px] 2xl:max-w-[620px]">
              {featured.excerpt}
            </p>
            <div>
              <Link
                href={`/blog/${featured.slug}`}
                className="group inline-flex items-center gap-3 h-[48px] 2xl:h-[54px] px-6 2xl:px-7 rounded-[6px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14.5px] 2xl:text-[16.5px] font-medium transition-colors"
              >
                <span>Read Article</span>
                <span className="inline-flex items-center justify-center w-[20px] h-[20px] 2xl:w-[24px] 2xl:h-[24px] rounded-full bg-black text-white text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* ===== 2 HIGHLIGHT CARDS (Exact architectural double-line reference) ===== */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 2xl:gap-6">
          {[
            {
              title: "The AI Security Glossary",
              desc: "Key concepts behind runtime firewalls, red-teaming, and prompt defense.",
              href: "/glossary/ai-security-glossary",
            },
            {
              title: "Threat Library",
              desc: "13 OWASP & DLP detection packs maintained by Ironwall AI. Enable in Rules.",
              href: "/threat-library/overview",
            },
          ].map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="group p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex"
            >
              <div className="w-full rounded-[8px] border border-[#343434] bg-[#1c1c1c] overflow-hidden flex flex-col">
                {/* Top row: icon+title | empty cell */}
                <div className="grid grid-cols-[auto_1fr] items-stretch">
                  <div className="px-5 2xl:px-6 py-4 2xl:py-5 flex items-center gap-2.5 2xl:gap-3 border-r border-[#2e2e2e]">
                    <img loading="lazy" decoding="async"
                      src="/images/ironwall-mark.png"
                      alt=""
                      className="w-[15px] h-[15px] 2xl:w-[19px] 2xl:h-[19px] object-contain shrink-0"
                    />
                    <h3 className="font-heading text-[21px] 2xl:text-[26px] leading-tight text-white/95 font-normal whitespace-nowrap">
                      {card.title}
                    </h3>
                  </div>
                  <div className="bg-[#242424] border-l border-[#2e2e2e] ml-[6px]" />
                </div>

                {/* Thin horizontal hairline divider bar */}
                <div className="h-[6px] w-full border-y border-[#2e2e2e] bg-[#161616]/60" />

                {/* Bottom row: description | orange square arrow button */}
                <div className="grid grid-cols-[1fr_82px] 2xl:grid-cols-[1fr_96px] items-stretch flex-1">
                  <div className="px-5 2xl:px-6 py-5 2xl:py-6 flex items-center border-r border-[#2e2e2e]">
                    <p className="text-[15.5px] 2xl:text-[18px] leading-[1.55] text-white/65">
                      {card.desc}
                    </p>
                  </div>
                  <div className="flex items-center justify-center p-4 bg-[#1a1a1a]/50">
                    <span className="w-[34px] h-[34px] 2xl:w-[40px] 2xl:h-[40px] rounded-[6px] bg-[#ff7114] group-hover:bg-[#ff8330] transition-colors flex items-center justify-center">
                      <span className="w-[18px] h-[18px] 2xl:w-[22px] 2xl:h-[22px] rounded-full bg-black text-white flex items-center justify-center text-[11px] 2xl:text-[13px] leading-none transition-transform duration-200 group-hover:translate-x-0.5">
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* ===== LATEST ARTICLES + FILTER BAR ===== */}
        <div id="latest" className="scroll-mt-28 space-y-8 2xl:space-y-10">
          <div className="pb-5 2xl:pb-6 border-b border-[#343434] flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                → Latest
              </div>
              <h2 className="font-heading text-[34px] sm:text-[42px] 2xl:text-[52px] leading-[1.06] text-white font-normal">
                All Articles.
              </h2>
            </div>

            <div className="w-full md:w-auto flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 2xl:gap-4">
              <div className="w-full sm:w-auto grid grid-cols-[auto_1fr_1fr] sm:inline-flex rounded-[7px] border border-[#343434] bg-[#181818] p-1">
                {(["All", "Product Launch", "Security & Trust"] as Category[]).map(
                  (c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setCategory(c)}
                      className={`px-3 sm:px-4 2xl:px-5 h-[38px] sm:h-[40px] 2xl:h-[46px] rounded-[5px] font-label text-[12px] sm:text-[13px] 2xl:text-[14.5px] transition-colors whitespace-nowrap cursor-pointer ${category === c
                        ? "bg-[#2b2418] text-[#f3b23a]"
                        : "text-white/55 hover:text-white/90"
                        }`}
                    >
                      {c}
                    </button>
                  )
                )}
              </div>

              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="h-[46px] sm:h-[48px] 2xl:h-[54px] w-full sm:w-[250px] 2xl:w-[300px] px-4 rounded-[7px] border border-[#343434] bg-[#181818] text-[14.5px] 2xl:text-[16.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-[#f3b23a]/50"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 2xl:gap-6">
            {filtered.map((art) => (
              <Link
                key={art.slug}
                href={`/blog/${art.slug}`}
                className="group p-[6px] 2xl:p-[8px] rounded-[12px] 2xl:rounded-[14px] border border-white/[0.06] bg-white/[0.02] flex cursor-pointer"
              >
                <article className="w-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] group-hover:border-[#f3b23a]/40 transition-colors overflow-hidden flex flex-col">
                  <div className="aspect-[16/9.5] w-full bg-[#141414] overflow-hidden border-b border-[#2e2e2e]">
                    <img loading="lazy" decoding="async"
                      src={art.thumbnail}
                      alt={art.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="p-5 2xl:p-7 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.06em] mb-3 2xl:mb-3.5">
                        <span className="text-[#f3b23a]">
                          // {art.category}
                        </span>
                        <span className="text-white/35">// {art.date}</span>
                        <span className="text-white/35">// {art.readTime}</span>
                      </div>
                      <h3 className="font-heading text-[21px] 2xl:text-[26px] leading-[1.2] text-white group-hover:text-[#f3b23a] transition-colors font-normal mb-2.5 2xl:mb-3">
                        {art.title}
                      </h3>
                      <p className="text-[13.5px] 2xl:text-[16px] leading-[1.55] text-white/55">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="p-10 rounded-[10px] border border-[#343434] bg-[#1a1a1a] text-center font-label text-[13px] 2xl:text-[15px] text-white/45">
              No articles match &ldquo;{query}&rdquo;.
            </div>
          )}
        </div>

        {/* ===== NEWSLETTER ===== */}
        <div className="p-[6px] 2xl:p-[8px] rounded-[14px] 2xl:rounded-[16px] border border-white/[0.06] bg-white/[0.02]">
          <div className="relative rounded-[9px] border border-[#343434] bg-[#181818] p-5 sm:p-8 md:p-12 2xl:p-14 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-[#f3b23a]/14 blur-[140px]"
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-5 sm:gap-8 2xl:gap-12 items-center">
              <div>
                <div className="font-label text-[11px] 2xl:text-[13px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                  // Newsletter
                </div>
                <h2 className="font-heading text-[26px] sm:text-[36px] 2xl:text-[44px] leading-[1.12] text-white font-normal">
                  New LLM attack vectors, firewall benchmarks, and release
                  notes. Zero fluff.
                </h2>
              </div>

              <div>
                {subscribed ? (
                  <div className="p-4 rounded-[6px] border border-emerald-500/35 bg-emerald-500/10 font-label text-[13px] 2xl:text-[15px] text-emerald-400">
                    Thank you! Your submission has been received.
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="flex flex-col sm:flex-row gap-2.5 2xl:gap-3"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your work email"
                      className="w-full sm:flex-1 h-[48px] 2xl:h-[54px] shrink-0 px-4 rounded-[5px] border border-white/[0.12] bg-[#121212] text-[14px] 2xl:text-[16px] text-white placeholder:text-white/35 focus:outline-none focus:border-[#f3b23a]/50"
                    />
                    <button
                      type="submit"
                      className="h-[48px] 2xl:h-[54px] px-6 2xl:px-8 rounded-[5px] bg-[#ff7114] hover:bg-[#ff8330] text-black text-[14px] 2xl:text-[16px] font-medium transition-colors shrink-0 cursor-pointer whitespace-nowrap"
                    >
                      Join List
                    </button>
                  </form>
                )}
                <div className="font-label text-[10.5px] 2xl:text-[12px] text-white/40 mt-2.5">
                  No spam. Unsubscribe anytime.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
