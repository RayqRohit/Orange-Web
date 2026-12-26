"use client";

import React, { useEffect, useRef, useState } from "react";

export default function ScrollIndicator() {
  const thumbRef = useRef<HTMLDivElement>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const rafRef = useRef<number>(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateThumb = () => {
      const thumb = thumbRef.current;
      if (!thumb) return;

      const docEl = document.documentElement;
      const scrollTop = window.scrollY || docEl.scrollTop;
      const viewportH = window.innerHeight;
      const scrollH = docEl.scrollHeight;
      const maxScroll = Math.max(0, scrollH - viewportH);

      if (maxScroll <= 1) {
        thumb.style.height = "0px";
        setVisible(false);
        return;
      }

      const padding = 6;
      const trackH = viewportH - padding * 2;
      const ratio = viewportH / scrollH;
      const thumbH = Math.max(36, Math.min(trackH, trackH * ratio));
      const maxTop = trackH - thumbH;
      const thumbTop = padding + (scrollTop / maxScroll) * maxTop;

      thumb.style.height = `${thumbH.toFixed(1)}px`;
      thumb.style.transform = `translate3d(0, ${thumbTop.toFixed(1)}px, 0)`;
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateThumb);
      setVisible(true);

      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
      }, 1000);
    };

    const handleResize = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateThumb);
    };

    updateThumb();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-y-0 right-[4px] w-[5px] pointer-events-none z-[9999]"
    >
      <div
        ref={thumbRef}
        className={`w-[4px] rounded-full bg-white/45 transition-opacity duration-300 ease-out will-change-[transform,opacity] ${
          visible ? "opacity-100" : "opacity-0"
        }`}
        style={{ height: "0px" }}
      />
    </div>
  );
}
