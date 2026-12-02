"use client";
// src/app/review/ReviewForm.tsx: stars, a comment and "I'd recommend them". The same link changes or removes it.
import { useActionState, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { submitReview, type ReviewState } from "./actions";

const INITIAL: ReviewState = { status: "idle", message: "" };
const WORDS = ["", "Poor", "Not great", "Good", "Very good", "Excellent"];

export default function ReviewForm({ token, company, name, review }: {
  token: string; company: string; name: string | null; review: { rating: number; body: string | null; recommend: boolean | null } | null;
}) {
  const [state, action, pending] = useActionState(submitReview, INITIAL);
  const [stars, setStars] = useState(review?.rating ?? 0);

  if (state.status === "success" || state.status === "removed") {
    return (
      <div className="flex flex-col items-start gap-3 py-4" role="status">
        <CheckCircle2 className="w-10 h-10 text-[var(--gx-green)]" aria-hidden />
        <p className="text-[18px] font-bold text-[var(--gx-text)]">{state.message}</p>
        {state.status === "success" && <p className="text-[15px] text-[var(--gx-muted)]">You can change it any time with the link in your email.</p>}
      </div>
    );
  }

  return (
    <form action={action} noValidate>
      <input type="hidden" name="token" value={token} />
      {state.status === "error" && <p role="alert" className="mb-4 text-[14px] font-bold text-[#D92A04]">{state.message}</p>}
      <fieldset className="gx-rstars">
        <legend className="gx-label">How did {company} do?</legend>
        <div>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= stars ? "on" : ""}>
              <input type="radio" name="rating" value={n} checked={stars === n} onChange={() => setStars(n)} />
              <span aria-hidden>★</span>
              <span className="sr-only">{n} {n === 1 ? "star" : "stars"}, {WORDS[n]}</span>
            </label>
          ))}
          <b aria-live="polite">{WORDS[stars]}</b>
        </div>
      </fieldset>
      <div className="gx-field mt-4">
        <label htmlFor="rv-body">Tell other business owners about it</label>
        <textarea id="rv-body" name="body" rows={4} defaultValue={review?.body ?? ""} placeholder="What did they build, how was working with them, would you use them again?" />
      </div>
      <div className="gx-field mt-4">
        <label htmlFor="rv-name">Your first name</label>
        <input id="rv-name" name="name" type="text" autoComplete="given-name" defaultValue={name ?? ""} />
      </div>
      <label className="gx-consent mt-4">
        <input type="checkbox" name="recommend" defaultChecked={review?.recommend ?? true} />
        <span>I&apos;d recommend {company}</span>
      </label>
      <button type="submit" disabled={pending} className="gx-btn gx-o w-full mt-5 cursor-pointer disabled:opacity-70">
        {pending ? "Saving…" : review ? "Update my review" : "Post my review"}
      </button>
      {review && (
        <button type="submit" name="remove" value="1" disabled={pending} className="mt-3 w-full text-[14px] font-bold text-[var(--gx-muted)] underline cursor-pointer">
          Remove my review
        </button>
      )}
    </form>
  );
}
