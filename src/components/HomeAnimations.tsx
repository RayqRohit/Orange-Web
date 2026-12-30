"use client";

import { useEffect } from "react";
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

export default function HomeAnimations() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("gsap-loaded");
      return;
    }

    let mounted = true;
    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      // Slot-machine button hover ([data-ab-button])
      document.querySelectorAll<HTMLElement>("[data-ab-button]").forEach((btn) => {
        if (btn.dataset.abBtnInit === "1") return;
        btn.dataset.abBtnInit = "1";

        const arrow = btn.querySelector<HTMLElement>("[data-ab-arrow]");
        const textEl = findButtonTextEl(btn, arrow);

        let textTl: gsap.core.Timeline | null = null;
        if (textEl) {
          const label = textEl.textContent?.trim() ?? "";
          if (label) {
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
          }
        });
      });
    });

    const initSplits = () => {
      if (!mounted) return;
      ctx.add(() => {
        // [data-ab-anim="1"]: SplitText words rise + fade
        document.querySelectorAll<HTMLElement>('[data-ab-anim="1"]').forEach((el) => {
          if (abDisabled(el)) return;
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

        // [data-ab-anim="2"]: SplitText words fade
        document.querySelectorAll<HTMLElement>('[data-ab-anim="2"]').forEach((el) => {
          if (abDisabled(el)) return;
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

        // [data-ab-anim="3"]: Fade + slide up
        document.querySelectorAll<HTMLElement>('[data-ab-anim="3"]').forEach((el) => {
          if (abDisabled(el)) return;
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

        // [data-ab-anim="4"]: Slide from left
        document.querySelectorAll<HTMLElement>('[data-ab-anim="4"]').forEach((el) => {
          if (abDisabled(el)) return;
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

        // [data-ab-anim="5"]: Slide from right
        document.querySelectorAll<HTMLElement>('[data-ab-anim="5"]').forEach((el) => {
          if (abDisabled(el)) return;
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

        // [data-ab-anim="6"]: Stagger children up
        document.querySelectorAll<HTMLElement>('[data-ab-anim="6"]').forEach((parent) => {
          if (abDisabled(parent)) return;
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
  }, []);

  return null;
}
