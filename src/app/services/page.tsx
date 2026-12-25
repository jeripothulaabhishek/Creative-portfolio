import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Layers } from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import ContactFooter from "@/components/portfolio/ContactFooter";
import { SERVICES_DATA } from "@/data/services";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Graphic Design & Branding Services in Hyderabad",
  description:
    "Explore freelance graphic design, brand identity, social media creative design, advertising creatives, poster design, and Next.js web design services by Abhishek Goud in Hyderabad, India.",
  alternates: {
    canonical: `${SITE_URL}/services`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Graphic Design & Branding Services | Abhishek Goud",
    description:
      "Brand identity, social media creatives, advertising campaigns, poster design, and custom Next.js websites.",
    url: `${SITE_URL}/services`,
    siteName: SITE_NAME,
    type: "website",
  },
};

export default function ServicesIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_URL}/services#services`,
        url: `${SITE_URL}/services`,
        name: "Graphic Design & Visual Design Services — Abhishek Goud",
        about: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON_NAME,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#F7F7F3] text-[#111111]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <section className="pt-32 pb-20 px-6 md:px-12 max-w-[1400px] mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono-meta text-xs font-bold text-[#707070] hover:text-[#111111] transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
          <span>BACK TO PORTFOLIO</span>
        </Link>

        <div className="mb-14 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E0] shadow-xs mb-4">
            <Layers className="w-3.5 h-3.5 text-[#FFB800]" />
            <span className="font-mono-meta text-xs font-bold text-[#111111] tracking-widest uppercase">
              HYDERABAD, INDIA • REMOTE WORLDWIDE
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#111111] leading-none mb-5">
            DESIGN SERVICES.
          </h1>
          <p className="text-lg text-[#707070] leading-relaxed">
            Focused graphic design, brand identity, social media creative systems, and fast Next.js web experiences for startups, agencies, and businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <Link
              key={service.slug}
              href={`/services/${service.slug}`}
              className="group bg-white border border-[#E5E5E0] hover:border-[#111111] rounded-3xl overflow-hidden shadow-card hover:shadow-lift transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-56 w-full bg-[#111111] overflow-hidden">
                  <Image
                    src={service.coverImage}
                    alt={service.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full bg-[#111111]/85 backdrop-blur-md text-[#FFB800] font-mono-meta text-[10px] font-bold uppercase tracking-wider">
                      {service.eyebrow}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase tracking-tight group-hover:text-[#FFB800] transition-colors mb-2.5">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#707070] leading-relaxed mb-4 line-clamp-3">
                    {service.intro}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {service.deliverables.slice(0, 3).map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-0.5 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] font-mono-meta text-[10px] font-semibold text-[#111111]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6 pt-4 border-t border-[#E5E5E0] flex items-center justify-between">
                <span className="font-mono-meta text-xs font-bold text-[#111111] uppercase">
                  EXPLORE SERVICE
                </span>
                <span className="w-8 h-8 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] flex items-center justify-center text-[#111111] group-hover:bg-[#111111] group-hover:text-[#FFB800] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <ContactFooter />
    </main>
  );
}
