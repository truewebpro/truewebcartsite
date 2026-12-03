// src/app/terms/page.tsx
import type { Metadata } from "next";
import LegalPage from "../site/LegalPage";
import { TERMS } from "@/lib/legal";

export const metadata: Metadata = { title: TERMS.title, description: TERMS.description, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <LegalPage doc={TERMS} />;
}
