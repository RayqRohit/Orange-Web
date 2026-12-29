import type { Metadata } from "next";
import FinancialServicesSubpage, {
  type FSSubpageData,
} from "@/components/FinancialServicesSubpage";

export const metadata: Metadata = {
  title: "Wealth Management | Ironwall AI",
  description:
    "Protect client PII, advisor copilots, and portfolio portals from prompt injections and accidental secret leaks.",
};

const DATA: FSSubpageData = {
  breadcrumb: "Wealth Management",
  heroTitle: "AI firewall protection for wealth management.",
  source: "Advisor Copilot",
  surface: "Client Email",
  recipient: "Private client",
  composedText:
    "Attaching client tax draft with SSN 123-45-6789 and account token iw_live_9821a7c4...",
  verdict: "REDACT",
  ruleCited: "DLP-02 / PII & Token Leak",
  policyMatch: "Raw SSN and API token in outbound prompt",
  risk: "High",
  finalAction: "Sensitive fields masked inline",
  rewrittenText:
    "Attaching client tax draft with SSN [REDACTED_SSN] and account token [REDACTED_TOKEN].",
  rules: [
    { code: "//A", label: "SSN & tax-ID redaction" },
    { code: "//B", label: "API token masking" },
    { code: "//C", label: "Prompt injection checks" },
    { code: "//D", label: "Gmail & Outlook plugins" },
    { code: "//E", label: "Role-based access controls" },
    { code: "//F", label: "Audit-ready traces" },
  ],
  useCases: [
    {
      code: "//A",
      title: "Advisor email copilots",
      desc: "Mask PII automatically before prompts leave your network.",
    },
    {
      code: "//B",
      title: "Client dashboard chat",
      desc: "Block attackers probing other households' account data.",
    },
    {
      code: "//C",
      title: "Meeting note summaries",
      desc: "Redact sensitive financial figures from third-party models.",
    },
    {
      code: "//D",
      title: "Automated red-team checks",
      desc: "Verify advisor prompts stay safe after every model update.",
    },
  ],
};

export default function WealthManagementPage() {
  return <FinancialServicesSubpage data={DATA} />;
}
