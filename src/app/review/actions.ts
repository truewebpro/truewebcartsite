"use server";
// A client's review of a TrueWebCart partner (truewebcart.com/review/{token}), sent to the platform server to server.

import { PLATFORM_URL } from "@/lib/platform";

export interface ReviewState {
  status: "idle" | "success" | "removed" | "error";
  message: string;
  fieldErrors?: Partial<Record<"rating" | "body" | "name", string>>;
}

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

export async function submitReview(_prev: ReviewState, formData: FormData): Promise<ReviewState> {
  const token = str(formData.get("token"));
  if (!/^[A-Za-z0-9]{48}$/.test(token)) return { status: "error", message: "This review link isn't valid." };
  const remove = formData.get("remove") === "1";
  const rating = Number(str(formData.get("rating")));
  if (!remove && !(rating >= 1 && rating <= 5)) return { status: "error", message: "Please choose 1 to 5 stars.", fieldErrors: { rating: "Choose 1 to 5 stars." } };
  const body = remove
    ? { remove: true }
    : { rating, body: str(formData.get("body")).slice(0, 2000) || null, recommend: formData.get("recommend") === "on", name: str(formData.get("name")).slice(0, 120) || null };
  try {
    const res = await fetch(`${PLATFORM_URL}/public-api/partners/reviews/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json", "X-Partners-Secret": process.env.PARTNERS_APPLY_SECRET ?? "" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (res.ok) return remove ? { status: "removed", message: "Your review has been removed." } : { status: "success", message: "Thank you! Your review is live." };
    if (res.status === 404) return { status: "error", message: "This review link has been replaced or has ended. Use the newest email from TrueWebCart." };
  } catch {
    // fall through
  }
  return { status: "error", message: "Sorry, we couldn't save your review just now. Please try again in a moment." };
}
