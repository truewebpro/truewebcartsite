import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./home/home.css";
import "./home/mock.css";
import "./site/glass.css";
import RefLinks from "./site/RefLinks";
import CookieConsent from "./site/CookieConsent";
import { SOCIAL_URLS } from "./site/social";
import { COMPANY } from "@/lib/legal";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://www.truewebcart.com"),
  title: {
    default: "TrueWebCart: open your online shop today, 3 days free",
    template: "%s | TrueWebCart",
  },
  description:
    "Online shops and websites for businesses anywhere, with payments, delivery labels and an AI assistant built in. 3 days free, no credit card required.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#050f24" },
  ],
};

/** Sets the saved theme before the page paints, so there is no flash. Light is the default. */
/** A ?theme=dark or ?theme=light link shows that theme without saving it (handy for sharing previews). */
const THEME_SCRIPT = `(function(){var r=document.documentElement;function z(){r.style.setProperty("--hz",String(Math.min(1,r.clientWidth/1440)))}z();addEventListener("resize",z)})();try{var q=new URLSearchParams(location.search).get("theme");var t=q||localStorage.getItem("tw-theme");document.documentElement.dataset.theme=t==="dark"?"dark":"light"}catch(e){document.documentElement.dataset.theme="light"}`;

const SITE = process.env.SITE_URL ?? "https://www.truewebcart.com";
// Organization schema for search engines; sameAs lists our real social profiles.
const ORG_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "TrueWebCart",
  legalName: COMPANY.name,
  url: SITE,
  logo: `${SITE}/logo.png`,
  email: COMPANY.email,
  sameAs: SOCIAL_URLS,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${jakarta.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_SCHEMA).replace(/</g, "\\u003c") }} />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <RefLinks />
        <CookieConsent />
      </body>
    </html>
  );
}
