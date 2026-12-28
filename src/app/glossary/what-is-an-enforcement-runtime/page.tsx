import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What is an Enforcement Runtime? | ZeroDrift",
  description:
    "An enforcement runtime is infrastructure that sits in the send path of AI systems and enforces written rules on every output before delivery.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "Enforcement Runtime",
  heroTitle: "What is an Enforcement Runtime?",
  defTitle: "What is an Enforcement Runtime?",
  defBody:
    'An enforcement runtime is infrastructure that sits in the send path of AI systems and enforces written rules on every output: it passes, fixes, blocks, or escalates each message before delivery, and logs the decision as evidence. "Written rules" means regulations, company policies, and security controls. "Send path" means the runtime sits between the model and the recipient, so nothing reaches a customer, a counterparty, or another system until it has been enforced. The verdict is the unit of work. Every verdict is logged.',
  howEyebrow: "How it works",
  howHeading: "Four verdicts. One of them, every time.",
  howSteps: [
    { code: "//A", title: "Pass", desc: "Clean output goes through." },
    {
      code: "//B",
      title: "Fix",
      desc: "Violations are fixed, then revalidated.",
    },
    { code: "//C", title: "Block", desc: "Prohibited output never leaves." },
    {
      code: "//D",
      title: "Escalate",
      desc: "A person decides the edge cases.",
    },
  ],
  howNote:
    "Every message gets exactly one verdict before delivery. The verdict, the rule it cited, and any fix are written to the log as evidence.",
  notEyebrow: "What it is not",
  notHeading: "Adjacent tools, and where they stop.",
  notItems: [
    {
      code: "//A",
      title: "Guardrails flag",
      desc: "They tell you. They don't fix.",
    },
    { code: "//B", title: "Gateways mask", desc: "Patterns, not rules." },
    {
      code: "//C",
      title: "Archiving records",
      desc: "After the fact, not before.",
    },
    {
      code: "//D",
      title: "DLP matches patterns",
      desc: "It can't read a regulation.",
    },
  ],
  whyLabel: "Why now",
  whyHeading: "The volume moved. The rules didn't.",
  whyStats: [
    {
      value: "$2.8B+",
      desc: "Off-channel communications penalties levied by the SEC and CFTC since 2021.",
      source: "SEC and CFTC enforcement actions, 2021 to 2024",
    },
    {
      value: "24-09",
      desc: "FINRA's 2024 notice to members: existing rules apply to AI-generated communications, including 2210 and 3110. No exemption for a message a model wrote.",
      source: "FINRA Regulatory Notice 24-09, June 2024",
    },
  ],
  whyBody:
    "Every company fined for off-channel communications had an archive. The archive proved what went wrong after it went wrong. AI changed the math: a single assistant can draft a compliance team's entire year of review work in a day, and none of it can wait in a queue. The rules are the same. The only place left to enforce them is the send path, at the moment of delivery. That is what an enforcement runtime is for.",
  faqs: [
    {
      q: "Is an enforcement runtime the same as AI guardrails?",
      a: "No. AI guardrails detect and flag unsafe or off-policy content. An enforcement runtime goes further by checking each message against written rules and deciding what happens next. It can pass the message, fix a violation, block it, or escalate it for human review. Every decision is logged as evidence.",
    },
    {
      q: "How is an enforcement runtime different from an LLM gateway?",
      a: "A gateway routes traffic between an application and its model providers and can mask patterns like phone numbers or card numbers. An enforcement runtime checks each output against regulations, company policies, and security controls, then returns a verdict that determines what happens to the message. The two can work together, with the gateway handling traffic and the runtime enforcing the rules.",
    },
    {
      q: "Does an enforcement runtime replace archiving and surveillance?",
      a: "No. Archiving and surveillance provide a record of communications after they are sent. An enforcement runtime acts before delivery, stopping violations and recording the enforcement decision as evidence. It adds enforcement before the message is sent, while existing systems continue to record communications afterward.",
    },
    {
      q: 'Within the context of an enforcement runtime, what does "Fix" mean?',
      a: "When an output violates a rule, the runtime fixes the violation, then checks the updated message again before it is delivered. That could mean replacing a promissory phrase with compliant language or adding a missing disclosure. If the message passes the second check, it can be sent. The log records the original message, the fix, and the rule that triggered it.",
    },
    {
      q: "Where does an enforcement runtime sit in the stack?",
      a: "An enforcement runtime sits in the send path, after the model produces an output and before that output reaches a person, customer, or another system. An application can send the content to the runtime through an API and receive a verdict, or enforcement can happen at the surface where the AI communicates. The model itself does not need to change.",
    },
    {
      q: "What kinds of rules can an enforcement runtime apply?",
      a: "An enforcement runtime can apply regulations, company policies, and security controls. ZeroDrift provides pre-built rulepacks for specific regulation areas, and companies can add their own policies and controls. The runtime enforces all of these rules on AI outputs before they are sent.",
    },
  ],
};

export default function WhatIsEnforcementRuntimePage() {
  return <GlossaryArticlePage data={DATA} />;
}
