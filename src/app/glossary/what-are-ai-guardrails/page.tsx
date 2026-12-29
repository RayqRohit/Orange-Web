import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What Are AI Guardrails? | Ironwall AI",
  description:
    "AI guardrails are runtime filters and checks wrapped around model inputs and outputs to reduce unsafe content, prompt attacks, and data leaks.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "AI Guardrails",
  heroTitle: "What Are AI Guardrails?",
  heroSubtitle:
    "Comparing basic input/output guardrails with a full inline AI firewall runtime.",
  defTitle: "What Are AI Guardrails?",
  defBody:
    "AI guardrails are checks wrapped around a model's inputs and outputs to detect unwanted content, PII, or basic policy violations. They give developers a helpful starting point for safer apps, but basic guardrails often stop at flagging issues. A full AI firewall like Ironwall AI extends guardrails with specialized attack detection, secret redaction, RAG scanning, and agent tool verification.",
  howEyebrow: "How it works",
  howHeading: "Four stages from input screening to response control.",
  howSteps: [
    {
      code: "//A",
      title: "Configure",
      desc: "Select the safety, privacy, and topic boundaries your AI application must enforce.",
    },
    {
      code: "//B",
      title: "Scan Inputs",
      desc: "Check incoming prompts for injections, jailbreaks, and sensitive data before calling the model.",
    },
    {
      code: "//C",
      title: "Scan Outputs",
      desc: "Inspect generated responses for leaked secrets, unsafe code, or disallowed claims.",
    },
    {
      code: "//D",
      title: "Enforce",
      desc: "Allow safe responses, redact sensitive entities, block threats, or route edge cases for review.",
    },
  ],
  howNote:
    "Combining fast heuristic checks with a specialized SLM like Sentinel 3.0 delivers high accuracy without slowing down user experience.",
  notEyebrow: "What it is not",
  notHeading: "Limits of standalone guardrails.",
  notItems: [
    {
      code: "//A",
      title: "Not a factual oracle",
      desc: "Guardrails check safety and policy, not whether every generated claim is factually true.",
    },
    {
      code: "//B",
      title: "Not IAM or RBAC",
      desc: "Content checks never replace proper least-privilege access controls on backend systems.",
    },
    {
      code: "//C",
      title: "Not tamper-proof alone",
      desc: "Lightweight keyword guardrails are easy to evade with encoding or multi-turn framing.",
    },
    {
      code: "//D",
      title: "Not automated red-teaming",
      desc: "Guardrails react at runtime; you still need continuous testing to find new bypasses.",
    },
  ],
  whyLabel: "Why it matters",
  whyHeading: "Defense in depth keeps shipping teams safe.",
  whyStats: [
    {
      value: "LLM01",
      desc: "Prompt Injection remains the top risk across production LLM applications and agents.",
      source: "OWASP Top 10 for LLM Applications",
    },
    {
      value: "56%",
      desc: "Fewer attack bypasses with Sentinel 3.0 compared to general-purpose frontier judge models.",
      source: "Ironwall AI Internal Red-Team Evaluation",
    },
  ],
  whyBody:
    "Guardrails help catch obvious mistakes, while an inline AI firewall protects against real adversaries targeting your models, RAG data, and tool permissions. Ironwall AI combines both speed and deep adversarial coverage in one platform.",
  faqs: [
    {
      q: "What are AI guardrails mainly used for?",
      a: "Blocking toxic or unsafe text, masking sensitive PII and API keys, keeping bots on topic, and catching common prompt-injection patterns.",
    },
    {
      q: "How does Ironwall AI improve on basic guardrails?",
      a: "Ironwall AI adds a purpose-trained SLM (Sentinel 3.0), indirect RAG scanning, MCP tool-call verification, zero-retention VPC deployment, and automated red-teaming.",
    },
    {
      q: "Can guardrails stop data exfiltration?",
      a: "Basic guardrails often miss Markdown image tricks or URL-encoded leaks. Ironwall AI scans both inputs and outputs for hidden exfiltration channels.",
    },
    {
      q: "Will guardrails hurt legitimate developer questions?",
      a: "Ironwall AI uses context-aware classification and configurable thresholds to keep false positives low on technical and security-related queries.",
    },
    {
      q: "Can we write custom rules in plain English?",
      a: "Yes. Define custom rules in Rules Studio alongside our 13 maintained OWASP and DLP detection packs.",
    },
    {
      q: "Are guardrails enough for autonomous agents?",
      a: "No. Agents need parameter-level tool verification and strict least-privilege permissions in addition to prompt and output scanning.",
    },
  ],
};

export default function WhatAreAiGuardrailsPage() {
  return <GlossaryArticlePage data={DATA} />;
}
