import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-for-slack"];

export const metadata: Metadata = {
  title: "Introducing Ironwall AI for Slack | Ironwall AI Blog",
  description: "Introducing Ironwall AI for Slack",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
