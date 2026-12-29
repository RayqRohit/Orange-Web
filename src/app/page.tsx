import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import InvestorsAndRuntime from "@/components/InvestorsAndRuntime";
import PlatformTabs from "@/components/PlatformTabs";
import AnchorAndIndustries from "@/components/AnchorAndIndustries";
import DevXTrustFooter from "@/components/DevXTrustFooter";

export const metadata: Metadata = {
  title: {
    absolute: "Ironwall AI | AI Security",
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen w-full">
      <Navbar />
      <Hero />
      <InvestorsAndRuntime />
      <PlatformTabs />
      <AnchorAndIndustries />
      <DevXTrustFooter />
    </main>
  );
}
