"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import BlogInteractiveDemo from "@/components/BlogInteractiveDemo";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export type ArticleBlock = {
  tag: string;
  text?: string;
  label?: string;
  lead?: string;
  src?: string;
  caption?: string;
};

function renderHighlightedLine(line: string) {
  // Highlight leading `curl`
  if (/^\s*curl\b/.test(line)) {
    const idx = line.indexOf("curl");
    return (
      <>
        {line.slice(0, idx)}
        <span className="text-[#f3b23a]">curl</span>
        {line.slice(idx + 4)}
      </>
    );
  }
  // Highlight JSON key ("key":)
  const kv = line.match(/^(\s*)("[^"]+")(\s*:)(.*)$/);
  if (kv) {
    return (
      <>
        {kv[1]}
        <span className="text-[#f3b23a]">{kv[2]}</span>
        {kv[3]}
        {kv[4]}
      </>
    );
  }
  return line;
}

function formatCodeText(raw: string): string {
  const trimmed = raw.trim();
  if (trimmed.startsWith("{") || trimmed.startsWith("[")) {
    try {
      return JSON.stringify(JSON.parse(trimmed), null, 2);
    } catch {
      return raw;
    }
  }
  // Format curl body lines slightly indented
  return raw
    .split("\n")
    .map((line, i) => {
      if (i === 0) return line;
      if (line.startsWith("-")) return "  " + line;
      if (line.startsWith('"')) return "    " + line;
      if (line.startsWith("}'")) return "  " + line;
      return line;
    })
    .join("\n");
}

export type ResourceArticle = {
  slug: string;
  metaTitle: string;
  description: string;
  title: string;
  coverImage: string;
  blocks: ArticleBlock[];
};

export default function ResourceArticlePage({
  article,
}: {
  article: ResourceArticle;
}) {
  return (
    <main className="relative min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      {/* Exact /glossary/ai-security-glossary background lines (.glossary-bg) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full"
      >
        <img loading="lazy" decoding="async"
          src="/images/glossary-bg.png"
          alt=""
          className="w-full md:min-w-[480px] max-w-none h-auto"
        />
      </div>

      <Navbar />

      {/* ===== CLEAN EDITORIAL HEADER (Exact folder blog reference) ===== */}
      <section className="relative z-10 w-full pt-28 sm:pt-36 md:pt-44 2xl:pt-52 pb-8 sm:pb-10 md:pb-12 2xl:pb-14 px-3.5 sm:px-5 md:px-10 2xl:px-14">
        <div className="max-w-[1060px] 2xl:max-w-[1280px] mx-auto space-y-3 2xl:space-y-4">
          <Link
            href="/blog"
            className="inline-block font-label text-[11px] font-medium uppercase tracking-[0.06em] text-[#ff7114] hover:text-[#ff8e42] transition-colors"
          >
            Blog
          </Link>
          <h1 className="font-heading text-[32px] sm:text-[58px] md:text-[68px] 2xl:text-[84px] leading-[1.06] sm:leading-[1.03] tracking-[-0.025em] text-white font-normal max-w-[920px] 2xl:max-w-[1140px]">
            {article.title}
          </h1>
          {article.description && (
            <p className="text-[15.5px] sm:text-[17.5px] 2xl:text-[21px] leading-[1.6] text-white/65 max-w-[820px] 2xl:max-w-[980px] pt-2">
              {article.description}
            </p>
          )}
        </div>
      </section>

      {/* ===== COVER IMAGE (Full-ratio inside centered editorial container) ===== */}
      {article.coverImage && (
        <section className="relative z-10 w-full px-5 md:px-10 2xl:px-14 pb-14 md:pb-20 2xl:pb-24">
          <div className="max-w-[1060px] 2xl:max-w-[1280px] mx-auto">
            <div className="rounded-[14px] overflow-hidden border border-white/[0.08] bg-[#1a1a1a] shadow-2xl">
              <img loading="lazy" decoding="async"
                src={article.coverImage}
                alt={article.title}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </section>
      )}

      {/* ===== ARTICLE BODY (Clean centered single-column editorial prose + all media) ===== */}
      <section className="relative z-10 w-full text-white pb-20 md:pb-28 2xl:pb-32 px-5 md:px-10 2xl:px-14">
        <div className="max-w-[820px] 2xl:max-w-[980px] mx-auto space-y-10 2xl:space-y-12">
          <article className="w-full space-y-5">
            {article.blocks.map((block, idx) => {
              if (block.tag === "quote" && (block.label || block.text)) {
                return (
                  <blockquote
                    key={idx}
                    className="my-8 py-1 pl-6 border-l border-[#f3b23a] space-y-2"
                  >
                    {block.label && (
                      <div className="text-[19px] 2xl:text-[23px] leading-[1.4] tracking-[-0.01rem] text-[#f3b23a]">
                        {block.label}
                      </div>
                    )}
                    {block.text && (
                      <p className="text-[18px] sm:text-[24px] 2xl:text-[28px] leading-[1.45] text-[#d9d9d9]">
                        {block.text}
                      </p>
                    )}
                  </blockquote>
                );
              }
              if (block.tag === "codeblock" && block.text) {
                const formatted = formatCodeText(block.text);
                return (
                  <div
                    key={idx}
                    className="my-6 p-[8px] rounded-[10px] border border-white/[0.06] bg-white/[0.02]"
                  >
                    <div className="rounded-[6px] border border-[#3d3d3d] bg-[#222222] overflow-hidden">
                      {/* macOS 3-dot bar */}
                      <div className="h-[34px] 2xl:h-[40px] px-3.5 2xl:px-4 border-b border-white/[0.06] flex items-center gap-1.5">
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                        <span className="w-[10px] h-[10px] rounded-full border border-white/[0.16]" />
                      </div>
                      {/* CODE eyebrow strip */}
                      <div className="px-4 2xl:px-5 py-2 2xl:py-2.5 border-b border-[#353535] bg-black/[0.06] font-label text-[10px] 2xl:text-[11.5px] uppercase tracking-[0.08em] text-white/45">
                        {block.label || "CODE"}
                      </div>
                      {/* Thin spacer strip */}
                      <div className="h-[6px] border-b border-[#353535] bg-black/[0.06]" />
                      {/* Code lines */}
                      <pre className="p-3.5 sm:p-6 2xl:p-7 overflow-x-hidden sm:overflow-x-auto whitespace-pre-wrap break-words sm:whitespace-pre sm:break-normal font-mono text-[12px] sm:text-[13.5px] 2xl:text-[15.5px] leading-[1.65] text-white/80">
                        <code>
                          {formatted.split("\n").map((line, li) => (
                            <div key={li}>{renderHighlightedLine(line)}</div>
                          ))}
                        </code>
                      </pre>
                    </div>
                  </div>
                );
              }
              if (block.tag === "image" && block.src) {
                return (
                  <figure key={idx} className="my-8 space-y-3">
                    <div className="overflow-hidden rounded-[6px] border border-white/[0.08] bg-[#161616]">
                      <img loading="lazy" decoding="async"
                        src={block.src}
                        alt={block.caption || article.title}
                        className="w-full h-auto block"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="text-center text-[14.5px] 2xl:text-[16.5px] italic leading-[1.5] text-white/55">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (block.tag === "interactive_demo") {
                return <BlogInteractiveDemo key={idx} slug={article.slug} />;
              }
              if (block.tag === "iframe" && block.src) {
                return (
                  <figure key={idx} className="my-8 space-y-3">
                    <div className="aspect-video w-full overflow-hidden rounded-[8px] border border-white/[0.08] bg-black">
                      <iframe
                        src={block.src}
                        title={block.caption || article.title}
                        className="w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="text-center text-[14.5px] 2xl:text-[16.5px] italic leading-[1.5] text-white/55">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (block.tag === "video" && block.src) {
                return (
                  <figure key={idx} className="my-8 space-y-3">
                    <div className="overflow-hidden rounded-[8px] border border-white/[0.08] bg-black">
                      <video
                        src={block.src}
                        controls
                        playsInline
                        className="w-full h-auto block"
                      />
                    </div>
                    {block.caption && (
                      <figcaption className="text-center text-[14.5px] 2xl:text-[16.5px] italic leading-[1.5] text-white/55">
                        {block.caption}
                      </figcaption>
                    )}
                  </figure>
                );
              }
              if (block.tag === "h2") {
                return (
                  <h2
                    key={idx}
                    className="font-heading text-[24px] sm:text-[34px] 2xl:text-[42px] leading-[1.2] text-white font-semibold pt-6"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.tag === "h3") {
                return (
                  <h3
                    key={idx}
                    className="font-heading text-[20px] sm:text-[26px] 2xl:text-[31px] leading-[1.25] text-white/95 font-medium pt-3"
                  >
                    {block.text}
                  </h3>
                );
              }
              if (block.tag === "li") {
                return (
                  <div
                    key={idx}
                    className="flex items-start gap-3 pl-2 text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.72] text-white/80"
                  >
                    <span className="text-[#f3b23a] mt-[2px] shrink-0">•</span>
                    <span>
                      {block.lead ? (
                        <>
                          <strong className="font-semibold text-white">
                            {block.lead}
                          </strong>{" "}
                          {block.text}
                        </>
                      ) : (
                        block.text
                      )}
                    </span>
                  </div>
                );
              }
              return (
                <p
                  key={idx}
                  className="text-[16px] sm:text-[18.5px] 2xl:text-[21px] leading-[1.75] text-white/80"
                >
                  {block.lead ? (
                    <>
                      <strong className="font-semibold text-white">
                        {block.lead}
                      </strong>{" "}
                      {block.text}
                    </>
                  ) : (
                    block.text
                  )}
                </p>
              );
            })}
          </article>

          <div className="pt-6 border-t border-white/[0.08]">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2.5 h-[44px] 2xl:h-[50px] px-5 2xl:px-6 rounded-[4px] border border-[#3a3a3a] bg-[#1c1c1c] hover:bg-[#262626] text-white text-[13.5px] 2xl:text-[15.5px] font-medium transition-colors"
            >
              <span className="text-[#f3b23a]">←</span>
              <span>Back to Blog</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <FinalCtaSection elevated />

      <div className="relative z-20">
        <FooterSection />
      </div>
    </main>
  );
}
