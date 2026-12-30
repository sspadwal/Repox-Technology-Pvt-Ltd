import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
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
import { servicesData, type ServiceIconName } from "@/app/data/services";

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

export const metadata: Metadata = {
  title: "Cybersecurity & Technology Services",
  description:
    "Explore REPOX Technology's security-first services across cybersecurity solutions, security consulting, AI security & automation, workforce training, specialized talent, and secure technology platforms.",
  keywords: [
    "REPOX Technology services",
    "cybersecurity solutions",
    "security consulting",
    "AI security automation",
    "security awareness training",
    "cybersecurity talent augmentation",
    "secure technology solutions",
  ],
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/services`,
    title: "Cybersecurity & Technology Services | REPOX Technology",
    description:
      "Security-first consulting, engineering, AI automation, training, and talent services built to protect and scale your business.",
    images: [
      {
        url: "/services/cyber.jpg",
        alt: "REPOX Technology Cybersecurity & Technology Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybersecurity & Technology Services | REPOX Technology",
    description:
      "Security-first consulting, engineering, AI automation, training, and talent services.",
    images: ["/services/cyber.jpg"],
  },
};

const servicesCollectionJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/services#webpage`,
      url: `${siteUrl}/services`,
      name: "Cybersecurity & Technology Services | REPOX Technology",
      description:
        "Security-first services spanning cybersecurity solutions, strategy consulting, AI security automation, training, talent augmentation, and secure technology solutions.",
      isPartOf: { "@id": `${siteUrl}/#website` },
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
      ],
    },
    {
      "@type": "ItemList",
      name: "REPOX Technology Services",
      itemListElement: servicesData.map((service, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: service.title,
        description: service.description,
        url: `${siteUrl}/services/${service.slug}`,
      })),
    },
  ],
};

export default function ServicesIndexPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesCollectionJsonLd).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <section className="relative isolate h-[220px] overflow-hidden bg-[#071330] text-white sm:h-[280px]">
        <Image
          src="/services/cyber.jpg"
          alt=""
          aria-hidden="true"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_35%] opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#071330]/92 via-[#071330]/78 to-[#071330]/58"
        />
        <Container className="relative z-10 flex h-full flex-col items-center justify-center text-center">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center justify-center gap-2 text-xs font-semibold sm:text-sm">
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
              <li aria-current="page" className="text-[#7de8ff]">
                Services
              </li>
            </ol>
          </nav>

          <h1 className="max-w-3xl text-[clamp(30px,4.5vw,52px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-white">
            Cybersecurity &amp; Technology Services
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#dbe7ff] sm:text-base">
            Every REPOX capability is engineered with security at the core - helping
            organizations protect critical systems, adopt AI safely, and modernize
            with confidence.
          </p>
        </Container>
      </section>

      <section className="bg-[#f4f7fd] py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1e6fea] shadow-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-[#22d3ee]"
              />
              Our Capabilities
            </p>
            <h2 className="mt-4 text-[clamp(28px,3.4vw,44px)] font-bold leading-tight tracking-[-0.035em] text-[#0b1b3d]">
              Designed for security, built for business delivery
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5b6472] sm:text-lg">
              Explore our six specialized practice areas across cybersecurity,
              consulting, AI automation, training, talent, and platform engineering.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => {
              const Icon = iconMap[service.iconName];

              return (
                <ScrollReveal
                  key={service.slug}
                  delay={index * 45}
                  className="h-full"
                >
                  <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-[#e3e8f2] bg-white shadow-[0_10px_30px_rgba(11,27,61,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#bcd2fb] hover:shadow-[0_20px_48px_rgba(30,111,234,0.12)]">
                    <div className="relative h-52 w-full overflow-hidden bg-[#071330]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 768px) 46vw, 100vw"
                        className={`object-cover ${service.imagePosition} transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none`}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#071330]/75 via-[#071330]/20 to-transparent"
                      />
                      <span className="absolute bottom-4 left-5 inline-flex size-11 items-center justify-center rounded-xl border border-white/25 bg-[#071330]/75 text-[#7de8ff] backdrop-blur-sm">
                        <Icon aria-hidden="true" size={20} strokeWidth={1.8} />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-xl font-bold leading-snug text-[#0b1b3d]">
                        <Link
                          href={`/services/${service.slug}`}
                          className="transition-colors hover:text-[#1e6fea]"
                        >
                          {service.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-6 text-[#5b6472]">
                        {service.description}
                      </p>
                      <ul className="mt-4 space-y-1.5 border-t border-[#eef2f8] pt-4 text-xs font-medium text-[#475569]">
                        {service.capabilities.slice(0, 3).map((cap) => (
                          <li key={cap.title} className="flex items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="size-1.5 shrink-0 rounded-full bg-[#1e6fea]"
                            />
                            <span>{cap.title}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-6">
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1e6fea] transition-colors hover:text-[#0f2a6b]"
                        >
                          Explore {service.title}
                          <ArrowRight
                            aria-hidden="true"
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid gap-8 rounded-[28px] bg-[#071330] p-8 text-white sm:p-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#22d3ee]">
                Not sure where to start?
              </p>
              <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.03em]">
                Discuss your security and technology priorities
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#c3d0ec] sm:text-base">
                Speak directly with REPOX practitioners to identify immediate
                risks, roadmap priorities, and the right engagement model for your
                team.
              </p>
            </div>
            <div className="lg:text-right">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-7 py-3.5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5 hover:brightness-110"
              >
                Talk to Our Team
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
