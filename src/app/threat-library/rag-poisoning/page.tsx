import type { Metadata } from "next";
import Finra2210Content from "@/components/Finra2210Content";

export const metadata: Metadata = {
  title: "Indirect RAG Poisoning Defense | Ironwall AI",
  description:
    "Hidden instructions inside PDFs, emails, tickets, and web pages can hijack your RAG pipeline. See how Ironwall AI stops them before retrieval.",
};

export default function Finra2210Page() {
  return <Finra2210Content />;
}
