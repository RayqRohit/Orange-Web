"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

const AB_BP = { portrait: 478, mobile: 767, tablet: 991 };

function abDisabled(el: Element): boolean {
  const dis = el.getAttribute("data-ab-disable");
  if (!dis) return false;
  const w = window.innerWidth;
  if (dis === "mobile" && w <= AB_BP.mobile) return true;
  if (dis === "tablet" && w <= AB_BP.tablet) return true;
  if (dis === "portrait" && w <= AB_BP.portrait) return true;
  const num = parseInt(dis, 10);
  if (!isNaN(num) && w <= num) return true;
  return false;
}

function isVisible(el: Element): boolean {
  const style = window.getComputedStyle(el);
  return style.display !== "none" && style.visibility !== "hidden";
}

function isImmediate(el: Element): boolean {
  return el.hasAttribute("data-ab-fouc");
}

function withTrigger(
  el: Element,
  vars: gsap.TweenVars,
  triggerCfg: ScrollTrigger.Vars
): gsap.TweenVars {
  if (isImmediate(el)) return vars;
  return { ...vars, scrollTrigger: triggerCfg };
}

function findArrowEl(btn: HTMLElement): HTMLElement | null {
  const explicit = btn.querySelector<HTMLElement>("[data-ab-arrow]");
  if (explicit) {
    const innerSvg = explicit.querySelector<HTMLElement>("svg");
    if (innerSvg) {
      if (innerSvg.parentElement) innerSvg.parentElement.style.overflow = "hidden";
      return innerSvg;
    }
    // Check if explicit wraps an arrow text badge (e.g. ArrowRightCircle -> <span>→</span>)
    const innerSpans = explicit.querySelectorAll<HTMLElement>("span");
    for (let i = innerSpans.length - 1; i >= 0; i--) {
      const s = innerSpans[i];
      const t = s.textContent?.trim() ?? "";
      if ((t === "→" || t === "↗") && s.children.length === 0) {
        const wrapper = document.createElement("span");
        wrapper.style.display = "inline-block";
        wrapper.style.lineHeight = "1";
        wrapper.textContent = t;
        s.textContent = "";
        s.style.overflow = "hidden";
        s.appendChild(wrapper);
        return wrapper;
      }
    }
    explicit.style.overflow = "hidden";
    return explicit;
  }

  // Auto-detect arrow badge or glyph inside any button/CTA
  const spans = btn.querySelectorAll<HTMLElement>("span, svg");
  for (let i = spans.length - 1; i >= 0; i--) {
    const el = spans[i];
    const txt = el.textContent?.trim() ?? "";
    if (el.tagName.toLowerCase() === "svg") {
      const parent = el.parentElement;
      if (parent && parent !== btn && parent.children.length === 1) {
        parent.style.overflow = "hidden";
      }
      return el;
    }
    if ((txt === "→" || txt === "↗") && el.children.length === 0) {
      const wrapper = document.createElement("span");
      wrapper.style.display = "inline-block";
      wrapper.style.lineHeight = "1";
      wrapper.textContent = txt;
      el.textContent = "";
      el.style.overflow = "hidden";
      el.appendChild(wrapper);
      return wrapper;
    }
  }
  return null;
}

function findButtonTextEl(
  btn: Element,
  arrow: Element | null
): HTMLElement | null {
  const candidates = btn.querySelectorAll<HTMLElement>("*");
  for (let i = 0; i < candidates.length; i++) {
    const el = candidates[i];
    if (
      arrow &&
      (el === arrow ||
        arrow.contains(el) ||
        el.contains(arrow) ||
        el.parentElement === arrow)
    ) {
      continue;
    }
    const txt = el.textContent?.trim() ?? "";
    if (
      el.children.length === 0 &&
      txt.length > 0 &&
      txt !== "→" &&
      txt !== "↗"
    ) {
      return el;
    }
  }
  // Fallback: if button has direct text node (e.g. <a class="...">Get Access</a>)
  for (let i = 0; i < btn.childNodes.length; i++) {
    const node = btn.childNodes[i];
    if (node.nodeType === Node.TEXT_NODE && (node.textContent?.trim().length ?? 0) > 0) {
      const span = document.createElement("span");
      span.textContent = node.textContent?.trim() ?? "";
      btn.replaceChild(span, node);
      return span;
    }
  }
  return null;
}

