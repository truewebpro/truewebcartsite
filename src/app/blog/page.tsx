// src/app/blog/page.tsx
// Blog: guides to grow an online shop. No articles yet, so it shows the topics coming and a sign-up.
import type { Metadata } from "next";
import { Newspaper } from "lucide-react";
import PageShell from "../PageShell";
import { Band, GlassPage, Heading, Hero, Sec } from "../site/glass";

export const metadata: Metadata = {
  title: "Blog: ideas to grow your online shop",
  description: "Guides and ideas for selling online: setting up your shop, getting found on Google, delivery, payments and growing sales.",
  alternates: { canonical: "/blog" },
};

const COMING = [
  { t: "Getting started", d: "How to open your online shop in a weekend, and whether you need a shop or a business website." },
  { t: "Getting found", d: "How to get your shop found on Google: titles, descriptions and Search Console." },
  { t: "Selling more", d: "Product pages that sell, and bringing shoppers back with loyalty points and reviews." },
  { t: "Delivery and payments", d: "Delivery rates, labels and tracking, and which ways to pay to offer." },
  { t: "Moving to TWCarts", d: "Moving from Shopify and other platforms: what comes across and what to check." },
  { t: "Product news", d: "New features and apps, as they arrive." },
];

export default function BlogPage() {
  return (
    <PageShell>
      <GlassPage>
        <Hero>
          <span className="gx-pill"><Newspaper size={14} aria-hidden /> Blog</span>
          <h1 className="gx-h1">Ideas to grow your online shop.</h1>
          <p className="gx-lead">Practical guides for small businesses selling online. No jargon, just what to do next.</p>
        </Hero>
        <Sec tone="a">
          <Heading title="New guides are on the way" sub="Here's what we're writing first. Get them as soon as they're out with our monthly tips email." />
          <ul className="gx-cards gx-c3 list-none p-0">
            {COMING.map((c) => (
              <li key={c.t} className="gx-card gx-lg"><h3>{c.t}</h3><p>{c.d}</p></li>
            ))}
          </ul>
          <form action="/contact" method="get" className="gx-search gx-lgp !mt-10">
            <input type="hidden" name="topic" value="newsletter" />
            <label htmlFor="blog-email" className="sr-only">Your email address</label>
            <input id="blog-email" name="email" type="email" required autoComplete="email" placeholder="Your email address" />
            <button className="gx-btn gx-o gx-sm cursor-pointer" type="submit">Sign up</button>
          </form>
          <p className="gx-h2sub gx-center !text-[14px]">Once a month. Unsubscribe any time. See our <a href="/privacy">Privacy policy</a>.</p>
        </Sec>
        <Band title="Open your online shop today." accent="Pay nothing for 3 days." text="No credit card required. Cancel any time." secondary={{ href: "/contact", label: "Contact us" }} />
      </GlassPage>
    </PageShell>
  );
}
