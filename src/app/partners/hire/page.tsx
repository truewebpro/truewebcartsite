// src/app/partners/hire/page.tsx: "Get matched, free": a business owner asks TrueWebCart to find a partner.
import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import PageShell from "../../PageShell";
import { GlassPage, Sec } from "../../site/glass";
import HireForm from "../HireForm";

export const metadata: Metadata = {
  title: "Hire a TrueWebCart expert: get matched, free",
  description: "Tell us what you need. We send it to up to 3 TrueWebCart partners who build this kind of online shop or website, and they contact you. Free, with no obligation.",
  alternates: { canonical: "/partners/hire" },
};

const STEPS = [
  { title: "You tell us", text: "What you need, your budget and timing." },
  { title: "We match", text: "Up to 3 partners who build this kind of shop." },
  { title: "They contact you", text: "Compare, pick one, and they build it on TrueWebCart." },
];

export default function HirePage() {
  return (
    <PageShell>
      <GlassPage>
        <Sec tone="a">
          <div className="gx-hirewrap">
            <div className="gx-center">
              <span className="gx-pill"><Sparkles size={14} strokeWidth={2.4} aria-hidden /> Get matched, free</span>
              <h1 className="gx-h1 !mt-4">Tell us what you need</h1>
              <p className="gx-lead">We&apos;ll send it to up to 3 TrueWebCart partners who fit. They contact you, usually within a day or two. It&apos;s free and there&apos;s no obligation.</p>
            </div>
            <div className="gx-form gx-lg mt-8"><HireForm /></div>
            <ol className="gx-cards gx-c3 list-none p-0 mt-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="gx-card gx-lg">
                  <span className="gx-num" aria-hidden>{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </Sec>
      </GlassPage>
    </PageShell>
  );
}
