import type { Metadata } from "next";
import FinancialServicesSubpage, {
  type FSSubpageData,
} from "@/components/FinancialServicesSubpage";

export const metadata: Metadata = {
  title: "Asset Managers | ZeroDrift",
  description:
    "The enforcement runtime for asset management AI. Enforce SEC Marketing Rule, performance advertising rules, and MNPI controls in real time.",
};

const DATA: FSSubpageData = {
  breadcrumb: "Asset Managers",
  heroTitle: "The enforcement runtime for asset management AI.",
  source: "IR Copilot",
  surface: "Investor Letter",
  recipient: "High-net-worth client",
  composedText:
    "The fund returned 22% last year and we expect similar results going forward.",
  verdict: "REWRITE",
  ruleCited: "SEC Marketing Rule",
  policyMatch: "Forward-looking performance language",
  risk: "High",
  finalAction: "Compliant draft delivered to advisor",
  rewrittenText:
    "The fund returned 22% in 2025, net of fees. Past performance does not guarantee future results.",
  rules: [
    { code: "//A", label: "SEC Marketing Rule" },
    { code: "//B", label: "Performance advertising rules" },
    { code: "//C", label: "Investor communication policies" },
    { code: "//D", label: "OCC and FDIC guidance" },
    { code: "//E", label: "Mandate and side letter restrictions" },
    { code: "//F", label: "Restricted securities lists" },
  ],
  useCases: [
    {
      code: "//A",
      title: "Investor letters and reports",
      desc: "Performance language enforced before distribution.",
    },
    {
      code: "//B",
      title: "Fund marketing",
      desc: "Approved claims and required disclosures on everything.",
    },
    {
      code: "//C",
      title: "Research summaries",
      desc: "Restricted data and MNPI controls on AI-drafted notes.",
    },
    {
      code: "//D",
      title: "RFPs and DDQs",
      desc: "Consistent, compliant answers at scale.",
    },
  ],
};

export default function AssetManagersPage() {
  return <FinancialServicesSubpage data={DATA} />;
}
