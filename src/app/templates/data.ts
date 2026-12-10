// src/app/templates/data.ts
// Website templates shown on /templates. Mirrors the platform config/templates.php list.
export type Tpl = { key: string; name: string; brand: string; cat: string; desc: string; pages: string[]; primary: string; accent: string; hero: string; imgs: string[] };

export const TEMPLATES: Tpl[] = [
  {
    "key": "marisol",
    "name": "Marisol",
    "brand": "Marisol",
    "cat": "Restaurant or cafe",
    "desc": "A warm, photo-led restaurant site: a full-width hero, your menu as a price list, your story, a gallery and table bookings that land in your Inbox.",
    "pages": [
      "Home",
      "Menu",
      "About",
      "Gallery",
      "Book a table"
    ],
    "primary": "#1E3A2F",
    "accent": "#D9A23B",
    "hero": "Long lunches, slow suppers.",
    "imgs": [
      "/templates/marisol/interior.webp",
      "/templates/marisol/seabass.webp",
      "/templates/marisol/terrace.webp"
    ]
  },
  {
    "key": "bloom",
    "name": "Bloom",
    "brand": "Bloom Studio",
    "cat": "Salon and beauty",
    "desc": "A soft, elegant salon site: a full photo banner, treatments with prices, your team, reviews and appointment requests that land in your Inbox.",
    "pages": [
      "Home",
      "Treatments",
      "About",
      "Book now"
    ],
    "primary": "#5A3A4A",
    "accent": "#E7B7B5",
    "hero": "Hair and beauty, done beautifully.",
    "imgs": [
      "/templates/bloom/hero.webp",
      "/templates/bloom/a.webp",
      "/templates/bloom/b.webp"
    ]
  },
  {
    "key": "ironside",
    "name": "Ironside",
    "brand": "Ironside Building",
    "cat": "Trades and building",
    "desc": "A strong, trustworthy trades site: a bold banner, your services with guide prices, recent jobs, reviews and quote requests that land in your Inbox.",
    "pages": [
      "Home",
      "Services",
      "About",
      "Get a free quote"
    ],
    "primary": "#1C2530",
    "accent": "#E2A33B",
    "hero": "Reliable work. Fair prices. Done right.",
    "imgs": [
      "/templates/ironside/hero.webp",
      "/templates/ironside/a.webp",
      "/templates/ironside/b.webp"
    ]
  },
  {
    "key": "clearwell",
    "name": "Clearwell",
    "brand": "Clearwell Clinic",
    "cat": "Health and clinic",
    "desc": "A calm, reassuring clinic site: a clear banner, treatments and fees, your clinicians, patient reviews and appointment requests.",
    "pages": [
      "Home",
      "Treatments",
      "About",
      "Book an appointment"
    ],
    "primary": "#12343B",
    "accent": "#4FA3A5",
    "hero": "Caring for you and your family.",
    "imgs": [
      "/templates/clearwell/hero.webp",
      "/templates/clearwell/a.webp",
      "/templates/clearwell/b.webp"
    ]
  },
  {
    "key": "ledger",
    "name": "Ledger",
    "brand": "Ledger & Co",
    "cat": "Professional services",
    "desc": "A confident site for advisers: a clear promise, services with fixed fees, your story, client reviews and a free call request.",
    "pages": [
      "Home",
      "Services",
      "About",
      "Contact"
    ],
    "primary": "#14213D",
    "accent": "#C9A227",
    "hero": "Clear advice you can trust.",
    "imgs": [
      "/templates/ledger/hero.webp",
      "/templates/ledger/a.webp",
      "/templates/ledger/b.webp"
    ]
  },
  {
    "key": "keystone",
    "name": "Keystone",
    "brand": "Keystone Homes",
    "cat": "Property",
    "desc": "A polished estate agent site: a homes banner, services and fees, your story, reviews and valuation requests.",
    "pages": [
      "Home",
      "Services",
      "About",
      "Book a valuation"
    ],
    "primary": "#1F2A24",
    "accent": "#B08D57",
    "hero": "Find your next home.",
    "imgs": [
      "/templates/keystone/hero.webp",
      "/templates/keystone/a.webp",
      "/templates/keystone/b.webp"
    ]
  },
  {
    "key": "brightpath",
    "name": "Brightpath",
    "brand": "Brightpath Tutors",
    "cat": "Education and tutoring",
    "desc": "A friendly site for tutors and schools: a warm banner, subjects and prices, your story, parent reviews and free lesson requests.",
    "pages": [
      "Home",
      "Subjects",
      "About",
      "Contact"
    ],
    "primary": "#1E2A5A",
    "accent": "#F0A33A",
    "hero": "Learn with confidence.",
    "imgs": [
      "/templates/brightpath/hero.webp",
      "/templates/brightpath/a.webp",
      "/templates/brightpath/b.webp"
    ]
  },
  {
    "key": "evermore",
    "name": "Evermore",
    "brand": "Evermore Hall",
    "cat": "Events and weddings",
    "desc": "A romantic events site: a full photo banner, packages and prices, your venue story, couple reviews and date requests.",
    "pages": [
      "Home",
      "Packages",
      "About",
      "Check dates"
    ],
    "primary": "#2E2A26",
    "accent": "#C9A46A",
    "hero": "Days to remember.",
    "imgs": [
      "/templates/evermore/hero.webp",
      "/templates/evermore/a.webp",
      "/templates/evermore/b.webp"
    ]
  },
  {
    "key": "forge",
    "name": "Forge",
    "brand": "Forge Fitness",
    "cat": "Fitness and gym",
    "desc": "An energetic gym site: a bold banner, memberships and prices, coaching, member reviews and free trial requests.",
    "pages": [
      "Home",
      "Memberships",
      "About",
      "Join today"
    ],
    "primary": "#111111",
    "accent": "#E4572E",
    "hero": "Stronger every week.",
    "imgs": [
      "/templates/forge/hero.webp",
      "/templates/forge/a.webp",
      "/templates/forge/b.webp"
    ]
  },
  {
    "key": "harbour",
    "name": "Harbour",
    "brand": "Harbour Trust",
    "cat": "Charity and community",
    "desc": "A warm charity and community site: a hopeful banner, your work, how to help, supporter stories and a way to get in touch.",
    "pages": [
      "Home",
      "Our work",
      "About",
      "Donate"
    ],
    "primary": "#1D3B2A",
    "accent": "#E3A43B",
    "hero": "Together we do more.",
    "imgs": [
      "/templates/harbour/hero.webp",
      "/templates/harbour/a.webp",
      "/templates/harbour/b.webp"
    ]
  },
  {
    "key": "driftwood",
    "name": "Driftwood",
    "brand": "Driftwood House",
    "cat": "Travel and hotels",
    "desc": "A relaxed hotel and B&B site: a full photo banner, rooms and rates, your story, guest reviews and availability requests.",
    "pages": [
      "Home",
      "Rooms",
      "About",
      "Check availability"
    ],
    "primary": "#16324F",
    "accent": "#5DA9C9",
    "hero": "Stay somewhere special.",
    "imgs": [
      "/templates/driftwood/hero.webp",
      "/templates/driftwood/a.webp",
      "/templates/driftwood/b.webp"
    ]
  },
  {
    "key": "northstar",
    "name": "Northstar",
    "brand": "Northstar",
    "cat": "Something else",
    "desc": "A clean, flexible site for any business: a clear banner, your services, your story, reviews and a contact form.",
    "pages": [
      "Home",
      "Services",
      "About",
      "Contact"
    ],
    "primary": "#1F2937",
    "accent": "#3B82F6",
    "hero": "Welcome to Northstar.",
    "imgs": [
      "/templates/northstar/hero.webp",
      "/templates/northstar/a.webp",
      "/templates/northstar/b.webp"
    ]
  }
];
