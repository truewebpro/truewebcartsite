// src/app/review/[token]/page.tsx: a client reviews the TrueWebCart partner who built or brought their shop (personal link).
import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "../../PageShell";
import { GlassPage, Sec } from "../../site/glass";
import { reviewLink } from "@/lib/partners";
import PartnerAvatar from "../../partners/PartnerAvatar";
import ReviewForm from "../ReviewForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Review your TrueWebCart partner", robots: { index: false, follow: false } };

export default async function ReviewPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const r = await reviewLink(token);
  return (
    <PageShell>
      <GlassPage>
        <Sec tone="a">
          <div className="gx-hirewrap">
            <div className="gx-form gx-lg">
              {!r ? (
                <div className="py-4">
                  <h1 className="gx-proftitle">This link has ended</h1>
                  <p className="gx-lead">Review links are personal and are replaced when we send a reminder. Use the newest email from TrueWebCart.</p>
                  <Link className="gx-btn gx-g gx-sm mt-4" href="/partners/directory">See TrueWebCart partners</Link>
                </div>
              ) : (
                <>
                  <div className="gx-dirhead !pr-0 mb-6">
                    <PartnerAvatar company={r.partner.company} logo={r.partner.logo} />
                    <span>
                      <b>{r.partner.company}</b>
                      <small>{r.project ? `Worked on ${r.project}` : "TrueWebCart partner"}</small>
                    </span>
                  </div>
                  <h1 className="gx-proftitle !mt-0 mb-4">{r.review ? "Change your review" : "How was working with them?"}</h1>
                  <ReviewForm token={token} company={r.partner.company} name={r.name?.split(" ")[0] ?? null} review={r.removed ? null : r.review} />
                  <p className="text-[13px] text-[var(--gx-muted)] mt-4">Your first name and business name show with your review. Your email never does.</p>
                </>
              )}
            </div>
          </div>
        </Sec>
      </GlassPage>
    </PageShell>
  );
}
