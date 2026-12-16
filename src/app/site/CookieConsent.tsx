"use client";
// src/app/site/CookieConsent.tsx
// Asks only visitors who arrive from a partner link (?ref=CODE), the one time an optional cookie is involved.
// Desktop: a full-width bar along the bottom. Phone: a card in the middle of the screen, page dimmed behind it.
// "Cookie settings" in the footer opens the same card, showing the current choice.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { choice, decide, sawRef, type Choice } from "./consent";

const ukDate = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default function CookieConsent() {
  const path = usePathname();
  const [mode, setMode] = useState<"ask" | "settings" | null>(null);
  const [current, setCurrent] = useState<Choice>(null);
  const accept = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const open = () => { setCurrent(choice()); setMode("settings"); };
    const ask = () => setMode((m) => m ?? "ask");
    window.addEventListener("twc:cookie-settings", open);
    window.addEventListener("twc:cookie-ask", ask);
    return () => { window.removeEventListener("twc:cookie-settings", open); window.removeEventListener("twc:cookie-ask", ask); };
  }, []);

  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref && sawRef(ref)) window.dispatchEvent(new Event("twc:cookie-ask"));
  }, [path]);

  useEffect(() => {
    if (mode === "settings") accept.current?.focus();
  }, [mode]);

  if (!mode) return null;
  const pick = (v: "yes" | "no") => { decide(v); setMode(null); };
  const settings = mode === "settings";

  return (
    <div className="gx-ck-wrap">
      <div className="gx-ck-dim" aria-hidden />
      <div className="gx-ck" role="dialog" aria-labelledby="gx-ck-title" aria-describedby="gx-ck-text">
        <div className="gx-ck-txt">
          {settings && (
            <span className={`gx-ck-chip${current?.value === "no" ? " no" : current ? "" : " none"}`}>
              {current ? `${current.value === "yes" ? "Accepted" : "Rejected"} on ${ukDate(current.date)}` : "No choice made yet"}
            </span>
          )}
          <h2 id="gx-ck-title">{settings ? "Cookie settings" : "Can we remember who sent you?"}</h2>
          <p id="gx-ck-text">
            {settings
              ? "The only optional cookie remembers which TrueWebCart partner sent you, for 90 days. We use no ad or tracking cookies."
              : "A TrueWebCart partner sent you here. With your OK we keep a cookie for 90 days, so they get credit if you sign up. We use no ad or tracking cookies."}{" "}
            <Link href="/cookies" onClick={() => setMode(null)}>Cookie policy</Link>
          </p>
        </div>
        <div className="gx-ck-btns">
          <button ref={accept} type="button" className="gx-btn gx-o cursor-pointer" onClick={() => pick("yes")}>Accept</button>
          <button type="button" className="gx-btn gx-g cursor-pointer" onClick={() => pick("no")}>Reject</button>
        </div>
      </div>
    </div>
  );
}
