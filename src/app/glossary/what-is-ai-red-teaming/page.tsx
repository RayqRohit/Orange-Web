import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What is AI Red-Teaming? | Ironwall AI",
  description:
    "Automated AI red-teaming continuously probes LLMs, RAG pipelines, and agents with adversarial attacks to catch vulnerabilities before attackers do.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "AI Red-Teaming",
  heroTitle: "What is AI Red-Teaming?",
  heroSubtitle:
    "Continuous adversarial stress testing for LLMs, RAG pipelines, and autonomous agents.",
  defTitle: "What is AI Red-Teaming?",
  defBody:
    "AI red-teaming is the structured practice of attacking your own models, prompts, and agent workflows to uncover vulnerabilities before production users or adversaries do. Automated red-teaming runs thousands of prompt injections, jailbreaks, secret-extraction probes, and tool-abuse scenarios on every release so teams can measure and harden defenses continuously.",
  howEyebrow: "How it works",
  howHeading: "From adversarial probing to verified rules.",
  howSteps: [
    {
      code: "//A",
      title: "Map",
      desc: "Inventory models, system prompts, RAG stores, and connected agent tools.",
    },
    {
      code: "//B",
      title: "Probe",
      desc: "Launch automated multi-turn jailbreaks, indirect injections, and exfiltration payloads.",
    },
    {
      code: "//C",
      title: "Score",
      desc: "Measure bypass rates across OWASP LLM Top 10 and MITRE ATLAS categories.",
    },
    {
      code: "//D",
      title: "Harden",
      desc: "Push targeted firewall rules straight to Ironwall AI and re-run to confirm the fix.",
    },
  ],
  howNote:
    "Plug automated red-team scans into CI/CD so every prompt tweak, model upgrade, or new agent tool is verified before shipping.",
  notEyebrow: "What it is not",
  notHeading: "Where traditional testing stops.",
  notItems: [
    {
      code: "//A",
      title: "Standard QA",
      desc: "Unit tests check happy paths, not creative adversarial attacks.",
    },
    {
      code: "//B",
      title: "Annual audits",
      desc: "Prompts and models change weekly; once-a-year tests go stale immediately.",
    },
    {
      code: "//C",
      title: "Static checklists",
      desc: "Spreadsheets cannot measure whether a model actually leaks a secret under pressure.",
    },
    {
      code: "//D",
      title: "Manual spot-checks",
      desc: "Humans cannot manually test thousands of encoded and multi-turn bypasses.",
    },
  ],
  whyLabel: "Why now",
  whyHeading: "Every model update shifts your attack surface.",
  whyBody:
    "Changing a system prompt, swapping foundation models, or adding a new MCP tool can silently introduce fresh jailbreaks or data-leak paths. Automated red-teaming gives security and engineering teams fast, repeatable proof of how resilient their AI stack actually is.",
  faqs: [
    {
      q: "How often should we red-team our AI apps?",
      a: "Run automated scans on every pull request touching prompts, models, or tools, plus scheduled weekly sweeps as new attack families emerge.",
    },
    {
      q: "Which attack families does Ironwall AI test?",
      a: "We cover 40+ families including direct and indirect prompt injection, jailbreaks, system prompt extraction, secret/PII leakage, SSRF, XSS, and unsafe tool calls.",
    },
    {
      q: "Does red-teaming replace a runtime firewall?",
      a: "No. Red-teaming finds weaknesses before release; the runtime firewall blocks unknown and live attacks in production. Together they form a complete defense loop.",
    },
    {
      q: "Can we test staging environments without exposing prod data?",
      a: "Yes. Point scans at your staging endpoint with synthetic fixtures to safely validate defenses before deploying.",
    },
    {
      q: "Do we get actionable remediation steps?",
      a: "Every finding includes the exact attacking prompt, model response, severity score, OWASP mapping, and a one-click rule recommendation.",
    },
    {
      q: "Is automated red-teaming compatible with CI/CD pipelines?",
      a: "Yes. Trigger scans via GitHub Actions, GitLab CI, or our REST API and fail builds when critical bypasses exceed your threshold.",
    },
  ],
};

export default function WhatIsAiEnforcementPage() {
  return <GlossaryArticlePage data={DATA} />;
}
