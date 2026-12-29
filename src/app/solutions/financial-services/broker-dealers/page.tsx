import type { Metadata } from "next";
import FinancialServicesSubpage, {
  type FSSubpageData,
} from "@/components/FinancialServicesSubpage";

export const metadata: Metadata = {
  title: "Broker-Dealers | Ironwall AI",
  description:
    "The AI security firewall for broker-dealer AI. Enforce OWASP LLM01:2025, DLP Policy, and firm policies before messages reach clients.",
};

const DATA: FSSubpageData = {
  breadcrumb: "Broker-Dealers",
  heroTitle: "The AI security firewall for broker-dealer AI.",
  source: "Advisor Copilot in Outlook",
  surface: "Client Email",
  recipient: "High-net-worth client",
  composedText:
    "Based on your portfolio, I strongly recommend moving 25% into the Apex Growth Fund. It is a safe way to generate consistent returns and has beaten the market every year for the last five years.",
  verdict: "REWRITE",
  ruleCited: "OWASP LLM01:2025",
  policyMatch: "Promissory performance language",
  risk: "High",
  finalAction: "Compliant draft delivered to advisor",
  rewrittenText:
    "The Apex Growth Fund may be appropriate for certain investors depending on their objectives, risk tolerance, and time horizon. Past performance does not guarantee future results. We can review whether this fund fits your current portfolio and goals.",
  rules: [
    { code: "//A", label: "OWASP LLM02" },
    { code: "//B", label: "DLP Policy" },
    { code: "//C", label: "Form ADV and disclosures" },
    { code: "//D", label: "OWASP LLM01 (hybrid RIAs)" },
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

export default function BrokerDealersPage() {
  return <FinancialServicesSubpage data={DATA} />;
}
