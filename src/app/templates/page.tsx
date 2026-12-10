// src/app/templates/page.tsx
// Templates page: website templates by kind of business, shop looks, and how it works.
import type { Metadata } from "next";
import { LayoutTemplate } from "lucide-react";
import PageShell from "../PageShell";
import Gallery from "./Gallery";
import { Band, GlassPage, Heading, Hero, Sec } from "../site/glass";

export const metadata: Metadata = {
  title: "Templates",
  description: "Free designs for business websites and online shops. Pick one made for your business; we put your name and colours on it and build it in minutes.",
};

const HOW = [
  { t: "Pick a design", d: "Choose the one made for your business and see it with your name and colours." },
  { t: "Start free for 3 days", d: "No card needed. We build your website or online shop while you wait." },
  { t: "Make it yours", d: "Change text, photos and colours yourself, or ask AI to do it for you." },
];

export default function TemplatesPage() {
  return (
    <PageShell>
      <GlassPage>
        <Hero>
          <span className="gx-pill"><LayoutTemplate size={14} aria-hidden /> Templates</span>
          <h1 className="gx-h1">A design for your business, ready today</h1>
          <p className="gx-lead">Pick a design made for your kind of business. We put your name and colours on it and build it for you in minutes. Change anything later.</p>
        </Hero>
        <Sec tone="a">
          <Gallery />
        </Sec>
        <Sec tone="b">
          <Heading title="How it works" />
          <ol className="gx-cards gx-c3 list-none p-0">
            {HOW.map((s, i) => (
              <li key={s.t} className="gx-card gx-lg">
                <span className="gx-num" aria-hidden>{i + 1}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
        </Sec>
        <Band title="Your website or online shop, today." accent="Pay nothing for 3 days." text="No credit card required. Cancel any time." />
      </GlassPage>
    </PageShell>
  );
}
