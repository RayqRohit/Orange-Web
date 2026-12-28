import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["cookie-notice"];

export const metadata: Metadata = {
  title: "Cookie Notice | ZeroDrift AI Compliance Firewall",
  description: "Cookies Notice — ZeroDrift",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
