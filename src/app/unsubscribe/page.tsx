// src/app/unsubscribe/page.tsx: the unsubscribe link in tips emails (/unsubscribe?t=TOKEN). A button, so link scanners can't unsubscribe people.
import type { Metadata } from "next";
import PageShell from "../PageShell";
import { GlassPage, Hero } from "../site/glass";
import UnsubscribeButton from "./UnsubscribeButton";

export const metadata: Metadata = { title: "Unsubscribe", robots: { index: false, follow: false } };

export default async function UnsubscribePage({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t = "" } = await searchParams;
  return (
    <PageShell>
      <GlassPage>
        <Hero compact>
          <h1 className="gx-h1">Unsubscribe from tips emails</h1>
          <p className="gx-lead">You&apos;ll stop getting our monthly tips and news. Emails about your account and payments aren&apos;t affected.</p>
          <UnsubscribeButton token={t} />
        </Hero>
      </GlassPage>
    </PageShell>
  );
}
