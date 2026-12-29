import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-ironwall-for-chatgpt-and-codex"];

export const metadata: Metadata = {
  title: "ChatGPT & Codex | Blog",
  description: "Introducing Ironwall AI for ChatGPT and Codex",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
