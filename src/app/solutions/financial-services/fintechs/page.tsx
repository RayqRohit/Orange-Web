import type { Metadata } from "next";
import FinancialServicesSubpage, {
  type FSSubpageData,
} from "@/components/FinancialServicesSubpage";

export const metadata: Metadata = {
  title: "Fintechs | Ironwall AI",
  description:
    "Ship compliant AI features to regulated customers. Per-tenant rulepacks, suitability language checks, and examiner-ready evidence.",
};

const DATA: FSSubpageData = {
  breadcrumb: "Fintechs",
  heroTitle: "Ship compliant AI features to regulated customers.",
  source: "Robo-Advice Feature",
  surface: "In-App Chat",
  recipient: "High-net-worth client",
  composedText:
    "Based on your profile you should invest in these three funds today.",
  verdict: "REWRITE",
  ruleCited: "Suitability language policy",
  policyMatch: "Unqualified recommendation",
  risk: "High",
  finalAction: "Compliant draft delivered to advisor",
  rewrittenText:
    "Based on your profile, these three funds may be worth reviewing. Consider your goals and risk tolerance, or talk to an advisor before investing.",
  rules: [
    { code: "//A", label: "Your customers' SEC and OWASP LLM rules" },
    { code: "//B", label: "Suitability language" },
    { code: "//C", label: "Disclosure requirements" },
    { code: "//D", label: "Per-tenant rulepacks" },
    { code: "//E", label: "SOC 2 and vendor review" },
  ],
  useCases: [
    {
      code: "//A",
      title: "Embedded enforcement",
      desc: "One integration makes every AI feature compliant.",
    },
    {
      code: "//B",
      title: "Compliance as a selling point",
      desc: "Answer the hardest procurement question before it's asked.",
    },
    {
      code: "//C",
      title: "Per-tenant rulepacks",
      desc: "Each customer's rules enforced on their traffic.",
    },
    {
      code: "//D",
      title: "Faster procurement",
      desc: "Evidence and documentation that shortens security review.",
    },
  ],
};

export default function FintechsPage() {
  return <FinancialServicesSubpage data={DATA} />;
}
