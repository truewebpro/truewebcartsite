// src/app/partners/directory/page.tsx: find a TrueWebCart partner (Partner Program step 4, mockup approved 01/12/2026).
import type { Metadata } from "next";
import Link from "next/link";
import { Users } from "lucide-react";
import PageShell from "../../PageShell";
import { Band, GlassPage, Sec } from "../../site/glass";
import { directory } from "@/lib/partners";
import DirectoryList from "../DirectoryList";

export const revalidate = 300;

export const metadata: Metadata = {
  title: "Find a TrueWebCart partner to build your shop",
  description: "Designers, developers and agencies who build online shops and business websites on TrueWebCart every day. Pick one, or tell us what you need and we'll match you, free.",
  alternates: { canonical: "/partners/directory" },
};

export default async function DirectoryPage() {
  const partners = await directory();
  return (
    <PageShell>
      <GlassPage>
        <Sec tone="a">
          <div className="gx-panel gx-lg gx-dirhero">
            <div>
              <span className="gx-pill"><Users size={14} strokeWidth={2.4} aria-hidden /> Partner directory</span>
              <h1 className="gx-h1">Find a TrueWebCart expert to build your shop</h1>
              <p className="gx-lead">Designers, developers and agencies who build on TrueWebCart every day. Pick one yourself, or tell us what you need and we&apos;ll match you.</p>
            </div>
            <div className="gx-dirmatch">
              <b>Not sure who to pick?</b>
              <p>Tell us about your business. We send it to up to 3 partners who fit, and they contact you.</p>
              <Link className="gx-btn gx-wbtn" href="/partners/hire">Get matched, free</Link>
            </div>
          </div>
          <DirectoryList partners={partners} />
        </Sec>
        <Band
          title="Build shops for clients?"
          accent="Join the Partner Program."
          text="Get listed here, receive leads from business owners, and earn every month from the stores you bring."
          primary={{ href: "/partners#apply", label: "Apply to join" }}
          secondary={{ href: "/partners", label: "How it works" }}
        />
      </GlassPage>
    </PageShell>
  );
}
