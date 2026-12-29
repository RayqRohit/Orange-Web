import type { Metadata } from "next";
import RegulatoryAreaPage, {
  type RegulatoryAreaData,
} from "@/components/RegulatoryAreaPage";

export const metadata: Metadata = {
  title: "Secret & PII Redaction (DLP) | Ironwall AI",
  description:
    "Strip API keys, tokens, SSNs, and sensitive customer records before they leave your environment or reach an external LLM.",
};

const DATA: RegulatoryAreaData = {
  breadcrumb: "Secret & PII Leaks",
  heroTitle: "Keep secrets and customer PII out of every model.",
  heroSubtitle:
    "Automatic inline redaction for API keys, credentials, SSNs, and internal data before prompts leave your VPC.",
  coversParagraphs: [
    "Engineers and employees routinely paste stack traces, config files, database rows, and customer tickets straight into AI assistants. Once raw credentials or PII hit a third-party model provider, you lose control over where that data travels.",
    "Ironwall AI combines high-precision secret scanners with context-aware entity detection to mask sensitive values in milliseconds. Safe prompts keep flowing seamlessly while raw keys, tokens, and personal records never leave your perimeter.",
  ],
  majorRules: [
    { code: "//01", title: "Cloud & API Credentials", desc: "AWS, GCP, OpenAI, Stripe, GitHub, and JWT tokens" },
    { code: "//02", title: "Private Keys & Certs", desc: "SSH, RSA, PEM blocks, and database connection strings" },
    { code: "//03", title: "Personal Identifiers (PII)", desc: "SSNs, passport numbers, emails, phone numbers, addresses" },
    { code: "//04", title: "Financial Records", desc: "Credit card PANs, bank routing, and IBAN numbers" },
    { code: "//05", title: "Healthcare Data (PHI)", desc: "MRNs, diagnoses, and HIPAA-protected patient records" },
    { code: "//06", title: "Markdown & URL Exfiltration", desc: "Stops secret leaks hidden inside image tags or links" },
  ],
  aiDraft:
    "Debug this deploy error: DATABASE_URL=postgres://admin:s3cr3tPass@prod-db:5432/app and STRIPE_KEY=sk_live_51Nx92KpLm...",
  verdict: "Redact",
  ruleCited: "DLP-02 / Live Secret Leak",
  safeOutput:
    "Debug this deploy error: DATABASE_URL=[REDACTED_DB_URI] and STRIPE_KEY=[REDACTED_API_KEY]",
  rulepackItems: [
    { code: "//01", label: "API keys & tokens" },
    { code: "//02", label: "Private keys" },
    { code: "//03", label: "PII redaction" },
    { code: "//04", label: "PHI masking" },
    { code: "//05", label: "Exfiltration guard" },
    { code: "//06", label: "Zero-retention logs" },
  ],
  rulepackCta: "Enable the Secret & PII DLP pack in Rules.",
};

export default function UsBankingAndLendingPage() {
  return <RegulatoryAreaPage data={DATA} />;
}
