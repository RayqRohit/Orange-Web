import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-anchor-redact"];

export const metadata: Metadata = {
  title: "Introducing Anchor Redact | ZeroDrift Resources",
  description: "Introducing Anchor Redact",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
