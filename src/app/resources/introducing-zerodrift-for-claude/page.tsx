import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-for-claude"];

export const metadata: Metadata = {
  title: "Introducing Ironwall AI for Claude | Ironwall AI Blog",
  description: "Introducing Ironwall AI for Claude",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
