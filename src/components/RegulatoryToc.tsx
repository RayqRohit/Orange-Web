"use client";

import React, { useEffect, useState } from "react";

export type TocItem = {
  id: string;
  code: string;
  label: string;
};

export default function RegulatoryToc({ items }: { items: TocItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    items.map(() => 0)
  );

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const next = items.map(() => 0);
      let active = 0;
      items.forEach((item, idx) => {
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
  }, [items]);

  return (
    <aside className="hidden lg:block sticky top-32 2xl:top-36 pt-2">
      <nav className="relative flex flex-col">
        {items.map((item, idx) => {
          const isActive = idx === activeIdx;
          const isPassed = idx < activeIdx;
          const isLast = idx === items.length - 1;
          return (
            <div key={item.id} className="relative flex flex-col">
              <a
                href={`#${item.id}`}
                className="group flex items-baseline gap-3 2xl:gap-3.5 py-1"
              >
                <span
                  className={`font-label text-[11px] 2xl:text-[12.5px] font-medium transition-colors ${
                    isActive || isPassed
                      ? "text-[#f3b23a]"
                      : "text-white/35 group-hover:text-white/60"
                  }`}
                >
                  {item.code}
                </span>
                <span
                  className={`font-heading text-[20px] 2xl:text-[23px] leading-snug transition-colors ${
                    isActive
                      ? "text-white"
                      : isPassed
                      ? "text-white/75"
                      : "text-white/35 group-hover:text-white/65"
                  }`}
                >
                  {item.label}
                </span>
              </a>
              {!isLast && (
                <div className="relative ml-[14px] 2xl:ml-[16px] my-1.5 w-px h-[56px] 2xl:h-[68px] bg-white/15 overflow-hidden">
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
  );
}
