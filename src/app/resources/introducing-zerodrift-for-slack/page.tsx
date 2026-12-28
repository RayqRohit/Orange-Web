import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-for-slack"];

export const metadata: Metadata = {
  title: "Introducing ZeroDrift for Slack | ZeroDrift Resources",
  description: "Introducing ZeroDrift for Slack",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
