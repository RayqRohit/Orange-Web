import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-audit"];

export const metadata: Metadata = {
  title: "Introducing ZeroDrift Audit | ZeroDrift Resources",
  description: "Introducing ZeroDrift Audit",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
