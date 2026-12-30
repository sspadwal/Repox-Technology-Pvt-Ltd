import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronRight,
  Mail,
  MapPin,
} from "lucide-react";
import Container from "../components/ui/Container";
import ScrollReveal from "../components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Careers at REPOX Technology",
  description:
    "Explore cybersecurity and engineering career opportunities with REPOX Technology across Australia and India.",
  alternates: {
    canonical: "/careers",
  },
  openGraph: {
    type: "website",
    url: "https://repoxtechnology.com/careers",
    title: "Careers at REPOX Technology",
    description:
      "Explore cybersecurity and engineering career opportunities with REPOX Technology.",
    images: [{ url: "/contact.jpg", alt: "Careers at REPOX Technology" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Careers at REPOX Technology",
    description:
      "Explore cybersecurity and engineering career opportunities with REPOX Technology.",
    images: ["/contact.jpg"],
  },
};

const openings = [
  {
    title: "Cloud Solutions Engineer",
    category: "Cloud Solutions",
    description:
      "Help design, deliver, and support secure cloud platforms that solve real business needs.",
    responsibilities: [
      "Contribute to cloud architecture and implementation",
      "Support migration, reliability, and optimization work",
      "Collaborate with clients and delivery teams",
    ],
  },
  {
    title: "Cybersecurity Analyst",
    category: "Cyber Security",
    description:
      "Help organizations strengthen their security posture through assessment and practical improvements.",
    responsibilities: [
      "Support security reviews and risk assessments",
      "Assist with monitoring and remediation activities",
      "Document findings and recommend improvements",
    ],
  },
  {
    title: "Full-Stack Developer",
    category: "Software Engineering",
    description:
      "Build and maintain web applications in collaboration with product, design, and engineering teams.",
    responsibilities: [
      "Develop user-facing and server-side features",
      "Write maintainable code and contribute to reviews",
      "Work with the team to improve application quality",
    ],
  },
];

export default function CareersPage() {
  return (
    <main>
      <section className="relative isolate h-[160px] overflow-hidden text-white sm:h-[250px]">
        <Image
          src="/contact.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-[#071330]/90 via-[#071330]/75 to-[#071330]/45" />
        </div>
        <Container className="absolute inset-0 z-10 flex flex-col items-center justify-center text-center">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm font-semibold">
              <li>
                <Link
                  href="/"
                  className="text-white/75 transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4 text-white/70" />
              </li>
              <li aria-current="page" className="text-white">
                Careers
              </li>
            </ol>
          </nav>
          <h1 className="mt-3 text-[clamp(28px,4vw,44px)] font-extrabold leading-tight tracking-[-0.03em] text-white">
            Careers at REPOX Technology
          </h1>
        </Container>
      </section>

      <section className="bg-[#f4f7fd] py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6fea]">
              Openings
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              Explore opportunities
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5b6472]">
              Explore current opportunities and find the role where your skills
              can make a difference.
            </p>
          </ScrollReveal>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {openings.map((opening, index) => (
              <ScrollReveal
                key={opening.title}
                delay={index * 80}
                className="h-full"
              >
                <article className="flex h-full flex-col rounded-3xl border border-[#e3e8f2] bg-white p-6 shadow-[0_12px_36px_rgba(37,99,235,0.08)] sm:p-7">
                  <div className="flex items-start gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#eaf3ff] px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#1e6fea]">
                      <BriefcaseBusiness aria-hidden="true" size={14} />
                      {opening.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold leading-snug text-[#0b1b3d]">
                    {opening.title}
                  </h3>
                  <h4 className="mt-5 text-sm font-bold text-[#0b1b3d]">
                    Job description
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-[#5b6472]">
                    {opening.description}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {opening.responsibilities.map((responsibility) => (
                      <li
                        key={responsibility}
                        className="flex gap-2 text-sm leading-5 text-[#5b6472]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-[#22d3ee]"
                        />
                        {responsibility}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <p className="mb-4 flex items-center gap-2 text-xs text-[#687386]">
                      <MapPin aria-hidden="true" size={14} />
                      Location and work arrangement to be confirmed
                    </p>
                    <a
                      href={`mailto:shailesh.padwal@repoxtechnology.com?subject=${encodeURIComponent(
                        `Career inquiry: ${opening.title}`,
                      )}`}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-5 py-3 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                    >
                      <Mail aria-hidden="true" size={16} />
                      Apply
                      <ArrowRight aria-hidden="true" size={16} />
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#071330] py-14 text-white sm:py-16">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Don&apos;t see the right role?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#c3d0ec] sm:text-base">
              Send us your resume and areas of interest. We&apos;ll keep your
              details on hand for future opportunities.
            </p>
            <a
              href="mailto:shailesh.padwal@repoxtechnology.com?subject=Career%20inquiry"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0f2a6b] transition-transform hover:-translate-y-0.5"
            >
              <Mail aria-hidden="true" size={17} />
              Send a career inquiry
            </a>
          </ScrollReveal>
        </Container>
      </section>
    </main>
  );
}
