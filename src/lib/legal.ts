// src/lib/legal.ts
// Words for the legal pages (Terms, Privacy, Cookies, Data processing, Acceptable use).
// First drafts agreed 03/12/2026; to be checked by a UK solicitor. Company number, registered office,
// emails and the ICO number: COMPANY below (company details 03/12/2026, ICO registration 04/12/2026).

export type LegalBlock = { p: string } | { ul: string[] } | { ol: string[] } | { table: { head: string[]; rows: string[][] } };
export interface LegalDoc {
  title: string;
  description: string;
  lead: string;
  updated: string;
  intro?: LegalBlock[];
  sections: { h: string; blocks: LegalBlock[] }[];
}

/** Filled in as the owner gives them; empty parts are left out of the pages. */
export const COMPANY = {
  name: "TrueWeb Pro Limited",
  where: "England and Wales",
  number: "15007417",
  office: "6 Park Lane, Whitefield, United Kingdom, M45 7PB",
  ico: "ZC319950",
  email: "support@truewebcart.com",
};

const UPDATED = "4 Dec 2026";
const CONTACT = `[our contact form](/contact) or by email at [${COMPANY.email}](mailto:${COMPANY.email})`;
const who = [
  `${COMPANY.name}, a company registered in ${COMPANY.where}`,
  COMPANY.number && `company number ${COMPANY.number}`,
  COMPANY.office && `registered office ${COMPANY.office}`,
].filter(Boolean).join(", ");

