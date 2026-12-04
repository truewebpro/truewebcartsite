"use server";
// Tips and news sign-up (footer and blog). Saved to newsletter_subscribers in the site database.
import { headers } from "next/headers";
import { subscribeNewsletter, unsubscribeNewsletter } from "@/lib/db";

export interface SignupState { status: "idle" | "success" | "error"; message: string }

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function signUp(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const email = String(formData.get("email") ?? "").trim();
  const source = String(formData.get("source") ?? "footer").replace(/[^a-z-]/g, "") || "footer";
  if (!EMAIL_RE.test(email) || email.length > 190) return { status: "error", message: "Please enter a valid email address." };
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) return { status: "error", message: "Please try again in a few minutes." };
  if (!(await subscribeNewsletter(email, source))) return { status: "error", message: "We couldn't sign you up just now. Please try again in a moment." };
  return { status: "success", message: "You're signed up. Look out for our first email." };
}

export async function unsubscribe(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const ok = await unsubscribeNewsletter(String(formData.get("t") ?? ""));
  return ok
    ? { status: "success", message: "You're unsubscribed. We won't send you tips emails any more." }
    : { status: "error", message: "This unsubscribe link isn't valid. Use the link in your latest email, or contact us." };
}
