"use client";
// src/app/partners/DirectoryList.tsx: partner cards with search, service, country and budget filters.
import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { DirPartner } from "@/lib/partners";
import { SERVICES, TYPE, colour, initials, pounds, replies } from "./hire-data";
import Stars from "./Stars";

const BUDGET = [["", "Any budget"], ["50000", "Up to £500"], ["150000", "Up to £1,500"], ["500000", "Up to £5,000"]];

export default function DirectoryList({ partners }: { partners: DirPartner[] }) {
  const [q, setQ] = useState("");
  const [svc, setSvc] = useState("");
  const [ctry, setCtry] = useState("");
  const [max, setMax] = useState("");
  const [sort, setSort] = useState("");
  const countries = useMemo(() => [...new Set(partners.map((p) => p.country))].sort(), [partners]);
  const list = partners.filter((p) => {
    const text = `${p.company} ${p.services.join(" ")} ${p.city ?? ""}`.toLowerCase();
    return (!q || text.includes(q.trim().toLowerCase())) && (!svc || p.services.includes(svc)) && (!ctry || p.country === ctry)
      && (!max || (p.from !== null && p.from <= Number(max)));
  });
  if (sort === "rated") list.sort((a, b) => (b.rating?.average ?? 0) - (a.rating?.average ?? 0) || (b.rating?.count ?? 0) - (a.rating?.count ?? 0));

  return (
    <>
      <div className="gx-dirtools">
        <label className="gx-dirsearch gx-lg">
          <Search size={18} aria-hidden />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, skill or city" aria-label="Search partners" />
        </label>
        <select className="gx-dirsel gx-lg" value={svc} onChange={(e) => setSvc(e.target.value)} aria-label="Service">
          <option value="">Any service</option>
          {SERVICES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className="gx-dirsel gx-lg" value={ctry} onChange={(e) => setCtry(e.target.value)} aria-label="Country">
          <option value="">Anywhere</option>
          {countries.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select className="gx-dirsel gx-lg" value={max} onChange={(e) => setMax(e.target.value)} aria-label="Budget">
          {BUDGET.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
        </select>
        <select className="gx-dirsel gx-lg" value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort">
          <option value="">Recommended</option>
          <option value="rated">Best rated</option>
        </select>
      </div>
      <p className="gx-dircount" aria-live="polite">{list.length} {list.length === 1 ? "partner" : "partners"}</p>
      <div className="gx-dircards">
        {list.map((p) => (
          <article key={p.slug} className={`gx-dircard gx-lg ${p.tier === "gold" ? "gx-gold" : ""}`}>
            {p.tier !== "registered" && <span className={`gx-dirlv ${p.tier === "gold" ? "gx-g" : ""}`}>{p.tier === "gold" ? "Gold partner" : "Silver partner"}</span>}
            <div className="gx-dirhead">
              <span className="gx-dirav" style={{ background: `linear-gradient(140deg, ${colour(p.company)}, #9FB2D6)` }} aria-hidden>{initials(p.company)}</span>
              <span>
                <b>{p.company}</b>
                <small>{TYPE[p.type] ?? "Partner"} · {[p.city, p.country].filter(Boolean).join(", ")}</small>
              </span>
            </div>
            {p.rating && <Stars rating={p.rating.average} count={p.rating.count} />}
            <div className="gx-dirchips">{p.services.slice(0, 4).map((s) => <span key={s}>{s}</span>)}</div>
            <dl className="gx-dirfacts">
              <div><dt>Live stores</dt><dd>{p.live}</dd></div>
              <div><dt>From</dt><dd>{p.from !== null ? pounds(p.from) : "Ask"}</dd></div>
              <div><dt>Replies</dt><dd>{replies(p.replies_hours) ?? "New"}</dd></div>
            </dl>
            <div className="gx-diracts">
              <Link className="gx-btn gx-g gx-sm" href={`/partners/${p.slug}`}>View profile</Link>
              <Link className="gx-btn gx-o gx-sm" href={`/partners/${p.slug}#contact`}>Contact</Link>
            </div>
          </article>
        ))}
        {!list.length && (
          <div className="gx-dirempty gx-lg">
            <b>{partners.length ? "No partners match yet" : "Our first partners are joining now"}</b>
            {partners.length ? "Try another filter, or let us match you." : "Tell us what you need and we'll match you with a partner."}
            <Link className="gx-btn gx-o gx-sm" href="/partners/hire">Get matched, free</Link>
          </div>
        )}
      </div>
    </>
  );
}