function isCtaButton(el: HTMLElement): boolean {
  if (el.hasAttribute("data-ab-button")) return true;
  if (el.closest("#platform") && el.tagName === "BUTTON") return false;
  if (el.closest("header")) return false;
  const txt = el.textContent?.trim() ?? "";
  if (!txt || txt.length > 42 || txt === "+" || txt === "×") return false;
  const cls = el.className || "";
  if (typeof cls !== "string") return false;
  // Match styled buttons, pill/box CTAs, and "group inline-flex" arrow links
  return (
    cls.includes("bg-[#ff7114]") ||
    cls.includes("bg-white") ||
    cls.includes("h-[4") ||
    cls.includes("h-[5") ||
    cls.includes("h-[6") ||
    cls.includes("h-1") ||
    ((cls.includes("inline-flex") || cls.includes("flex")) &&
      (cls.includes("rounded-[4px]") || cls.includes("rounded-[6px]")) &&
      (txt.includes("→") || cls.includes("border"))) ||
    (cls.includes("group") && cls.includes("inline-flex") && (txt.includes("→") || !!el.querySelector("svg")))
  );
}

function setupSlotButton(
  btn: HTMLElement,
  cleanups: Array<() => void>
) {
  if (btn.dataset.abBtnInit === "1" || !isVisible(btn)) return;
  btn.dataset.abBtnInit = "1";
  btn.setAttribute("data-ab-button", "");

  const arrow = findArrowEl(btn);
  if (arrow) {
    arrow.setAttribute("data-ab-arrow-anim", "");
  }
  const textEl = findButtonTextEl(btn, arrow);

  const originals: HTMLElement[] = [];
  const clones: HTMLElement[] = [];

  if (textEl) {
    const label = textEl.textContent?.trim() ?? "";
    if (label && label.length <= 42) {
      textEl.dataset.abOrigText = label;
      textEl.innerHTML = "";

      label.split("").forEach((ch, idx) => {
        const box = document.createElement("span");
        box.className = "ab-char";
        box.style.display = "inline-block";
        box.style.position = "relative";
        box.style.overflow = "hidden";
        box.style.verticalAlign = "middle";
        box.style.lineHeight = "1.15";

        const orig = document.createElement("span");
        orig.className = "ab-char-face is-original";
        orig.textContent = ch === " " ? "\u00a0" : ch;
        orig.style.display = "block";
        orig.style.transform = "translateY(0%)";
        orig.style.transition = `transform 0.36s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 18}ms`;

        const clone = document.createElement("span");
        clone.className = "ab-char-face is-clone";
        clone.textContent = ch === " " ? "\u00a0" : ch;
        clone.style.display = "block";
        clone.style.position = "absolute";
        clone.style.left = "0";
        clone.style.top = "0";
        clone.style.transform = "translateY(100%)";
        clone.style.transition = `transform 0.36s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 18}ms`;

        box.appendChild(orig);
        box.appendChild(clone);
        textEl.appendChild(box);
        originals.push(orig);
        clones.push(clone);
      });
    }
  }

  const onEnter = () => {
    for (let i = 0; i < originals.length; i++) {
      originals[i].style.transform = "translateY(-100%)";
      clones[i].style.transform = "translateY(0%)";
    }
    if (arrow && typeof arrow.animate === "function") {
      arrow.animate(
        [
          { transform: "translateX(0px)", opacity: 1 },
          { transform: "translateX(18px)", opacity: 0, offset: 0.45 },
          { transform: "translateX(-18px)", opacity: 0, offset: 0.5 },
          { transform: "translateX(0px)", opacity: 1 },
        ],
        { duration: 420, easing: "cubic-bezier(0.4, 0, 0.2, 1)" }
      );
    }
  };

  const onLeave = () => {
    for (let i = 0; i < originals.length; i++) {
      originals[i].style.transform = "translateY(0%)";
      clones[i].style.transform = "translateY(100%)";
    }
  };

  btn.addEventListener("mouseenter", onEnter);
  btn.addEventListener("mouseleave", onLeave);

  cleanups.push(() => {
    btn.removeEventListener("mouseenter", onEnter);
    btn.removeEventListener("mouseleave", onLeave);
    delete btn.dataset.abBtnInit;
    if (arrow) arrow.removeAttribute("data-ab-arrow-anim");
    if (textEl && textEl.dataset.abOrigText) {
      textEl.textContent = textEl.dataset.abOrigText;
      delete textEl.dataset.abOrigText;
    }
  });
}

