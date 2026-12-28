"use client";

import React, { useEffect, useState } from "react";

const TOC_ITEMS = [
  { id: "story", code: "//01", label: "Our Story" },
  { id: "team", code: "//02", label: "Team" },
  { id: "investors", code: "//03", label: "Investors" },
  { id: "open-roles", code: "//04", label: "Careers" },
];

const PEDIGREE_LOGOS = [
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae5c7671b48ac3203870c_DeepMind_logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae5db6c5e1f3f0192c0fb_Microsoft_logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae5eba03b7dea4ba9576a_Goldman_Sachs_logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae5f8226178a845076a55_GitHub_Logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae60aaa08dc15205ccc4c_Google_logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae61b764d377fba5f6004_Adobe_Corporate_logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae636fb6ecd0dfb49c87e_c3ai_logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae6525c822c13b3fe996f_Zoom_Communications_ogo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9ae66677765dd7b7eb327a_Walmart_logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a9aedc98f2f15f5ff9f721f_McKesson_logo.svg",
];

const TEAM_MEMBERS = [
  {
    name: "Kumesh Aroomoogan",
    role: "Founder & CEO",
    bio: "Serial AI Founder // Built and Exited Accern // $70M+ Raised // 13+ Years in Enterprise AI",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a240c0e2bde23886a46df76_team-06.jpg",
  },
  {
    name: "Ashok Loganathan",
    role: "Founding Head of Engineering",
    bio: "Ex-Microsoft and Goldman Sachs // Built Core Microsoft Bing Systems // 20+ Years in AI and Engineering",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a240c169401d162eb425b95_team-05.jpg",
  },
  {
    name: "Anand Loganathan",
    role: "Founding Head of Platforms",
    bio: "Ex-Google and Microsoft // Led Google Chrome OS Enterprise // 18+ Years Building Enterprise Platforms",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a240c1d45841096e85c0792_team-04.jpg",
  },
  {
    name: "Christy Warren",
    role: "Founding Head of Operations",
    bio: "Ex-McKesson and Northrop Grumman // 14+ Years in Executive Operations",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a240c2b9238ab0bbd525da0_team-01.jpg",
  },
  {
    name: "Corey Hobbs",
    role: "Founding Principal Product Manager",
    bio: "Ex-GitHub, Adobe, Zoom, and Astronomer // Built GitHub Marketplace // 10+ Years in Developer Platforms",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a776e6ecdda46ac3d2cab12_team-07.jpg",
  },
  {
    name: "Halley Young, PhD",
    role: "Founding Applied AI Scientist",
    bio: "Ex-Google DeepMind and Microsoft AI // Penn PhD // Research in Controllable Generative AI",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a776ed23fc87e8931d975ab_team-08.jpg",
  },
  {
    name: "Pavel Gasanov",
    role: "Senior Software Engineer",
    bio: "14+ Years Building Enterprise Software // Built Fortune 500 and Million-User Systems",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a240c2754dbb1a98a91b5ac_team-02.jpg",
  },
  {
    name: "Tony Lu",
    role: "Senior GTM Engineer",
    bio: "Ex-C3 AI, Fractal, and Mu Sigma // 17+ Years in Enterprise Technology and AI",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a240cc16c87c45a3a904278_team-03.jpg",
  },
  {
    name: "John Jung",
    role: "Senior Software Engineer",
    bio: "Ex-Adobe and Walmart Tech // 10+ Years Building Enterprise Software",
    photo: "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a8b8de91621e066e9c4e39e_johncodex.png",
  },
];

const INVESTOR_LOGOS = [
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbae213e32476fe0ddd70_speedrin.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbad7b6113635fb5085a6_reign.png",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbac7c6c95b73e181f24d_pitchdrive.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbabe50737dcbcaa9e7cd_active-capital.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbab87d2619c3e2c1cd33_geek.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbaaff338ddaf9f9b5adc_converge.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dbaa07240986af8d8c026_%26%26logo.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dba916a8c4c864ca265cf_atlas.svg",
  "https://cdn.prod.website-files.com/6a1d868859200783f8e2fb41/6a1dba766fd583e3d4596afe_founders.svg",
];

