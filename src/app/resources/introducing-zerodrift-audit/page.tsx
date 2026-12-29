import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-audit"];

export const metadata: Metadata = {
  title: "Introducing Ironwall AI Audit | Ironwall AI Blog",
  description: "Introducing Ironwall AI Audit",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
