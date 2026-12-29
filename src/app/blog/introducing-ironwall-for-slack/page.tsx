import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-ironwall-for-slack"];

export const metadata: Metadata = {
  title: "Slack Integration | Blog",
  description: "Introducing Ironwall AI for Slack",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
