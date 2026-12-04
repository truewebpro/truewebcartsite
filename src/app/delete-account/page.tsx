// src/app/delete-account/page.tsx (the public account deletion page the App Store and Google Play ask for)
import type { Metadata } from "next";
import LegalPage from "../site/LegalPage";
import { DELETE_ACCOUNT } from "@/lib/legal";

export const metadata: Metadata = { title: DELETE_ACCOUNT.title, description: DELETE_ACCOUNT.description, alternates: { canonical: "/delete-account" } };

export default function DeleteAccountPage() {
  return <LegalPage doc={DELETE_ACCOUNT} />;
}
