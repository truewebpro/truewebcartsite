// src/app/data-processing/page.tsx
import type { Metadata } from "next";
import LegalPage from "../site/LegalPage";
import { DATA_PROCESSING } from "@/lib/legal";

export const metadata: Metadata = { title: DATA_PROCESSING.title, description: DATA_PROCESSING.description, alternates: { canonical: "/data-processing" } };

export default function DataProcessingPage() {
  return <LegalPage doc={DATA_PROCESSING} />;
}
