"use client";

import React, { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowRightCircle, PlayIcon } from "./Icons";

const HERO_THUMBNAIL = "/images/hero-overview-cover.webp";
const VIDEO_HLS_URL = "/videos/hero-overview.mp4";

interface HeroProps {
  eyebrow?: string;
  titleLine1?: string;
  titleLine2?: string;
  description?: string;
  videoCover?: string;
  videoUrl?: string;
  ctaHref?: string;
  hasBanner?: boolean;
  wideTitle?: boolean;
}

export default function Hero({
  eyebrow,
  titleLine1 = "The AI Firewall",
  titleLine2 = "for Production.",
  description = "Prompt-injection defense, secret scanning, and automated red-teaming. Sitting inline on every model call. Before an exploit hits.",
  videoCover = HERO_THUMBNAIL,
  videoUrl = VIDEO_HLS_URL,
  ctaHref = "/get-access",
  hasBanner = true,
  wideTitle = false,
}: HeroProps = {}) {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const targets = section.querySelectorAll("[data-hero-reveal]");
    if (!targets.length) return;
    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen]);

  return (
    <>
      <section
        ref={sectionRef}
        className={`relative w-full min-h-[100svh] bg-[#222222] text-white overflow-hidden flex flex-col px-2 pb-2 ${
          hasBanner ? "pt-[62px]" : "pt-2"
        }`}
      >
        {/* Rounded Inner Hero Container (matches .hero_bg-wrap border-radius: 16px inside #222 frame) */}
        <div className="relative flex-1 w-full rounded-[16px] bg-[#141414] overflow-hidden flex flex-col">
          {/* Exact Background Image (no dark overlay crushing the golden-orange glow) */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <img
              fetchPriority="high"
              decoding="sync"
              src="/assets/hero-bg.jpg"
              alt=""
              className="w-full h-full object-cover object-left-bottom"
            />
          </div>

          {/* Architectural CSS Grid: 5-track on lg/xl, 7-track with outer rails + bottom band ONLY on 2xl (extra-large >= 1536px) */}
          <div className="relative z-10 flex-1 w-full pt-[92px] lg:pt-0 grid grid-cols-1 lg:grid-cols-[34.5%_16px_1fr_16px_22.5%] lg:grid-rows-[1fr_16px_minmax(325px,375px)_16px_185px] 2xl:grid-cols-[6.5%_30%_16px_1fr_16px_21%_6.5%] 2xl:grid-rows-[1fr_16px_minmax(340px,410px)_16px_210px_52px]">
            {/* ===== ROW 1: Top Empty Row (behind navbar) ===== */}
            <div className="hidden 2xl:block border-r border-b border-white/[0.055]" />
            <div className="hidden lg:block border-r border-b border-white/[0.055]" />
            <div className="hidden lg:block border-b border-white/[0.055]" />
            <div className="hidden lg:block border-x border-b border-white/[0.055]" />
            <div className="hidden lg:block border-b border-white/[0.055]" />
            <div className="hidden lg:block border-l border-b border-white/[0.055]" />
            <div className="hidden 2xl:block border-l border-b border-white/[0.055]" />

            {/* ===== ROW 2: Clean 16px Horizontal Band (NO vertical lines inside!) ===== */}
            <div className="hidden lg:block lg:col-span-5 2xl:col-span-7" />

            {/* ===== EXTRA-LARGE (2XL) FAR-LEFT RAIL (ROWS 3–5) ===== */}
            <div className="hidden 2xl:block 2xl:row-span-3 border-t border-r border-white/[0.055]" />

            {/* ===== COL 1 (ROWS 3–5): Video Thumbnail Card (bottom on mobile, Col 1 on desktop) ===== */}
            <div className="order-4 lg:order-none lg:row-span-3 p-3 lg:p-3.5 2xl:p-4 border-t border-r border-white/[0.055] flex items-end">
              <div
                style={{ animationDelay: "100ms" }}
                className="hero-enter relative w-full h-[280px] sm:h-[360px] lg:h-full max-h-[585px] rounded-[6px] overflow-hidden bg-[#1a1a1a] border border-white/[0.06] group cursor-pointer"
                onClick={() => setLightboxOpen(true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
                }}
                aria-label="Play Ironwall AI introduction video"
              >
                <video
                  src={videoUrl}
                  poster={videoCover}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="auto"
                  aria-label={`${titleLine1} ${titleLine2}`}
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${
                    wideTitle ? "object-center" : "object-top"
                  }`}
                />

                {/* Center Frosted Glass "Click to play" Pill */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="h-[54px] 2xl:h-[64px] px-8 2xl:px-10 rounded-[6px] bg-white/20 hover:bg-white/30 backdrop-blur-[16px] border border-white/25 inline-flex items-center gap-3 text-white text-[14.5px] 2xl:text-[17px] font-medium tracking-[-0.01em] transition-all duration-200 group-hover:scale-[1.02]">
                    <span>Watch Overview</span>
                    <PlayIcon className="w-[20px] h-[20px] 2xl:w-[26px] 2xl:h-[26px]" />
                  </span>
                </div>
              </div>
            </div>

            {/* Gutter between Col 1 and Col 3 (Rows 3–5, clean empty vertical track!) */}
            <div className="hidden lg:block lg:row-span-3 border-t border-white/[0.055]" />

            {/* ===== ROW 3: Headline (spans cols 3–5 when wideTitle, else col 3 + CTA in col 5) ===== */}
            <div
              className={`order-1 lg:order-none py-8 lg:py-12 px-5 lg:px-6 border-x border-t border-b border-white/[0.055] flex flex-col justify-center ${
                wideTitle ? "lg:col-span-3" : ""
              }`}
            >
              {eyebrow && (
                <span
                  data-hero-reveal
                  className="font-label text-[11px] font-medium uppercase tracking-[0.06em] text-[#ff7114] block mb-3"
                >
                  {eyebrow}
                </span>
              )}
              <h1
                style={{ animationDelay: "40ms" }}
                className={`hero-enter font-heading leading-[0.98] tracking-[-0.025em] text-white font-normal ${
                  wideTitle
                    ? "text-[44px] sm:text-[58px] xl:text-[72px] 2xl:text-[88px]"
                    : "text-[48px] sm:text-[64px] xl:text-[78px] 2xl:text-[96px]"
                }`}
              >
                {titleLine1}
                <br />
                {titleLine2}
              </h1>
            </div>

            {/* Row 3, Gutter & CTA Button (only when not wideTitle) */}
            {!wideTitle && (
              <>
                <div className="hidden lg:block border-t border-b border-white/[0.055]" />
                <div
                  style={{ animationDelay: "240ms" }}
                  className="hero-enter order-3 lg:order-none py-6 lg:py-12 px-5 lg:pl-7 border-l border-t border-b border-white/[0.055] flex items-center lg:justify-start"
                >
                  <a
                    data-ab-button=""
                    href={ctaHref}
                    className="group w-auto lg:min-w-[172px] 2xl:min-w-[220px] h-[52px] 2xl:h-[64px] px-6 2xl:px-8 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[14.5px] 2xl:text-[17.5px] font-semibold inline-flex items-center justify-between gap-4 whitespace-nowrap transition-colors duration-200"
                  >
                    <span>Get Access</span>
                    <span data-ab-arrow="" className="inline-flex">
                      <ArrowRightCircle
                        bgClass="bg-black text-white"
                        sizeClass="w-[22px] h-[22px] 2xl:w-[28px] 2xl:h-[28px]"
                      />
                    </span>
                  </a>
                </div>
              </>
            )}

            {/* ===== ROW 4: Clean 16px Horizontal Band across Cols 3–5 (NO vertical lines inside!) ===== */}
            <div className="hidden lg:block lg:col-span-3" />

            {/* ===== ROW 5, COL 3: Subtext ===== */}
            <div className="order-2 lg:order-none py-7 lg:py-10 px-5 lg:px-6 border-x border-t border-white/[0.055] flex items-center">
              <p
                style={{ animationDelay: "150ms" }}
                className="hero-enter text-[16.5px] sm:text-[18px] 2xl:text-[21px] leading-[1.45] text-[#c2bbb3] max-w-[460px] 2xl:max-w-[580px] font-normal"
              >
                {description}
              </p>
            </div>

            {/* Row 5, Gutter between Col 3 and Col 5 */}
            <div className="hidden lg:block border-t border-white/[0.055]" />

            {/* ===== ROW 5, COL 5: Bottom-Right Cell (holds CTA when wideTitle) ===== */}
            <div
              className={`border-l border-t border-white/[0.055] items-center px-5 lg:pl-7 lg:py-0 ${
                wideTitle ? "order-3 lg:order-none flex py-6" : "hidden lg:flex"
              }`}
            >
              {wideTitle && (
                <a
                  data-hero-reveal
                  href={ctaHref}
                  className="group w-full sm:w-auto lg:min-w-[196px] h-[60px] px-7 rounded-[4px] bg-[#ff7114] hover:bg-[#ff8230] text-black text-[15.5px] font-semibold inline-flex items-center justify-between gap-3 whitespace-nowrap transition-colors duration-200"
                >
                  <span>Get Access</span>
                  <ArrowRightCircle
                    bgClass="bg-black text-white"
                    sizeClass="w-[26px] h-[26px]"
                  />
                </a>
              )}
            </div>

            {/* ===== EXTRA-LARGE (2XL) FAR-RIGHT RAIL (ROWS 3–5) ===== */}
            <div className="hidden 2xl:block 2xl:col-start-7 2xl:row-start-3 2xl:row-span-3 border-t border-l border-white/[0.055]" />

            {/* ===== EXTRA-LARGE (2XL) BOTTOM BREATHING BAND (ROW 6) ===== */}
            <div className="hidden 2xl:block 2xl:col-span-7 border-t border-white/[0.055]" />
          </div>
        </div>
      </section>

      {/* Video Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative w-full max-w-[1000px] aspect-video bg-black rounded-[8px] overflow-hidden border border-white/20 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close video"
              className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-black/70 border border-white/25 text-white flex items-center justify-center hover:bg-[#ff7114] hover:text-black transition-colors cursor-pointer"
            >
              ✕
            </button>
            <video
              controls
              autoPlay
              playsInline
              poster={videoCover}
              className="w-full h-full object-cover"
              src={videoUrl}
            >
              Your browser does not support direct HLS video playback.
            </video>
          </div>
        </div>
      )}
    </>
  );
}
