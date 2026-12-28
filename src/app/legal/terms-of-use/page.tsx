import type { Metadata } from "next";
import LegalDocumentPage, { type LegalDoc } from "@/components/LegalDocumentPage";
import legalData from "@/data/legalData.json";

const doc = (legalData as Record<string, LegalDoc>)["terms-of-use"];

export const metadata: Metadata = {
  title: "Terms of Use | ZeroDrift AI Compliance Firewall",
  description: "Terms of Use — ZeroDrift",
};

export default function Page() {
  return <LegalDocumentPage doc={doc} />;
}
