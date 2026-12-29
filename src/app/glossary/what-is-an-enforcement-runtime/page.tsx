import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What is an AI Firewall Runtime? | Ironwall AI",
  description:
    "An AI firewall runtime sits inline between your applications and LLMs to block prompt injections, redact secrets, and govern tool calls before execution.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "AI Firewall Runtime",
  heroTitle: "What is an AI Firewall Runtime?",
  heroSubtitle:
    "How inline runtime security inspects every prompt, RAG chunk, and tool call before execution.",
  defTitle: "What is an AI Firewall Runtime?",
  defBody:
    "An AI firewall runtime is low-latency infrastructure that sits directly in the request path of LLMs and agents, inspecting every prompt, retrieved document, model output, and tool call in real time. Rather than logging incidents after a leak or hijack happens, it returns one deterministic verdict - Allow, Redact, Block, or Quarantine - and records a full trace before anything risky reaches a user or internal system.",
  howEyebrow: "How it works",
  howHeading: "Four verdicts. Every request, in milliseconds.",
  howSteps: [
    {
      code: "//A",
      title: "Allow",
      desc: "Clean prompts, safe outputs, and valid tool calls pass straight through with minimal latency.",
    },
    {
      code: "//B",
      title: "Redact",
      desc: "API keys, tokens, SSNs, and PII are stripped automatically before hitting external models.",
    },
    {
      code: "//C",
      title: "Block",
      desc: "Prompt injections, jailbreaks, and data exfiltration attempts are stopped immediately.",
    },
    {
      code: "//D",
      title: "Quarantine",
      desc: "Suspicious edge cases and high-risk tool calls are held for security team review.",
    },
  ],
  howNote:
    "Sentinel 3.0 evaluates every request against your active OWASP and DLP rules in under 15 ms inside your VPC or 85 ms over our hosted API.",
  notEyebrow: "What it is not",
  notHeading: "Adjacent tools, and where they stop.",
  notItems: [
    {
      code: "//A",
      title: "Static regex filters",
      desc: "Simple keyword lists miss paraphrased, multi-turn, and Base64-encoded attacks.",
    },
    {
      code: "//B",
      title: "Post-hoc logging",
      desc: "Observability tells you a secret leaked after the fact, not before.",
    },
    {
      code: "//C",
      title: "Rate limiters",
      desc: "Throttling slows abuse volume, but does not inspect prompt intent.",
    },
    {
      code: "//D",
      title: "System prompts alone",
      desc: "Instructions inside a prompt can always be overridden by untrusted user or RAG input.",
    },
  ],
  whyLabel: "Why now",
  whyHeading: "Attack surfaces grew faster than manual review.",
  whyStats: [
    {
      value: "96.4%",
      desc: "Detection rate achieved by Sentinel 3.0 across 40+ prompt-injection, jailbreak, and exfiltration attack families.",
      source: "Ironwall AI Benchmark Suite, 2026",
    },
    {
      value: "14 ms",
      desc: "Median inline latency when deployed inside your own VPC or Kubernetes cluster.",
      source: "Ironwall AI VPC Production Telemetry",
    },
  ],
  whyBody:
    "Every team shipping AI agents, copilots, or RAG chatbots exposes its models to untrusted input. PDFs hide instructions, users probe for system prompts, and engineers accidentally paste production secrets. An AI firewall runtime puts a fast, verifiable security layer directly in the path so teams can ship faster without leaving models exposed.",
  faqs: [
    {
      q: "Is an AI firewall runtime the same as a WAF?",
      a: "A traditional WAF inspects HTTP syntax for SQLi and XSS. An AI firewall runtime understands natural language, indirect prompt injections inside RAG documents, secret leaks, and semantic tool-call abuse.",
    },
    {
      q: "Does Ironwall AI slow down my LLM responses?",
      a: "No. Sentinel 3.0 is a specialized small language model built strictly for security classification, running in roughly 14 ms inline inside your VPC or 85 ms via our hosted API.",
    },
    {
      q: "Do my raw prompts get stored or used for training?",
      a: "Never. Ironwall AI operates with zero data retention by default. Raw prompts, secrets, and retrieved documents are inspected in memory only.",
    },
    {
      q: "What happens when an attack is blocked?",
      a: "The request stops before reaching your LLM or executing a tool. Ironwall AI returns a structured JSON verdict with the matched rule ID, threat category, and severity so your app can handle it gracefully.",
    },
    {
      q: "Can it protect autonomous agents with MCP tools?",
      a: "Yes. Every tool invocation and parameter payload can be verified against allowlists and injection checks before shell, SQL, email, or API calls run.",
    },
    {
      q: "Can we deploy it in our own cloud?",
      a: "Yes. Enterprise plans support self-hosted Kubernetes, private VPC, and air-gapped deployments with BYOK encryption.",
    },
  ],
};

export default function WhatIsEnforcementRuntimePage() {
  return <GlossaryArticlePage data={DATA} />;
}
