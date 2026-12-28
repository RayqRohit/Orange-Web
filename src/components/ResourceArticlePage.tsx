"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import RegulatoryToc, { type TocItem } from "@/components/RegulatoryToc";
import { FooterSection } from "@/components/DevXTrustFooter";
import type { ContentBlock } from "@/components/LegalDocumentPage";

export type ResourceArticle = {
  slug: string;
  metaTitle: string;
  description: string;
  title: string;
  coverImage: string;
  blocks: ContentBlock[];
};

export default function ResourceArticlePage({
  article,
}: {
  article: ResourceArticle;
}) {
  const tocItems = useMemo<TocItem[]>(() => {
    const items: TocItem[] = [];
    let count = 0;
    article.blocks.forEach((b, idx) => {
      if (b.tag === "h2" && count < 8) {
        count += 1;
        items.push({
          id: `sec-${idx}`,
          code: `//${String(count).padStart(2, "0")}`,
          label: b.text.length > 32 ? b.text.slice(0, 30) + "…" : b.text,
        });
      }
    });
    return items;
  }, [article.blocks]);

  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO ===== */}
      <div className="relative z-20 w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full min-h-[460px] md:min-h-[540px] rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] flex flex-col">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
              alt=""
              className="w-full h-full object-cover object-left-bottom opacity-90"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.34) 0%, rgba(16,16,16,0.22) 55%, rgba(16,16,16,0.65) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full flex-1 grid grid-cols-1 lg:grid-cols-[26%_16px_1fr]">
            <div className="hidden lg:flex flex-col justify-end p-8 border-r border-white/[0.08]">
              <Link
                href="/resources"
                className="font-label text-[11px] uppercase tracking-[0.08em] text-white/55 hover:text-[#f3b23a] transition-colors w-fit"
              >
                ← Back to Resources
              </Link>
            </div>
            <div className="hidden lg:block border-r border-white/[0.08]" />
            <div className="flex flex-col justify-end px-6 md:px-10 pb-12 pt-36">
              <div className="flex items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-3">
                <Link
                  href="/resources"
                  className="text-white/55 hover:text-white transition-colors"
                >
                  Resources
                </Link>
                <span className="text-white/35">/</span>
                <span className="text-[#ff7114]">Article</span>
              </div>
              <h1 className="font-heading text-[38px] sm:text-[52px] md:text-[62px] leading-[1.04] tracking-[-0.025em] text-white font-normal max-w-[900px]">
                {article.title}
              </h1>
              {article.description && (
                <p className="text-[16px] leading-[1.6] text-white/70 max-w-[680px] mt-4">
                  {article.description}
                </p>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* ===== ARTICLE BODY ===== */}
      <section className="relative w-full bg-[#222222] text-white py-16 md:py-24 px-5 md:px-10 overflow-x-clip">
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 flex items-start justify-center w-full"
        >
          <img
            src="/images/glossary-bg.png"
            alt=""
            className="w-full min-w-[480px] max-w-none h-auto"
          />
        </div>

        <div className="relative z-10 max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12 lg:gap-14 items-start">
          {tocItems.length > 0 ? (
            <RegulatoryToc items={tocItems} />
          ) : (
            <div className="hidden lg:block" />
          )}

          <div className="min-w-0 w-full space-y-8">
            {/* Cover image */}
            {article.coverImage && (
              <div className="p-[6px] rounded-[16px] border border-white/[0.08] bg-white/[0.02]">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  className="w-full max-h-[520px] object-cover rounded-[10px]"
                />
              </div>
            )}

            {/* Article card */}
            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <article className="w-full rounded-[9px] border border-[#343434] bg-[#1a1a1a] p-6 sm:p-10 md:p-12 space-y-5">
                {article.blocks.map((block, idx) => {
                  if (block.tag === "h2") {
                    return (
                      <h2
                        key={idx}
                        id={`sec-${idx}`}
                        className="scroll-mt-28 font-heading text-[28px] sm:text-[34px] leading-[1.12] text-white font-normal pt-6 first:pt-0 border-t border-[#2e2e2e] first:border-t-0"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.tag === "h3") {
                    return (
                      <h3
                        key={idx}
                        className="font-heading text-[22px] sm:text-[24px] leading-[1.2] text-white/95 font-normal pt-3"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.tag === "li") {
                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3 pl-2 text-[16px] leading-[1.65] text-white/75"
                      >
                        <span className="text-[#f3b23a] font-label text-[11px] mt-1.5 shrink-0">
                          →
                        </span>
                        <span>{block.text}</span>
                      </div>
                    );
                  }
                  return (
                    <p
                      key={idx}
                      className="text-[16px] leading-[1.75] text-white/78"
                    >
                      {block.text}
                    </p>
                  );
                })}
              </article>
            </div>

            <div className="pt-2">
              <Link
                href="/resources"
                className="group inline-flex items-center gap-2.5 h-[44px] px-5 rounded-[4px] border border-[#3a3a3a] bg-[#1c1c1c] hover:bg-[#262626] text-white text-[13.5px] font-medium transition-colors"
              >
                <span className="text-[#f3b23a]">←</span>
                <span>All Resources</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative z-20 w-full bg-[#222222] px-2 pt-4 pb-8">
        <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] rounded-[16px] overflow-hidden bg-[#ff7114]">
          <video
            muted
            loop
            playsInline
            autoPlay
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          >
            <source src="https://soulmates-mdb.b-cdn.net/gradient_shape.mp4" type="video/mp4" />
          </video>

          <div className="relative z-10 w-full min-h-[540px] md:min-h-[680px] grid grid-cols-1 md:grid-cols-[1fr_16px_minmax(0,50rem)_16px_minmax(0,22rem)_16px_1fr] md:grid-rows-[18fr_16px_64fr_16px_18fr]">
            <div className="hidden md:block md:col-span-7 border-b border-white/25" />
            <div className="hidden md:block md:col-span-7 z-20 border-b border-white/25" />
            <div className="hidden md:block" />
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center px-6 sm:px-10 md:px-12 py-16 md:py-10">
              <h2 className="font-heading text-[40px] sm:text-[52px] md:text-[64px] leading-[1.03] tracking-[-0.025em] text-black font-normal max-w-[660px]">
                Autonomous doesn&apos;t mean unaccountable.
              </h2>
            </div>
            <div className="hidden md:block border-x border-white/25" />
            <div className="flex items-center justify-start md:justify-center px-6 sm:px-10 md:px-8 pb-16 md:py-10">
              <Link
                href="/demo"
                className="group inline-flex items-center gap-3 h-[54px] px-7 rounded-[4px] bg-black hover:bg-[#141414] text-white text-[15px] font-medium transition-colors"
              >
                <span>Get a Demo</span>
                <span className="inline-flex items-center justify-center w-[22px] h-[22px] rounded-full bg-[#ff7114] text-black transition-transform duration-200 group-hover:translate-x-0.5">
                  →
                </span>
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
