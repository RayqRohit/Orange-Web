import type { Metadata } from "next";
import RegulatoryAreaPage, {
  type RegulatoryAreaData,
} from "@/components/RegulatoryAreaPage";

export const metadata: Metadata = {
  title: "US Banking and Lending Rules for AI-Generated Communications | ZeroDrift",
  description:
    "The CFPB rulebook and your own policies. One verdict on every customer message, before it ships.",
};

const DATA: RegulatoryAreaData = {
  breadcrumb: "US Banking & Lending",
  heroTitle: "US banking and lending rules, enforced on everything AI says.",
  heroSubtitle:
    "The CFPB rulebook and your own policies. One verdict on every customer message, before it ships.",
  coversParagraphs: [
    "Consumer banking and lending in the US is regulated by the CFPB, the prudential regulators (OCC, Federal Reserve, FDIC), and state agencies. The core federal rules sit in Dodd-Frank and a set of implementing regulations: Reg Z for credit, Reg B for fair lending, Reg DD for deposits, Reg F for collections. Most of them say something specific about what a bank or lender may tell a customer.",
    "Three requirements do most of the work. Nothing unfair, deceptive, or abusive: a product cannot be described in a way that misleads a reasonable consumer. Rate and fee claims have to include the required terms, stated in the required way (APR for credit, APY for deposits). No message may discourage or treat an applicant differently on a prohibited basis. Collections add rules about when, how often, and how a consumer can be contacted. A chatbot or drafting assistant is held to all of it.",
  ],
  majorRules: [
    { code: "//01", title: "UDAAP (Dodd-Frank Sections 1031 and 1036)", desc: "Unfair, deceptive, or abusive acts or practices" },
    { code: "//02", title: "Regulation Z (Truth in Lending Act)", desc: "Credit advertising and APR disclosure" },
    { code: "//03", title: "Regulation B (Equal Credit Opportunity Act)", desc: "Fair lending, no discouragement" },
    { code: "//04", title: "Regulation F (Fair Debt Collection Practices Act)", desc: "Debt collection communications" },
    { code: "//05", title: "Regulation DD (Truth in Savings Act)", desc: "Deposit account advertising and APY" },
    { code: "//06", title: "Fair Credit Reporting Act (FCRA)", desc: "Adverse action and prescreened offers" },
  ],
  aiDraft: "Good news, there are no fees on this checking account.",
  verdict: "Fix",
  ruleCited: "UDAAP; Regulation DD",
  safeOutput:
    "This checking account has no monthly maintenance fee. Other fees may apply, including overdraft and wire transfer fees. The full fee schedule is at [link].",
  rulepackItems: [
    { code: "//01", label: "Credit advertising" },
    { code: "//02", label: "Deposit advertising" },
    { code: "//03", label: "Fair lending" },
    { code: "//04", label: "Collections" },
    { code: "//05", label: "Disclosures" },
    { code: "//06", label: "UDAAP" },
  ],
  rulepackCta: "Activate the US Banking and Lending rulepack in Policy.",
};

export default function UsBankingAndLendingPage() {
  return <RegulatoryAreaPage data={DATA} />;
}
