import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["terms-of-use"];

export const metadata: Metadata = {
  title: "Terms of Use | Ironwall AI",
  description: "Terms of Use - Ironwall AI",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
