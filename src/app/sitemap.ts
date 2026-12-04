// src/app/sitemap.ts: every public page of truewebcart.com, for search engines (/sitemap.xml).
import type { MetadataRoute } from "next";
import { SOLUTIONS } from "@/lib/solutions";
import { MIGRATIONS } from "@/lib/migrations";
import { SERVICES_SEED } from "@/lib/services-seed";

const BASE = (process.env.SITE_URL ?? "https://www.truewebcart.com").replace(/\/$/, "");

const PAGES = [
  "", "/online-shop", "/websites", "/pricing", "/templates", "/app-store", "/domains", "/mobile-app",
  "/migrate", "/services", "/partners", "/partners/directory", "/partners/hire", "/faqs", "/contact",
  "/about", "/blog", "/terms", "/privacy", "/cookies", "/data-processing", "/acceptable-use", "/delete-account",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...PAGES.map((p) => ({ url: `${BASE}${p}`, lastModified: now })),
    ...SOLUTIONS.map((s) => ({ url: `${BASE}/solutions/${s.slug}`, lastModified: now })),
    ...MIGRATIONS.map((m) => ({ url: `${BASE}/migrate/${m.slug}`, lastModified: now })),
    ...SERVICES_SEED.map((s) => ({ url: `${BASE}/services/${s.slug}`, lastModified: now })),
  ];
}
