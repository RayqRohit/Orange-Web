import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["introducing-zerodrift-for-chatgpt-and-codex"];

export const metadata: Metadata = {
  title: "Introducing ZeroDrift for ChatGPT and Codex | ZeroDrift Resources",
  description: "Introducing ZeroDrift for ChatGPT and Codex",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
