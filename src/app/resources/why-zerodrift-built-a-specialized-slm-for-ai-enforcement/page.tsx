import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["why-zerodrift-built-a-specialized-slm-for-ai-enforcement"];

export const metadata: Metadata = {
  title: "Why Ironwall AI Built a Specialized SLM for AI security | Ironwall AI Blog",
  description: "Why Ironwall AI Built a Specialized SLM for AI security",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
