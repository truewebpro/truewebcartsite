// src/app/about/page.tsx
// About us: who makes TrueWebCart, what we believe and where to go next.
import type { Metadata } from "next";
import Link from "next/link";
import { Building2 } from "lucide-react";
import PageShell from "../PageShell";
import { Band, GlassPage, Heading, Hero, Sec } from "../site/glass";
import { SIGNUP_URL } from "../site/links";
import { COMPANY } from "@/lib/legal";

export const metadata: Metadata = {
  title: "About TrueWebCart",
  description: "TrueWebCart is made by TrueWeb Pro Limited, a UK company. We build the tools small businesses use to sell online, wherever they are.",
  alternates: { canonical: "/about" },
};

const BELIEFS = [
  { t: "Your shop is yours", d: "Your products, customers and orders belong to you, not to us." },
  { t: "Everything in one place", d: "Payments, delivery labels, reviews, loyalty and bookings are built in, not bolted on." },
  { t: "Clear prices", d: "One monthly price per plan. No surprise fees from us on your sales." },
  { t: "Real help", d: "Talk to people who know the product, by email and chat." },
];

const BUILD = [
  { t: "Online shops", d: "Sell products, take payments, print delivery labels and grow with built-in apps.", href: "/online-shop", cta: "See shop features" },
  { t: "Business websites", d: "Pages, forms and booking requests for services, restaurants and local businesses.", href: "/websites", cta: "See website features" },
  { t: "On your phone", d: "Run orders, stock and chats from the TrueWebCart app for iPhone and Android.", href: "/mobile-app", cta: "See the app" },
];

export default function AboutPage() {
  const details = [`${COMPANY.name}`, `Registered in ${COMPANY.where}`, COMPANY.number && `Company number ${COMPANY.number}`, COMPANY.office && `Registered office: ${COMPANY.office}`].filter(Boolean);
  return (
    <PageShell>
      <GlassPage>
        <Hero>
          <span className="gx-pill"><Building2 size={14} aria-hidden /> About us</span>
          <h1 className="gx-h1">Selling online should be simple.</h1>
          <p className="gx-lead">TrueWebCart gives every business its own online shop or website, with payments, delivery, apps and help built in. No developers, no plugins to juggle.</p>
          <div className="gx-cta justify-center">
            <a className="gx-btn gx-o" href={SIGNUP_URL}>Start Free Today</a>
            <Link className="gx-btn gx-g" href="/pricing">See pricing</Link>
          </div>
        </Hero>
        <Sec tone="a">
          <Heading title="Who we are" sub={`TrueWebCart is made by ${COMPANY.name}, a company registered in ${COMPANY.where}. TrueWeb Pro builds online shops and websites for businesses, and TrueWebCart puts that work in one place, ready for anyone to use.`} />
          <p className="gx-h2sub gx-center">Every shop on TrueWebCart runs on its own system, with its own database. One shop&apos;s busy day never slows another shop down.</p>
        </Sec>
        <Sec tone="b">
          <Heading title="What we believe" />
          <ul className="gx-cards gx-c4 list-none p-0">
            {BELIEFS.map((b) => (
              <li key={b.t} className="gx-card gx-lg"><h3>{b.t}</h3><p>{b.d}</p></li>
            ))}
          </ul>
        </Sec>
        <Sec tone="a">
          <Heading title="What you can build" />
          <ul className="gx-cards gx-c3 list-none p-0">
            {BUILD.map((b) => (
              <li key={b.t} className="gx-card gx-lg"><h3>{b.t}</h3><p>{b.d}</p><Link className="gx-btn gx-g gx-sm mt-4 self-start" href={b.href}>{b.cta}</Link></li>
            ))}
          </ul>
        </Sec>
        <Sec tone="b">
          <ul className="gx-cards gx-c3 list-none p-0">
            <li className="gx-card gx-lg"><h3>Migrating from somewhere else?</h3><p>We bring your products, customers and orders across from Shopify, Wix, WooCommerce or OpenCart.</p><Link className="gx-btn gx-g gx-sm mt-4 self-start" href="/migrate">See how moving works</Link></li>
            <li className="gx-card gx-lg"><h3>Need someone to build it?</h3><p>Hire a TrueWebCart partner, or ask our own team for a fixed quote.</p><Link className="gx-btn gx-g gx-sm mt-4 self-start" href="/partners/directory">Find a partner</Link></li>
            <li className="gx-card gx-lg"><h3>Build shops for clients?</h3><p>Join the Partner Program and earn on every store you bring.</p><Link className="gx-btn gx-g gx-sm mt-4 self-start" href="/partners">Join the Partner Program</Link></li>
          </ul>
          <p className="gx-h2sub gx-center !text-[14px] !mt-10">{details.join(" · ")}</p>
        </Sec>
        <Band title="Open your online shop today." accent="Pay nothing for 3 days." text="No credit card required. Cancel any time." secondary={{ href: "/contact", label: "Contact us" }} />
      </GlassPage>
    </PageShell>
  );
}
