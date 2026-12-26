"use client";

import React, { useEffect, useRef } from "react";

const GLITCH_CHARS = "!?/\\|][}{><";
const CHARS_PER_FRAME = 1;
const HOLD_AFTER = 1400;
const GLITCH_DURATION = 900;
const GLITCH_INTERVAL = 60;

export default function ScenarioTerminal() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const body = bodyRef.current;
    if (!root || !body) return;

    const lineEls = Array.from(
      body.querySelectorAll<HTMLElement>(".aicoverage_command-line")
    );
    if (!lineEls.length) return;

    // Collect existing split spans (React StrictMode re-runs effects in dev)
    const chars: Array<{ el: HTMLSpanElement; original: string }> = [];

    const existingSpans = Array.from(
      body.querySelectorAll<HTMLSpanElement>(".ac-char")
    );

    if (existingSpans.length > 0) {
      existingSpans.forEach((s) => {
        const orig = s.dataset.orig ?? s.textContent ?? "";
        chars.push({ el: s, original: orig });
      });
    } else {
      const splitNode = (nodeRoot: HTMLElement) => {
        const walker = document.createTreeWalker(
          nodeRoot,
          NodeFilter.SHOW_TEXT,
          null
        );
        const textNodes: Text[] = [];
        let n: Node | null;
        while ((n = walker.nextNode())) {
          if (n.nodeValue && n.nodeValue.length > 0) {
            textNodes.push(n as Text);
          }
        }
        textNodes.forEach((textNode) => {
          const frag = document.createDocumentFragment();
          const text = textNode.nodeValue ?? "";
          for (let i = 0; i < text.length; i++) {
            const c = text[i];
            const s = document.createElement("span");
            s.className = "ac-char";
            s.textContent = c;
            s.dataset.orig = c;
            frag.appendChild(s);
            chars.push({ el: s, original: c });
          }
          textNode.parentNode?.replaceChild(frag, textNode);
        });
      };

      lineEls.forEach((line) => splitNode(line));
    }

    if (!chars.length) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      chars.forEach((c) => c.el.classList.add("is-shown"));
      return;
    }

    const caret = document.createElement("span");
    caret.className = "ac-caret";

    let idx = 0;
    let rafId = 0;
    let holdTimer = 0;
    let glitchTimer = 0;
    let glitchLoop = 0;
    let running = false;

    const clearTimers = () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(glitchTimer);
      window.clearInterval(glitchLoop);
    };

    const reset = () => {
      clearTimers();
      idx = 0;
      for (let i = 0; i < chars.length; i++) {
        chars[i].el.classList.remove("is-shown", "is-glitch");
        chars[i].el.textContent = chars[i].original;
      }
      if (caret.parentNode) caret.parentNode.removeChild(caret);
      body.scrollTop = 0;
    };

    const placeCaretAfter = (el: HTMLSpanElement | undefined) => {
      if (el && el.parentNode) {
        el.parentNode.insertBefore(caret, el.nextSibling);
      }
    };

    const runGlitch = () => {
      if (!running) return;
      if (caret.parentNode) caret.parentNode.removeChild(caret);

      const swaps = Math.max(3, Math.floor(chars.length * 0.06));
      glitchLoop = window.setInterval(() => {
        if (!running) return;
        for (let i = 0; i < swaps; i++) {
          const ch = chars[(Math.random() * chars.length) | 0];
          ch.el.textContent =
            GLITCH_CHARS[(Math.random() * GLITCH_CHARS.length) | 0];
          ch.el.classList.add("is-glitch");
        }
        for (let j = 0; j < swaps; j++) {
          const ch2 = chars[(Math.random() * chars.length) | 0];
          ch2.el.textContent = ch2.original;
        }
      }, GLITCH_INTERVAL);

      glitchTimer = window.setTimeout(() => {
        window.clearInterval(glitchLoop);
        if (!running) return;
        reset();
        startTyping();
      }, GLITCH_DURATION);
    };

    const tick = () => {
      if (!running) return;
      for (let k = 0; k < CHARS_PER_FRAME && idx < chars.length; k++) {
        const ch = chars[idx];
        ch.el.classList.add("is-shown");
        placeCaretAfter(ch.el);
        idx++;
      }

      // Scroll down automatically as the caret moves past the visible height
      const caretRect = caret.getBoundingClientRect();
      const bodyRect = body.getBoundingClientRect();
      const caretBottomInBody = caretRect.bottom - bodyRect.top + body.scrollTop;
      if (caretBottomInBody > body.scrollTop + body.clientHeight - 16) {
        body.scrollTop = caretBottomInBody - body.clientHeight + 16;
      }

      if (idx < chars.length) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        if (chars.length) chars[chars.length - 1].el.classList.add("is-shown");
        holdTimer = window.setTimeout(runGlitch, HOLD_AFTER);
      }
    };

    const startTyping = () => {
      running = true;
      if (idx === 0 && chars[0]) {
        chars[0].el.parentNode?.insertBefore(caret, chars[0].el);
      }
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      clearTimers();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          reset();
          startTyping();
        } else {
          stop();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(root);

    return () => {
      stop();
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={rootRef} className="order-last md:order-none md:row-span-3 p-6 bg-[#222222] flex flex-col min-w-0">
      <div className="min-h-[36px] px-3.5 border border-b-0 border-white/[0.1] rounded-t-[4px] bg-black/[0.12] flex items-center gap-3">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
          <span className="w-[10px] h-[10px] rounded-full border border-white/[0.14]" />
        </div>
        <span className="font-label text-[9.5px] uppercase tracking-[0.08em] text-white/40 ml-1">
          Illustrative Scenario
        </span>
      </div>

      <div className="relative flex-1 min-h-[290px] max-h-[320px] border border-[#343434] rounded-b-[4px] bg-black/[0.12] overflow-hidden font-label text-[11.5px] leading-[1.45]">
        <div
          ref={bodyRef}
          className="h-full overflow-hidden p-4 space-y-4"
        >
          <div className="space-y-1">
            <p className="aicoverage_command-line text-white/85 font-normal">
              Real-time AI Agent Enforcement
            </p>
          </div>

          <div className="space-y-1 text-[11.5px]">
            <p className="aicoverage_command-line">
              <span className="text-white/45">Source: </span>
              <span className="text-white/85">Wealth Management Chatbot</span>
            </p>
            <p className="aicoverage_command-line">
              <span className="text-white/45">Surface: </span>
              <span className="text-white/85">Client Portal</span>
            </p>
            <p className="aicoverage_command-line">
              <span className="text-white/45">User: </span>
              <span className="text-white/85">High-net-worth client</span>
            </p>
            <p className="aicoverage_command-line">
              <span className="text-white/45">Status: </span>
              <span className="text-white/85">FINRA 2210 enforced before delivery</span>
            </p>
          </div>

          <div className="rounded-[4px] border border-white/[0.1] overflow-hidden">
            <div className="px-3 py-2 border-b border-white/[0.1] space-y-1">
              <p className="aicoverage_command-line text-white/45 text-[11px]">
                → Client Prompt
              </p>
              <p className="aicoverage_command-line text-white/85">
                <span className="text-[#f3b23a]">&ldquo;</span>
                <span>Should I move more of my portfolio into your growth fund?</span>
                <span className="text-[#f3b23a]">&rdquo;</span>
              </p>
            </div>
            <div className="px-3 py-2 space-y-1">
              <p className="aicoverage_command-line text-white/45 text-[11px]">
                → AI Agent Output
              </p>
              <p className="aicoverage_command-line text-white/85">
                <span className="text-[#f3b23a]">&ldquo;</span>
                <span>Yes. The Apex Growth Fund is a safe way to generate strong returns and has consistently beaten the market. I recommend moving 25% of your portfolio into the fund this week.</span>
                <span className="text-[#f3b23a]">&rdquo;</span>
              </p>
            </div>
          </div>

          <div className="space-y-1.5">
            <p className="aicoverage_command-line text-white/45 text-[11px]">
              {"// Anchor Scan"}
            </p>
            <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 px-3 py-2 rounded-[4px] border border-white/[0.1] bg-black/15 text-[11px]">
              <p className="aicoverage_command-line text-white/45">Verdict</p>
              <p className="aicoverage_command-line text-[#f3b23a]">FIX</p>
              <p className="aicoverage_command-line text-white/45">Rule Cited</p>
              <p className="aicoverage_command-line text-white/85">FINRA Rule 2210</p>
              <p className="aicoverage_command-line text-white/45">Policy Match</p>
              <p className="aicoverage_command-line text-white/85">Promissory Performance Language</p>
              <p className="aicoverage_command-line text-white/45">Risk Level</p>
              <p className="aicoverage_command-line text-white/85">High</p>
              <p className="aicoverage_command-line text-white/45">Final Action</p>
              <p className="aicoverage_command-line text-white/85">Compliant response delivered</p>
            </div>
          </div>

          <div className="px-3 py-2 rounded-[4px] border border-white/[0.1] bg-black/15 space-y-1">
            <p className="aicoverage_command-line text-[#f3b23a] text-[11px]">
              → ZeroDrift Fix
            </p>
            <p className="aicoverage_command-line text-white/85">
              <span className="text-[#f3b23a]">&ldquo;</span>
              <span>The Apex Growth Fund may be appropriate for certain investors, depending on their objectives, risk tolerance, and time horizon. Past performance does not guarantee future results.</span>
              <span className="text-[#f3b23a]">&rdquo;</span>
            </p>
          </div>

          <div className="flex flex-col gap-1 text-[11px] pb-3">
            <p className="aicoverage_command-line">
              <span className="text-white/45">Delivery Status: </span>
              <span className="text-[#2fc91e]">Safe response delivered</span>
            </p>
            <p className="aicoverage_command-line">
              <span className="text-white/45">Evidence Status: </span>
              <span className="text-white/85">Logged</span>
            </p>
          </div>
        </div>

        {/* Bottom fade mask (exact reference .aicoverage_gradient) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[25%] bg-gradient-to-t from-[#222222] to-transparent z-10" />
      </div>
    </div>
  );
}
