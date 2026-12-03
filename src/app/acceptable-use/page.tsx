// src/app/acceptable-use/page.tsx
import type { Metadata } from "next";
import LegalPage from "../site/LegalPage";
import { ACCEPTABLE_USE } from "@/lib/legal";

export const metadata: Metadata = { title: ACCEPTABLE_USE.title, description: ACCEPTABLE_USE.description, alternates: { canonical: "/acceptable-use" } };

export default function AcceptableUsePage() {
  return <LegalPage doc={ACCEPTABLE_USE} />;
}
