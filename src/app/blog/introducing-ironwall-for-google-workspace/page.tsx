import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-ironwall-for-google-workspace"];

export const metadata: Metadata = {
  title: "Google Workspace | Blog",
  description: "Introducing Ironwall AI for Google Workspace",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
