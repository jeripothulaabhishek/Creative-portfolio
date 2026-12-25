import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import Navbar from "@/components/navigation/Navbar";
import ContactFooter from "@/components/portfolio/ContactFooter";
import RelatedProjects from "@/components/blog/RelatedProjects";
import { SERVICES_DATA, getServiceBySlug } from "@/data/services";
import { getBlogBySlug } from "@/data/blogs";
import { PERSON_NAME, SITE_NAME, SITE_URL } from "@/lib/seo";

export async function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
      robots: { index: false, follow: false },
    };
  }

  const canonicalUrl = `${SITE_URL}/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: canonicalUrl,
      siteName: SITE_NAME,
      type: "website",
      images: [
        {
          url: service.coverImage,
          alt: service.coverAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
      images: [service.coverImage],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceUrl = `${SITE_URL}/services/${service.slug}`;
  const relatedBlogs = service.relatedBlogSlugs
    .map((s) => getBlogBySlug(s))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${serviceUrl}#service`,
        name: service.title,
        description: service.seoDescription,
        url: serviceUrl,
        areaServed: ["Hyderabad", "India", "Worldwide"],
        provider: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: PERSON_NAME,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: service.title, item: serviceUrl },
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

      <section className="pt-32 pb-16 px-6 md:px-12 max-w-[1400px] mx-auto border-b border-[#E5E5E0]">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono-meta text-xs text-[#707070]">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            HOME
          </Link>
          <span>/</span>
          <Link href="/services" className="hover:text-[#111111] transition-colors">
            SERVICES
          </Link>
          <span>/</span>
          <span className="text-[#111111] font-bold">{service.title}</span>
        </nav>

        <Link
          href="/services"
          className="inline-flex items-center gap-2 font-mono-meta text-xs font-bold text-[#707070] hover:text-[#111111] transition-colors mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
          <span>ALL SERVICES</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#E5E5E0] font-mono-meta text-xs font-bold text-[#FFB800] uppercase tracking-widest mb-4">
              {service.eyebrow}
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#111111] leading-none mb-5">
              {service.headline}
            </h1>
            <p className="text-lg text-[#707070] leading-relaxed mb-8 max-w-2xl">
              {service.intro}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`https://wa.me/919581331113?text=${encodeURIComponent(
                  `Hi Abhishek! I am interested in ${service.title}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#FFB800] text-[#111111] hover:bg-[#111111] hover:text-[#FFB800] font-display font-bold text-xs uppercase transition-colors shadow-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WHATSAPP ENQUIRY</span>
              </a>
              <a
                href="mailto:abhishekjeripothula@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#111111] text-white hover:bg-[#FFB800] hover:text-[#111111] font-display font-bold text-xs uppercase transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>EMAIL ABHISHEK</span>
              </a>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#E5E5E0] hover:border-[#111111] text-[#111111] font-display font-bold text-xs uppercase transition-colors"
              >
                <span>PROJECT BRIEF FORM</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 relative h-[320px] sm:h-[400px] rounded-3xl overflow-hidden bg-[#111111] border border-[#E5E5E0] shadow-card">
            <Image
              src={service.coverImage}
              alt={service.coverAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12 max-w-[1400px] mx-auto space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E5E5E0] rounded-3xl p-8 shadow-xs">
            <span className="font-mono-meta text-xs font-bold text-[#FF6B35] uppercase tracking-widest block mb-3">
              PROBLEMS SOLVED
            </span>
            <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase mb-5">
              WHY CLIENTS REQUEST THIS
            </h2>
            <ul className="space-y-3.5">
              {service.problemsSolved.map((problem) => (
                <li key={problem} className="flex items-start gap-3 text-sm sm:text-base text-[#525252]">
                  <CheckCircle2 className="w-4 h-4 text-[#FFB800] shrink-0 mt-1" />
                  <span>{problem}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E5E5E0] rounded-3xl p-8 shadow-xs">
            <span className="font-mono-meta text-xs font-bold text-[#19C8D8] uppercase tracking-widest block mb-3">
              WHAT YOU RECEIVE
            </span>
            <h2 className="font-display text-2xl font-extrabold text-[#111111] uppercase mb-5">
              KEY DELIVERABLES
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {service.deliverables.map((item) => (
                <span
                  key={item}
                  className="px-4 py-2 rounded-full bg-[#F7F7F3] border border-[#E5E5E0] font-mono-meta text-xs font-bold text-[#111111]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Creative Process */}
        <div>
          <span className="font-mono-meta text-xs font-bold text-[#707070] uppercase tracking-widest block mb-4">
            CREATIVE PROCESS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {service.process.map((step) => (
              <div
                key={step.step}
                className="bg-white border border-[#E5E5E0] rounded-2xl p-6 shadow-xs"
              >
                <span className="font-display text-3xl font-black text-[#FFB800] block mb-2">
                  {step.step}
                </span>
                <h3 className="font-display text-lg font-bold text-[#111111] mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-[#707070] leading-relaxed">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <div className="bg-white border border-[#E5E5E0] rounded-3xl p-8 shadow-xs">
            <span className="font-mono-meta text-xs font-bold text-[#FFB800] uppercase tracking-widest block mb-3">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {service.faqs.map((faq) => (
                <div key={faq.question} className="bg-[#F7F7F3] rounded-2xl p-5 border border-[#E5E5E0]">
                  <h3 className="font-display text-base font-bold text-[#111111] mb-2">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-[#707070] leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <RelatedProjects slugs={service.relatedProjectSlugs} />

        {relatedBlogs.length > 0 && (
          <section className="pt-8 border-t border-[#E5E5E0]">
            <span className="font-mono-meta text-xs font-bold text-[#707070] uppercase tracking-widest block mb-4">
              RELATED ARTICLES
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedBlogs.map((blog) => (
                <Link
                  key={blog.slug}
                  href={`/blog/${blog.slug}`}
                  className="group bg-white border border-[#E5E5E0] hover:border-[#111111] rounded-2xl p-5 shadow-xs transition-all flex items-center justify-between gap-4"
                >
                  <div>
                    <span className="font-mono-meta text-[10px] font-bold text-[#FFB800] uppercase block mb-1">
                      {blog.category}
                    </span>
                    <span className="font-display text-base font-bold text-[#111111] group-hover:text-[#FFB800] transition-colors">
                      {blog.title}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </section>

      <ContactFooter />
    </main>
  );
}
