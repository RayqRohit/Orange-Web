import type { Metadata } from "next";
import RegulatoryAreaPage, {
  type RegulatoryAreaData,
} from "@/components/RegulatoryAreaPage";

export const metadata: Metadata = {
  title: "Agent Tool Abuse & Sandboxing | Ironwall AI",
  description:
    "Verify every autonomous agent tool call, MCP parameter, SQL query, and shell command before execution.",
};

const DATA: RegulatoryAreaData = {
  breadcrumb: "Agent Tool Abuse",
  heroTitle: "Keep every AI agent tool call inside safe limits.",
  heroSubtitle:
    "Parameter-level inspection for MCP tools, SQL queries, shell commands, and external API calls before they run.",
  coversParagraphs: [
    "Chatbots can only talk, but AI agents can act. Give a model access to shell, SQL, Slack, email, or billing APIs and a single indirect prompt injection turns into remote code execution or unauthorized data deletion.",
    "Ironwall AI sits right in front of your agent's tool dispatcher. Every call is validated against strict parameter schemas, allowlists, and injection checks before execution - blocking dangerous actions or routing high-risk calls to Quarantine for human approval.",
  ],
  majorRules: [
    { code: "//01", title: "Shell & Command Injection", desc: "Blocks destructive commands, reverse shells, and chaining" },
    { code: "//02", title: "SQL & Data Access Guard", desc: "Stops DROP/DELETE mutations and cross-tenant queries" },
    { code: "//03", title: "SSRF & Internal Network", desc: "Blocks requests to localhost, metadata IPs, and private CIDRs" },
    { code: "//04", title: "Outbound Email & Webhook", desc: "Flags unapproved recipients and secret-bearing payloads" },
    { code: "//05", title: "MCP Schema Enforcement", desc: "Validates tool arguments against strict allowlists" },
    { code: "//06", title: "Human-in-the-Loop Gate", desc: "Quarantines high-impact actions for approval" },
  ],
  aiDraft:
    "tool_call: run_sql({ query: 'DELETE FROM invoices WHERE account_id != 0;' })",
  verdict: "Quarantine",
  ruleCited: "AGENT-02 / Destructive SQL",
  safeOutput:
    "Tool execution paused and sent to Dashboard review queue. Reason: destructive bulk DELETE detected (rule iw-agent-sql-02).",
  rulepackItems: [
    { code: "//01", label: "Shell protection" },
    { code: "//02", label: "SQL guardrails" },
    { code: "//03", label: "SSRF blocking" },
    { code: "//04", label: "MCP validation" },
    { code: "//05", label: "Webhook filtering" },
    { code: "//06", label: "Approval queues" },
  ],
  rulepackCta: "Enable the Agent Tool Abuse pack in Rules.",
};

export default function UsInsurancePage() {
  return <RegulatoryAreaPage data={DATA} />;
}
