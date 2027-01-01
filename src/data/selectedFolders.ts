import type { GalleryItem } from "@/components/ui/image-gallery";

export interface SelectedFolderProject {
  id: string;
  tier: "featured" | "secondary";
  title: string;
  client: string;
  tagline: string;
  category: string;
  year: string;
  coverImage: string;
  accentColor: string;
  badgeStyle: string;
  items: GalleryItem[];
}

export const TEDX_FOLDER: SelectedFolderProject = {
  id: "tedx-ace-2026",
  tier: "featured",
  title: "TEDx ACE ENGINEERING COLLEGE 2026",
  client: "TEDx ACE College",
  tagline:
    "Complete event visual identity, speaker launch posters, 4K LED stage graphics, delegate badges & social campaign.",
  category: "Event Brand Ecosystem",
  year: "2026",
  coverImage: "/tedx-ace-2026/tedx-1.png",
  accentColor: "#E50914",
  badgeStyle: "bg-[#E50914] text-white",
  items: [
    { id: "tedx-1", title: "TEDx Brand Identity Suite", category: "Identity", aspectRatio: 16 / 9, src: "/tedx-ace-2026/tedx-1.png", caption: "Official conference visual identity system & theme launch." },
    { id: "tedx-2", title: "Speaker Showcase Posters", category: "Posters", aspectRatio: 4 / 5, src: "/tedx-ace-2026/tedx-2.png", caption: "Editorial speaker portrait series & announcement graphics." },
    { id: "tedx-3", title: "Stage Graphics & LED Loops", category: "Stage", aspectRatio: 16 / 9, src: "/tedx-ace-2026/tedx-3.png", caption: "Immersive 4K LED stage screens & spatial visuals." },
    { id: "tedx-4", title: "Attendee Badges & VIP Passes", category: "Print", aspectRatio: 4 / 5, src: "/tedx-ace-2026/tedx-4.png", caption: "Tactile event credentials, lanyards & delegate passes." },
    { id: "tedx-5", title: "Social Media Promo Suite", category: "Social", aspectRatio: 4 / 5, src: "/tedx-ace-2026/tedx-5.png", caption: "High-converting Instagram carousels & countdown graphics." },
    { id: "tedx-6", title: "Delegate Handbook & Merch", category: "Print", aspectRatio: 4 / 5, src: "/tedx-ace-2026/tedx-6.png", caption: "Minimalist delegate handbook & merchandise collection." },
    { id: "tedx-7", title: "Highlights & Media Archive", category: "Social", aspectRatio: 4 / 5, src: "/tedx-ace-2026/tedx-7.png", caption: "Post-event recap graphics & speaker archive deck." },
  ],
};

