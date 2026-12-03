// src/app/cookies/page.tsx
import type { Metadata } from "next";
import LegalPage from "../site/LegalPage";
import { COOKIES } from "@/lib/legal";

export const metadata: Metadata = { title: COOKIES.title, description: COOKIES.description, alternates: { canonical: "/cookies" } };

export default function CookiesPage() {
  return <LegalPage doc={COOKIES} />;
}
