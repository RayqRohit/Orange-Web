import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-guard-for-agents"];

export const metadata: Metadata = {
  title: "Introducing Guard for Agents | ZeroDrift Resources",
  description: "Introducing Guard for Agents",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
