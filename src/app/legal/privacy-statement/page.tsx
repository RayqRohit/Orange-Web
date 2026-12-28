import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["privacy-statement"];

export const metadata: Metadata = {
  title: "Privacy Statement | ZeroDrift AI Communication Firewall",
  description: "Privacy Statement — ZeroDrift",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
