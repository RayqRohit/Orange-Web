import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-for-microsoft-365"];

export const metadata: Metadata = {
  title: "Introducing ZeroDrift for Microsoft 365 | ZeroDrift Resources",
  description: "Introducing ZeroDrift for Microsoft 365",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
