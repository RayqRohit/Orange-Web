import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["gdpr"];

export const metadata: Metadata = {
  title: "General Data Protection Regulation (GDPR) | Ironwall AI",
  description: "General Data Protection Regulation (GDPR) - Ironwall AI",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