const OPEN_ROLES = [
  {
    title: "Senior Enterprise Account Executive",
    location: "New York",
    summary:
      "You are our first dedicated closer, focused on enterprise deals and large accounts. This is a 0 to 1 role. You sell side by side with the Founder & CEO, who drives these deals with you, and with a GTM Engineer who builds the tooling behind the motion. The product is live, early enterprise customers are in production, and there are doors open that need closing. Your job is to turn those early wins into a repeatable process, then scale it.",
  },
  {
    title: "Principal Product Marketing Manager",
    location: "New York",
    summary:
      "You own how the market understands ZeroDrift and the enforcement category we created. Our buyers are technical and senior: Heads of AI, AI governance and risk leaders, CISOs, CTOs, and engineering leaders, alongside compliance teams and the C-suite at the most regulated firms in the world. Your job is to turn a deeply technical product into a story those buyers trust and repeat. You are ZeroDrift's cheerleader, the person who carries the narrative everywhere it needs to go. This is a hands-on, individual-contributor role. You will be our first marketing hire, working directly with the founder, with the ownership and equity upside that come with defining a category from day one.",
  },
  {
    title: "Senior Backend Engineer",
    location: "New York",
    summary:
      "You build the systems that let any app or AI agent ask ZeroDrift, in milliseconds, whether a message is allowed. You own how agents and developers connect to us, and the backend that keeps every rule current. This is a hands-on, individual-contributor role with real say over the architecture. You will be one of our first engineers, shaping the architecture of a new category, with the ownership and equity upside to match.",
  },
  {
    title: "Operations & Workplace Intern",
    location: "New York",
    summary:
      "You'll work side-by-side with our Head of Operations, helping keep the heartbeat of the company running. Your home base is making our in-office days run smoothly, but this is much more than office management: you'll take on rotating projects across sales, marketing, product, and research, and see how the whole company fits together. No two weeks will look the same. If you're highly organized, love solving problems, and are excited by the idea of wearing multiple hats, you'll make a real impact from day one, learn directly from experienced leaders, and grow alongside a fast-moving AI company.",
  },
];

