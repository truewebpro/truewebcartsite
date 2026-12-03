// src/app/robots.ts: /robots.txt. Personal review links are kept out of search.
import type { MetadataRoute } from "next";

const BASE = (process.env.SITE_URL ?? "https://www.truewebcart.com").replace(/\/$/, "");

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/review/"] }], sitemap: `${BASE}/sitemap.xml` };
}
