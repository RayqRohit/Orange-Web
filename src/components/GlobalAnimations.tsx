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

function findButtonTextEl(
  btn: Element,
  arrow: Element | null
): HTMLElement | null {
  const candidates = btn.querySelectorAll<HTMLElement>("*");
  for (let i = 0; i < candidates.length; i++) {
    const el = candidates[i];
    if (arrow && (el === arrow || arrow.contains(el) || el.contains(arrow))) {
      continue;
    }
    if (el.children.length === 0 && (el.textContent?.trim().length ?? 0) > 0) {
      return el;
    }
  }
  return null;
}

function setupSlotButton(
  btn: HTMLElement,
  cleanups: Array<() => void>
) {
  if (btn.dataset.abBtnInit === "1" || !isVisible(btn)) return;
  btn.dataset.abBtnInit = "1";

  const arrow = btn.querySelector<HTMLElement>("[data-ab-arrow]");
  const textEl = findButtonTextEl(btn, arrow);

  let textTl: gsap.core.Timeline | null = null;
  if (textEl) {
    const label = textEl.textContent?.trim() ?? "";
    if (label && label.length <= 42) {
      textEl.dataset.abOrigText = label;
      textEl.innerHTML = "";
      const originals: HTMLElement[] = [];
      const clones: HTMLElement[] = [];

      label.split("").forEach((ch) => {
        const box = document.createElement("span");
        box.className = "ab-char";

        const orig = document.createElement("span");
        orig.className = "ab-char-face is-original";
        orig.textContent = ch === " " ? "\u00a0" : ch;

        const clone = document.createElement("span");
        clone.className = "ab-char-face is-clone";
        clone.textContent = ch === " " ? "\u00a0" : ch;

        box.appendChild(orig);
        box.appendChild(clone);
        textEl.appendChild(box);

        originals.push(orig);
        clones.push(clone);
      });

      gsap.set(clones, { yPercent: 100 });

      textTl = gsap.timeline({ paused: true });
      textTl.to(
        originals,
        { yPercent: -100, duration: 0.38, ease: "power3.inOut", stagger: 0.025 },
        0
      );
      textTl.to(
        clones,
        { yPercent: 0, duration: 0.38, ease: "power3.inOut", stagger: 0.025 },
        0
      );
    }
  }

  let arrowTl: gsap.core.Timeline | null = null;
  if (arrow) {
    arrowTl = gsap.timeline({ paused: true });
    arrowTl
      .to(arrow, { x: 20, opacity: 0, duration: 0.2, ease: "power2.in" })
      .set(arrow, { x: -20 })
      .to(arrow, { x: 0, opacity: 1, duration: 0.2, ease: "power2.out" });
  }

  const onEnter = () => {
    if (textTl) textTl.timeScale(1).play();
    if (arrowTl) arrowTl.play(0);
  };
  const onLeave = () => {
    if (textTl) textTl.timeScale(1.4).reverse();
    if (arrowTl) arrowTl.reverse();
  };

  btn.addEventListener("mouseenter", onEnter);
  btn.addEventListener("mouseleave", onLeave);
  cleanups.push(() => {
    btn.removeEventListener("mouseenter", onEnter);
    btn.removeEventListener("mouseleave", onLeave);
    delete btn.dataset.abBtnInit;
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
      // 1. Explicit [data-ab-button] + automatic CTA links site-wide
      const buttonSet = new Set<HTMLElement>();
      document.querySelectorAll<HTMLElement>("[data-ab-button]").forEach((el) => {
        buttonSet.add(el);
      });
      document
        .querySelectorAll<HTMLElement>(
          'main a[href="/get-access"], main a[href="/docs"], main a[href="/blog"], main a.bg-\\[\\#ff7114\\]'
        )
        .forEach((el) => {
          buttonSet.add(el);
        });
      buttonSet.forEach((btn) => setupSlotButton(btn, cleanups));

      // 2. Desktop navbar link slot-machine hover (>= 992px)
      if (window.matchMedia("(min-width: 992px)").matches) {
        document
          .querySelectorAll<HTMLElement>("[data-ab-nav]")
          .forEach((navEl) => {
            if (navEl.dataset.abBtnInit === "1" || !isVisible(navEl)) return;
            navEl.dataset.abBtnInit = "1";
            const labelEl = navEl.querySelector<HTMLElement>("[data-ab-nav-label]") ?? navEl;
            const label = labelEl.textContent?.trim() ?? "";
            if (!label || label.length > 24) return;
            labelEl.dataset.abOrigText = label;
            labelEl.innerHTML = "";
            const originals: HTMLElement[] = [];
            const clones: HTMLElement[] = [];
            label.split("").forEach((ch) => {
              const box = document.createElement("span");
              box.className = "ab-char";
              const orig = document.createElement("span");
              orig.className = "ab-char-face is-original";
              orig.textContent = ch === " " ? "\u00a0" : ch;
              const clone = document.createElement("span");
              clone.className = "ab-char-face is-clone";
              clone.textContent = ch === " " ? "\u00a0" : ch;
              box.appendChild(orig);
              box.appendChild(clone);
              labelEl.appendChild(box);
              originals.push(orig);
              clones.push(clone);
            });
            gsap.set(clones, { yPercent: 100 });
            const tl = gsap.timeline({ paused: true });
            tl.to(originals, { yPercent: -100, duration: 0.32, ease: "power3.inOut", stagger: 0.02 }, 0);
            tl.to(clones, { yPercent: 0, duration: 0.32, ease: "power3.inOut", stagger: 0.02 }, 0);
            const onEnter = () => tl.timeScale(1).play();
            const onLeave = () => tl.timeScale(1.4).reverse();
            navEl.addEventListener("mouseenter", onEnter);
            navEl.addEventListener("mouseleave", onLeave);
            cleanups.push(() => {
              navEl.removeEventListener("mouseenter", onEnter);
              navEl.removeEventListener("mouseleave", onLeave);
              delete navEl.dataset.abBtnInit;
              if (labelEl.dataset.abOrigText) {
                labelEl.textContent = labelEl.dataset.abOrigText;
                delete labelEl.dataset.abOrigText;
              }
            });
          });
      }

      // 3. Navbar fade when scrolling into Footer (matches zerodrift.com)
      const nav = document.querySelector<HTMLElement>("header");
      const footer = document.querySelector<HTMLElement>("footer");
      if (nav && footer) {
        let ticking = false;
        const updateNavFade = () => {
          const footerRect = footer.getBoundingClientRect();
          const vh = window.innerHeight;
          const fadeStart = vh * 0.95;
          const fadeEnd = vh * 0.35;
          const p = Math.min(
            1,
            Math.max(0, (fadeStart - footerRect.top) / Math.max(fadeStart - fadeEnd, 1))
          );
          nav.style.opacity = String(1 - p);
          nav.style.pointerEvents = p > 0.92 ? "none" : "";
        };
        const onScroll = () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            ticking = false;
            updateNavFade();
          });
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll, { passive: true });
        updateNavFade();
        cleanups.push(() => {
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
          nav.style.opacity = "";
          nav.style.pointerEvents = "";
        });
      }
    });

    const initSplits = () => {
      if (!mounted) return;
      ctx.add(() => {
        // Explicit [data-ab-anim="1"]: SplitText words rise + fade
        document.querySelectorAll<HTMLElement>('[data-ab-anim="1"]').forEach((el) => {
          if (abDisabled(el) || !isVisible(el)) return;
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
          if (abDisabled(el) || !isVisible(el)) return;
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
          if (abDisabled(el) || !isVisible(el)) return;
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
          if (abDisabled(parent) || !isVisible(parent)) return;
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

        // Automatic site-wide heading reveals on all subpages (h1 immediate, h2 on scroll)
        document.querySelectorAll<HTMLElement>("main h1").forEach((h1) => {
          if (
            h1.hasAttribute("data-ab-anim") ||
            h1.closest("[data-ab-anim]") ||
            !isVisible(h1)
          ) {
            return;
          }
          const split = new SplitText(h1, { type: "words", wordsClass: "split-word" });
          gsap.from(split.words, {
            opacity: 0,
            y: 20,
            duration: 0.6,
            stagger: 0.04,
            delay: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          });
          cleanups.push(() => split.revert());
        });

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

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(initSplits);
    } else {
      initSplits();
    }

    return () => {
      mounted = false;
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

