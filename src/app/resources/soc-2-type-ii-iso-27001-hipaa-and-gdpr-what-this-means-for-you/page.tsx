import type { Metadata } from "next";
import ResourceArticlePage, { type ResourceArticle } from "@/components/ResourceArticlePage";
import articlesData from "@/data/articlesData.json";

const article = (articlesData as Record<string, ResourceArticle>)["soc-2-type-ii-iso-27001-hipaa-and-gdpr-what-this-means-for-you"];

export const metadata: Metadata = {
  title: "SOC 2 Type II, ISO 27001, HIPAA, and GDPR: what this means for you | ZeroDrift Resources",
  description: "SOC 2 Type II, ISO 27001, HIPAA, and GDPR: what this means for you",
};

export default function Page() {
  return <ResourceArticlePage article={article} />;
}
