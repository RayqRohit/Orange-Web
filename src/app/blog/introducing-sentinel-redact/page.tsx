import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-sentinel-redact"];

export const metadata: Metadata = {
  title: "Introducing Sentinel Redact | Ironwall AI Blog",
  description: "Introducing Sentinel Redact",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
