export interface ServiceItem {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  problemsSolved: string[];
  deliverables: string[];
  process: { step: string; title: string; detail: string }[];
  relatedProjectSlugs: string[];
  relatedBlogSlugs: string[];
  faqs: { question: string; answer: string }[];
  coverImage: string;
  coverAlt: string;
}

export const SERVICES_DATA: ServiceItem[] = [
  {
    slug: "brand-identity-design",
    title: "Brand Identity Design",
    seoTitle: "Brand Identity & Logo Design Services in Hyderabad",
    seoDescription:
      "Brand identity systems, custom logo design, typography rules, and visual guidelines by Abhishek Goud for startups, events, and growing businesses in Hyderabad and worldwide.",
    eyebrow: "01 / BRANDING & IDENTITY",
    headline: "BRAND IDENTITY & VISUAL SYSTEMS.",
    intro:
      "A cohesive brand identity gives your business instant recognition across packaging, social media, print collateral, and your website. I design structured logo systems, color palettes, and typography hierarchies built for real-world consistency.",
    problemsSolved: [
      "Inconsistent visuals across Instagram, print, and website touchpoints",
      "Generic templates that fail to differentiate your business from competitors",
      "Unclear typography and color usage when scaling marketing campaigns",
    ],
    deliverables: [
      "Primary & Secondary Logo Marks",
      "Color Palette & Contrast System",
      "Typography Hierarchy",
      "Brand Usage Guidelines",
      "Print & Event Collateral Templates",
    ],
    process: [
      { step: "01", title: "Discovery & Positioning", detail: "Aligning on audience, tone, and competitive visual landscape." },
      { step: "02", title: "Visual Direction", detail: "Exploring typography, mark geometry, and color contrast." },
      { step: "03", title: "System & Collateral", detail: "Testing the identity across social, print, and digital mockups." },
      { step: "04", title: "Asset Handoff", detail: "Delivering organized vector, raster, and usage files ready for launch." },
    ],
    relatedProjectSlugs: ["tedx-ace-2026-visual-identity", "tedx-ace-2026-badge-pass-suite"],
    relatedBlogSlugs: [
      "logo-and-brand-identity-design-cost-hyderabad-2026",
      "behind-the-scenes-tedx-ace-2026-visual-identity",
    ],
    faqs: [
      {
        question: "What files are included in a brand identity handoff?",
        answer:
          "You receive scalable vector/high-resolution logo files, color hex/RGB codes, font pairing notes, and ready-to-use social or print templates.",
      },
      {
        question: "Do you work with businesses outside Hyderabad?",
        answer:
          "Yes. While based in Hyderabad, India, I collaborate remotely with startups, agencies, and brands across India and internationally.",
      },
    ],
    coverImage: "/tedx-ace-2026/tedx-1.png",
    coverAlt: "TEDx ACE 2026 official brand identity system designed by Abhishek Goud",
  },
  {
    slug: "social-media-creative-design",
    title: "Social Media Creative Design",
    seoTitle: "Social Media Creative & Instagram Post Designer",
    seoDescription:
      "Scroll-stopping Instagram creatives, swipeable carousels, and brand campaign visuals designed by Abhishek Goud in Hyderabad for agencies and D2C brands.",
    eyebrow: "02 / SOCIAL MEDIA DESIGN",
    headline: "SOCIAL MEDIA & CAROUSEL CREATIVES.",
    intro:
      "Social feeds move fast. I design mobile-first Instagram posts, narrative carousels, and recurring brand campaigns that communicate value in seconds while staying true to your visual identity.",
    problemsSolved: [
      "Low visual retention on crowded Instagram and LinkedIn feeds",
      "Disjointed post styles that weaken brand recall",
      "Slow turnaround on recurring campaign and festive creatives",
    ],
    deliverables: [
      "Instagram & LinkedIn Feed Creatives",
      "Multi-Slide Narrative Carousels",
      "Festive & Launch Campaign Visuals",
      "Reusable Canva Brand Templates",
    ],
    process: [
      { step: "01", title: "Content & Hook Review", detail: "Structuring copy so the headline hooks readers immediately." },
      { step: "02", title: "Grid & Hierarchy", detail: "Setting mobile-first contrast, spacing, and visual focal points." },
      { step: "03", title: "Campaign Consistency", detail: "Maintaining recognizable brand motifs across the full series." },
      { step: "04", title: "Export & Templates", detail: "Delivering crisp 4:5 and 1:1 assets ready for publishing." },
    ],
    relatedProjectSlugs: ["tedx-ace-2026-social-campaign", "tedx-ace-2026-speaker-posters"],
    relatedBlogSlugs: [
      "why-restaurants-and-cafes-need-websites-beyond-instagram",
      "combining-ai-art-direction-and-photoshop-commercial-posters",
    ],
    faqs: [
      {
        question: "What aspect ratios do you design for social media?",
        answer:
          "I primarily design in 4:5 portrait (1080×1350 / 3375×4219) and 1:1 square for Instagram/LinkedIn feeds, plus 9:16 for stories and reels covers.",
      },
      {
        question: "Can you deliver editable Canva templates for our team?",
        answer:
          "Yes, I frequently build structured Canva brand kits and templates so your marketing team can also adapt recurring announcements quickly.",
      },
    ],
    coverImage: "/projects/vidhara/creative-01.webp",
    coverAlt: "Vidhara social media launch creative with bold editorial typography",
  },
  {
    slug: "advertising-creative-design",
    title: "Advertising Creative Design",
    seoTitle: "Advertising Creative Designer for Brands & Agencies",
    seoDescription:
      "High-contrast advertising creatives, healthcare and hospitality campaign visuals, and product promo graphics crafted by Abhishek Goud.",
    eyebrow: "03 / ADVERTISING CREATIVES",
    headline: "CAMPAIGN & ADVERTISING VISUALS.",
    intro:
      "Performance and brand campaigns need clear visual hierarchy—one dominant focal point, readable offer framing, and zero clutter. I craft ad creatives for agencies, healthcare clinics, jewellery brands, and food businesses.",
    problemsSolved: [
      "Cluttered ad layouts where the core offer gets lost",
      "Weak visual contrast that blends into mobile feeds",
      "Lack of A/B layout variations for testing campaign messaging",
    ],
    deliverables: [
      "Static & Carousel Ad Creatives",
      "Product & Offer Spotlight Graphics",
      "A/B Layout Variations",
      "Event & Launch Promo Banners",
    ],
    process: [
      { step: "01", title: "Offer & Audience Brief", detail: "Clarifying the single action or message each ad must communicate." },
      { step: "02", title: "Visual Hook & Art Direction", detail: "Pairing photography or AI-assisted concepts with sharp typography." },
      { step: "03", title: "Variant Creation", detail: "Producing clean alternate compositions for campaign testing." },
      { step: "04", title: "Production Delivery", detail: "Exporting platform-ready high-resolution assets." },
    ],
    relatedProjectSlugs: ["tedx-ace-2026-social-campaign", "mgr-constructions-prime-estates"],
    relatedBlogSlugs: [
      "combining-ai-art-direction-and-photoshop-commercial-posters",
      "designing-healthcare-websites-creative-case-study",
    ],
    faqs: [
      {
        question: "Do you collaborate with digital marketing agencies?",
        answer:
          "Yes, I have agency internship experience at Brilliant Brains AI Digital Marketing Pvt. Ltd. and work smoothly with marketing teams on multi-client campaigns.",
      },
    ],
    coverImage: "/projects/FIshers Vault/1.jpg",
    coverAlt: "Fishers Vault advertising creative designed for social campaign",
  },
  {
    slug: "poster-design",
    title: "Poster & Key Visual Design",
    seoTitle: "Promotional Poster & Key Visual Designer in India",
    seoDescription:
      "Custom event posters, speaker reveal graphics, and cinematic key visuals blending typography, Photoshop compositing, and AI art direction.",
    eyebrow: "04 / POSTER & KEY VISUALS",
    headline: "EVENT POSTERS & KEY VISUALS.",
    intro:
      "Whether it is a conference speaker reveal, a cultural festival, or a cinematic key visual, a great poster commands attention from across the room and on a phone screen.",
    problemsSolved: [
      "Flat event announcements that fail to build anticipation",
      "Inconsistent speaker portrait framing across multi-guest lineups",
      "Low-contrast typography over complex photographic backgrounds",
    ],
    deliverables: [
      "Conference & Speaker Posters",
      "Stage Backdrop & LED Screen Graphics",
      "Cinematic Key Visuals & Print Art",
      "Promotional Event Flyers",
    ],
    process: [
      { step: "01", title: "Mood & Theme Framing", detail: "Establishing the emotional tone, lighting, and focal hierarchy." },
      { step: "02", title: "Compositing & Retouching", detail: "Blending subjects, atmospheric lighting, and textures in Photoshop." },
      { step: "03", title: "Editorial Typography", detail: "Locking title scale, credits, and event metadata into a clean grid." },
      { step: "04", title: "Print & Digital Exports", detail: "Delivering both CMYK-ready print masters and crisp social crops." },
    ],
    relatedProjectSlugs: [
      "tedx-ace-2026-speaker-posters",
      "aavesham-fan-art-poster",
      "kalki-2898-ad-poster-edition-1",
      "f1-movie-fan-poster",
    ],
    relatedBlogSlugs: [
      "behind-the-scenes-tedx-ace-2026-visual-identity",
      "combining-ai-art-direction-and-photoshop-commercial-posters",
    ],
    faqs: [
      {
        question: "Can you design a cohesive poster series for multiple speakers or events?",
        answer:
          "Yes—for TEDx ACE Engineering College 2026, I built modular poster frames that kept diverse speaker portraits visually unified.",
      },
    ],
    coverImage: "/filimy-designs/f1-poster.png",
    coverAlt: "F1 racing cinema key visual poster artwork",
  },
  {
    slug: "web-design",
    title: "Website & UI/UX Design",
    seoTitle: "Website Design & Next.js Frontend Development",
    seoDescription:
      "Responsive, SEO-ready websites and UI/UX systems in Figma and Next.js for real estate, hospitality, and healthcare businesses.",
    eyebrow: "05 / WEB & UI/UX DESIGN",
    headline: "WEBSITES & DIGITAL EXPERIENCES.",
    intro:
      "Your brand does not stop at social posts. I design and build fast, mobile-responsive websites using Figma and Next.js—turning hospitality menus, healthcare clinics, and real estate brands into trustworthy digital experiences.",
    problemsSolved: [
      "Businesses relying solely on Instagram with no searchable home on Google",
      "Slow, bloated templates that hurt mobile user experience",
      "Disconnect between a brand's graphic identity and its website UI",
    ],
    deliverables: [
      "UI/UX Wireframes & Figma Systems",
      "Responsive Next.js & Tailwind CSS Sites",
      "Technical SEO & Metadata Setup",
      "Conversion-Focused Contact & Booking Flows",
    ],
    process: [
      { step: "01", title: "Information Architecture", detail: "Mapping user journeys, service clarity, and conversion paths." },
      { step: "02", title: "UI Design in Figma", detail: "Translating brand colors and typography into clean, accessible components." },
      { step: "03", title: "Next.js Engineering", detail: "Building fast, responsive pages with optimized images and structured data." },
      { step: "04", title: "Launch & SEO Readiness", detail: "Verifying mobile responsiveness, sitemaps, and meta tags." },
    ],
    relatedProjectSlugs: [
      "mgr-constructions-prime-estates",
      "this-is-it-cafe-website",
      "keesari-hospital-website",
    ],
    relatedBlogSlugs: [
      "why-restaurants-and-cafes-need-websites-beyond-instagram",
      "designing-healthcare-websites-creative-case-study",
      "nextjs-vs-wordpress-small-business-websites-india",
    ],
    faqs: [
      {
        question: "Why do you build client websites with Next.js?",
        answer:
          "Next.js provides fast page loads, built-in AVIF/WebP image optimization, clean semantic HTML for Google Search, and complete design flexibility without heavy plugin bloat.",
      },
    ],
    coverImage: "/websites/prime-estates.jpg",
    coverAlt: "Prime Estates luxury real estate website UI designed by Abhishek Goud",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_DATA.find((s) => s.slug === slug);
}
