import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  Check,
  ChevronRight,
  Compass,
  Cpu,
  GraduationCap,
  Layers,
  ShieldCheck,
  Users,
  type LucideIcon,
} from "lucide-react";
import Container from "@/app/components/ui/Container";
import ScrollReveal from "@/app/components/ui/ScrollReveal";
import {
  getServiceBySlug,
  servicesData,
  type ServiceIconName,
} from "@/app/data/services";

const siteUrl = "https://repoxtechnology.com";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  Building2,
  Compass,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Users,
  Layers,
};

const supportedIndustries = [
  "Financial Services",
  "Healthcare",
  "Manufacturing",
  "Retail",
  "Government",
  "Energy",
  "Telecom & Media",
  "Professional Services",
];

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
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
    };
  }

  const pageUrl = `${siteUrl}/services/${service.slug}`;

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: service.keywords,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: `${service.seoTitle} | REPOX Technology`,
      description: service.seoDescription,
      images: [
        {
          url: service.image,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.seoTitle} | REPOX Technology`,
      description: service.seoDescription,
      images: [service.image],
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

  const Icon = iconMap[service.iconName];
  const otherServices = servicesData.filter(
    (item) => item.slug !== service.slug,
  );
  const pageUrl = `${siteUrl}/services/${service.slug}`;

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.seoDescription,
        url: pageUrl,
        image: `${siteUrl}${service.image}`,
        provider: {
          "@type": "Organization",
          name: "REPOX Technology",
          url: siteUrl,
        },
        areaServed: [
          { "@type": "Country", name: "Australia" },
          { "@type": "Country", name: "India" },
          "Worldwide",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${service.title} Capabilities`,
          itemListElement: service.capabilities.map((cap) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: cap.title,
              description: cap.description,
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${siteUrl}/services`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: service.title,
            item: pageUrl,
          },
        ],
      },
    ],
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <section className="relative isolate h-[220px] overflow-hidden bg-[#071330] text-white sm:h-[280px]">
        <Image
          src={service.image}
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className={`object-cover ${service.imagePosition} opacity-50`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071330]/92 via-[#071330]/78 to-[#071330]/58"
        />
        <Container className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4 text-white/60" />
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Services
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4 text-white/60" />
              </li>
              <li aria-current="page" className="text-[#7de8ff]">
                {service.title}
              </li>
            </ol>
          </nav>

          <h1 className="max-w-3xl text-[clamp(30px,4.5vw,52px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-white">
            {service.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#dbe7ff] sm:text-base">
            {service.description}
          </p>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid w-full items-stretch gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <ScrollReveal className="w-full text-left">
              <span className="mb-5 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1e6fea] to-[#22d3ee] text-white shadow-[0_12px_28px_rgba(30,111,234,0.28)]">
                <Icon aria-hidden="true" size={26} strokeWidth={1.8} />
              </span>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e6fea]">
                Service Overview
              </p>
              <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-bold leading-tight tracking-[-0.035em] text-[#0b1b3d]">
                {service.overviewHeading}
              </h2>
              <div className="mt-5 max-w-4xl space-y-4 text-base leading-8 text-[#5b6472] sm:text-[17px]">
                {service.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-6 py-3 text-sm font-semibold text-white shadow-md shadow-blue-700/20 transition-transform hover:-translate-y-0.5 hover:brightness-110"
                >
                  Discuss Your Requirements
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#d6e2f5] bg-white px-6 py-3 text-sm font-semibold text-[#0b1b3d] transition-colors hover:border-[#1e6fea] hover:text-[#1e6fea]"
                >
                  <ArrowLeft aria-hidden="true" size={16} />
                  All Services
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal
              delay={80}
              className="mt-4 w-full self-stretch lg:mt-0 lg:h-full"
            >
              <div className="relative h-[320px] w-full overflow-hidden rounded-[28px] bg-[#071330] shadow-[0_24px_60px_rgba(11,27,61,0.16)] sm:h-[380px] lg:h-full">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className={`object-cover ${service.imagePosition}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071330]/35 via-transparent to-transparent"
                />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f7fd] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e6fea]">
                {service.whyItMatters.eyebrow}
              </p>
              <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-bold leading-tight tracking-[-0.035em] text-[#0b1b3d]">
                {service.whyItMatters.heading}
              </h2>
              {service.whyItMatters.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-5 text-base leading-8 text-[#5b6472]"
                >
                  {paragraph}
                </p>
              ))}
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="rounded-[24px] border border-[#dce6f7] bg-white p-6 sm:p-8">
                <h3 className="text-sm font-bold text-[#0b1b3d]">
                  {service.whyItMatters.impactTitle}
                </h3>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.whyItMatters.impacts.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-6 text-[#334155]"
                    >
                      <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-md bg-[#eaf3ff] text-[#1e6fea]">
                        <Check aria-hidden="true" size={12} strokeWidth={2.5} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1e6fea] shadow-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#22d3ee]"
              />
              {service.capabilitiesEyebrow}
            </p>
            <h2 className="mt-4 text-[clamp(28px,3.2vw,42px)] font-bold leading-tight tracking-[-0.035em] text-[#0b1b3d]">
              {service.capabilitiesHeading}
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {service.capabilities.map((capability, index) => (
              <ScrollReveal
                key={capability.title}
                delay={index * 40}
                className="h-full"
              >
                <article className="h-full rounded-[22px] border border-[#e3e8f2] bg-white p-7 shadow-[0_10px_28px_rgba(11,27,61,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#bcd2fb]">
                  <h3 className="text-xl font-bold text-[#0b1b3d]">
                    {capability.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-6 text-[#5b6472]">
                    {capability.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#071330] py-16 text-white sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#22d3ee]">
              {service.coverage.eyebrow}
            </p>
            <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-bold leading-tight tracking-[-0.035em]">
              {service.coverage.heading}
            </h2>
          </ScrollReveal>

          <div className="mt-10 overflow-hidden rounded-[24px] border border-white/12">
            {service.coverage.items.map(({ area, description }, index) => (
              <div
                key={area}
                className={`grid gap-2 px-5 py-5 sm:grid-cols-[0.34fr_0.66fr] sm:px-7 ${
                  index > 0 ? "border-t border-white/12" : ""
                }`}
              >
                <h3 className="font-bold text-[#7de8ff]">{area}</h3>
                <p className="text-sm leading-6 text-[#c3d0ec]">{description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e6fea]">
              {service.approachEyebrow}
            </p>
            <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-bold leading-tight tracking-[-0.035em] text-[#0b1b3d]">
              {service.approachHeading}
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {service.steps.map(({ step, title, description }, index) => (
              <ScrollReveal key={title} delay={index * 50} className="h-full">
                <article className="h-full rounded-[22px] border border-[#e3e8f2] bg-[#f4f7fd] p-7">
                  <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-bold tracking-[0.12em] text-[#1e6fea] shadow-xs">
                    STEP {step}
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-[#0b1b3d]">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-6 text-[#5b6472]">
                    {description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>

          <div className="mt-12 rounded-[26px] border border-[#dce6f7] bg-[#f4f7fd] p-7 sm:p-9">
            <h3 className="text-lg font-bold text-[#0b1b3d]">
              Expected business outcomes
            </h3>
            <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
              {service.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-3 rounded-2xl border border-[#e3e8f2] bg-white p-4 text-sm leading-6 text-[#334155]"
                >
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-lg bg-[#eaf3ff] text-[#1e6fea]">
                    <Check aria-hidden="true" size={14} strokeWidth={2.5} />
                  </span>
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f7fd] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e6fea]">
                Industries We Support
              </p>
              <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-bold leading-tight tracking-[-0.035em] text-[#0b1b3d]">
                Expertise adapted to regulated and high-growth sectors
              </h2>
              <p className="mt-5 text-base leading-8 text-[#5b6472]">
                Our delivery adapts to the specific compliance obligations,
                architecture realities, and operational pace of your industry.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <div className="grid gap-3 sm:grid-cols-2">
                {supportedIndustries.map((industry) => (
                  <div
                    key={industry}
                    className="flex items-center gap-3 rounded-2xl border border-[#e3e8f2] bg-white px-5 py-4 text-sm font-semibold text-[#0b1b3d]"
                  >
                    <span className="size-2 rounded-full bg-[#22d3ee]" />
                    {industry}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e6fea]">
              Why Choose REPOX
            </p>
            <h2 className="mt-3 text-[clamp(28px,3.2vw,42px)] font-bold leading-tight tracking-[-0.035em] text-[#0b1b3d]">
              Built around clarity, accountability, and real delivery
            </h2>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {service.whyChoose.map(({ title, description }, index) => (
              <ScrollReveal
                key={title}
                delay={index * 40}
                className={
                  index === service.whyChoose.length - 1 &&
                  service.whyChoose.length % 3 === 2
                    ? "sm:col-span-2 lg:col-span-1"
                    : "h-full"
                }
              >
                <article className="h-full rounded-[22px] border border-[#e3e8f2] bg-[#f4f7fd] p-7">
                  <h3 className="text-lg font-bold text-[#0b1b3d]">{title}</h3>
                  <p className="mt-2.5 text-[15px] leading-6 text-[#5b6472]">
                    {description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f7fd] py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 rounded-[28px] border border-[#dce6f7] bg-[#071330] p-8 text-white sm:p-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:p-12">
            <ScrollReveal>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#22d3ee]">
                {service.cta.eyebrow}
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.03em]">
                {service.cta.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-[#c3d0ec] sm:text-base">
                {service.cta.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80} className="lg:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:brightness-110"
              >
                Talk to Our Team
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-[#e3e8f2] bg-white py-16 sm:py-20">
        <Container>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#1e6fea]">
                More Services
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#0b1b3d] sm:text-3xl">
                Explore other capabilities
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1e6fea] hover:underline"
            >
              View all services
              <ArrowRight aria-hidden="true" size={15} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((item) => {
              const ItemIcon = iconMap[item.iconName];

              return (
                <Link
                  key={item.slug}
                  href={`/services/${item.slug}`}
                  className="group flex items-start gap-4 rounded-2xl border border-[#e3e8f2] bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#bcd2fb]"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf3ff] text-[#1e6fea] transition-colors group-hover:bg-[#1e6fea] group-hover:text-white">
                    <ItemIcon aria-hidden="true" size={20} strokeWidth={1.8} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[#0b1b3d] group-hover:text-[#1e6fea]">
                      {item.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-5 text-[#5b6472]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>
    </main>
  );
}
