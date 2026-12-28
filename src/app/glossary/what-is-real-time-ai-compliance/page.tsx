import type { Metadata } from "next";
import GlossaryArticlePage, {
  type GlossaryArticleData,
} from "@/components/GlossaryArticlePage";

export const metadata: Metadata = {
  title: "What is Real-Time AI Compliance? | ZeroDrift",
  description:
    "Real-time AI compliance is the practice of applying compliance requirements while an AI system is operating, rather than only before deployment or after the fact.",
};

const DATA: GlossaryArticleData = {
  breadcrumb: "Real-Time AI Compliance",
  heroTitle: "What is Real-Time AI Compliance?",
  defTitle: "What is Real-Time AI Compliance?",
  defBody:
    "Real-time AI compliance is the practice of applying compliance requirements while an AI system is operating, rather than relying only on reviews before deployment or after the fact. It allows organizations to check AI activity against applicable rules as that activity occurs and respond when a requirement is not met. Those requirements can come from regulations, company policies, and security controls. How they are applied depends on the AI system and the rules involved. For AI-generated communications, real-time compliance can include checking a message while it is still in the send path, so an issue can be addressed before the message reaches its recipient.",
  howEyebrow: "How it works",
  howHeading:
    "Compliance requirements become controls that operate alongside the AI system.",
  howSteps: [
    {
      code: "//A",
      title: "Requirement",
      desc: "Define the regulation, company policy, or security control that applies.",
    },
    {
      code: "//B",
      title: "Check",
      desc: "Apply the requirement to the relevant AI content or behavior as it occurs.",
    },
    {
      code: "//C",
      title: "Action",
      desc: "Determine what should happen when the requirement is or is not met.",
    },
    {
      code: "//D",
      title: "Evidence",
      desc: "Record the decision, the requirement that applied, and the action taken.",
    },
  ],
  howNote:
    "Real-time compliance applies requirements while an AI system is operating, rather than relying only on pre-deployment checks or later reviews. This gives organizations a chance to address a compliance issue when it occurs, before AI-generated content is sent or an action is completed.",
  notEyebrow: "What it is not",
  notHeading: "Related approaches, and where they stop.",
  notItems: [
    {
      code: "//A",
      title: "AI governance sets the broader framework",
      desc: "Real-time compliance applies requirements during operation.",
    },
    {
      code: "//B",
      title: "Pre-deployment testing checks the system before use",
      desc: "Real-time compliance continues while it is running.",
    },
    {
      code: "//C",
      title: "Monitoring provides visibility",
      desc: "Real-time compliance can also trigger action.",
    },
    {
      code: "//D",
      title: "Auditing examines evidence",
      desc: "Real-time compliance can produce evidence as activity occurs.",
    },
  ],
  whyLabel: "Why now",
  whyHeading:
    "AI systems operate continuously. Compliance needs to operate at the same pace.",
  whyBody:
    "As organizations use AI to generate content and carry out a wider range of tasks, the volume of activity subject to compliance requirements can grow quickly. Traditional reviews remain important, but they often happen before or after an AI system is used. Real-time compliance adds checks while the system is operating. This allows compliance issues to be addressed as they happen, rather than discovered later.",
  faqs: [
    {
      q: "What does real-time AI compliance mean?",
      a: "Real-time AI compliance means applying compliance requirements while an AI system is operating. Instead of checking compliance only before deployment or reviewing activity afterward, relevant requirements can be applied when the AI produces content or performs an action. This allows an organization to identify an issue and determine what should happen while the activity is still taking place.",
    },
    {
      q: "How does real-time AI compliance work?",
      a: "Real-time AI compliance turns applicable requirements into controls that can operate alongside an AI system. A control checks the relevant content or behavior when it occurs and determines what should happen based on the requirement. Depending on the use case, that could mean allowing the activity to proceed, correcting an issue, stopping it, or sending it for human review.",
    },
    {
      q: "What is the difference between real-time AI compliance and AI governance?",
      a: "AI governance is the broader framework an organization uses to manage how AI is developed, deployed, and used. It can define policies, assign responsibilities, establish review processes, and set expectations for how AI should operate. Real-time AI compliance focuses on making sure relevant requirements are followed while an AI system is actually in use.",
    },
    {
      q: "Is real-time AI compliance the same as monitoring?",
      a: "No. Monitoring observes an AI system and provides visibility into its activity, performance, or behavior. It can help an organization identify problems, investigate unusual activity, and understand how a system is operating over time. Real-time AI compliance serves a different purpose by applying specific requirements while the system is in use.",
    },
    {
      q: "What is the difference between real-time AI compliance and runtime enforcement?",
      a: "Real-time AI compliance is the broader practice of applying compliance requirements while AI systems are operating. Runtime enforcement is a way to put that approach into practice. It applies written rules to AI behavior while the system is operating and determines what should happen when those rules are not met.",
    },
    {
      q: "Why is real-time compliance important for AI-generated communications?",
      a: "AI systems can generate customer-facing communications continuously and at a volume that makes reviewing every message manually difficult. Real-time compliance allows those requirements to be applied while a message is still in the send path, checking for prohibited claims, missing disclosures, or sensitive information before it reaches the recipient.",
    },
  ],
};

export default function WhatIsRealTimeCompliancePage() {
  return <GlossaryArticlePage data={DATA} />;
}
