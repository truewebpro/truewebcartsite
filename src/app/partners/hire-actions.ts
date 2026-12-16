"use server";
// Hire a partner: "Get matched" and Contact on a partner's page go to the TrueWebCart platform, server to server.

import { headers } from "next/headers";
import { PLATFORM_URL } from "@/lib/platform";

export interface HireState {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"need" | "name" | "email" | "consent" | "details" | "partner", string>>;
}

const hits = new Map<string, number[]>();
function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < 10 * 60 * 1000);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > 6;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NEEDS = ["shop", "website", "move", "design", "other"];
const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

export async function submitHire(_prev: HireState, formData: FormData): Promise<HireState> {
  if (str(formData.get("company_website"))) return { status: "success", message: "Thanks, we've got your request." }; // honeypot

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return { status: "error", message: "You've sent a few requests recently. Please try again in a little while." };

  const partner = str(formData.get("partner")) || null;
  const body = {
    partner,
    need: str(formData.get("need")) || (partner ? "other" : ""),
    budget: str(formData.get("budget")) || null,
    timing: str(formData.get("timing")) || null,
    country: str(formData.get("country")) || null,
    details: str(formData.get("details")).slice(0, 3000) || null,
    name: str(formData.get("name")),
    business: str(formData.get("business")) || null,
    email: str(formData.get("email")),
    phone: str(formData.get("phone")) || null,
    consent: formData.get("consent") === "on",
  };

  const fe: NonNullable<HireState["fieldErrors"]> = {};
  if (!NEEDS.includes(body.need)) fe.need = "Choose what you need.";
  if (body.name.length < 2) fe.name = "Please enter your name.";
  if (!EMAIL_RE.test(body.email)) fe.email = "Please enter a valid email address.";
  if (partner && !body.details) fe.details = "Tell them a little about what you need.";
  if (!body.consent) fe.consent = "Please agree to share your details so partners can contact you.";
  if (Object.keys(fe).length) return { status: "error", message: "Please check the highlighted fields.", fieldErrors: fe };

  try {
    const res = await fetch(`${PLATFORM_URL}/public-api/partners/hire`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", "X-Partners-Secret": process.env.PARTNERS_APPLY_SECRET ?? "" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (res.status === 201) {
      return {
        status: "success",
        message: partner
          ? "Sent. They usually reply within a day or two, by email or phone."
          : "Thanks! We'll send your request to up to 3 partners who fit. They usually contact you within a day or two.",
      };
    }
    const data = (await res.json().catch(() => ({}))) as { message?: string; errors?: Record<string, string[]> };
    if (res.status === 422 && data.errors) {
      const out: NonNullable<HireState["fieldErrors"]> = {};
      for (const [k, v] of Object.entries(data.errors)) (out as Record<string, string>)[k] = v[0];
      return { status: "error", message: data.message ?? "Please check the highlighted fields.", fieldErrors: out };
    }
  } catch {
    // fall through
  }
  return { status: "error", message: "Sorry, we couldn't send your request just now. Please try again in a moment." };
}
