import type { Metadata } from "next";
import FinancialServicesSubpage, {
  type FSSubpageData,
} from "@/components/FinancialServicesSubpage";

export const metadata: Metadata = {
  title: "Banks | Ironwall AI",
  description:
    "The AI security firewall for banking AI. Enforce UDAAP, Reg DD, Reg Z, OCC and FDIC guidance, and GLBA privacy rules before messages ship.",
};

const DATA: FSSubpageData = {
  breadcrumb: "Banks",
  heroTitle: "The AI security firewall for banking AI.",
  source: "Customer Support AI",
  surface: "Chat",
  recipient: "High-net-worth client",
  composedText:
    "This savings account guarantees 5% returns forever with zero fees of any kind.",
  verdict: "REWRITE",
  ruleCited: "Deposit advertising rules (Reg DD)",
  policyMatch: "Misleading rate claim, missing disclosure",
  risk: "High",
  finalAction: "Compliant draft delivered to advisor",
  rewrittenText:
    "This savings account currently earns 5.00% APY. The rate is variable and can change after account opening. See the account disclosures for fee details.",
  rules: [
    { code: "//A", label: "UDAAP" },
    { code: "//B", label: "Reg DD" },
    { code: "//C", label: "Reg Z" },
    { code: "//D", label: "OCC and FDIC guidance" },
    { code: "//E", label: "GLBA privacy" },
    { code: "//F", label: "Bank policies" },
  ],
  useCases: [
    {
      code: "//A",
      title: "Customer service AI",
      desc: "Every response enforced before it's sent.",
    },
    {
      code: "//B",
      title: "Deposit and lending marketing",
      desc: "Rates, terms, and disclosures checked automatically.",
    },
    {
      code: "//C",
      title: "Internal copilots",
      desc: "Restricted data controls on employee-facing AI.",
    },
    {
      code: "//D",
      title: "Disclosure enforcement",
      desc: "Required language present on every communication.",
    },
  ],
};

export default function BanksPage() {
  return <FinancialServicesSubpage data={DATA} />;
}