export const TERMS: LegalDoc = {
  title: "Terms of service",
  description: "The terms for using TrueWebCart to run an online shop or business website.",
  lead: "The agreement between you and TrueWebCart when you use it to run an online shop or website.",
  updated: UPDATED,
  sections: [
    { h: "1. About these terms", blocks: [
      { p: `These terms are an agreement between you and ${who} ("TrueWebCart", "we", "us"). They cover your use of TrueWebCart: the admin, your online shop or website, the mobile app and our apps.` },
      { p: "By creating an account you agree to these terms. If you sign up for a business, you confirm you can agree for it." },
    ] },
    { h: "2. Who can use TrueWebCart", blocks: [{ ul: [
      "You must be 18 or over.",
      "TrueWebCart is for running a business. You are not a consumer when you use it.",
      "Give us true details and keep them up to date. Keep your password safe; you are responsible for what happens in your account.",
    ] }] },
    { h: "3. Free trial", blocks: [{ ul: [
      "New shops get 3 days free. No card is needed. One free trial per email address.",
      "The 3 days start when your shop is ready. Your shop stays behind a password page until you choose a plan.",
      "If you don't choose a plan, your shop pauses after 3 days. We keep it for 30 days, then remove it and everything in it.",
    ] }] },
    { h: "4. Plans, apps and payment", blocks: [{ ul: [
      "Plans are paid monthly or yearly, in advance, in pounds sterling. Prices shown exclude VAT, which we add where it applies.",
      "Payments are taken by Stripe from the card you add. Your plan renews automatically until you cancel.",
      "You can upgrade or downgrade any time. We work out the difference for the rest of the period.",
      "Some apps are included in your plan. Others can be added for their own monthly or yearly price.",
      "**App trials:** when an app's free trial ends, it carries on as a paid add-on on your card. We remind you by email and in your admin 3 days before.",
      "**Premium templates** are a one-off payment. You keep them while your shop is on TrueWebCart.",
      "If a payment fails, we'll ask you to update your card. If it still isn't paid, we may pause your shop until it is.",
      "We may change our prices. We'll tell you at least 30 days before a new price applies to you.",
    ] }] },
    { h: "5. Cancelling", blocks: [{ ul: [
      "Cancel any time from Settings › Plan. Your plan runs to the end of the period you've paid for, then stops.",
      "We don't refund part-used periods, unless the law says we must.",
      "After your plan ends, your shop pauses. We keep your data for 30 days so you can come back, then delete it.",
    ] }] },
    { h: "6. Your shop and what you sell", blocks: [{ ul: [
      "You are responsible for your shop, your products, your prices, your customer service and the laws that apply to your sales, including consumer, tax and age-restriction rules.",
      "If you sell age-restricted products, you must check your customers' age. TrueWebCart' age check apps help, but the duty is yours.",
      "Follow our [Acceptable use rules](/acceptable-use). Don't use TrueWebCart to sell or share anything illegal, harmful, misleading, counterfeit or that breaks someone else's rights.",
      "You keep ownership of your content. You give us permission to host, copy and show it only to run TrueWebCart for you.",
    ] }] },
    { h: "7. Your customers' data", blocks: [
      { p: "You decide what personal data your shop collects from your customers. For that data you are the controller and we are your processor. Our [Data processing terms](/data-processing) form part of these terms. You must have a privacy policy for your shop and follow data protection law." },
    ] },
    { h: "8. Other services we connect to", blocks: [
      { p: "Payments, delivery, email, Google and other services are run by other companies (for example Stripe, PayPal, Sendcloud and Google). Their own terms apply when you connect them. We aren't responsible for how they work." },
    ] },
    { h: "9. Domains", blocks: [
      { p: "If you buy a domain through us, it's registered in your name for the period you pay for and renews unless you turn renewal off. If you connect a domain you own, you stay responsible for it with your registrar." },
    ] },
    { h: "10. People who help you", blocks: [
      { p: "You can add staff and TrueWebCart partners to your shop. You control what they can see and do, and you can remove them any time. You are responsible for what they do in your shop." },
    ] },
    { h: "11. AI features", blocks: [
      { p: "Some features write or suggest text, answer customers or make images using AI. Results can be wrong. Check them before you publish or rely on them. Don't put anything into AI features you aren't allowed to share." },
    ] },
    { h: "12. Keeping TrueWebCart running", blocks: [
      { p: "We work to keep TrueWebCart available all the time, but we can't promise it will never be down. We may pause it for planned work, ideally at quiet times and with notice. We improve TrueWebCart often, and may change or retire features." },
    ] },
    { h: "13. Suspending or closing accounts", blocks: [
      { p: "We may suspend or close your shop, with notice where we can, if you break these terms, don't pay, put others at risk or the law requires it. [You can close your account any time](/delete-account)." },
    ] },
    { h: "14. Our rights", blocks: [
      { p: "TrueWebCart, its software, designs, templates and brand belong to us or our licensors. You may use them only to run your shop. Don't copy, resell or reverse-engineer TrueWebCart." },
    ] },
    { h: "15. Liability", blocks: [{ ul: [
      "Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or anything else the law doesn't allow us to limit.",
      "We aren't liable for loss of profit, sales, business, goodwill or data, or for indirect losses.",
      "Our total liability to you in any 12 months is limited to the fees you paid us in those 12 months.",
      "You'll cover our reasonable costs if a claim is brought against us because of your shop, your products or your breach of these terms.",
    ] }] },
    { h: "16. Changes to these terms", blocks: [
      { p: "We may update these terms. For important changes we'll tell you by email or in your admin at least 30 days before. If you keep using TrueWebCart after that, the new terms apply." },
    ] },
    { h: "17. Law and disputes", blocks: [
      { p: `These terms are governed by the law of England and Wales, and its courts deal with any dispute. Please contact us first through ${CONTACT}; most problems are sorted quickly.` },
      { p: "Partners: the [Partner Program terms](/partners) apply too. See also our [Privacy policy](/privacy) and [Cookie policy](/cookies)." },
    ] },
  ],
};

const PROCESSORS: string[][] = [
  ["Stripe", "Plan payments, shop card payments and partner payouts"],
  ["PayPal", "Partner payouts and shop payments, when chosen"],
  ["Railway", "Hosting our systems and each shop's database"],
  ["Vercel", "Hosting shop storefronts"],
  ["Amazon Web Services", "File storage and address lookup"],
  ["Cloudflare", "Security and routing for the admin"],
  ["Our email delivery provider", "Sending emails"],
  ["Anthropic", "AI writing and the shop assistant, when used"],
  ["Google", "Analytics, Search Console and Calendar, when a shop connects them"],
  ["Firebase (Google)", "Notifications in the mobile app"],
  ["TrackingMore, Sendcloud", "Parcel tracking and delivery labels, when used"],
];

