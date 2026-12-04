"use client";
// src/app/site/RefLinks.tsx
// Partner Program: a visitor who came with ?ref=CODE has it kept for this visit, and for 90 days if they accept the
// cookie (src/app/site/consent.ts). Every sign-up link on the site then carries the code, so the new shop is linked to that partner.
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ADMIN_URL } from "./links";
import { refCode } from "./consent";

export default function RefLinks() {
  const path = usePathname();

  const [n, bump] = useState(0);
  useEffect(() => {
    const again = () => bump((n) => n + 1);
    window.addEventListener("twc:ref", again);
    return () => window.removeEventListener("twc:ref", again);
  }, []);

  useEffect(() => {
    const ref = refCode();
    if (!ref) return;
    const tag = () =>
      document.querySelectorAll<HTMLAnchorElement>(`a[href^="${ADMIN_URL}/signup"]`).forEach((a) => {
        const url = new URL(a.href);
        if (url.searchParams.has("ref")) return;
        url.searchParams.set("ref", ref);
        a.href = url.toString();
      });
    tag();
    const watch = new MutationObserver(tag);
    watch.observe(document.body, { childList: true, subtree: true });
    return () => watch.disconnect();
  }, [path, n]);

  return null;
}
