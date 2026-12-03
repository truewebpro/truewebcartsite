// src/app/privacy/page.tsx
import type { Metadata } from "next";
import LegalPage from "../site/LegalPage";
import { PRIVACY } from "@/lib/legal";

export const metadata: Metadata = { title: PRIVACY.title, description: PRIVACY.description, alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY} />;
}
