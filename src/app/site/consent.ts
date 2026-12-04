// src/app/site/consent.ts
// Cookie consent for truewebcart.com. The only optional cookie is twc_ref (which partner sent you, 90 days).
// It is saved only after "Accept". Before that, or after "Reject", the code is kept in memory for this visit only,
// so sign-up links on the pages you open still carry it. The choice itself (twc_consent) is strictly necessary.

export const REF_RE = /^[A-Za-z0-9]{2,30}$/;
const DAY = 60 * 60 * 24;

export type Choice = { value: "yes" | "no"; date: string } | null;

let pending: string | null = null; // the ?ref= code seen on this visit, not stored anywhere

function read(name: string): string | null {
  const m = document.cookie.match(new RegExp(`(?:^|;\\s*)${name}=([^;]*)`));
  return m ? decodeURIComponent(m[1]) : null;
}
function write(name: string, value: string, maxAge: number) {
  document.cookie = `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=/; SameSite=Lax; Secure`;
}

export function choice(): Choice {
  const v = read("twc_consent");
  const m = v?.match(/^(yes|no)\.(\d{4}-\d{2}-\d{2})$/);
  return m ? { value: m[1] as "yes" | "no", date: m[2] } : null;
}

/** The partner code to put on sign-up links: the saved cookie, or the one from this visit's link. */
export function refCode(): string | null {
  const saved = read("twc_ref");
  if (saved && REF_RE.test(saved)) return saved;
  return pending;
}

/** Called with ?ref= from the address. Returns true when we need to ask. */
export function sawRef(code: string): boolean {
  if (!REF_RE.test(code)) return false;
  pending = code.toUpperCase();
  window.dispatchEvent(new Event("twc:ref"));
  const c = choice();
  if (c?.value === "yes") {
    if (!read("twc_ref")) write("twc_ref", pending, 90 * DAY);
    return false;
  }
  return c === null;
}

export function decide(value: "yes" | "no") {
  write("twc_consent", `${value}.${new Date().toISOString().slice(0, 10)}`, 180 * DAY);
  if (value === "yes" && pending && !read("twc_ref")) write("twc_ref", pending, 90 * DAY);
  if (value === "no") write("twc_ref", "", 0);
  window.dispatchEvent(new Event("twc:ref"));
}

/** Footer "Cookie settings". */
export function openCookieSettings() {
  window.dispatchEvent(new Event("twc:cookie-settings"));
}
