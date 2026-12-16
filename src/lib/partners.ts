// src/lib/partners.ts: the partner directory, read from the TrueWebCart platform (public-api/partners/directory), server only.
import { PLATFORM_URL } from "./platform";

export interface DirPartner {
  slug: string;
  company: string;
  type: string;
  city: string | null;
  country: string;
  languages: string | null;
  services: string[];
  live: number;
  from: number | null; // pence
  tier: "registered" | "silver" | "gold";
  replies_hours: number | null;
  rating: { average: number; count: number; recommend: number; bars: Record<string, number> } | null;
  logo: string | null;
}

export interface DirReview {
  rating: number;
  body: string | null;
  by: string;
  date: string | null;
  recommend: boolean | null;
  reply: string | null;
}

export interface ReviewLink {
  partner: { company: string; slug: string | null; logo?: string | null };
  project: string | null;
  name: string | null;
  review: { rating: number; body: string | null; recommend: boolean | null } | null;
  removed: boolean;
}

export interface DirProfile extends DirPartner {
  about: string | null;
  website: string | null;
  since: string | null;
  work: { name: string; url: string | null }[];
  reviews: DirReview[];
}

const head = () => ({ Accept: "application/json", "X-Partners-Secret": process.env.PARTNERS_APPLY_SECRET ?? "" });

/** Listed partners, Gold first. Kept for 5 minutes; empty when the platform doesn't answer. */
export async function directory(): Promise<DirPartner[]> {
  try {
    const res = await fetch(`${PLATFORM_URL}/public-api/partners/directory`, { headers: head(), next: { revalidate: 300 } });
    if (!res.ok) return [];
    return ((await res.json()) as { data: DirPartner[] }).data ?? [];
  } catch {
    return [];
  }
}

export async function partnerProfile(slug: string): Promise<DirProfile | null> {
  if (!/^[a-z0-9-]{3,60}$/.test(slug)) return null;
  try {
    const res = await fetch(`${PLATFORM_URL}/public-api/partners/directory/${slug}`, { headers: head(), next: { revalidate: 300 } });
    if (!res.ok) return null;
    return ((await res.json()) as { data: DirProfile }).data ?? null;
  } catch {
    return null;
  }
}

/** truewebcart.com/review/{token}: never cached (a personal link). */
export async function reviewLink(token: string): Promise<ReviewLink | null> {
  if (!/^[A-Za-z0-9]{48}$/.test(token)) return null;
  try {
    const res = await fetch(`${PLATFORM_URL}/public-api/partners/reviews/${token}`, { headers: head(), cache: "no-store" });
    if (!res.ok) return null;
    return ((await res.json()) as { data: ReviewLink }).data ?? null;
  } catch {
    return null;
  }
}
