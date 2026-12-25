import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/ui/CustomCursor";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const baseUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Abhishek Goud | Graphic Designer & Visual Designer Portfolio",
    template: "%s | Abhishek Goud — Graphic Designer Portfolio",
  },
  description:
    "Explore the creative portfolio of Abhishek Goud, a freelance graphic and visual designer in Hyderabad specializing in branding, social media creatives, advertising campaigns, and digital design.",
  keywords: [
    "Graphic Designer Portfolio",
    "Freelance Graphic Designer in Hyderabad",
    "Visual Designer Portfolio",
    "Social Media Graphic Designer",
    "Branding and Identity Designer",
    "Creative Designer India",
    "Advertising Creative Designer",
    "Graphic Designer for Brands",
    "Portfolio of Graphic Design Projects",
    "Abhishek Goud",
  ],
  authors: [{ name: PERSON_NAME }],
  creator: PERSON_NAME,
  publisher: PERSON_NAME,
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/my-image.png", sizes: "32x32", type: "image/png" },
      { url: "/my-image.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: ["/icon.svg"],
    apple: [{ url: "/my-image.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "Abhishek Goud | Graphic Designer & Visual Designer Portfolio",
    description:
      "Explore the creative portfolio of Abhishek Goud, a graphic and visual designer specializing in branding, social media creatives, advertising campaigns, and digital design.",
    url: baseUrl,
    siteName: SITE_NAME,
    images: [
      {
        url: "/tedx-ace-2026/tedx-1.png",
        width: 1200,
        height: 630,
        alt: "Abhishek Goud — Graphic Designer & Visual Designer Portfolio",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhishek Goud | Graphic Designer & Visual Designer Portfolio",
    description:
      "Graphic and visual designer portfolio showcasing brand identity systems, social media creatives, advertising campaigns, and UI/UX design.",
    images: ["/tedx-ace-2026/tedx-1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${baseUrl}/#person`,
      name: PERSON_NAME,
      alternateName: "Abhishek Jeripothula",
      jobTitle: "Graphic Designer & Visual Designer",
      url: baseUrl,
      image: `${baseUrl}/my-image.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressCountry: "IN",
      },
      sameAs: [
        "https://linkedin.com/in/abhishek-goud-0b6011281",
        "https://www.behance.net/jeripotabhishe",
        "https://www.instagram.com/abhixdesigns_25/",
        "https://github.com/jeripothulaabhishek",
      ],
      knowsAbout: [
        "Graphic Design",
        "Visual Design",
        "Brand Identity Design",
        "Social Media Graphic Design",
        "Advertising Creative Design",
        "UI/UX Design",
        "Next.js",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: baseUrl,
      name: SITE_NAME,
      publisher: { "@id": `${baseUrl}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${baseUrl}/#profilepage`,
      url: baseUrl,
      name: "Abhishek Goud | Graphic Designer & Visual Designer Portfolio",
      isPartOf: { "@id": `${baseUrl}/#website` },
      mainEntity: { "@id": `${baseUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#F7F7F3] text-[#111111] font-sans antialiased min-h-screen selection:bg-[#FFB800] selection:text-[#111111]">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
