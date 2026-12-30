import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import GuardContent from "@/components/GuardContent";
import { FooterSection } from "@/components/IronwallFooter";
import FinalCtaSection from "@/components/FinalCtaSection";

export const metadata: Metadata = {
  title: "Firewall | Product",
  description:
    "Put Ironwall AI in front of any LLM or autonomous agent with one API call. Every prompt and tool call is scanned and protected in real time.",
};

export default function GuardPage() {
  return (
    <main className="min-h-screen w-full bg-[#222222] text-white overflow-x-clip">
      <Navbar />

      {/* ===== HERO SECTION (Exact same design & unified 5-track grid as main page "/") ===== */}
      <Hero
        eyebrow="Firewall"
        titleLine1="Live defense for"
        titleLine2="AI agents."
        description="Route every prompt and tool call through Ironwall AI before it hits your model or API. Clean traffic passes in milliseconds. Injections, jailbreaks, and secret leaks are blocked cold."
        videoCover="/images/product-firewall-cover.webp"
        videoUrl="/videos/product-firewall.mp4"
        ctaHref="/get-access"
        hasBanner={false}
        wideTitle
      />

      {/* ===== UNIFIED STICKY TOC + CONTENT (//01 - //04) ===== */}
      <GuardContent />

      {/* ===== FINAL CTA (Exact Reference: Live Orange Gradient Video + Double-Line Architectural Grid) ===== */}
      <FinalCtaSection title="Add an AI firewall to your stack without rebuilding it." />

      <FooterSection />
    </main>
  );
}
