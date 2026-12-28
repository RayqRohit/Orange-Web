import type { Metadata } from "next";
import FinancialServicesSubpage, {
  type FSSubpageData,
} from "@/components/FinancialServicesSubpage";

export const metadata: Metadata = {
  title: "Wealth Management | ZeroDrift",
  description:
    "The enforcement runtime for wealth management AI. Enforce SEC Marketing Rule, Reg BI, Form ADV disclosures, and firm policies in real time.",
};

const DATA: FSSubpageData = {
  breadcrumb: "Wealth Management",
  heroTitle: "The enforcement runtime for wealth management AI.",
  source: "Advisor Copilot in Gmail",
  surface: "Client Email",
  recipient: "High-net-worth client",
  composedText:
    "Our balanced strategy has never lost money over any five-year period, so this is a safe place for your retirement savings.",
  verdict: "REWRITE",
  ruleCited: "SEC Marketing Rule",
  policyMatch: "Performance guarantee language",
  risk: "High",
  finalAction: "Compliant draft delivered to advisor",
  rewrittenText:
    "Our balanced strategy is designed to manage risk over longer periods. Past performance does not guarantee future results. Let's review whether it fits your retirement goals and risk tolerance.",
  rules: [
    { code: "//A", label: "SEC Marketing Rule" },
    { code: "//B", label: "Reg BI" },
    { code: "//C", label: "Form ADV and disclosures" },
    { code: "//D", label: "FINRA 2210 (hybrid RIAs)" },
    { code: "//E", label: "State RIA rules" },
    { code: "//F", label: "Firm policies" },
  ],
  useCases: [
    {
      code: "//A",
      title: "Advisor copilots",
      desc: "Catch risky drafts before they reach clients.",
    },
    {
      code: "//B",
      title: "Client portals and chatbots",
      desc: "Enforce every client-facing response.",
    },
    {
      code: "//C",
      title: "Performance marketing",
      desc: "Approved language on every campaign and page.",
    },
    {
      code: "//D",
      title: "Reviews and summaries",
      desc: "Govern AI-drafted meeting notes and client summaries.",
    },
  ],
};

export default function WealthManagementPage() {
  return <FinancialServicesSubpage data={DATA} />;
}
