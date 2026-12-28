import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["data-processing-practices"];

export const metadata: Metadata = {
  title: "Data Processing Practices | ZeroDrift",
  description: "Data Processing Practices — ZeroDrift",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
