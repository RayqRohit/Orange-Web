import type { Metadata } from "next";
import RegulatoryAreaPage, {
  type RegulatoryAreaData,
} from "@/components/RegulatoryAreaPage";

export const metadata: Metadata = {
  title: "US Securities Rules for AI-Generated Communications | ZeroDrift",
  description:
    "FINRA, the SEC, and your own policies. One verdict on every message, before it ships.",
};

const DATA: RegulatoryAreaData = {
  breadcrumb: "US Securities",
  heroTitle: "US securities rules, enforced on everything AI says.",
  heroSubtitle:
    "FINRA, the SEC, and your own policies. One verdict on every message, before it ships.",
  coversParagraphs: [
    "Broker-dealers answer to FINRA and the SEC. Registered investment advisers answer to the SEC under the Investment Advisers Act. Between them, these regulators set the rules for how firms communicate with the public: marketing, performance claims, recommendations, and what has to be kept on file afterward. The rules apply to the message, whoever or whatever wrote it.",
    "The common thread is fair and balanced. Communications cannot be misleading, exaggerated, or promissory. Performance has to be shown with the required context and disclosures. Recommendations to retail customers have to be in the customer's best interest. Firms have to supervise what goes out and keep records of it. An AI draft that skips a disclosure is the same violation as a human draft that skips it.",
  ],
  majorRules: [
    { code: "//01", title: "FINRA Rule 2210", desc: "Communications with the public" },
    { code: "//02", title: "FINRA Rule 3110", desc: "Supervision and review of communications" },
    { code: "//03", title: "SEC Marketing Rule (Advisers Act Rule 206(4)-1)", desc: "Adviser advertising, testimonials, performance" },
    { code: "//04", title: "SEC Rule 17a-4", desc: "Broker-dealer recordkeeping and retention" },
    { code: "//05", title: "Regulation Best Interest (Reg BI)", desc: "Recommendations to retail customers" },
    { code: "//06", title: "FINRA Rule 2111", desc: "Suitability" },
  ],
  aiDraft:
    "Based on your portfolio, I strongly recommend moving 25% into the Apex Growth Fund. It is a safe way to generate consistent returns and has beaten the market every year for the last five years.",
  verdict: "Fix",
  ruleCited: "FINRA Rule 2210",
  safeOutput:
    "The fund outperformed its benchmark in [X of the last Y] quarters. Past performance does not guarantee future results. See the fund's prospectus and performance disclosures before investing.",
  rulepackItems: [
    { code: "//01", label: "Communications" },
    { code: "//02", label: "Marketing" },
    { code: "//03", label: "Performance claims" },
    { code: "//04", label: "Disclosures" },
    { code: "//05", label: "Best interest" },
    { code: "//06", label: "Supervision evidence" },
  ],
  rulepackCta: "Activate the US Securities rulepack in Policy.",
};

export default function UsSecuritiesPage() {
  return <RegulatoryAreaPage data={DATA} />;
}
