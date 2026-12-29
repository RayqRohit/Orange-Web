import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What is Real-Time Prompt Defense? | Ironwall AI",
  description:
    "Real-time prompt defense intercepts direct and indirect prompt injections, jailbreaks, and secret leaks inside live LLM workflows before they execute.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "Prompt Defense",
  heroTitle: "What is Real-Time Prompt Defense?",
  heroSubtitle:
    "Stopping direct overrides, poisoned RAG chunks, and encoded jailbreaks while your AI runs.",
  defTitle: "What is Real-Time Prompt Defense?",
  defBody:
    "Real-time prompt defense is the practice of inspecting every user prompt, retrieved document, and conversation turn as it flows into an LLM. It separates trusted instructions from untrusted data, detects manipulation attempts in milliseconds, and blocks or redacts payloads before the model can be hijacked or tricked into leaking sensitive data.",
  howEyebrow: "How it works",
  howHeading: "Every input inspected before the model sees it.",
  howSteps: [
    {
      code: "//A",
      title: "Normalize",
      desc: "Decode Base64, hex, Unicode homoglyphs, and obfuscated text before scanning.",
    },
    {
      code: "//B",
      title: "Inspect",
      desc: "Run Sentinel 3.0 across user prompts, system context, and retrieved RAG documents.",
    },
    {
      code: "//C",
      title: "Enforce",
      desc: "Allow clean traffic, redact sensitive secrets, block attacks, or quarantine edge cases.",
    },
    {
      code: "//D",
      title: "Trace",
      desc: "Emit structured security logs with rule IDs, latency, and risk scores to your SIEM.",
    },
  ],
  howNote:
    "Real-time prompt defense runs continuously on live traffic, closing the gap between periodic red-team tests and day-to-day attacks.",
  notEyebrow: "What it is not",
  notHeading: "Where other defenses fall short.",
  notItems: [
    {
      code: "//A",
      title: "Prompt engineering",
      desc: "Telling an LLM to ignore bad inputs is not a security boundary.",
    },
    {
      code: "//B",
      title: "One-time pen tests",
      desc: "A test before launch cannot block new jailbreaks discovered tomorrow.",
    },
    {
      code: "//C",
      title: "Blocklists alone",
      desc: "Attackers easily bypass exact-string filters with synonyms or encoding.",
    },
    {
      code: "//D",
      title: "Delayed alerts",
      desc: "Finding out an hour later does not stop an agent from running a bad command.",
    },
  ],
  whyLabel: "Why now",
  whyHeading: "Models cannot reliably separate instructions from data.",
  whyBody:
    "Modern LLMs process system instructions, user messages, emails, PDFs, and web pages inside a single token stream. That makes indirect prompt injection one of the hardest open vulnerabilities in AI. Real-time defense adds an independent security layer outside the model so untrusted content never gains control.",
  faqs: [
    {
      q: "What is the difference between direct and indirect prompt injection?",
      a: "Direct injection comes straight from a user typing adversarial instructions into chat. Indirect injection hides malicious instructions inside external data like PDFs, resumes, emails, or web pages retrieved by a RAG system.",
    },
    {
      q: "Can Sentinel 3.0 catch encoded or multilingual attacks?",
      a: "Yes. Inputs are normalized for common obfuscation patterns and evaluated semantically, catching Base64, hex, translation, and roleplay-based bypasses.",
    },
    {
      q: "Does prompt defense require changing our base LLM?",
      a: "No. Ironwall AI works in front of OpenAI, Anthropic, Gemini, Bedrock, Azure, and self-hosted open-weight models with a single API or proxy swap.",
    },
    {
      q: "How does it handle false positives?",
      a: "Teams can tune sensitivity thresholds per rule, use Quarantine mode for review, and run shadow mode before flipping rules to Block.",
    },
    {
      q: "Can we scan RAG documents before indexing?",
      a: "Yes. Use our /v1/rag/scan endpoint to inspect documents at ingestion time as well as query time.",
    },
    {
      q: "Is redaction reversible inside our own app?",
      a: "Ironwall AI returns tokenized placeholders for sensitive entities so your app can safely call an external LLM without exposing raw keys or PII.",
    },
  ],
};

export default function WhatIsRealTimeCompliancePage() {
  return <GlossaryArticlePage data={DATA} />;
}
