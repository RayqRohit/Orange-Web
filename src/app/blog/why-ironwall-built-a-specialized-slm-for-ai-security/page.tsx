import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["why-ironwall-built-a-specialized-slm-for-ai-security"];

export const metadata: Metadata = {
  title: "Specialized SLM | Blog",
  description: "Why Ironwall AI Built a Specialized SLM for AI security",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