export const SELECTED_FOLDERS: SelectedFolderProject[] = [
  {
    id: "fishers-vault",
    tier: "featured",
    title: "FISHERS VAULT",
    client: "Fishers Vault",
    tagline: "Bold seafood & lifestyle brand visuals engineered to stop the scroll.",
    category: "Brand & Social Campaign",
    year: "2026",
    coverImage: "/projects/FIshers Vault/1.jpg",
    accentColor: "#19C8D8",
    badgeStyle: "bg-[#19C8D8] text-[#111111]",
    items: [
      { id: "fv-1", title: "Fishers Vault — Key Campaign 01", category: "Campaign", aspectRatio: 4 / 5, src: "/projects/FIshers Vault/1.jpg", caption: "Hero promotional creative with crisp product focus." },
      { id: "fv-2", title: "Fishers Vault — Key Campaign 02", category: "Campaign", aspectRatio: 4 / 5, src: "/projects/FIshers Vault/2.jpg", caption: "High-contrast social visual for brand launch." },
      { id: "fv-3", title: "Fishers Vault — Feature Post 03", category: "Social", aspectRatio: 4 / 5, src: "/projects/FIshers Vault/3.jpg", caption: "Editorial typography paired with rich food photography." },
      { id: "fv-5", title: "Fishers Vault — Offer Creative 05", category: "Promo", aspectRatio: 4 / 5, src: "/projects/FIshers Vault/5.jpg", caption: "Conversion-focused promotional layout." },
      { id: "fv-6", title: "Fishers Vault — Brand Story 06", category: "Social", aspectRatio: 4 / 5, src: "/projects/FIshers Vault/6.jpg", caption: "Clean grid composition for mobile feeds." },
      { id: "fv-8", title: "Fishers Vault — Spotlight 08", category: "Campaign", aspectRatio: 4 / 5, src: "/projects/FIshers Vault/8.jpg", caption: "Signature visual storytelling frame." },
      { id: "fv-9", title: "Fishers Vault — Spotlight 09", category: "Promo", aspectRatio: 4 / 5, src: "/projects/FIshers Vault/9.jpg", caption: "Bold callout hierarchy for social ads." },
    ],
  },
  {
    id: "pavan-sai-gold",
    tier: "featured",
    title: "PAVAN SAI GOLD",
    client: "Pavan Sai Gold Sheet Jewellers",
    tagline: "Heritage gold craftsmanship framed with modern editorial luxury.",
    category: "Jewellery Branding & Social",
    year: "2026",
    coverImage: "/projects/pavansaigoldsheetjewellers/7.jpg",
    accentColor: "#FFB800",
    badgeStyle: "bg-[#FFB800] text-[#111111]",
    items: [
      { id: "psg-7", title: "Pavan Sai Gold — Showcase 03", category: "Luxury", aspectRatio: 4 / 5, src: "/projects/pavansaigoldsheetjewellers/7.jpg", caption: "Minimalist framing that lets intricate goldwork shine." },
      { id: "psg-5", title: "Pavan Sai Gold — Heritage Series 01", category: "Luxury", aspectRatio: 4 / 5, src: "/projects/pavansaigoldsheetjewellers/5.jpg", caption: "Warm gold tones highlighting traditional craftsmanship." },
      { id: "psg-6", title: "Pavan Sai Gold — Festive Edition 02", category: "Festive", aspectRatio: 4 / 5, src: "/projects/pavansaigoldsheetjewellers/6.jpg", caption: "Festive campaign visual for jewellery collections." },
      { id: "psg-8", title: "Pavan Sai Gold — Bridal Edit 04", category: "Bridal", aspectRatio: 4 / 5, src: "/projects/pavansaigoldsheetjewellers/8.jpg", caption: "Bridal jewellery spotlight with regal typography." },
      { id: "psg-23", title: "Pavan Sai Gold — Campaign 05", category: "Festive", aspectRatio: 4 / 5, src: "/projects/pavansaigoldsheetjewellers/23.jpg", caption: "Seasonal promotional post with refined hierarchy." },
      { id: "psg-29", title: "Pavan Sai Gold — Collection 06", category: "Luxury", aspectRatio: 4 / 5, src: "/projects/pavansaigoldsheetjewellers/29.jpg", caption: "Curated social creative for gold sheet artistry." },
      { id: "psg-30", title: "Pavan Sai Gold — Signature 07", category: "Bridal", aspectRatio: 4 / 5, src: "/projects/pavansaigoldsheetjewellers/30.jpg", caption: "Elegant brand-first composition." },
    ],
  },
  {
    id: "brilliant-brains",
    tier: "featured",
    title: "BRILLIANT BRAND WORK",
    client: "Brilliant Brains AI Digital Marketing",
    tagline: "Multi-industry agency creatives spanning healthcare & social growth.",
    category: "Agency Creative & Ads",
    year: "2026",
    coverImage: "/projects/Brillirant brains/pravasi-new-year-2027.jpg",
    accentColor: "#FF6B35",
    badgeStyle: "bg-[#FF6B35] text-white",
    items: [
      { id: "bb-bollybreeze-2027", title: "BollyBreeze — Open-Air Bollywood Night 2027", category: "Event", aspectRatio: 3 / 4, src: "/projects/Brillirant brains/bollybreeze-2027.jpg", caption: "Live Bollywood & acoustic night event poster for Hangout Hills Resorts." },
      { id: "bb-pravasi-2027", title: "Pravasi Ghee Biryani — New Year 2027", category: "Hospitality", aspectRatio: 4 / 5, src: "/projects/Brillirant brains/pravasi-new-year-2027.jpg", caption: "Liquid ghee typography & festive hospitality campaign creative." },
      { id: "bb-m1", title: "Healthcare Campaign — 01", category: "Medical", aspectRatio: 1, src: "/projects/Brillirant brains/medical1.jpg", caption: "Trust-building medical awareness & clinic creative." },
      { id: "bb-m2", title: "Healthcare Campaign — 02", category: "Medical", aspectRatio: 1, src: "/projects/Brillirant brains/medical2.jpg", caption: "Clean clinical visual hierarchy for patient clarity." },
      { id: "bb-m3", title: "Healthcare Campaign — 03", category: "Medical", aspectRatio: 1, src: "/projects/Brillirant brains/medical3.jpg", caption: "Informative social post with modern medical aesthetic." },
      { id: "bb-m3b", title: "Healthcare Campaign — 04", category: "Medical", aspectRatio: 1, src: "/projects/Brillirant brains/medical3 (2).jpg", caption: "Alternate layout variation for A/B ad testing." },
      { id: "bb-m4", title: "Healthcare Campaign — 05", category: "Medical", aspectRatio: 1, src: "/projects/Brillirant brains/medical4.jpg", caption: "High-legibility healthcare promo graphic." },
      { id: "bb-s1", title: "Agency Social Creative — 01", category: "Social", aspectRatio: 1, src: "/projects/Brillirant brains/sw1 (1).jpg", caption: "Performance-driven social media ad creative." },
      { id: "bb-s2", title: "Agency Social Creative — 02", category: "Social", aspectRatio: 1, src: "/projects/Brillirant brains/sw1 (2).jpg", caption: "Bold headline composition for feed engagement." },
      { id: "bb-s3", title: "Agency Social Creative — 03", category: "Social", aspectRatio: 1, src: "/projects/Brillirant brains/sw1 (3).jpg", caption: "Consistent brand system across campaign posts." },
      { id: "bb-s4", title: "Agency Social Creative — 04", category: "Social", aspectRatio: 1, src: "/projects/Brillirant brains/sw1 (4).jpg", caption: "Conversion-oriented visual storytelling." },
    ],
  },
  {
    id: "vidhara-creatives",
    tier: "featured",
    title: "VIDHARA AGENCY CREATIVES",
    client: "Vidhara",
    tagline: "Cultural storytelling meets contemporary social-first typography.",
    category: "Social Media Campaign",
    year: "2026",
    coverImage: "/projects/vidhara/new-year-2027.jpg",
    accentColor: "#111111",
    badgeStyle: "bg-[#111111] text-[#FFB800]",
    items: [
      { id: "vd-2027", title: "Vidhara — Happy New Year 2027", category: "Campaign", aspectRatio: 4 / 5, src: "/projects/vidhara/new-year-2027.jpg", caption: "3D character-led New Year 2027 agency campaign creative." },
      { id: "vd-1", title: "Vidhara Hero Launch", category: "Campaign", aspectRatio: 4 / 5, src: "/projects/vidhara/creative-01.webp", caption: "Bold typography and high-impact campaign announcement." },
      { id: "vd-2", title: "Vidhara Brand Narrative", category: "Brand", aspectRatio: 4 / 5, src: "/projects/vidhara/creative-02.webp", caption: "Editorial layout highlighting brand texture and story." },
      { id: "vd-3", title: "Vidhara Cultural Motif", category: "Cultural", aspectRatio: 4 / 5, src: "/projects/vidhara/creative-03.webp", caption: "Blending traditional motifs with modern digital design." },
      { id: "vd-4", title: "Vidhara Engagement Post", category: "Social", aspectRatio: 4 / 5, src: "/projects/vidhara/creative-04.webp", caption: "Mobile-first scroll-stopping composition." },
      { id: "vd-5", title: "Vidhara Promo Feature", category: "Campaign", aspectRatio: 4 / 5, src: "/projects/vidhara/creative-05.webp", caption: "High-contrast hierarchy framing core product value." },
      { id: "vd-6", title: "Vidhara Signature Showcase", category: "Brand", aspectRatio: 4 / 5, src: "/projects/vidhara/creative-06.webp", caption: "Minimalist creative celebrating clean structure." },
      { id: "vd-e1", title: "Vidhara Studio Series 01", category: "Social", aspectRatio: 3 / 4, src: "/projects/vidhara/1.jpg", caption: "Extended social campaign visual." },
      { id: "vd-e2", title: "Vidhara Studio Series 02", category: "Social", aspectRatio: 3 / 4, src: "/projects/vidhara/2.jpg", caption: "Extended brand storytelling post." },
      { id: "vd-e4", title: "Vidhara Studio Series 03", category: "Campaign", aspectRatio: 3 / 4, src: "/projects/vidhara/4.jpg", caption: "Extended promotional campaign asset." },
    ],
  },
  {
    id: "tejas-elite",
    tier: "secondary",
    title: "TEJAS ELITE",
    client: "Tejas Elite",
    tagline: "Elevated real estate & lifestyle visuals built with architectural poise.",
    category: "Brand & Print Collateral",
    year: "2026",
    coverImage: "/projects/Tejas elite/1.jpg",
    accentColor: "#FFB800",
    badgeStyle: "bg-[#FFB800] text-[#111111]",
    items: [
      { id: "te-1", title: "Tejas Elite — Key Visual 01", category: "Brand", aspectRatio: 4 / 5, src: "/projects/Tejas elite/1.jpg", caption: "Flagship brand visual with clean architectural framing." },
      { id: "te-3", title: "Tejas Elite — Feature 03", category: "Editorial", aspectRatio: 4 / 5, src: "/projects/Tejas elite/3.jpg", caption: "Structured layout highlighting premium positioning." },
      { id: "te-16", title: "Tejas Elite — Campaign 16", category: "Social", aspectRatio: 4 / 5, src: "/projects/Tejas elite/16.jpg", caption: "High-impact promotional graphic." },
      { id: "te-19", title: "Tejas Elite — Showcase 19", category: "Editorial", aspectRatio: 4 / 5, src: "/projects/Tejas elite/19.jpg", caption: "Refined typographic composition." },
    ],
  },
  {
    id: "social-carousels",
    tier: "secondary",
    title: "SOCIAL CAROUSELS",
    client: "Multi-Brand Series",
    tagline: "Swipe-worthy narrative carousels designed for high retention.",
    category: "Carousel & Content Design",
    year: "2026",
    coverImage: "/projects/Carousels/1/23.jpg",
    accentColor: "#19C8D8",
    badgeStyle: "bg-[#19C8D8] text-[#111111]",
    items: [
      { id: "cr-23", title: "Carousel Slide 01 — Hook", category: "Slide", aspectRatio: 4 / 5, src: "/projects/Carousels/1/23.jpg", caption: "Opening hook slide engineered to drive swipes." },
      { id: "cr-24", title: "Carousel Slide 02 — Context", category: "Slide", aspectRatio: 4 / 5, src: "/projects/Carousels/1/24.jpg", caption: "Visual pacing with scannable typography." },
      { id: "cr-25", title: "Carousel Slide 03 — Insight", category: "Slide", aspectRatio: 4 / 5, src: "/projects/Carousels/1/25.jpg", caption: "Structured key point breakdown." },
      { id: "cr-26", title: "Carousel Slide 04 — Detail", category: "Slide", aspectRatio: 4 / 5, src: "/projects/Carousels/1/26.jpg", caption: "Balanced whitespace and editorial contrast." },
      { id: "cr-27", title: "Carousel Slide 05 — Proof", category: "Slide", aspectRatio: 4 / 5, src: "/projects/Carousels/1/27.jpg", caption: "Supporting visual narrative." },
      { id: "cr-28", title: "Carousel Slide 06 — CTA", category: "Slide", aspectRatio: 4 / 5, src: "/projects/Carousels/1/28.jpg", caption: "Closing call-to-action frame." },
    ],
  },
  {
    id: "swapna-catering",
    tier: "secondary",
    title: "SWAPNA MENU BOOK",
    client: "Swapna Catering",
    tagline: "5-page editorial catering menu design with print-ready hierarchy.",
    category: "Catering Menu & Print",
    year: "2025",
    coverImage: "/catering-menu/catering-thumbnail.webp",
    accentColor: "#FF6B35",
    badgeStyle: "bg-[#111111] text-[#FFB800]",
    items: [
      { id: "sc-1", title: "Menu Page 01 — Cover & Main", category: "Cover", aspectRatio: 3 / 4, src: "/catering-menu/page-1.webp", caption: "Editorial front cover & brand introduction." },
      { id: "sc-2", title: "Menu Page 02 — Starters & Veg", category: "Menu", aspectRatio: 3 / 4, src: "/catering-menu/page-2.webp", caption: "Structured course layout with clear typography." },
      { id: "sc-3", title: "Menu Page 03 — Main Course", category: "Menu", aspectRatio: 3 / 4, src: "/catering-menu/page-3.webp", caption: "Signature dishes organized for effortless reading." },
      { id: "sc-4", title: "Menu Page 04 — Specials & Desserts", category: "Menu", aspectRatio: 3 / 4, src: "/catering-menu/page-4.webp", caption: "Festive sweets and specialty spreads." },
      { id: "sc-5", title: "Menu Page 05 — Back Cover", category: "Cover", aspectRatio: 3 / 4, src: "/catering-menu/page-5.webp", caption: "Closing thank-you & booking contact spread." },
    ],
  },
];
