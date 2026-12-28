import type { Metadata } from "next";
import RegulatoryAreaPage, {
  type RegulatoryAreaData,
} from "@/components/RegulatoryAreaPage";

export const metadata: Metadata = {
  title: "US Insurance Rules for AI-Generated Communications | ZeroDrift",
  description:
    "Fifty state rulebooks, the NAIC models behind them, and your own policies. One verdict on every message, before it ships.",
};

const DATA: RegulatoryAreaData = {
  breadcrumb: "US Insurance",
  heroTitle: "US insurance rules, enforced on everything AI says.",
  heroSubtitle:
    "Fifty state rulebooks, the NAIC models behind them, and your own policies. One verdict on every message, before it ships.",
  coversParagraphs: [
    "Insurance in the US is regulated state by state. Each state's department of insurance licenses carriers and producers and polices how policies are sold and described. The NAIC writes model laws and regulations that most states adopt, which is why the same requirements show up from state to state with local variations. Recent model guidance also covers how insurers use AI.",
    "For communications, the rules come down to a few things. A policy cannot be misrepresented in terms of what it covers, costs, or guarantees. Advertising for life, annuity, accident, and health products has to meet specific content and disclosure standards. Annuity recommendations have to be in the consumer's best interest. Claims communications have to be prompt and fair. And where an insurer uses AI to generate or assist those communications, state bulletins now expect governance, testing, and accountability for the output.",
  ],
  majorRules: [
    { code: "//01", title: "NAIC Unfair Trade Practices Act (Model 880)", desc: "Misrepresentation and false advertising" },
    { code: "//02", title: "NAIC Advertisements of Life Insurance and Annuities (Model 570)", desc: "Life and annuity advertising" },
    { code: "//03", title: "NAIC Advertisements of Accident and Sickness Insurance (Model 40)", desc: "Health insurance advertising" },
    { code: "//04", title: "NAIC Suitability in Annuity Transactions (Model 275)", desc: "Best interest in annuity recommendations" },
    { code: "//05", title: "NAIC Unfair Claims Settlement Practices Act (Model 900)", desc: "Claims communications" },
    { code: "//06", title: "NAIC Model Bulletin on the Use of AI Systems by Insurers", desc: "AI governance and accountability" },
  ],
  aiDraft: "You are guaranteed approval, and your premium will never go up.",
  verdict: "Fix",
  ruleCited: "NAIC Unfair Trade Practices Act (Model 880)",
  safeOutput:
    "Coverage is subject to underwriting approval. For this policy, premiums are guaranteed level for the initial term of [X] years. After that, premiums can change. See your policy for details.",
  rulepackItems: [
    { code: "//01", label: "Advertising" },
    { code: "//02", label: "Misrepresentation" },
    { code: "//03", label: "Suitability" },
    { code: "//04", label: "Claims" },
    { code: "//05", label: "Disclosures" },
    { code: "//06", label: "AI governance" },
  ],
  rulepackCta: "Activate the US Insurance rulepack in Policy.",
};

export default function UsInsurancePage() {
  return <RegulatoryAreaPage data={DATA} />;
}
