import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InvestorsAndRuntime from "@/components/InvestorsAndRuntime";
import PlatformTabs from "@/components/PlatformTabs";
import SentinelAndIndustries from "@/components/SentinelAndIndustries";
import IronwallFooter from "@/components/IronwallFooter";
import HomeAnimations from "@/components/HomeAnimations";

export const metadata: Metadata = {
  title: {
    absolute: "Ironwall AI | AI Security",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen w-full">
      <HomeAnimations />
      <Navbar />
      <Hero />
      <InvestorsAndRuntime />
      <PlatformTabs />
      <SentinelAndIndustries />
      <IronwallFooter />
    </main>
  );
}
