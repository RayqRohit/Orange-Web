"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import {
  IronwallLogo,
  TechCrunchIcon,
  NavPrefixArrow,
  NavChevron,
} from "./Icons";

interface DropdownItem {
  code: string;
  label: string;
  desc: string;
  href: string;
}

const DROPDOWNS: Record<string, DropdownItem[]> = {
  Product: [
    {
      code: "//00",
      label: "Overview",
      desc: "See how Ironwall AI protects your models.",
      href: "/product/overview",
    },
    {
      code: "//01",
      label: "Rules",
      desc: "Set custom safety and data rules.",
      href: "/product/rules",
    },
    {
      code: "//02",
      label: "Firewall",
      desc: "Block risky prompts and leaks live.",
      href: "/product/firewall",
    },
    {
      code: "//03",
      label: "Dashboard",
      desc: "Track every alert, log, and block.",
      href: "/product/dashboard",
    },
  ],
  Security: [
    {
      code: "//00",
      label: "Sentinel AI",
      desc: "Our fast security model built for LLMs.",
      href: "/security/sentinel",
    },
    {
      code: "//01",
      label: "Benchmarks",
      desc: "Real test results against 40+ attacks.",
      href: "/security/benchmarks",
    },
  ],
  Teams: [
    {
      code: "//00",
      label: "All Teams",
      desc: "Ironwall AI blocks prompt attacks, data leaks, and unsafe actions across every industry and team.",
      href: "/teams",
    },
    {
      code: "//01",
      label: "Finance",
      desc: "Safe AI workflows for banks and funds.",
      href: "/teams/finance",
    },
    {
      code: "//02",
      label: "Insurance",
      desc: "Protect claims and underwriting AI.",
      href: "/teams/insurance",
    },
    {
      code: "//03",
      label: "Healthcare",
      desc: "Keep patient data safe inside AI.",
      href: "/teams/healthcare",
    },
    {
      code: "//04",
      label: "AI Startups",
      desc: "Ship LLM features safely from day one.",
      href: "/teams/ai-startups",
    },
    {
      code: "//05",
      label: "Security",
      desc: "Stop jailbreaks and leaks in real time.",
      href: "/teams/security",
    },
    {
      code: "//06",
      label: "Leadership",
      desc: "Clear visibility across all AI usage.",
      href: "/teams/leadership",
    },
    {
      code: "//07",
      label: "Engineers",
      desc: "One simple API in front of any model.",
      href: "/teams/engineers",
    },
    {
      code: "//08",
      label: "Red Teams",
      desc: "Automated stress testing for your AI.",
      href: "/teams/red-teams",
    },
    {
      code: "//09",
      label: "AI Agents",
      desc: "Keep agent actions inside safe limits.",
      href: "/teams/ai-agents",
    },
  ],
  Docs: [
    {
      code: "//00",
      label: "Overview",
      desc: "Start building with the Ironwall API.",
      href: "/docs",
    },
    {
      code: "//01",
      label: "Quickstart",
      desc: "Protect your first prompt in minutes.",
      href: "/docs/quickstart",
    },
    {
      code: "//02",
      label: "API Docs",
      desc: "Complete endpoints and examples.",
      href: "/docs/api-docs",
    },
  ],
  About: [
    {
      code: "//00",
      label: "Our Team",
      desc: "The people building Ironwall AI.",
      href: "/about/our-team",
    },
    {
      code: "//01",
      label: "Trust",
      desc: "How we keep your data private.",
      href: "/about/trust",
    },
    {
      code: "//02",
      label: "Careers",
      desc: "See open roles and join us.",
      href: "/about/our-team#open-roles",
    },
    {
      code: "//03",
      label: "Blog",
      desc: "Guides, research, and updates.",
      href: "/blog",
    },
    {
      code: "//04",
      label: "Glossary",
      desc: "Simple definitions of AI security.",
      href: "/glossary/ai-security-glossary",
    },
    {
      code: "//05",
      label: "Contact",
      desc: "Reach sales, support, or press.",
      href: "/about/contact",
    },
  ],
};

const NAV_ITEMS = [
  { label: "Product", hasDropdown: true },
  { label: "Security", hasDropdown: true },
  { label: "Teams", hasDropdown: true },
  { label: "Docs", hasDropdown: true },
  { label: "Pricing", hasDropdown: false, href: "/pricing" },
  { label: "About", hasDropdown: true },
];

