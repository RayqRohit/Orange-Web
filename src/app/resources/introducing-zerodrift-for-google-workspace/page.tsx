import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-for-google-workspace"];

export const metadata: Metadata = {
  title: "Introducing ZeroDrift for Google Workspace | ZeroDrift Resources",
  description: "Introducing ZeroDrift for Google Workspace",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