export const PRIVACY: LegalDoc = {
  title: "Privacy policy",
  description: "How TrueWebCart collects, uses and protects personal data, and the choices you have.",
  lead: "What personal data we collect, why, who we share it with and the choices you have.",
  updated: UPDATED,
  sections: [
    { h: "1. Who we are", blocks: [
      { p: `TrueWebCart is run by ${who}.${COMPANY.ico ? ` We are registered with the Information Commissioner's Office, number ${COMPANY.ico}.` : ""} For anything about your data, contact us through ${CONTACT}.` },
    ] },
    { h: "2. Whose data this covers", blocks: [
      { ul: [
        "People who visit truewebcart.com and twcarts.com",
        "Shop owners and their staff who use TrueWebCart",
        "TrueWebCart partners and their team members",
        "People who contact us, ask to hire a partner or leave a review of a partner",
        "People who use the TW Cart mobile app",
      ] },
      { p: "**Shoppers on a TrueWebCart shop:** each shop decides what it collects from its customers and has its own privacy policy. For that data the shop is in charge (the controller) and we only process it on the shop's behalf. Questions about it go to the shop first." },
    ] },
    { h: "3. What we collect and why", blocks: [
      { table: { head: ["What", "Examples", "Why we use it", "Legal basis"], rows: [
        ["Account details", "Name, email, mobile, business name, password (stored scrambled)", "To set up and run your account and shop", "Contract"],
        ["Billing details", "Plan, invoices, billing address, last 4 digits of your card", "To take payment and keep tax records", "Contract, legal duty"],
        ["Shop content", "Products, pages, settings, files you upload", "To host and show your shop", "Contract"],
        ["Partner details", "Company, country, services, payout method, team members", "To run the Partner Program and pay commission", "Contract"],
        ["Messages", "Contact forms, chats, hire requests, help tickets", "To answer you and match you with a partner", "Legitimate interests"],
        ["Reviews of partners", "Rating, comment, first name, business name", "To show honest reviews in the partner directory", "Consent"],
        ["Usage and device data", "Pages viewed, IP address, browser, sign-in times", "To keep accounts secure, fix problems and improve TrueWebCart", "Legitimate interests"],
        ["Referral data", "The partner link you arrived from", "To credit the right partner", "Consent (cookie)"],
        ["Tips and news emails", "Email address", "To send our monthly email", "Consent"],
      ] } },
      { p: "We never see full card numbers. Stripe and PayPal handle them." },
    ] },
    { h: "4. The TW Cart mobile app", blocks: [
      { p: "Shop owners and their staff use the TW Cart app to run their shop from a phone or tablet (iPhone, iPad and Android). It uses data like this:" },
      { ul: [
        "**Signing in:** you sign in with your email and password, which TrueWebCart checks. The app then keeps a sign-in token on your phone so you stay signed in. If you tick \"Remember me\", the app keeps only your email address on the phone. When you sign in, the app also sends your phone's make and model, its system (iOS or Android) and the app version, so you can see which phones are signed in.",
        "**Phone alerts:** if you allow alerts, the app sends a notification token for your phone to your shop's TrueWebCart system. We use it only to send you alerts about new orders, chats and stock, through Firebase Cloud Messaging (Google) and Apple's push service. Switching alerts off in the app, or signing out, removes the token from the shop you're using.",
        "**Camera:** used only when you choose to scan a barcode or tracking number, or to take a photo (for example for a product or a help request). Scanning happens on your phone. Photos are only uploaded when you save or send them.",
        "**Face ID and fingerprint:** if you turn on unlocking with Face ID, Touch ID or your fingerprint, your phone checks it. We never receive or store biometric data.",
        "**Your shop's data:** the orders, customers and products you see in the app are the same data as in the web admin. For your shoppers' data the shop is the controller and we are the processor (see our [Data processing terms](/data-processing)).",
        "**No ads or tracking:** the app shows no ads, uses no advertising IDs, doesn't track you across other apps or websites, and we never sell your data.",
        "**Crash and diagnostics data:** the app collects none. Apple or Google may share crash reports with us if you agreed to that in your phone settings.",
      ] },
      { p: "To delete your account and the data in the app, see [Delete your account](/delete-account)." },
    ] },
    { h: "5. Who we share it with", blocks: [
      { p: "We don't sell personal data. We share it only with companies that help us run TrueWebCart, under contracts that protect it:" },
      { table: { head: ["Company", "What for"], rows: PROCESSORS } },
      { p: "We may also share data with TrueWebCart partners you choose to work with, our professional advisers, or authorities when the law requires it." },
    ] },
    { h: "6. Data outside the UK", blocks: [
      { p: "Some of these companies store or reach data outside the UK, including in the EU and the US. When that happens we use safeguards UK law accepts, such as the UK's International Data Transfer Agreement or the UK Extension to the EU-US Data Privacy Framework." },
    ] },
    { h: "7. How long we keep it", blocks: [{ ul: [
      "**Account and shop data:** while your account is open, then 30 days after it closes, then deleted.",
      "**Free trial shops not paid for:** removed 30 days after the trial ends.",
      "**Invoices and payment records:** 6 years, for tax law.",
      "**Messages and help tickets:** only as long as we need them to help you.",
      "**Partner reviews:** while the partner is listed, or until the reviewer removes them.",
      "**Security logs:** for a limited time, to protect accounts.",
      "**Tips email list:** until you unsubscribe (every email has a link).",
      "**Phone alert tokens:** deleted when you switch alerts off, sign out or delete your account. Tokens that stop working are removed automatically.",
      "**Signed-in phone details:** kept with your account and deleted with it.",
    ] }] },
    { h: "8. Keeping it safe", blocks: [
      { p: "Each shop has its own database. Data is encrypted in transit, passwords are stored scrambled, payment secrets are encrypted, and staff access is limited to what they need. Partners can turn on two-step sign-in." },
    ] },
    { h: "9. Your rights", blocks: [
      { p: "You can ask us to:" },
      { ul: [
        "give you a copy of your data",
        "correct it",
        "delete it",
        "limit or stop how we use it",
        "send it to you or another company in a common format",
        "stop using it where you gave consent (this doesn't affect what we did before)",
      ] },
      { p: "To delete your account, follow the steps on [Delete your account](/delete-account)." },
      { p: `Contact us through ${CONTACT}. We'll reply within one month. If you're unhappy with how we handle your data, you can complain to the Information Commissioner's Office at [ico.org.uk](https://ico.org.uk) or on 0303 123 1113.` },
    ] },
    { h: "10. Emails from us", blocks: [
      { p: "We send emails about your account, payments and security; these are part of the service. Tips and news emails are optional; every one has an unsubscribe link." },
    ] },
    { h: "11. Children", blocks: [
      { p: "TrueWebCart is for businesses and people aged 18 or over. We don't knowingly collect data from children." },
    ] },
    { h: "12. Changes", blocks: [
      { p: "We'll update this policy when how we use data changes, and show the date at the top. For big changes we'll tell account holders by email. See also our [Cookie policy](/cookies)." },
    ] },
  ],
};

export const COOKIES: LegalDoc = {
  title: "Cookie policy",
  description: "The cookies TrueWebCart uses on its own sites, what each one does and how long it lasts.",
  lead: "The few cookies we use on our own sites, what each one does and how long it lasts.",
  updated: UPDATED,
  intro: [
    { p: "Cookies are small files a website saves in your browser. We use as few as we can. We don't use advertising cookies, and truewebcart.com has no tracking or analytics cookies." },
  ],
  sections: [
    { h: "On truewebcart.com", blocks: [{ table: { head: ["Name", "What it does", "How long"], rows: [
      ["twc_ref", "Remembers which TrueWebCart partner sent you, so they're credited if you sign up. Saved only if you choose Accept", "90 days"],
      ["twc_consent", "Remembers your Accept or Reject choice, so we don't ask again. Strictly necessary", "6 months"],
      ["tw-theme", "Remembers if you chose light or dark mode. Kept in your browser's storage and never sent to us", "Until you clear it"],
    ] } }] },
    { h: "When you sign up or sign in", blocks: [
      { p: "On admin.twcarts.com and partners.truewebcart.com:" },
      { table: { head: ["Name", "What it does", "How long"], rows: [
        ["Session cookie", "Keeps you signed in and remembers your sign-up steps", "Until you sign out, or after a while without use"],
        ["XSRF-TOKEN", "Stops other websites sending forms as you", "Same as the session"],
        ["twc_partner_device", "Skips the two-step code on a device you chose to trust. Set only if you tick \"Trust this device\"", "30 days"],
      ] } },
      { p: "These are strictly necessary: signing in doesn't work without them." },
    ] },
    { h: "On shops built with TrueWebCart", blocks: [
      { p: "Each shop chooses its own cookies, for example for the cart, sign-in, and analytics or ads it turns on. Shops show their own cookie banner and policy. Contact the shop with any questions." },
    ] },
    { h: "Your choices", blocks: [
      { p: "If you arrive from a TrueWebCart partner's link, we ask before saving twc_ref. Choose Accept or Reject; if you reject, the partner is still credited if you sign up during that visit, but nothing is saved. Change your mind any time with \"Cookie settings\" at the bottom of every page." },
      { p: "You can also block or delete cookies in your browser settings. If you block strictly necessary cookies, signing in won't work." },
      { p: `Questions? Contact us through ${CONTACT}. More about how we use data is in our [Privacy policy](/privacy).` },
    ] },
  ],
};

export const DATA_PROCESSING: LegalDoc = {
  title: "Data processing terms",
  description: "How TrueWebCart processes your customers' personal data on your behalf, under UK GDPR.",
  lead: "How we handle your customers' personal data for you, as your processor under UK GDPR.",
  updated: UPDATED,
  intro: [
    { p: `These terms form part of the [Terms of service](/terms). They apply when your shop collects personal data about your customers and TrueWebCart stores or uses it for you. You (the shop owner) are the controller. ${COMPANY.name} is your processor.` },
  ],
  sections: [
    { h: "1. What we process", blocks: [{ table: { head: ["", "Details"], rows: [
      ["Whose data", "Your shop's customers, newsletter subscribers, people who book, review or chat with your shop, and your staff"],
      ["What data", "Names, email addresses, phone numbers, delivery and billing addresses, orders, bookings, messages, reviews, account details, date of birth where your shop checks age, and device and usage data on your shop"],
      ["Why", "To host and run your shop and the apps you switch on: taking orders and payments, sending emails, delivery labels and tracking, bookings, loyalty, reviews and the shop assistant"],
      ["How long", "While your shop is on TrueWebCart, then 30 days after it closes"],
    ] } }] },
    { h: "2. What we promise", blocks: [{ ol: [
      "We only use the data to run your shop, on your instructions. Your settings and the apps you switch on are your instructions.",
      "Everyone at TrueWebCart who can see the data must keep it confidential.",
      "We keep it secure (see section 6).",
      "We help you answer your customers when they ask to see, correct or delete their data. Most of this you can do yourself in your admin.",
      "We tell you without undue delay if a breach affects your shop's data, and give you what you need to report it.",
      "We help with data protection impact assessments and questions from the ICO where they concern TrueWebCart.",
      "When your shop closes we delete the data after 30 days, unless the law makes us keep it. Download what you need before then.",
      "We give you the information you need to show we meet these terms. Reasonable audits can be arranged with 30 days' notice.",
    ] }] },
    { h: "3. Companies we use", blocks: [
      { p: "You agree we can use the companies (sub-processors) listed in our [Privacy policy](/privacy) to help run your shop. Each is bound by data protection terms at least as strong as these. We'll tell you at least 30 days before we add or change one. If you object for a good data protection reason, we'll work with you on a fix; if we can't find one, you can cancel without penalty." },
    ] },
    { h: "4. Data outside the UK", blocks: [
      { p: "When a sub-processor handles data outside the UK, we use safeguards UK law accepts, such as the International Data Transfer Agreement or the UK Extension to the EU-US Data Privacy Framework." },
    ] },
    { h: "5. Your part", blocks: [{ ul: [
      "Have a lawful reason to collect your customers' data, and tell them in your shop's privacy policy.",
      "Get consent where it's needed, for example for marketing emails and non-essential cookies. TrueWebCart gives you the tools; switching them on is your choice.",
      "Only switch on apps and connections you're happy to share data with.",
    ] }] },
    { h: "6. How we keep it safe", blocks: [{ ul: [
      "A separate database for every shop",
      "Encryption in transit (HTTPS), and for payment and connection secrets when stored",
      "Card details handled by the payment provider, never stored by TrueWebCart",
      "Staff access limited to what's needed, with activity logs",
    ] }] },
    { h: "7. Liability", blocks: [
      { p: "The liability limits in the Terms of service apply to these terms too. If these terms and the Terms of service disagree about personal data, these terms win." },
    ] },
  ],
};

export const ACCEPTABLE_USE: LegalDoc = {
  title: "Acceptable use",
  description: "What you can and can't sell or do with a TrueWebCart online shop or website.",
  lead: "What you can and can't sell or do with a TrueWebCart online shop or website.",
  updated: UPDATED,
  intro: [
    { p: "This list is part of the [Terms of service](/terms). It applies to every shop, website, partner and user on TrueWebCart. The law where you and your customers are always applies too." },
  ],
  sections: [
    { h: "You can't sell", blocks: [{ ul: [
      "Anything illegal where you or your customers are",
      "Illegal drugs, and products made to look like legal alternatives to them",
      "Weapons made to cause harm, guns and their parts, ammunition and explosives",
      "Counterfeit or fake branded goods, or anything that copies someone else's work without permission",
      "Stolen goods, or personal data",
      "Prescription medicines without the right licence",
      "Products that make false health claims",
      "Content that sexually exploits anyone, or adult content where it's illegal",
      "Content that promotes violence, hatred or terrorism",
    ] }] },
    { h: "You can sell, with the right checks", blocks: [
      { p: "These are allowed when you follow the law that applies and take the checks it needs:" },
      { ul: [
        "**Age-restricted products** such as vapes and e-liquids, alcohol, knives and blades, and lottery or gambling products: check age at checkout and on delivery. TrueWebCart' age check apps help.",
        "**Regulated products** such as food, cosmetics, supplements, CBD and toys: meet the labelling and safety rules.",
        "**Services that need a licence or registration:** keep it up to date and show it where the law asks.",
      ] },
      { p: "Payment providers have their own rules. Stripe and PayPal may refuse some products even when they're legal. Check their lists before you start." },
    ] },
    { h: "You can't use TrueWebCart to", blocks: [{ ul: [
      "Send spam, or email people who haven't agreed to hear from you",
      "Trick people: phishing, fake shops, false prices or delivery promises",
      "Post fake reviews or pay for reviews without saying so",
      "Spread viruses or harmful code, or attack other systems",
      "Overload TrueWebCart, get round its limits or copy it in bulk with bots",
      "Resell or share access to TrueWebCart without our agreement",
      "Harass, threaten or share private information about anyone",
    ] }] },
    { h: "If a shop breaks these rules", blocks: [
      { p: "Depending on how serious it is, we may ask you to remove something, hide products, pause your shop or close your account. Where we can, we'll tell you first and give you time to fix it. We'll report illegal activity to the authorities." },
    ] },
    { h: "Report a problem", blocks: [
      { p: `Seen a shop breaking these rules? Tell us through ${CONTACT}, with the shop address and what you found.` },
    ] },
  ],
};

export const DELETE_ACCOUNT: LegalDoc = {
  title: "Delete your account",
  description: "How to delete your TrueWebCart account, including the TW Cart app, what we delete and what we have to keep.",
  lead: "How to delete your TrueWebCart account, what we delete and what the law makes us keep.",
  updated: UPDATED,
  intro: [
    { p: "This page is for people with a TrueWebCart account: shop owners, their staff and TrueWebCart partners, including people who use the TW Cart mobile app." },
  ],
  sections: [
    { h: "How to delete your account", blocks: [
      { ol: [
        "**Shop owners:** cancel your plan first in Settings › Plan, so you aren't charged again.",
        "**Ask us to delete it:** send a request through our [contact form](/contact?service=delete-account), or email [support@truewebcart.com](mailto:support@truewebcart.com), from the email address on your account. Or sign in and ask from Help and support in your admin.",
        "We email you to confirm it's really you before we delete anything.",
      ] },
    ] },
    { h: "Staff", blocks: [
      { p: "The shop owner can remove you in Settings › Staff. You can also ask us, using the steps above." },
    ] },
    { h: "What happens next", blocks: [{ ul: [
      "Access stops straight away.",
      "Your account, shops, products, customers, orders, files and phone alert tokens are deleted within 30 days.",
      "Download anything you need before you ask, for example your product list.",
    ] }] },
    { h: "What we keep", blocks: [{ ul: [
      "Invoices and payment records, for 6 years, because tax law says we must.",
      "Anything else the law makes us keep, only for as long as it does.",
      "Totals with no personal details, which can't identify you.",
    ] }] },
    { h: "Shoppers of a TrueWebCart shop", blocks: [
      { p: "If you have an account with a shop that uses TrueWebCart, contact that shop to delete it. The shop owner can delete your account in their admin. See our [Privacy policy](/privacy) for more." },
    ] },
  ],
};