export default function GlobalAnimations() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("gsap-loaded");
      return;
    }

    let mounted = true;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // Wait for React streaming/selective hydration of {children} to finish before mutating DOM
      let btnDebounce = 0;
      let observer: MutationObserver | null = null;
      const startTimer = window.setTimeout(() => {
        if (!mounted) return;

        // 1. Explicit [data-ab-button] + ALL CTA buttons/links in main/footer (Navbar handles its own hydration-safe hover)
        const initButtons = () => {
          const buttonSet = new Set<HTMLElement>();
          document.querySelectorAll<HTMLElement>("main [data-ab-button], footer [data-ab-button]").forEach((el) => {
            if (el.dataset.abBtnInit !== "1") buttonSet.add(el);
          });
          document
            .querySelectorAll<HTMLElement>("main a, main button, footer a, footer button")
            .forEach((el) => {
              if (el.dataset.abBtnInit !== "1" && isCtaButton(el)) buttonSet.add(el);
            });
          buttonSet.forEach((btn) => setupSlotButton(btn, cleanups));
        };

        initButtons();

        // Re-scan only when new DOM nodes are actually added inside <main>
        const observeRoot = document.querySelector("main") || document.body;
        observer = new MutationObserver((records) => {
          if (!records.some((r) => r.addedNodes.length > 0)) return;
          window.clearTimeout(btnDebounce);
          btnDebounce = window.setTimeout(() => {
            if (mounted) initButtons();
          }, 150);
        });
        observer.observe(observeRoot, { childList: true, subtree: true });

        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(initSplits);
        } else {
          initSplits();
        }
      }, 120);

      // Safety fallback: never leave FOUC elements hidden if fonts stall
      const safetyTimer = window.setTimeout(() => {
        document.documentElement.classList.add("gsap-loaded");
      }, 1200);

      cleanups.push(() => {
        window.clearTimeout(startTimer);
        window.clearTimeout(safetyTimer);
        window.clearTimeout(btnDebounce);
        observer?.disconnect();
      });
    });

    const initSplits = () => {
      if (!mounted) return;
      ctx.add(() => {
        // Explicit [data-ab-anim="1"]: SplitText words rise + fade
        document.querySelectorAll<HTMLElement>('[data-ab-anim="1"]').forEach((el) => {
          if (el.dataset.heroAnimated === "1" || abDisabled(el) || !isVisible(el)) return;
          const split = new SplitText(el, { type: "words", wordsClass: "split-word" });
          const delay = parseFloat(el.dataset.abDelay || "0");
          gsap.from(
            split.words,
            withTrigger(
              el,
              {
                opacity: 0,
                y: 20,
                duration: 0.6,
                stagger: 0.04,
                delay,
                ease: "power2.out",
                clearProps: "transform",
              },
              { trigger: el, start: "top 85%", once: true }
            )
          );
          cleanups.push(() => split.revert());
        });

        // Explicit [data-ab-anim="2"]: SplitText words fade
        document.querySelectorAll<HTMLElement>('[data-ab-anim="2"]').forEach((el) => {
          if (el.dataset.heroAnimated === "1" || abDisabled(el) || !isVisible(el)) return;
          const split = new SplitText(el, { type: "words", wordsClass: "split-word" });
          const delay = parseFloat(el.dataset.abDelay || "0");
          gsap.from(
            split.words,
            withTrigger(
              el,
              {
                opacity: 0,
                duration: 0.5,
                stagger: 0.02,
                delay,
                ease: "power2.out",
              },
              { trigger: el, start: "top 90%", once: true }
            )
          );
          cleanups.push(() => split.revert());
        });

        // Explicit [data-ab-anim="3"]: Fade + slide up
        document.querySelectorAll<HTMLElement>('[data-ab-anim="3"]').forEach((el) => {
          if (el.dataset.heroAnimated === "1" || abDisabled(el) || !isVisible(el)) return;
          const delay = parseFloat(el.dataset.abDelay || "0");
          gsap.from(
            el,
            withTrigger(
              el,
              {
                opacity: 0,
                y: 40,
                duration: 0.8,
                delay,
                ease: "power2.out",
                clearProps: "transform",
              },
              { trigger: el, start: "top 85%", once: true }
            )
          );
        });

        // Explicit [data-ab-anim="4"]: Slide from left
        document.querySelectorAll<HTMLElement>('[data-ab-anim="4"]').forEach((el) => {
          if (abDisabled(el) || !isVisible(el)) return;
          const delay = parseFloat(el.dataset.abDelay || "0");
          gsap.from(
            el,
            withTrigger(
              el,
              {
                opacity: 0,
                x: -50,
                duration: 0.8,
                delay,
                ease: "power2.out",
                clearProps: "transform",
              },
              { trigger: el, start: "top 85%", once: true }
            )
          );
        });

        // Explicit [data-ab-anim="5"]: Slide from right
        document.querySelectorAll<HTMLElement>('[data-ab-anim="5"]').forEach((el) => {
          if (abDisabled(el) || !isVisible(el)) return;
          const delay = parseFloat(el.dataset.abDelay || "0");
          gsap.from(
            el,
            withTrigger(
              el,
              {
                opacity: 0,
                x: 50,
                duration: 0.8,
                delay,
                ease: "power2.out",
                clearProps: "transform",
              },
              { trigger: el, start: "top 85%", once: true }
            )
          );
        });

        // Explicit [data-ab-anim="6"]: Stagger children up
        document.querySelectorAll<HTMLElement>('[data-ab-anim="6"]').forEach((parent) => {
          if (parent.dataset.heroAnimated === "1" || abDisabled(parent) || !isVisible(parent)) return;
          const delay = parseFloat(parent.dataset.abDelay || "0");
          const items = parent.children;
          if (!items.length) return;
          gsap.from(
            items,
            withTrigger(
              parent,
              {
                opacity: 0,
                y: 30,
                duration: 0.6,
                stagger: 0.1,
                delay,
                ease: "power2.out",
                clearProps: "transform",
              },
              { trigger: parent, start: "top 85%", once: true }
            )
          );
        });

        // Below-the-fold heading reveals on all subpages (h2 on scroll, no above-the-fold flash)
        document.querySelectorAll<HTMLElement>("main h2").forEach((h2) => {
          if (
            h2.hasAttribute("data-ab-anim") ||
            h2.closest("[data-ab-anim]") ||
            h2.closest("[data-scrub-trigger]") ||
            h2.hasAttribute("data-scrub-trigger") ||
            h2.closest("[data-fw-fade]") ||
            h2.closest("#platform") ||
            !isVisible(h2)
          ) {
            return;
          }
          const split = new SplitText(h2, { type: "words", wordsClass: "split-word" });
          gsap.from(split.words, {
            opacity: 0,
            y: 18,
            duration: 0.55,
            stagger: 0.035,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: { trigger: h2, start: "top 88%", once: true },
          });
          cleanups.push(() => split.revert());
        });

        // Automatic smooth card entrance across all subpages
        document
          .querySelectorAll<HTMLElement>(
            'main section div[class*="rounded-[14px]"], main section div[class*="rounded-[16px]"]'
          )
          .forEach((card) => {
            if (
              card.hasAttribute("data-ab-anim") ||
              card.closest("[data-ab-anim]") ||
              card.closest("[data-fw-fade]") ||
              card.closest("#platform") ||
              card.closest("section")?.querySelector("h1") === card.querySelector("h1") ||
              card.classList.contains("min-h-[100svh]") ||
              !isVisible(card)
            ) {
              return;
            }
            const rect = card.getBoundingClientRect();
            if (rect.height > window.innerHeight * 1.4 || rect.top < 120) return;

            gsap.from(card, {
              opacity: 0,
              y: 30,
              duration: 0.7,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: { trigger: card, start: "top 88%", once: true },
            });
          });

        ScrollTrigger.config({ ignoreMobileResize: true });
        ScrollTrigger.refresh();
        document.documentElement.classList.add("gsap-loaded");
      });
    };

    return () => {
      mounted = false;
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

