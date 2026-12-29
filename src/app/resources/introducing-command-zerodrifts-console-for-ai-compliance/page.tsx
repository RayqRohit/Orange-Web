import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-command-zerodrifts-console-for-ai-compliance"];

export const metadata: Metadata = {
  title: "Introducing Dashboard: Ironwall AI's console for AI compliance. | Ironwall AI Blog",
  description: "Introducing Dashboard: Ironwall AI's console for AI security.",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