function DropdownCodeBadge({ code }: { code: string }) {
  const num = code.replace(/^\/\//, "");
  return (
    <span className="font-mono-zd text-[9px] 2xl:text-[11px] leading-none text-[#f3b23a] pt-[2px] shrink-0 inline-flex items-center">
      <span>//</span>
      <span className="relative inline-flex overflow-hidden leading-[1.15] h-[1.15em]">
        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/dd:-translate-y-full">
          {num}
        </span>
        <span
          aria-hidden="true"
          className="inline-block absolute left-0 top-0 translate-y-full transition-transform duration-300 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/dd:translate-y-0"
        >
          {num}
        </span>
      </span>
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const showBanner = pathname === "/";
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Hydration-safe desktop nav slot-machine hover + footer fade (runs strictly after Navbar hydrates)
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const cleanups: Array<() => void> = [];

    if (window.matchMedia("(min-width: 992px)").matches) {
      header
        .querySelectorAll<HTMLElement>("[data-ab-nav], [data-ab-button]")
        .forEach((navEl) => {
          if (navEl.dataset.abBtnInit === "1") return;
          navEl.dataset.abBtnInit = "1";
          const labelEl =
            navEl.querySelector<HTMLElement>("[data-ab-nav-label]") ??
            (navEl.querySelector("span") as HTMLElement | null) ??
            navEl;
          const label = labelEl.textContent?.trim() ?? "";
          if (!label || label.length > 24) return;
          labelEl.dataset.abOrigText = label;
          labelEl.innerHTML = "";
          const originals: HTMLElement[] = [];
          const clones: HTMLElement[] = [];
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
            orig.style.transition = `transform 0.34s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 18}ms`;
            const clone = document.createElement("span");
            clone.className = "ab-char-face is-clone";
            clone.textContent = ch === " " ? "\u00a0" : ch;
            clone.style.display = "block";
            clone.style.position = "absolute";
            clone.style.left = "0";
            clone.style.top = "0";
            clone.style.transform = "translateY(100%)";
            clone.style.transition = `transform 0.34s cubic-bezier(0.65, 0, 0.35, 1) ${idx * 18}ms`;
            box.appendChild(orig);
            box.appendChild(clone);
            labelEl.appendChild(box);
            originals.push(orig);
            clones.push(clone);
          });
          const onEnter = () => {
            for (let i = 0; i < originals.length; i++) {
              originals[i].style.transform = "translateY(-100%)";
              clones[i].style.transform = "translateY(0%)";
            }
          };
          const onLeave = () => {
            for (let i = 0; i < originals.length; i++) {
              originals[i].style.transform = "translateY(0%)";
              clones[i].style.transform = "translateY(100%)";
            }
          };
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

    const footer = document.querySelector<HTMLElement>("footer");
    if (footer) {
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
        header.style.opacity = String(1 - p);
        header.style.pointerEvents = p > 0.92 ? "none" : "";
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
        header.style.opacity = "";
        header.style.pointerEvents = "";
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  // Desktop dropdown GSAP scaleY + link stagger animation (matches zerodrift.com)
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const panels = header.querySelectorAll<HTMLElement>("[data-nav-dropdown]");
    panels.forEach((panel) => {
      const key = panel.getAttribute("data-nav-dropdown");
      const box = panel.firstElementChild as HTMLElement | null;
      const links = panel.querySelectorAll<HTMLElement>("[data-nav-dd-link]");
      if (!box) return;
      gsap.killTweensOf([box, ...Array.from(links)]);
      if (key === openDropdown) {
        gsap.set(panel, { visibility: "visible", pointerEvents: "auto" });
        if (reduced) {
          gsap.set(box, { scaleY: 1, opacity: 1 });
          gsap.set(links, { opacity: 1, y: 0 });
          return;
        }
        gsap.fromTo(
          box,
          { scaleY: 0, opacity: 0, transformOrigin: "top center" },
          { scaleY: 1, opacity: 1, duration: 0.35, ease: "power3.out" }
        );
        if (links.length) {
          gsap.fromTo(
            links,
            { opacity: 0, y: -4 },
            {
              opacity: 1,
              y: 0,
              duration: 0.28,
              stagger: 0.045,
              delay: 0.08,
              ease: "power2.out",
              clearProps: "transform",
            }
          );
        }
      } else {
        if (reduced) {
          gsap.set(box, { scaleY: 0, opacity: 0 });
          gsap.set(panel, { visibility: "hidden", pointerEvents: "none" });
          return;
        }
        gsap.to(box, {
          scaleY: 0,
          opacity: 0,
          transformOrigin: "top center",
          duration: 0.2,
          ease: "power2.in",
          onComplete: () => {
            gsap.set(panel, { visibility: "hidden", pointerEvents: "none" });
          },
        });
      }
    });
  }, [openDropdown]);

  // Mobile drawer entrance animation
  useEffect(() => {
    if (!mobileOpen || !mobileDrawerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const drawer = mobileDrawerRef.current;
    const items = drawer.querySelectorAll<HTMLElement>("[data-mobile-nav-item]");
    gsap.fromTo(
      drawer,
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.28, ease: "power3.out", clearProps: "transform" }
    );
    if (items.length) {
      gsap.fromTo(
        items,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, delay: 0.05, ease: "power2.out", clearProps: "transform" }
      );
    }
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mobileOpen]);

  return (
    <header ref={headerRef} className="fixed top-0 left-0 right-0 z-50">
      {/* Top TechCrunch Announcement Banner (homepage "/" only) */}
      {showBanner && (
      <div
        className={`grid w-full transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "grid-rows-[0fr] opacity-0 pointer-events-none" : "grid-rows-[1fr] opacity-100"
        }`}
      >
        <div className="overflow-hidden">
          <div
            className={`w-full px-2 bg-[#222222] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              scrolled ? "-translate-y-full" : "translate-y-0"
            }`}
          >
            <div className="w-full px-2 sm:px-4 bg-[#1a1a1a] rounded-b-[16px] flex items-center justify-center">
              <a
                href="/about/press"
                className="group w-full max-w-[1100px] 2xl:max-w-[1320px] min-[1950px]:max-w-[1480px] inline-flex items-center justify-between sm:justify-center gap-3 px-2 sm:px-3 py-3 sm:py-4 text-white text-[12.5px] sm:text-[13.5px] 2xl:text-[15.5px] min-[1950px]:text-[17px] hover:opacity-95 transition-opacity"
              >
                <TechCrunchIcon className="w-[20px] sm:w-[22px] h-[14px] shrink-0" />
                <span className="font-semibold tracking-[-0.01em] leading-[1.35] sm:truncate">
                  Ironwall AI Raises $12M Seed Round to Stop Prompt Injections in Production
                </span>
                <span className="inline-flex items-center justify-center w-5 h-5 rounded-[6px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    className="w-3 h-3"
                    aria-hidden="true"
                  >
                    <path
                      d="M9.875 5.86279L2.375 5.86279"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                      stroke="currentColor"
                      strokeWidth="1.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Main Floating Navbar */}
      <div
        className={`w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? "pt-4 px-4 md:px-6" : "pt-6 px-4 md:px-6"
        }`}
      >
        <div className="w-full flex items-center justify-between gap-2 sm:gap-4">
          {/* Left Logo Card */}
          <Link
            href="/"
            className="h-[40px] lg:h-[58px] 2xl:h-[68px] min-[1950px]:h-[78px] px-3 lg:px-6 2xl:px-7 min-[1950px]:px-9 py-1 rounded-[7px] lg:rounded-[8px] bg-black flex items-center justify-center hover:bg-[#0c0c0c] transition-colors shrink-0"
            aria-label="Ironwall AI Homepage"
          >
            <IronwallLogo className="!h-[18px] lg:!h-6 2xl:!h-[30px] min-[1950px]:!h-[35px]" />
          </Link>

          {/* Right Desktop Nav Container */}
          <div
            className="hidden lg:flex items-center h-[58px] 2xl:h-[68px] min-[1950px]:h-[78px] bg-black rounded-[8px] p-1 relative"
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <nav className="flex items-center gap-0.5 px-2 min-[1950px]:px-3">
              {NAV_ITEMS.map((item) =>
                item.hasDropdown ? (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown(item.label)}
                  >
                    <button
                      data-ab-nav=""
                      type="button"
                      onClick={() =>
                        setOpenDropdown(openDropdown === item.label ? null : item.label)
                      }
                      className="group flex items-center gap-[4px] min-[1950px]:gap-[6px] px-[12px] 2xl:px-[16px] min-[1950px]:px-[20px] py-[8px] text-[17.5px] 2xl:text-[19.5px] min-[1950px]:text-[22px] font-medium leading-[18px] tracking-[-0.02rem] text-white/80 hover:text-white rounded-[4px] transition-colors cursor-pointer"
                    >
                      <NavPrefixArrow />
                      <span data-ab-nav-label="" className="whitespace-nowrap">{item.label}</span>
                      <NavChevron open={openDropdown === item.label} />
                    </button>

                    {DROPDOWNS[item.label] && (
                      <div
                        data-nav-dropdown={item.label}
                        style={{ visibility: "hidden", pointerEvents: "none" }}
                        className={`absolute top-full left-0 pt-[20px] ${
                          item.label === "Teams"
                            ? "min-w-[36rem] 2xl:min-w-[44rem] min-[1950px]:min-w-[48rem]"
                            : item.label === "Product"
                            ? "min-w-[29rem] 2xl:min-w-[36rem] min-[1950px]:min-w-[40rem]"
                            : "min-w-[16.5rem] 2xl:min-w-[21rem] min-[1950px]:min-w-[24rem]"
                        }`}
                      >
                        {item.label === "Teams" ? (
                          <div className="bg-[#222222] border-t border-l border-[#2c2c2c] rounded-[4px] overflow-hidden shadow-2xl origin-top">
                            {/* //00 Full-width header */}
                            <Link
                              data-nav-dd-link=""
                              href="/teams"
                              onClick={() => setOpenDropdown(null)}
                              className="group/dd flex flex-col gap-[2px] px-[16px] 2xl:px-[20px] py-[16px] 2xl:py-[20px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                            >
                              <div className="flex items-start gap-2">
                                <DropdownCodeBadge code={DROPDOWNS.Teams[0].code} />
                                <span className="font-label text-[13px] 2xl:text-[15.5px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                  {DROPDOWNS.Teams[0].label}
                                </span>
                              </div>
                              <p className="font-label text-[12.5px] 2xl:text-[14.5px] leading-[1.4] text-white/60 mt-1 pl-[31px] 2xl:pl-[36px] max-w-[440px] 2xl:max-w-[540px]">
                                {DROPDOWNS.Teams[0].desc}
                              </p>
                            </Link>

                            {/* BY INDUSTRY */}
                            <div className="px-[16px] 2xl:px-[20px] py-[7px] 2xl:py-[9px] border-r border-b border-[#2c2c2c] font-label text-[10px] 2xl:text-[11.5px] font-medium uppercase tracking-[0.06em] text-white/45 bg-[#1d1d1d]">
                              By Industry
                            </div>
                            <div className="grid grid-cols-2">
                              {DROPDOWNS.Teams.slice(1, 5).map((sub) => (
                                <a
                                  data-nav-dd-link=""
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="group/dd flex flex-col gap-[2px] px-[16px] 2xl:px-[20px] py-[14px] 2xl:py-[18px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                                >
                                  <div className="flex items-start gap-2">
                                    <DropdownCodeBadge code={sub.code} />
                                    <span className="font-label text-[13px] 2xl:text-[15.5px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                      {sub.label}
                                    </span>
                                  </div>
                                  <p className="font-label text-[12px] 2xl:text-[14px] leading-[1.35] text-white/60 mt-1 pl-[31px] 2xl:pl-[36px]">
                                    {sub.desc}
                                  </p>
                                </a>
                              ))}
                            </div>

                            {/* BY ROLE */}
                            <div className="px-[16px] 2xl:px-[20px] py-[7px] 2xl:py-[9px] border-r border-b border-[#2c2c2c] font-label text-[10px] 2xl:text-[11.5px] font-medium uppercase tracking-[0.06em] text-white/45 bg-[#1d1d1d]">
                              By Role
                            </div>
                            <div className="grid grid-cols-2">
                              {DROPDOWNS.Teams.slice(5, 9).map((sub) => (
                                <a
                                  data-nav-dd-link=""
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="group/dd flex flex-col gap-[2px] px-[16px] 2xl:px-[20px] py-[14px] 2xl:py-[18px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                                >
                                  <div className="flex items-start gap-2">
                                    <DropdownCodeBadge code={sub.code} />
                                    <span className="font-label text-[13px] 2xl:text-[15.5px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                      {sub.label}
                                    </span>
                                  </div>
                                  <p className="font-label text-[12px] 2xl:text-[14px] leading-[1.35] text-white/60 mt-1 pl-[31px] 2xl:pl-[36px]">
                                    {sub.desc}
                                  </p>
                                </a>
                              ))}
                            </div>

                            {/* BY TOOL */}
                            <div className="px-[16px] 2xl:px-[20px] py-[7px] 2xl:py-[9px] border-r border-b border-[#2c2c2c] font-label text-[10px] 2xl:text-[11.5px] font-medium uppercase tracking-[0.06em] text-white/45 bg-[#1d1d1d]">
                              By Tool
                            </div>
                            <div className="grid grid-cols-2">
                              {DROPDOWNS.Teams.slice(9, 10).map((sub) => (
                                <a
                                  data-nav-dd-link=""
                                  key={sub.label}
                                  href={sub.href}
                                  onClick={() => setOpenDropdown(null)}
                                  className="group/dd flex flex-col gap-[2px] px-[16px] 2xl:px-[20px] py-[14px] 2xl:py-[18px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                                >
                                  <div className="flex items-start gap-2">
                                    <DropdownCodeBadge code={sub.code} />
                                    <span className="font-label text-[13px] 2xl:text-[15.5px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                      {sub.label}
                                    </span>
                                  </div>
                                  <p className="font-label text-[12px] 2xl:text-[14px] leading-[1.35] text-white/60 mt-1 pl-[31px] 2xl:pl-[36px]">
                                    {sub.desc}
                                  </p>
                                </a>
                              ))}
                              <div className="border-r border-b border-[#2c2c2c] bg-[#222222]" />
                            </div>
                          </div>
                        ) : (
                          <div
                            className={`bg-[#222222] border-t border-l border-[#2c2c2c] rounded-[4px] grid overflow-hidden shadow-2xl origin-top ${
                              item.label === "Product" ? "grid-cols-2" : "grid-cols-1"
                            }`}
                          >
                            {DROPDOWNS[item.label].map((sub) => (
                              <a
                                data-nav-dd-link=""
                                key={sub.label}
                                href={sub.href}
                                onClick={() => setOpenDropdown(null)}
                                className="group/dd flex flex-col gap-[2px] px-[13px] 2xl:px-[18px] py-[16px] 2xl:py-[20px] border-r border-b border-[#2c2c2c] bg-[#222222] hover:bg-[#2a2a2a] transition-colors"
                              >
                                <div className="flex items-start gap-2">
                                  <DropdownCodeBadge code={sub.code} />
                                  <span className="font-label text-[13.5px] 2xl:text-[15.5px] font-medium uppercase tracking-[0.02em] leading-[1.2] text-white">
                                    {sub.label}
                                  </span>
                                </div>
                                <p className="font-label text-[12.5px] 2xl:text-[14.5px] leading-[1.35] text-white/60 mt-1 pl-[31px] 2xl:pl-[36px]">
                                  {sub.desc}
                                </p>
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <a
                    data-ab-nav=""
                    key={item.label}
                    href={item.href}
                    className="group flex items-center gap-[4px] min-[1950px]:gap-[6px] px-[12px] 2xl:px-[16px] min-[1950px]:px-[20px] py-[8px] text-[17.5px] 2xl:text-[19.5px] min-[1950px]:text-[22px] font-medium leading-[18px] tracking-[-0.02rem] text-white/80 hover:text-white rounded-[4px] transition-colors"
                  >
                    <NavPrefixArrow />
                    <span data-ab-nav-label="" className="whitespace-nowrap">{item.label}</span>
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center gap-1 pl-2 h-full">
              <a
                data-ab-button=""
                href="/get-access"
                className="h-full px-7 2xl:px-9 min-[1950px]:px-11 rounded-[6px] bg-white text-black text-[16.5px] 2xl:text-[18.5px] min-[1950px]:text-[21px] font-medium tracking-[-0.01rem] flex items-center justify-center hover:bg-white/90 transition-colors"
              >
                <span>Get Access</span>
              </a>
              <a
                data-ab-button=""
                href="/login"
                className="h-full px-7 2xl:px-9 min-[1950px]:px-11 rounded-[6px] bg-[#2a2a2a] text-white text-[16.5px] 2xl:text-[18.5px] min-[1950px]:text-[21px] font-medium tracking-[-0.01rem] flex items-center justify-center hover:bg-[#343434] transition-colors"
              >
                <span>Log in</span>
              </a>
            </div>
          </div>

          {/* Mobile Right Pill: Get Access + Menu */}
          <div className="lg:hidden flex items-center h-[40px] bg-black rounded-[7px] p-1 gap-0.5 shrink-0">
            <a
              href="/get-access"
              className="h-full px-2.5 sm:px-3 rounded-[5px] bg-white text-black text-[12px] font-medium tracking-[-0.01rem] flex items-center justify-center whitespace-nowrap hover:bg-white/90 transition-colors"
            >
              Get Access
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
              className="h-full px-2.5 text-white flex items-center gap-1.5 text-[12px] font-medium cursor-pointer"
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              {mobileOpen ? (
                <span className="text-[12px] leading-none text-[#ff7114]">✕</span>
              ) : (
                <span className="grid grid-cols-3 gap-[2px]" aria-hidden="true">
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                  <span className="w-[2px] h-[2px] rounded-full bg-[#ff7114]" />
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          ref={mobileDrawerRef}
          className="lg:hidden mt-2 mx-2 sm:mx-4 bg-[#111111]/98 backdrop-blur-xl border border-white/[0.08] rounded-[12px] px-5 pt-2 pb-6 shadow-2xl max-h-[calc(100svh-90px)] overflow-y-auto overscroll-contain"
        >
          <div className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isExpanded = mobileSubmenu === item.label;
              const subItems = item.hasDropdown ? DROPDOWNS[item.label] ?? [] : [];
              return (
                <div data-mobile-nav-item="" key={item.label} className="border-b border-white/[0.08]">
                  {item.hasDropdown ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSubmenu(isExpanded ? null : item.label)
                        }
                        className="w-full py-4 flex items-center gap-2 text-left text-white/90 cursor-pointer"
                      >
                        <NavPrefixArrow />
                        <span className="text-[22px] font-medium leading-tight tracking-[-0.02em]">
                          {item.label}
                        </span>
                        <NavChevron open={isExpanded} />
                      </button>
                      {isExpanded && subItems.length > 0 && (
                        <div className="mb-4 rounded-[4px] border border-[#2c2c2c] bg-[#1e1e1e] divide-y divide-[#2c2c2c] overflow-hidden">
                          {subItems.map((sub) => (
                            <a
                              key={sub.label}
                              href={sub.href}
                              onClick={() => {
                                setMobileOpen(false);
                                setMobileSubmenu(null);
                              }}
                              className="block px-4 py-3.5 hover:bg-[#262626] transition-colors"
                            >
                              <div className="flex items-start gap-2">
                                <span className="font-mono-zd text-[9px] leading-none text-[#f3b23a] pt-[2px] shrink-0">
                                  {sub.code}
                                </span>
                                <span className="font-label text-[12.5px] font-medium uppercase tracking-[0.03em] leading-[1.2] text-white">
                                  {sub.label}
                                </span>
                              </div>
                              <p className="font-label text-[12px] leading-[1.35] text-white/55 mt-1 pl-[30px]">
                                {sub.desc}
                              </p>
                            </a>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="w-full py-4 flex items-center gap-2 text-white/90"
                    >
                      <NavPrefixArrow />
                      <span className="text-[22px] font-medium leading-tight tracking-[-0.02em]">
                        {item.label}
                      </span>
                    </a>
                  )}
                </div>
              );
            })}
          </div>
          <div className="flex flex-col gap-2.5 mt-6">
            <a
              href="/get-access"
              onClick={() => setMobileOpen(false)}
              className="w-full h-[48px] rounded-[6px] bg-white text-black text-[15px] font-medium flex items-center justify-center hover:bg-white/90 transition-colors"
            >
              Get Access
            </a>
            <a
              href="/login"
              onClick={() => setMobileOpen(false)}
              className="w-full h-[48px] rounded-[6px] bg-[#2a2a2a] text-white text-[15px] font-medium flex items-center justify-center hover:bg-[#343434] transition-colors"
            >
              Log in
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
