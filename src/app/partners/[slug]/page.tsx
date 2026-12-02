// src/app/partners/[slug]/page.tsx: one partner's directory page, with a contact form that goes to them only.
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import PageShell from "../../PageShell";
import { GlassPage, Sec } from "../../site/glass";
import { partnerProfile } from "@/lib/partners";
import HireForm from "../HireForm";
import Stars from "../Stars";
import { TYPE, colour, initials, pounds, replies } from "../hire-data";

export const revalidate = 300;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await partnerProfile((await params).slug);
  if (!p) return { title: "Partner not found", robots: { index: false } };
  const where = [p.city, p.country].filter(Boolean).join(", ");
  return {
    title: `${p.company}: TWCarts partner in ${where}`,
    description: (p.about ?? `${p.company} builds online shops and websites on TWCarts.`).slice(0, 155),
    alternates: { canonical: `/partners/${p.slug}` },
  };
}

export default async function PartnerPage({ params }: Props) {
  const p = await partnerProfile((await params).slug);
  if (!p) notFound();
  const where = [p.city, p.country].filter(Boolean).join(", ");
  const schema = {
    "@context": "https://schema.org", "@type": "ProfessionalService", name: p.company, url: p.website ?? undefined,
    address: { "@type": "PostalAddress", addressLocality: p.city ?? undefined, addressCountry: p.country }, knowsAbout: p.services,
    ...(p.rating ? {
      aggregateRating: { "@type": "AggregateRating", ratingValue: p.rating.average, reviewCount: p.rating.count, bestRating: 5, worstRating: 1 },
      review: p.reviews.slice(0, 5).map((r) => ({ "@type": "Review", author: { "@type": "Person", name: r.by }, reviewRating: { "@type": "Rating", ratingValue: r.rating, bestRating: 5 }, reviewBody: r.body ?? undefined, datePublished: r.date ?? undefined })),
    } : {}),
  };

  return (
    <PageShell>
      <GlassPage>
        <Sec tone="a">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
          <Link href="/partners/directory" className="gx-dirback"><ArrowLeft size={16} aria-hidden /> All partners</Link>
          <div className="gx-prof">
            <div>
              <div className="gx-panel gx-lg gx-proftop">
                <span className="gx-dirav gx-big" style={{ background: `linear-gradient(140deg, ${colour(p.company)}, #9FB2D6)` }} aria-hidden>{initials(p.company)}</span>
                <div>
                  {p.tier !== "registered" && <span className={`gx-dirlv gx-static ${p.tier === "gold" ? "gx-g" : ""}`}>{p.tier === "gold" ? "Gold partner" : "Silver partner"}</span>}
                  <h1 className="gx-proftitle">{p.company}</h1>
                  <p>{TYPE[p.type] ?? "Partner"} · {where}{p.languages ? ` · ${p.languages}` : ""}</p>
                  {p.rating && <Stars rating={p.rating.average} count={p.rating.count} />}
                </div>
              </div>
              <div className="gx-panel gx-lg gx-profblock">
                <h2>About</h2>
                <p>{p.about || `${p.company} builds online shops and business websites on TWCarts.`}</p>
                <div className="gx-dirchips">{p.services.map((s) => <span key={s}>{s}</span>)}</div>
                {p.website && <p className="mt-3"><a className="underline" href={p.website} target="_blank" rel="noopener nofollow">{p.website.replace(/^https?:\/\//, "")}</a></p>}
              </div>
              {p.work.length > 0 && (
                <div className="gx-panel gx-lg gx-profblock">
                  <h2>Shops they built or brought to TWCarts</h2>
                  <div className="gx-profwork">
                    {p.work.map((w) => (
                      <div key={w.name}>
                        <div className="gx-shot" style={{ background: `linear-gradient(140deg, ${colour(w.name)}, #9FB2D6)` }} aria-hidden><i /><i /><i /></div>
                        {w.url ? <a href={w.url} target="_blank" rel="noopener nofollow">{w.name}</a> : <span>{w.name}</span>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {p.rating && p.reviews.length > 0 && (
                <div className="gx-panel gx-lg gx-profblock">
                  <h2>Reviews</h2>
                  <div className="gx-revsum">
                    <b>{p.rating.average.toFixed(1)}</b>
                    <span><Stars rating={p.rating.average} bare /><small>From {p.rating.count} reviews · {p.rating.recommend}% would recommend</small></span>
                  </div>
                  {p.reviews.map((r, i) => (
                    <div key={i} className="gx-rev">
                      <div className="gx-revh"><span className="gx-starrow" aria-label={`${r.rating} out of 5`}>{"★".repeat(r.rating)}<span>{"★".repeat(5 - r.rating)}</span></span><b>{r.by}</b>{r.date && <small>{new Date(`${r.date}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</small>}</div>
                      {r.body && <p>{r.body}</p>}
                      {r.reply && <div className="gx-revreply"><b>{p.company} replied:</b> {r.reply}</div>}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div>
              <div id="contact" className="gx-form gx-lg scroll-mt-28">
                <h2 className="gx-profform">Contact {p.company}</h2>
                <p className="gx-profsub">{[p.from !== null ? `Starting from ${pounds(p.from)}` : null, replies(p.replies_hours)?.toLowerCase().replace(/^/, "usually replies ")].filter(Boolean).join(" · ") || "Free to ask, no obligation"}</p>
                <HireForm partner={{ slug: p.slug, company: p.company }} />
              </div>
              <dl className="gx-panel gx-lg gx-dirfacts gx-proffacts">
                <div><dt>Live stores</dt><dd>{p.live}</dd></div>
                {p.since && <div><dt>On TWCarts since</dt><dd>{p.since}</dd></div>}
                <div><dt>From</dt><dd>{p.from !== null ? pounds(p.from) : "Ask"}</dd></div>
              </dl>
            </div>
          </div>
        </Sec>
      </GlassPage>
    </PageShell>
  );
}
