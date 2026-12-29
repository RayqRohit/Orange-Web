import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["data-processing-practices"];

export const metadata: Metadata = {
  title: "Data Processing Practices | Ironwall AI",
  description: "Data Processing Practices - Ironwall AI",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
