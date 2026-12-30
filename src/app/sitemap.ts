import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://ironwall.ai";

const ROUTES: Array<{
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { path: "/", priority: 1.0, changeFrequency: "weekly" },
  { path: "/product/overview", priority: 0.9, changeFrequency: "weekly" },
  { path: "/product/rules", priority: 0.9, changeFrequency: "weekly" },
  { path: "/product/firewall", priority: 0.9, changeFrequency: "weekly" },
  { path: "/product/dashboard", priority: 0.9, changeFrequency: "weekly" },
  { path: "/security/sentinel", priority: 0.9, changeFrequency: "weekly" },
  { path: "/security/benchmarks", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pricing", priority: 0.9, changeFrequency: "weekly" },
  { path: "/get-access", priority: 0.9, changeFrequency: "monthly" },
  { path: "/teams", priority: 0.85, changeFrequency: "weekly" },
  { path: "/teams/finance", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/finance/asset-managers", priority: 0.75, changeFrequency: "monthly" },
  { path: "/teams/finance/banks", priority: 0.75, changeFrequency: "monthly" },
  { path: "/teams/finance/broker-dealers", priority: 0.75, changeFrequency: "monthly" },
  { path: "/teams/finance/fintechs", priority: 0.75, changeFrequency: "monthly" },
  { path: "/teams/finance/wealth-management", priority: 0.75, changeFrequency: "monthly" },
  { path: "/teams/insurance", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/healthcare", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/ai-startups", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/security", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/leadership", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/engineers", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/red-teams", priority: 0.8, changeFrequency: "monthly" },
  { path: "/teams/ai-agents", priority: 0.8, changeFrequency: "monthly" },
  { path: "/docs", priority: 0.85, changeFrequency: "weekly" },
  { path: "/docs/quickstart", priority: 0.8, changeFrequency: "weekly" },
  { path: "/docs/api-docs", priority: 0.8, changeFrequency: "weekly" },
  { path: "/threat-library/overview", priority: 0.85, changeFrequency: "weekly" },
  { path: "/threat-library/prompt-injection", priority: 0.8, changeFrequency: "monthly" },
  { path: "/threat-library/dlp-secret-redaction", priority: 0.8, changeFrequency: "monthly" },
  { path: "/threat-library/agent-tool-abuse", priority: 0.8, changeFrequency: "monthly" },
  { path: "/threat-library/rag-poisoning", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about/our-team", priority: 0.75, changeFrequency: "monthly" },
  { path: "/about/trust", priority: 0.8, changeFrequency: "monthly" },
  { path: "/about/press", priority: 0.7, changeFrequency: "monthly" },
  { path: "/about/contact", priority: 0.75, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.85, changeFrequency: "weekly" },
  { path: "/blog/introducing-dashboard-ironwall-console", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-firewall-for-agents", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-ironwall-audit", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-ironwall-for-chatgpt-and-codex", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-ironwall-for-claude", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-ironwall-for-google-workspace", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-ironwall-for-microsoft-365", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-ironwall-for-slack", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/introducing-sentinel-redact", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/soc-2-type-ii-iso-27001-hipaa-and-gdpr-what-this-means-for-you", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/why-ironwall-built-a-specialized-slm-for-ai-security", priority: 0.7, changeFrequency: "monthly" },
  { path: "/glossary/ai-security-glossary", priority: 0.8, changeFrequency: "monthly" },
  { path: "/glossary/what-is-an-ai-firewall-runtime", priority: 0.7, changeFrequency: "monthly" },
  { path: "/glossary/what-is-real-time-prompt-defense", priority: 0.7, changeFrequency: "monthly" },
  { path: "/glossary/what-is-ai-red-teaming", priority: 0.7, changeFrequency: "monthly" },
  { path: "/glossary/what-are-ai-guardrails", priority: 0.7, changeFrequency: "monthly" },
  { path: "/legal/privacy-statement", priority: 0.4, changeFrequency: "yearly" },
  { path: "/legal/terms-of-use", priority: 0.4, changeFrequency: "yearly" },
  { path: "/legal/cookie-notice", priority: 0.4, changeFrequency: "yearly" },
  { path: "/legal/data-processing-practices", priority: 0.4, changeFrequency: "yearly" },
  { path: "/legal/gdpr", priority: 0.4, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
