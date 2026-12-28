import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What is AI Enforcement? | ZeroDrift",
  description:
    "AI enforcement is the practice of turning written rules for AI into controls that determine what an AI system can say or do.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "AI Enforcement",
  heroTitle: "What is AI Enforcement?",
  defTitle: "What is AI Enforcement?",
  defBody:
    "AI enforcement is the practice of turning written rules for AI into controls that determine what an AI system can say or do. Instead of relying on policies alone, enforcement applies those rules to the system's behavior and takes action when a rule is violated. Written rules can include regulations, company policies, and security controls. Enforcement can happen at different points in an AI system, depending on what needs to be controlled. Runtime enforcement applies those rules while the AI is operating, so a violation can be addressed before the AI's output reaches its destination.",
  howEyebrow: "How it works",
  howHeading: "Written rules become controls the AI system has to follow.",
  howSteps: [
    {
      code: "//A",
      title: "Rule",
      desc: "Define what the AI is and is not allowed to do.",
    },
    {
      code: "//B",
      title: "Enforcement Point",
      desc: "Apply the rule where the relevant AI behavior occurs.",
    },
    {
      code: "//C",
      title: "Decision",
      desc: "Determine whether the behavior complies with the rule and what should happen if it does not.",
    },
    {
      code: "//D",
      title: "Evidence",
      desc: "Record what happened, which rule applied, and what action was taken.",
    },
  ],
  howNote:
    "Each requirement becomes a control the AI must follow while it operates. If the system crosses a boundary, the control determines what happens next and records the outcome as evidence.",
  notEyebrow: "What it is not",
  notHeading: "Related approaches, and where they stop.",
  notItems: [
    {
      code: "//A",
      title: "AI governance sets the rules",
      desc: "Enforcement puts them into effect.",
    },
    {
      code: "//B",
      title: "Guardrails flag problems",
      desc: "Enforcement determines what happens next.",
    },
    {
      code: "//C",
      title: "Monitoring watches",
      desc: "Enforcement can intervene.",
    },
    {
      code: "//D",
      title: "Archiving records",
      desc: "Enforcement acts before the fact.",
    },
  ],
  whyLabel: "Why now",
  whyHeading:
    "A growing share of work is being automated. However, organizations still need control over the result.",
  whyBody:
    "As AI takes on more tasks, organizations have a greater volume of activity to oversee. Manual review can only cover so much, especially when content and actions are being generated continuously. AI enforcement gives organizations a way to apply their requirements as that activity happens, so oversight can keep pace as automation grows.",
  faqs: [
    {
      q: "What does AI enforcement mean?",
      a: "AI enforcement is the process of applying written requirements to what an AI system says or does. Those requirements can come from regulations, company policies, or security controls. In practice, enforcement means checking the relevant content or action and deciding whether to allow it, correct an issue, stop it, or send it for review.",
    },
    {
      q: "What is the difference between AI enforcement and AI governance?",
      a: "AI governance covers the broader policies and processes an organization uses to manage AI. AI enforcement focuses on specific rules within that framework and how they are carried out. For example, governance might establish standards for using AI in customer communications, while enforcement applies those standards to the content being produced.",
    },
    {
      q: "How does AI enforcement work?",
      a: "AI enforcement turns written requirements into controls that can be applied when an AI system is in use. For example, a control might check whether a customer-facing message makes a prohibited claim, includes a required disclosure, or contains information that should not be shared.",
    },
    {
      q: "What is runtime AI enforcement?",
      a: "Runtime enforcement applies requirements while an AI system is operating. This allows an issue to be addressed when it occurs instead of relying only on review afterward. For example, an AI-generated message can be checked after it is created but before it reaches the recipient.",
    },
    {
      q: "Is AI enforcement the same as AI guardrails?",
      a: "No. Guardrails generally place boundaries around AI behavior, such as identifying content that is unsafe or outside an organization's guidelines. AI enforcement is focused on applying specific written requirements and determining what happens when they are not met.",
    },
    {
      q: "What kinds of requirements can AI enforcement apply?",
      a: "AI enforcement can be used for regulations, company policies, and security controls. The exact requirements depend on what the AI system does and the environment in which it is used, such as claims made in customer communications, mandated disclosures, or sensitive data restrictions.",
    },
  ],
};

export default function WhatIsAiEnforcementPage() {
  return <GlossaryArticlePage data={DATA} />;
}
