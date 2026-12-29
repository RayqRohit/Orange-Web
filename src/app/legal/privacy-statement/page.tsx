import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["privacy-statement"];

export const metadata: Metadata = {
  title: "Privacy Statement | Ironwall AI",
  description: "Privacy Statement - Ironwall AI",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
