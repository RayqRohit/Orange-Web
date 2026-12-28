import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What Are AI Guardrails? | ZeroDrift",
  description:
    "AI guardrails are filters and classifiers wrapped around a model's inputs and outputs to catch unsafe or off-policy content.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "AI Guardrails",
  heroTitle: "What Are AI Guardrails?",
  heroSubtitle: "The terms behind the Enforcement Runtime, and what they mean.",
  defTitle: "What Are AI Guardrails?",
  defBody:
    "AI guardrails are filters and classifiers wrapped around a model's inputs and outputs to catch unsafe or off-policy content. Guardrails detect and flag. They do not read a regulation, and they do not fix the message. Guardrails help developers set boundaries around how an AI application behaves. They can inspect requests before a model processes them and check generated responses before users see them. Depending on their design, these checks can identify harmful content, sensitive information, or attempts to manipulate the model. The application can then decide whether to allow, flag, or reject the content.",
  howEyebrow: "How it works",
  howHeading: "Four stages. From setting boundaries to handling flagged content.",
  howSteps: [
    {
      code: "//A",
      title: "Define",
      desc: "Developers establish the types of content or behavior the application should detect, such as harmful requests, sensitive information, or suspicious instructions.",
    },
    {
      code: "//B",
      title: "Check Input",
      desc: "Guardrails inspect incoming requests before they reach the model. They can flag content that falls outside the application's defined boundaries.",
    },
    {
      code: "//C",
      title: "Check Output",
      desc: "After the model generates a response, guardrails inspect the output for potential problems before the application sends it to the user.",
    },
    {
      code: "//D",
      title: "Act",
      desc: "The application handles flagged content according to its configuration. It may reject the request, withhold the response, or send the content for further review.",
    },
  ],
  howNote:
    "Guardrails can use pattern matching, classifiers, and other detection methods. Their effectiveness depends on the risks they are designed to identify and how reliably those checks perform.",
  notEyebrow: "What it is not",
  notHeading: "The limits of AI guardrails, and how they differ from other controls.",
  notItems: [
    {
      code: "//A",
      title: "Not a guarantee of accuracy.",
      desc: "A response can pass a guardrail check and still be incorrect.",
    },
    {
      code: "//B",
      title: "Not a complete defense against prompt injection.",
      desc: "Guardrails cannot guarantee detection of every attack.",
    },
    {
      code: "//C",
      title: "Not a replacement for access controls.",
      desc: "Content checks do not determine what an AI application can access.",
    },
    {
      code: "//D",
      title: "Not an enforcement runtime.",
      desc: "Guardrails typically check for defined risks; ZeroDrift applies written rules to outgoing AI messages and records each enforcement verdict.",
    },
  ],
  whyLabel: "Why it matters",
  whyHeading: "Detecting unsafe content is only one part of controlling AI behavior.",
  whyStats: [
    {
      value: "Art. 14",
      desc: "Human oversight requirements for high-risk AI systems.",
      source: "Source: EU AI Act, Article 14",
    },
    {
      value: "Art. 15",
      desc: "Accuracy, robustness, and cybersecurity requirements for high-risk AI systems.",
      source: "Source: EU AI Act, Article 15",
    },
  ],
  whyBody:
    "Guardrails help developers identify problematic content before an AI application processes a request or returns a response. But detecting unsafe content does not establish whether a generated message satisfies every applicable written rule. Organizations may also need controls that determine what happens when a message violates a regulation or company policy. ZeroDrift addresses that need through runtime enforcement, applying written rules to AI-generated communications before they are sent.",
  faqs: [
    {
      q: "What are AI guardrails used for?",
      a: "AI guardrails help developers identify content or behavior that falls outside an application's defined boundaries. Common uses include detecting harmful requests, sensitive information, prompt injection attempts, and inappropriate model responses.",
    },
    {
      q: "How do AI guardrails work?",
      a: "Guardrails inspect model inputs, outputs, or both. They can use predefined patterns, classifiers, or other methods to detect potential problems. When a check flags content, the application can reject the request, withhold the response, or send it for review.",
    },
    {
      q: "Can AI guardrails prevent hallucinations?",
      a: "Some guardrails can help identify unsupported or inconsistent claims, but they cannot guarantee factual accuracy. A response may pass every configured check and still be wrong. Applications that require reliable factual answers may need additional verification against trusted information.",
    },
    {
      q: "Can AI guardrails prevent prompt injection?",
      a: "Guardrails can help detect suspicious instructions in user requests or external content. However, they cannot guarantee that every attack will be detected. Effective protection also depends on how an application handles untrusted inputs, permissions, and access to tools.",
    },
    {
      q: "What is the difference between AI guardrails and an enforcement runtime?",
      a: "AI guardrails are generally used to detect unsafe or off-policy content. An enforcement runtime applies written rules to AI-generated messages and determines what happens before they are sent. ZeroDrift returns a Pass, Fix, Block, or Escalate verdict and records the decision as evidence.",
    },
    {
      q: "Can AI guardrails and runtime enforcement work together?",
      a: "Yes. Guardrails can check inputs and outputs for risks such as harmful content or suspicious instructions. Runtime enforcement can separately apply written regulations, company policies, and security controls to outgoing messages. The two approaches serve different purposes and can work together.",
    },
  ],
};

export default function WhatAreAiGuardrailsPage() {
  return <GlossaryArticlePage data={DATA} />;
}