export default function CompanyContent() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [progresses, setProgresses] = useState<number[]>(() =>
    TOC_ITEMS.map(() => 0)
  );
  const [openRole, setOpenRole] = useState<number | null>(0);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      const anchorY = window.innerHeight * 0.35;
      const next = TOC_ITEMS.map(() => 0);
      let active = 0;
      TOC_ITEMS.forEach((item, idx) => {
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
  }, []);

  return (
    <section className="w-full bg-[#222222] text-white py-20 md:py-28 px-5 md:px-10">
      <div className="max-w-[1380px] mx-auto grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12 lg:gap-16 items-start">
        {/* Sticky Left TOC Rail */}
        <aside className="hidden lg:block sticky top-32 pt-2">
          <nav className="relative flex flex-col">
            {TOC_ITEMS.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isPassed = idx < activeIdx;
              const isLast = idx === TOC_ITEMS.length - 1;
              return (
                <div key={item.id} className="relative flex flex-col">
                  <a
                    href={`#${item.id}`}
                    className="group flex items-baseline gap-3 py-1"
                  >
                    <span
                      className={`font-label text-[11px] font-medium ${isActive || isPassed ? "text-[#f3b23a]" : "text-white/35"
                        }`}
                    >
                      {item.code}
                    </span>
                    <span
                      className={`font-heading text-[17px] leading-snug transition-colors ${isActive
                        ? "text-white"
                        : isPassed
                          ? "text-white/75"
                          : "text-white/40 group-hover:text-white/75"
                        }`}
                    >
                      {item.label}
                    </span>
                  </a>
                  {!isLast && (
                    <div className="relative w-px h-[48px] ml-[9px] my-1 bg-white/15">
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

        {/* Right Content Column */}
        <div className="min-w-0 w-full space-y-28 md:space-y-36">
          {/* ===== //01 STORY ===== */}
          <div id="story" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Firewalls Block. ZeroDrift Enforces.
            </div>
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[50px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-6">
              Compliance was built to record violations. We built ZeroDrift to
              prevent them.
            </h2>
            <div className="space-y-4 text-[16.5px] leading-[1.62] text-white/60 mb-10">
              <p>
                Every regulated firm that got fined had a supervision system.
                Those systems record the violation after the message has already
                been sent.
              </p>
              <p>
                AI changes the speed and surface area of the problem. Agents,
                copilots, chatbots, and content systems generate thousands of
                regulated communications across every business surface, in real
                time.
              </p>
              <p>
                Every regulated enterprise will need a way to govern what AI
                says before it reaches the outside world. ZeroDrift is the
                runtime that makes that possible.
              </p>
            </div>

            {/* We Enforce Box */}
            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02] mb-12">
              <div className="relative rounded-[9px] border border-[#343434] bg-[#181818] p-7 md:p-9 overflow-hidden">
                {/* Smooth blurred amber glow orb */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-28 top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#f3b23a]/16 blur-[140px]"
                />
                {/* Ultra-fine SVG noise dither overlay to eliminate 8-bit gradient banding */}
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.055] mix-blend-overlay"
                >
                  <filter id="zd-dither-noise">
                    <feTurbulence
                      type="fractalNoise"
                      baseFrequency="0.85"
                      numOctaves="2"
                      stitchTiles="stitch"
                    />
                    <feColorMatrix type="saturate" values="0" />
                  </filter>
                  <rect width="100%" height="100%" filter="url(#zd-dither-noise)" />
                </svg>
                <div className="relative z-10">
                  <div className="font-label text-[10.5px] uppercase tracking-[0.08em] text-[#f3b23a] mb-2">
                    We Enforce
                  </div>
                  <h3 className="font-heading text-[28px] md:text-[34px] text-white font-normal mb-4">
                    Firewalls block. ZeroDrift enforces.
                  </h3>
                  <p className="text-[15.5px] leading-[1.65] text-white/65 max-w-[760px]">
                    You know what a firewall does: traffic in, traffic out, block
                    or allow. ZeroDrift is that, for AI. Except we don&apos;t just
                    block. We read every AI message against your policies and pass
                    it, rewrite it, block it, or escalate it. Before it&apos;s
                    sent. That&apos;s why we call it the Enforcement Runtime.
                  </p>
                </div>
              </div>
            </div>

            {/* Team pedigree logo grid (4 per row on dark grid with corner dots) */}
            <div
              className="relative border border-white/[0.08] bg-[#181818] p-8 md:p-10"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            >
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />

              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {PEDIGREE_LOGOS.map((src) => (
                  <div
                    key={src}
                    className="h-[78px] rounded-[6px] border border-white/[0.07] bg-[#1f1f1f]/95 hover:border-white/[0.14] transition-colors flex items-center justify-center px-6"
                  >
                    <img
                      src={src}
                      alt=""
                      className="max-h-[28px] max-w-[126px] object-contain opacity-65 hover:opacity-95 transition-opacity brightness-0 invert"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //02 TEAM ===== */}
          <div id="team" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Team
            </div>
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[50px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-4">
              The team building ZeroDrift.
            </h2>
            <p className="text-[16.5px] leading-[1.6] text-white/60 max-w-[600px] mb-10">
              A focused team working at the intersection of AI, compliance,
              security, and enterprise infrastructure.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEAM_MEMBERS.map((member) => (
                <div
                  key={member.name}
                  className="p-[6px] rounded-[12px] border border-white/[0.06] bg-white/[0.02] flex"
                >
                  <div className="w-full rounded-[8px] border border-[#343434] bg-[#1a1a1a] overflow-hidden flex flex-col">
                    <div className="px-4 py-2 border-b border-[#2e2e2e] font-label text-[9.5px] uppercase tracking-[0.07em] text-white/40">
                      ZeroDrift Team
                    </div>
                    <div className="aspect-[4/3.6] w-full bg-[#151515] overflow-hidden border-b border-[#2e2e2e]">
                      <img
                        src={member.photo}
                        alt={member.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="font-heading text-[22px] text-white leading-tight mb-1">
                          {member.name}
                        </div>
                        <div className="font-label text-[11px] text-[#f3b23a] mb-3">
                          {member.role}
                        </div>
                        <p className="font-label text-[11.5px] leading-[1.55] text-white/55">
                          {member.bio}
                        </p>
                      </div>
                      <a
                        href="https://www.linkedin.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2.5 text-[13.5px] font-medium text-white hover:opacity-90 transition-opacity w-fit"
                      >
                        <span>LinkedIn</span>
                        <span className="inline-flex items-center justify-center w-[20px] h-[20px] rounded-[5px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                          <svg
                            viewBox="0 0 12 12"
                            fill="none"
                            className="w-3 h-3"
                            aria-hidden="true"
                          >
                            <path
                              d="M9.875 5.86279L2.375 5.86279"
                              stroke="currentColor"
                              strokeWidth="1.35"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <path
                              d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                              stroke="currentColor"
                              strokeWidth="1.35"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ===== //03 INVESTORS ===== */}
          <div id="investors" className="scroll-mt-28">
            <div className="font-label text-[11px] uppercase tracking-[0.08em] text-[#f3b23a] mb-3">
              Investors
            </div>
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[50px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-10">
              Backed by leading AI venture funds.
            </h2>

            <div
              className="relative border border-white/[0.08] bg-[#181818] p-8 md:p-10"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)",
                backgroundSize: "14px 14px",
              }}
            >
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -top-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />
              <span aria-hidden="true" className="hidden lg:block absolute -left-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />
              <span aria-hidden="true" className="hidden lg:block absolute -right-[3px] -bottom-[3px] w-[5px] h-[5px] rounded-full bg-white/30" />

              <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                {INVESTOR_LOGOS.map((src) => (
                  <div
                    key={src}
                    className="h-[78px] rounded-[6px] border border-white/[0.07] bg-[#1f1f1f]/95 hover:border-white/[0.14] transition-colors flex items-center justify-center px-6"
                  >
                    <img
                      src={src}
                      alt=""
                      className="max-h-[30px] max-w-[132px] object-contain opacity-75 hover:opacity-100 transition-opacity"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* ===== //04 CAREERS / OPEN ROLES (Exact company#open-roles reference) ===== */}
          <div id="open-roles" className="scroll-mt-28">
            <h2 className="font-heading text-[36px] sm:text-[42px] md:text-[50px] leading-[1.06] tracking-[-0.02em] text-white font-normal mb-3">
              Open roles
            </h2>
            <p className="text-[16.5px] text-white/55 mb-10">
              We&apos;re hiring in New York.
            </p>

            <div className="p-[6px] rounded-[14px] border border-white/[0.06] bg-white/[0.02]">
              <div className="rounded-[9px] border border-[#343434] bg-[#1a1a1a] overflow-hidden">
                {/* Table Header */}
                <div className="px-6 py-4 bg-[#1f1f1f] border-b border-[#2e2e2e] flex items-center gap-2.5">
                  <img
                    src="https://cdn.prod.website-files.com/6a16d2a26330dc8d02325ee0/6a183d2c4c5deaf6efae0441_Lockup.svg"
                    alt=""
                    className="w-[16px] h-[16px] object-contain shrink-0"
                  />
                  <h3 className="font-heading text-[24px] text-white font-normal">
                    Open Roles
                  </h3>
                </div>
                <div className="h-[10px] w-full border-b border-[#2e2e2e] bg-[#161616]/60" />

                <div className="divide-y divide-[#2e2e2e]">
                  {OPEN_ROLES.map((role, idx) => {
                    const isOpen = openRole === idx;
                    return (
                      <div key={role.title} className="bg-[#1a1a1a]">
                        {/* 3-col ruled header row */}
                        <div className="grid grid-cols-1 md:grid-cols-[1fr_180px_140px] divide-y md:divide-y-0 md:divide-x divide-[#2e2e2e]">
                          <button
                            type="button"
                            onClick={() => setOpenRole(isOpen ? null : idx)}
                            className="px-6 py-4 flex items-center gap-3 text-left hover:bg-white/[0.02] transition-colors"
                          >
                            <span className="text-[#f3b23a] font-label text-[12px] shrink-0">
                              →
                            </span>
                            <span className="font-heading text-[21px] text-white/95 font-normal">
                              {role.title}
                            </span>
                          </button>

                          <div className="px-6 py-4 flex items-center font-label text-[12.5px] text-white/55">
                            {role.location}
                          </div>

                          <div className="px-5 py-3.5 flex items-center justify-between md:justify-center gap-3">
                            <a
                              href="mailto:careers@zerodrift.com"
                              className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-white hover:opacity-90 transition-opacity"
                            >
                              <span>Apply</span>
                              <span className="inline-flex items-center justify-center w-[18px] h-[18px] rounded-[4px] bg-[#ff7114] text-black shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                                <svg
                                  viewBox="0 0 12 12"
                                  fill="none"
                                  className="w-2.5 h-2.5"
                                  aria-hidden="true"
                                >
                                  <path
                                    d="M9.875 5.86279L2.375 5.86279"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                  <path
                                    d="M6.8501 2.8505L9.8751 5.8625L6.8501 8.875"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </a>
                            <button
                              type="button"
                              aria-label={isOpen ? "Collapse role" : "Expand role"}
                              onClick={() => setOpenRole(isOpen ? null : idx)}
                              className={`text-[#f3b23a] inline-block text-[16px] leading-none transition-transform duration-300 ease-out ${isOpen ? "rotate-45" : "rotate-0"
                                }`}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        {/* Smooth full-width description panel */}
                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                            }`}
                        >
                          <div className="overflow-hidden">
                            <div className="px-6 py-5 border-t border-[#262626] bg-[#171717]">
                              <p className="text-[14.5px] leading-[1.65] text-white/65">
                                {role.summary}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
