import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-dashboard-ironwall-console"];

export const metadata: Metadata = {
  title: "Dashboard Launch | Blog",
  description: "Introducing Dashboard: Ironwall AI's console for AI security.",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
