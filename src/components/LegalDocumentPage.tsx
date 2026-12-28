"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import RegulatoryToc, { type TocItem } from "@/components/RegulatoryToc";
import { FooterSection } from "@/components/DevXTrustFooter";

export type ContentBlock = {
  tag: string;
  text: string;
};

export type LegalDoc = {
  slug: string;
  metaTitle: string;
  title: string;
  blocks: ContentBlock[];
};

const ALL_LEGAL = [
  { slug: "privacy-statement", label: "Privacy Statement" },
  { slug: "terms-of-use", label: "Terms of Use" },
  { slug: "cookie-notice", label: "Cookie Notice" },
  { slug: "data-processing-practices", label: "Data Processing Practices" },
  { slug: "gdpr", label: "GDPR" },
];

export default function LegalDocumentPage({ doc }: { doc: LegalDoc }) {
  const { lastUpdated, contentBlocks } = useMemo(() => {
    const blocks = [...doc.blocks];
    let updated: string | null = null;
    // Strip leading arrow + "Last Updated:" + date lines from article card
    let i = 0;
    while (i < Math.min(blocks.length, 5)) {
      const t = blocks[i].text.trim();
      if (t === "→" || t === "↗" || t === "") {
        i += 1;
        continue;
      }
      if (/^last updated:?$/i.test(t) && blocks[i + 1]) {
        updated = blocks[i + 1].text.trim();
        i += 2;
        break;
      }
      break;
    }
    return { lastUpdated: updated, contentBlocks: blocks.slice(i) };
  }, [doc.blocks]);

  const tocItems = useMemo<TocItem[]>(() => {
    const items: TocItem[] = [];
    let count = 0;
    contentBlocks.forEach((b, idx) => {
      if (b.tag === "h2" && count < 10) {
        count += 1;
        items.push({
          id: `sec-${idx}`,
          code: `//${String(count).padStart(2, "0")}`,
          label: b.text.length > 32 ? b.text.slice(0, 30) + "…" : b.text,
        });
      }
    });
    return items;
  }, [contentBlocks]);

  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO (Exact /resources architectural hairline grid reference) ===== */}
      <div className="relative z-20 w-full bg-[#222222] px-2 pt-2">
        <section className="relative w-full rounded-[16px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <img
              src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a79a0d8ef73f18d36a78086_zerodrift-hero.webp"
              alt=""
              className="w-full h-full object-cover object-left-top opacity-100"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(16,16,16,0.06) 0%, rgba(16,16,16,0.22) 70%, rgba(20,20,20,0.48) 100%)",
              }}
            />
          </div>

          <div className="relative z-10 w-full">
            <div className="w-full grid grid-cols-1 lg:grid-cols-[28.8%_16px_1fr] min-h-[440px] md:min-h-[510px]">
              <div className="hidden lg:block" />
              <div className="hidden lg:block border-x border-white/[0.08]" />
              <div className="flex flex-col justify-end px-6 md:px-10 pb-12 md:pb-14 pt-36 md:pt-48">
                <div className="flex items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] mb-2">
                  <span className="text-white/55">Legal</span>
                  <span className="text-white/35">/</span>
                  <span className="text-[#ff7114]">{doc.title}</span>
                </div>
                <h1 className="font-heading text-[50px] sm:text-[62px] md:text-[72px] leading-[1.01] tracking-[-0.025em] text-white font-normal max-w-[780px]">
                  {doc.title}
                </h1>
              </div>
            </div>

            <div className="hidden lg:block w-full h-[16px] border-y border-white/[0.08]" />

            <div className="hidden lg:grid w-full grid-cols-[28.8%_16px_1fr] h-[230px]">
              <div />
              <div className="border-x border-white/[0.08]" />
              <div />
            </div>

            <div className="hidden lg:block w-full h-px bg-white/[0.08]" />
          </div>
        </section>
      </div>

      {/* ===== DOCUMENT CONTENT ===== */}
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
          <div className="lg:sticky lg:top-32 space-y-8">
            {lastUpdated && (
              <div className="pt-2">
                <div className="flex items-center gap-2 font-label text-[11px] font-medium uppercase tracking-[0.06em] text-white/50 mb-1.5">
                  <span className="text-[#f3b23a] text-[10px]">↗</span>
                  <span>Last Updated:</span>
                </div>
                <div className="font-label text-[13.5px] font-semibold uppercase tracking-[0.03em] text-white/90 pl-4">
                  {lastUpdated}
                </div>
              </div>
            )}
            {tocItems.length > 0 && <RegulatoryToc items={tocItems} />}
          </div>

          <div className="min-w-0 w-full space-y-12">
            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <article className="w-full rounded-[9px] border border-[#343434] bg-[#1a1a1a] p-6 sm:p-10 md:p-12 space-y-5">
                {contentBlocks.map((block, idx) => {
                  if (block.tag === "h2") {
                    return (
                      <h2
                        key={idx}
                        id={`sec-${idx}`}
                        className="scroll-mt-28 font-heading text-[26px] sm:text-[32px] leading-[1.15] text-white font-normal pt-6 first:pt-0 border-t border-[#2e2e2e] first:border-t-0"
                      >
                        {block.text}
                      </h2>
                    );
                  }
                  if (block.tag === "h3") {
                    return (
                      <h3
                        key={idx}
                        className="font-heading text-[20px] sm:text-[22px] leading-[1.25] text-white/95 font-normal pt-3"
                      >
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.tag === "li") {
                    return (
                      <div
                        key={idx}
                        className="flex items-start gap-3 pl-2 text-[15.5px] leading-[1.65] text-white/75"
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
                      className="text-[15.5px] leading-[1.7] text-white/75"
                    >
                      {block.text}
                    </p>
                  );
                })}
              </article>
            </div>

            {/* Other Legal Docs strip */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <span className="font-label text-[10.5px] uppercase tracking-[0.08em] text-white/40 mr-2">
                Legal Documents:
              </span>
              {ALL_LEGAL.map((item) => {
                const active = item.slug === doc.slug;
                return (
                  <Link
                    key={item.slug}
                    href={`/legal/${item.slug}`}
                    className={`h-[36px] px-4 rounded-[4px] border text-[13px] inline-flex items-center transition-colors ${
                      active
                        ? "border-[#ff7114]/60 bg-[#ff7114]/15 text-[#ff8e42]"
                        : "border-[#343434] bg-[#1a1a1a] hover:bg-[#242424] text-white/75"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-20">
        <FooterSection />
      </div>
    </main>
  );
}
