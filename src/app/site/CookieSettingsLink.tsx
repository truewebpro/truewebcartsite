"use client";
// src/app/site/CookieSettingsLink.tsx: "Cookie settings" in the footer bottom bar.
import { openCookieSettings } from "./consent";

export default function CookieSettingsLink() {
  return (
    <button type="button" onClick={openCookieSettings} className="m-0 p-0 border-0 bg-transparent [font:inherit] text-inherit hover:text-[var(--h-text)] cursor-pointer">Cookie settings</button>
  );
}
