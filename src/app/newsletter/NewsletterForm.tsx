"use client";
// Tips and news sign-up box. `look` picks the footer or the blog page style.
import { useActionState } from "react";
import Link from "next/link";
import { signUp, type SignupState } from "./actions";

const INITIAL: SignupState = { status: "idle", message: "" };

export default function NewsletterForm({ id, source, look = "footer" }: { id: string; source: string; look?: "footer" | "page" }) {
  const [state, action, pending] = useActionState(signUp, INITIAL);
  const footer = look === "footer";
  if (state.status === "success") {
    return <p role="status" className={footer ? "max-w-[400px] text-[15px] font-bold text-[var(--h-text)]" : "gx-h2sub gx-center !font-bold"}>{state.message}</p>;
  }
  return (
    <div className={footer ? "max-w-[400px]" : ""}>
      <form action={action} className={footer ? "flex gap-2" : "gx-search gx-lgp"}>
        <input type="hidden" name="source" value={source} />
        <label htmlFor={id} className="sr-only">Your email address</label>
        <input
          id={id}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={state.status === "error"}
          aria-describedby={state.status === "error" ? `${id}-e` : undefined}
          className={footer ? "min-w-0 flex-1 px-4 py-3 rounded-full bg-[var(--h-input)] border-[1.5px] border-[var(--h-input-bd)] text-[15px] text-[var(--h-text)] placeholder:text-[var(--h-soft)]" : undefined}
        />
        <button type="submit" disabled={pending} className={footer ? "px-5 py-3 rounded-full bg-cta text-white text-[14px] font-extrabold shrink-0 cursor-pointer disabled:opacity-70" : "gx-btn gx-o gx-sm cursor-pointer disabled:opacity-70"}>
          {pending ? "Signing up…" : "Sign up"}
        </button>
      </form>
      {state.status === "error" && <p id={`${id}-e`} role="alert" className="mt-2 text-[13px] font-bold text-[#D92A04]">{state.message}</p>}
      <p className={footer ? "mt-2 text-[13px] text-[var(--h-soft)]" : "gx-h2sub gx-center !text-[14px]"}>
        Once a month. Unsubscribe any time. See our <Link href="/privacy" className="underline">Privacy policy</Link>.
      </p>
    </div>
  );
}
