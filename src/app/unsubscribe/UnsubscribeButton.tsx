"use client";
import { useActionState } from "react";
import { unsubscribe, type SignupState } from "../newsletter/actions";

const INITIAL: SignupState = { status: "idle", message: "" };

export default function UnsubscribeButton({ token }: { token: string }) {
  const [state, action, pending] = useActionState(unsubscribe, INITIAL);
  if (state.status !== "idle") return <p role="status" className="gx-h2sub gx-center !font-bold">{state.message}</p>;
  return (
    <form action={action} className="gx-cta justify-center">
      <input type="hidden" name="t" value={token} />
      <button type="submit" disabled={pending} className="gx-btn gx-o cursor-pointer disabled:opacity-70">{pending ? "Unsubscribing…" : "Unsubscribe"}</button>
    </form>
  );
}
