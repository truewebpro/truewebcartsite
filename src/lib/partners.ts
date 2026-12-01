// src/lib/partners.ts: the partner directory, read from the TWCarts platform (public-api/partners/directory), server only.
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
}

export interface DirProfile extends DirPartner {
  about: string | null;
  website: string | null;
  since: string | null;
  work: { name: string; url: string | null }[];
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
