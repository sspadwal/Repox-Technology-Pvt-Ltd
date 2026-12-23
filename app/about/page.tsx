import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  ChevronRight,
  Globe2,
  UsersRound,
} from "lucide-react";
import Container from "../components/ui/Container";
import ScrollReveal from "../components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "About REPOX Technology",
  description:
    "Learn about REPOX Technology, our consulting-led approach, and the people behind our work.",
};

const companyStats = [
  { value: "10", label: "Years of experience", icon: BriefcaseBusiness },
  { value: "10", label: "Projects delivered", icon: ArrowRight },
  { value: "30+", label: "Countries reached", icon: Globe2 },
  { value: "TBD", label: "Verified client count", icon: UsersRound },
];

const caseStudyPlaceholders = [
  {
    title: "Case study 01",
    category: "Client or industry to be added",
  },
  {
    title: "Case study 02",
    category: "Client or industry to be added",
  },
  {
    title: "Case study 03",
    category: "Client or industry to be added",
  },
];

const trustSignalPlaceholders = [
  "Approved client logo",
  "Technology partner",
  "Certification",
  "Compliance credential",
];

const leaders = [
  {
    name: "Bhushan Patil",
    role: "Founder",
    image: "/team.jpg",
    alt: "Placeholder team image for the company owner profile",
  },
  {
    name: "Bhushan Patil",
    role: "Co-Founder",
    image: "/talent.jpeg",
    alt: "Placeholder team image for the co-founder profile",
  },
];

export default function AboutPage() {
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
        <Container className="absolute inset-0 z-10 flex items-center justify-center">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-sm font-semibold sm:text-base">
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
                About us
              </li>
            </ol>
          </nav>
        </Container>
      </section>

      <section className="bg-[#f4f7fd] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <ScrollReveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1e6fea] shadow-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#22d3ee]"
                />
                Who we are
              </p>
              <h1 className="mt-5 text-[clamp(32px,4vw,50px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
                Consulting-led,
                <br />
                <span className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                  delivery-backed.
                </span>
              </h1>
              <p className="mt-6 text-base leading-7 text-[#5b6472] sm:text-lg sm:leading-8">
                <span className="font-bold bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                  REPOX Technology
                </span>{" "}
                is a global technology services company built around one idea:
                strategy only matters if it gets delivered.
                We pair experienced consultants with engineering teams to help
                organisations modernise their platforms, adopt AI responsibly,
                strengthen security, establish global capability centres, and
                grow their teams with confidence.
              </p>
              <p className="mt-4 text-base leading-7 text-[#5b6472]">
                Our consulting-led approach connects business goals to practical
                technology delivery, from the first conversation through
                implementation and ongoing support.
              </p>
              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition-transform hover:-translate-y-0.5"
              >
                Talk to our team
                <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] shadow-[0_28px_70px_rgba(11,27,61,0.16)] sm:min-h-[480px]">
                <Image
                  src="/team.jpg"
                  alt="A team collaborating around a table"
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover object-center opacity-80"
                />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-16 text-white sm:py-20 lg:py-24">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src="/global.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#071330]/95 via-[#071330]/85 to-[#0f2a6b]/80" />
        </div>
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22d3ee]">
              REPOX at a glance
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,46px)] font-bold leading-tight tracking-[-0.04em]">
              Experience built around delivery
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {companyStats.map(({ value, label, icon: Icon }, index) => (
              <ScrollReveal key={label} delay={index * 80}>
                <article className="h-full rounded-2xl border border-white/15 bg-[#071330]/65 p-6 text-center backdrop-blur-sm">
                  <span className="mx-auto grid size-11 place-items-center rounded-xl bg-white/10 text-[#22d3ee]">
                    <Icon aria-hidden="true" size={21} />
                  </span>
                  <p className="mt-4 text-3xl font-bold tracking-tight text-white">
                    {value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#c3d0ec]">
                    {label}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f7fd] py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6fea]">
              Our work
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              Projects that make a difference
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5b6472]">
              Case studies will be added when approved client details and
              outcomes are available.
            </p>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {caseStudyPlaceholders.map(({ title, category }, index) => (
              <ScrollReveal key={title} delay={index * 80} className="h-full">
                <article className="h-full rounded-2xl border border-[#e3e8f2] bg-white p-6 shadow-[0_8px_24px_rgba(11,27,61,0.04)]">
                  <span className="inline-flex rounded-full bg-[#eaf3ff] px-3 py-1 text-xs font-bold uppercase tracking-wide text-[#1e6fea]">
                    Placeholder
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0b1b3d]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-[#1e6fea]">
                    {category}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-[#5b6472]">
                    Add the approved client challenge, REPOX delivery, and
                    verified outcome.
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6fea]">
              Trust and credentials
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              Trusted partnerships
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5b6472]">
              Approved client logos and verified partner or certification
              credentials can be added here.
            </p>
          </ScrollReveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {trustSignalPlaceholders.map((item, index) => (
              <ScrollReveal key={item} delay={index * 70}>
                <div className="grid min-h-28 place-items-center rounded-2xl border border-dashed border-blue-200 bg-[#f4f7fd] p-5 text-center">
                  <span className="text-sm font-semibold text-[#5b6472]">
                    {item}
                    <br />
                    <span className="text-xs font-normal text-[#8a94a6]">
                      Placeholder
                    </span>
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20 lg:py-24">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1e6fea]">
              The people behind REPOX
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              Meet our leadership
            </h2>
            <p className="mt-4 text-base leading-7 text-[#5b6472]">
              Our leadership profile photos are placeholders until official
              portraits are provided.
            </p>
          </ScrollReveal>
          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:grid-cols-2">
            {leaders.map(({ name, role, image, alt }, index) => (
              <ScrollReveal key={role} delay={index * 100}>
                <article className="overflow-hidden rounded-3xl border border-[#e3e8f2] bg-white shadow-[0_12px_36px_rgba(37,99,235,0.08)]">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
                      className="object-cover object-center"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#071330]/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
                      Photo placeholder
                    </span>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold text-[#0b1b3d]">
                      {name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#1e6fea]">
                      {role}
                    </p>
                    
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
