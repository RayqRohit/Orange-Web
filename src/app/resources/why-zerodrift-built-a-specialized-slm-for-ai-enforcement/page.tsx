import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["why-zerodrift-built-a-specialized-slm-for-ai-enforcement"];

export const metadata: Metadata = {
  title: "Why ZeroDrift Built a Specialized SLM for AI Enforcement | ZeroDrift Resources",
  description: "Why ZeroDrift Built a Specialized SLM for AI Enforcement",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
