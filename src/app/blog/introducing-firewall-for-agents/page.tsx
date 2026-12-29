import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-firewall-for-agents"];

export const metadata: Metadata = {
  title: "Introducing Firewall for Agents | Ironwall AI Blog",
  description: "Introducing Firewall for Agents",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
