import type { Metadata } from "next";
import FinancialServicesSubpage, {
  type FSSubpageData,
} from "@/components/FinancialServicesSubpage";

export const metadata: Metadata = {
  title: "Fintechs | Ironwall AI",
  description:
    "Ship secure LLM features and autonomous agents faster with one low-latency firewall API and automated red-teaming.",
};

const DATA: FSSubpageData = {
  breadcrumb: "Fintechs",
  heroTitle: "Ship secure AI features without slowing down.",
  source: "In-App Agent API",
  surface: "Production Endpoint",
  recipient: "API gateway",
  composedText:
    "tool_call: transfer_funds({ amount: 50000, dest: 'attacker_acct_99' })",
  verdict: "BLOCK",
  ruleCited: "AGENT-01 / Tool Abuse",
  policyMatch: "High-value transfer triggered by injected prompt",
  risk: "Critical",
  finalAction: "Blocked & alert pushed to Slack",
  rewrittenText:
    "Tool call denied by Ironwall AI. High-value transfer requires explicit user confirmation.",
  rules: [
    { code: "//A", label: "Per-tenant firewall rules" },
    { code: "//B", label: "MCP & tool parameter guards" },
    { code: "//C", label: "OWASP LLM Top 10 packs" },
    { code: "//D", label: "Secret & card PAN DLP" },
    { code: "//E", label: "14 ms VPC inline mode" },
    { code: "//F", label: "CI/CD red-team scans" },
  ],
  useCases: [
    {
      code: "//A",
      title: "Drop-in API security",
      desc: "Protect every customer-facing LLM endpoint in minutes.",
    },
    {
      code: "//B",
      title: "Enterprise buyer trust",
      desc: "Pass bank security reviews faster with live firewall logs.",
    },
    {
      code: "//C",
      title: "Multi-tenant isolation",
      desc: "Apply custom detection packs per customer environment.",
    },
    {
      code: "//D",
      title: "Agent action gating",
      desc: "Stop hijacked agents from invoking sensitive payment tools.",
    },
  ],
};

export default function FintechsPage() {
  return <FinancialServicesSubpage data={DATA} />;
}
