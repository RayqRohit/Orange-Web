import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      // Product (was /platform)
      { source: "/platform/overview", destination: "/product/overview", permanent: true },
      { source: "/platform/policy", destination: "/product/rules", permanent: true },
      { source: "/platform/rules", destination: "/product/rules", permanent: true },
      { source: "/platform/guard", destination: "/product/firewall", permanent: true },
      { source: "/platform/firewall", destination: "/product/firewall", permanent: true },
      { source: "/platform/command", destination: "/product/dashboard", permanent: true },
      { source: "/platform/dashboard", destination: "/product/dashboard", permanent: true },

      // Security (was /model)
      { source: "/model/anchor", destination: "/security/sentinel", permanent: true },
      { source: "/model/sentinel", destination: "/security/sentinel", permanent: true },
      { source: "/model/anchor-3-benchmark", destination: "/security/benchmarks", permanent: true },
      { source: "/model/sentinel-3-benchmark", destination: "/security/benchmarks", permanent: true },

      // Teams (was /solutions)
      { source: "/solutions", destination: "/teams", permanent: true },
      { source: "/solutions/financial-services", destination: "/teams/finance", permanent: true },
      { source: "/solutions/financial-services/:slug", destination: "/teams/finance/:slug", permanent: true },
      { source: "/solutions/insurance", destination: "/teams/insurance", permanent: true },
      { source: "/solutions/healthcare", destination: "/teams/healthcare", permanent: true },
      { source: "/solutions/ai-platforms-vendors", destination: "/teams/ai-startups", permanent: true },
      { source: "/solutions/security", destination: "/teams/security", permanent: true },
      { source: "/solutions/ai-leadership", destination: "/teams/leadership", permanent: true },
      { source: "/solutions/engineering", destination: "/teams/engineers", permanent: true },
      { source: "/solutions/compliance", destination: "/teams/red-teams", permanent: true },
      { source: "/solutions/red-teams", destination: "/teams/red-teams", permanent: true },
      { source: "/solutions/ai-agents-copilots", destination: "/teams/ai-agents", permanent: true },

      // Docs (was /developers)
      { source: "/developers", destination: "/docs", permanent: true },
      { source: "/developers/quickstart", destination: "/docs/quickstart", permanent: true },
      { source: "/developers/api-reference", destination: "/docs/api-docs", permanent: true },

      // About (was /company)
      { source: "/company/company", destination: "/about/our-team", permanent: true },
      { source: "/company/security", destination: "/about/trust", permanent: true },
      { source: "/company/contact", destination: "/about/contact", permanent: true },
      { source: "/company/press", destination: "/about/press", permanent: true },

      // Blog (was /resources)
      { source: "/resources", destination: "/blog", permanent: true },
      { source: "/resources/introducing-anchor-redact", destination: "/blog/introducing-sentinel-redact", permanent: true },
      { source: "/resources/introducing-command-zerodrifts-console-for-ai-compliance", destination: "/blog/introducing-dashboard-ironwall-console", permanent: true },
      { source: "/resources/introducing-guard-for-agents", destination: "/blog/introducing-firewall-for-agents", permanent: true },
      { source: "/resources/introducing-zerodrift-audit", destination: "/blog/introducing-ironwall-audit", permanent: true },
      { source: "/resources/introducing-zerodrift-for-chatgpt-and-codex", destination: "/blog/introducing-ironwall-for-chatgpt-and-codex", permanent: true },
      { source: "/resources/introducing-zerodrift-for-claude", destination: "/blog/introducing-ironwall-for-claude", permanent: true },
      { source: "/resources/introducing-zerodrift-for-google-workspace", destination: "/blog/introducing-ironwall-for-google-workspace", permanent: true },
      { source: "/resources/introducing-zerodrift-for-microsoft-365", destination: "/blog/introducing-ironwall-for-microsoft-365", permanent: true },
      { source: "/resources/introducing-zerodrift-for-slack", destination: "/blog/introducing-ironwall-for-slack", permanent: true },
      { source: "/resources/why-zerodrift-built-a-specialized-slm-for-ai-enforcement", destination: "/blog/why-ironwall-built-a-specialized-slm-for-ai-security", permanent: true },
      { source: "/resources/:slug", destination: "/blog/:slug", permanent: true },

      // Threat Library (was /regulatory-library)
      { source: "/regulatory-library/overview", destination: "/threat-library/overview", permanent: true },
      { source: "/regulatory-library/us-securities", destination: "/threat-library/prompt-injection", permanent: true },
      { source: "/regulatory-library/us-banking-and-lending", destination: "/threat-library/dlp-secret-redaction", permanent: true },
      { source: "/regulatory-library/us-insurance", destination: "/threat-library/agent-tool-abuse", permanent: true },
      { source: "/regulatory-library/finra-2210", destination: "/threat-library/rag-poisoning", permanent: true },

      // Glossary
      { source: "/glossary/ai-enforcement-glossary", destination: "/glossary/ai-security-glossary", permanent: true },
      { source: "/glossary/what-is-an-enforcement-runtime", destination: "/glossary/what-is-an-ai-firewall-runtime", permanent: true },
      { source: "/glossary/what-is-real-time-ai-compliance", destination: "/glossary/what-is-real-time-prompt-defense", permanent: true },
      { source: "/glossary/what-is-ai-enforcement", destination: "/glossary/what-is-ai-red-teaming", permanent: true },

      // CTA buttons
      { source: "/demo", destination: "/get-access", permanent: true },
      { source: "/signin", destination: "/login", permanent: true },
    ];
  },
};

export default nextConfig;
