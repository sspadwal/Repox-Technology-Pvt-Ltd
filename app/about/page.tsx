import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  ClipboardCheck,
  CloudUpload,
  Globe2,
  Headset,
  Cpu,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  Search,
  ShieldCheck,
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

const aboutHighlights = [
  {
    title: "Cybersecurity by design",
    description:
      "Security is integrated from the beginning to create stronger, more resilient digital environments.",
  },
  {
    title: "Risk-driven security strategies",
    description:
      "We focus on identifying, reducing, and managing cyber risks before they impact your business.",
  },
  {
    title: "Protection across every layer",
    description:
      "From cloud and infrastructure to applications and data, we secure what powers your organization.",
  },
  {
    title: "Delivery across time zones",
    description: "Australia, India, and beyond.",
  },
];

const whatWeDoServices = [
  {
    slug: "cyber-security",
    title: "Cybersecurity Solutions",
    description:
      "Protect critical systems, data, and digital assets against evolving cyber threats.",
    icon: ShieldCheck,
    image: "/services/cyber.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "strategy-consulting",
    title: "Security Consulting & Strategy",
    description:
      "Build a stronger security roadmap aligned with your business goals and risks.",
    icon: Compass,
    image: "/services/consulting.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "ai-automation-data",
    title: "AI Security & Automation",
    description:
      "Use intelligent solutions to improve security operations and accelerate response.",
    icon: Cpu,
    image: "/services/ai.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "education-training",
    title: "Security Training & Awareness",
    description:
      "Empower teams with the knowledge to identify and prevent cyber risks.",
    icon: GraduationCap,
    image: "/services/corporate_training.jpg",
    imagePosition: "object-[50%_25%]",
  },
  {
    slug: "talent-augmentation",
    title: "Cybersecurity Talent & Expertise",
    description:
      "Access skilled security professionals to strengthen your cybersecurity capabilities.",
    icon: UsersRound,
    image: "/services/talent.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "technology-solutions",
    title: "Secure Technology Solutions",
    description:
      "Implement secure technologies that protect and support your digital operations.",
    icon: Layers,
    image: "/services/technology.jpg",
    imagePosition: "object-center",
  },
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

const processSteps = [
  {
    number: "01",
    title: "Understand",
    description:
      "Start with your goals, constraints and existing systems — not a template.",
    icon: Search,
  },
  {
    number: "02",
    title: "Architect",
    description:
      "Design the technology, security, and people plan together, not in silos.",
    icon: ClipboardCheck,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Deliver with global teams and frameworks that have shipped before.",
    icon: CloudUpload,
  },
  {
    number: "04",
    title: "Scale",
    description: "Hand off to a managed model that grows as you do.",
    icon: Headset,
  },
];

const companyValues = [
  {
    title: "Talent first",
    description: "Great outcomes start with great people.",
    icon: Award,
  },
  {
    title: "We own it",
    description: "We do what we say and stand behind the outcome.",
    icon: Check,
  },
  {
    title: "One team",
    description: "Global offices, one mission.",
    icon: UsersRound,
  },
  {
    title: "Client obsessed",
    description: "Your experience is part of how we measure success.",
    icon: MapPin,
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

      <section className="relative overflow-hidden bg-[#f4f7fd] py-20 sm:py-24 lg:py-28">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.85fr] xl:gap-16">
            <ScrollReveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1e6fea] shadow-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#22d3ee]"
                />
                About us
              </p>
              <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#0b1b3d] sm:text-5xl">
                Advancing Security In A Connected Era
              </h1>
              <p className="mt-6 max-w-[680px] text-base leading-7 text-[#5b6472] sm:text-lg sm:leading-8">
                <span className="font-bold bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                  REPOX Technology
                </span>{" "}
                is a cybersecurity-focused company built around one idea: digital innovation can only succeed when security is built into its foundation. We combine cybersecurity expertise, modern technologies, and strategic guidance to help organizations protect critical infrastructure, secure sensitive data, manage cyber risks, and build resilient digital environments with confidence.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {aboutHighlights.map(({ title, description }) => (
                  <article
                    key={title}
                    className="group flex gap-3 rounded-2xl border border-[#e3e8f2] bg-white p-4 shadow-[0_8px_24px_rgba(11,27,61,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_32px_rgba(30,111,234,0.1)]"
                  >
                    <div>
                      <h3 className="text-[16px] font-bold leading-6 text-[#0b1b3d]">
                        {title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-6 text-[#5b6472]">
                        {description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div className="relative min-h-[460px] overflow-hidden rounded-[2rem] bg-[#071330] shadow-[0_28px_70px_rgba(11,27,61,0.2)] sm:min-h-[560px] lg:min-h-[620px]">
                <Image
                  src="/team.jpg"
                  alt="Team members collaborating around a table"
                  fill
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071330]/85 via-[#071330]/10 to-transparent" />
                <div className="absolute bottom-6 left-6 max-w-sm rounded-2xl border border-white/15 bg-white/[0.07] p-5 text-white backdrop-blur-md sm:bottom-8 sm:left-8 sm:p-6">
                  <p className="text-lg font-bold sm:text-xl">
                    One team, everywhere
                  </p>
                  <p className="mt-1 text-sm leading-6 text-[#c3d0ec]">
                    5,000+ consultants across our delivery network
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section
        id="what-we-do"
        className="relative scroll-mt-28 overflow-hidden bg-[#071330] py-20 text-white sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-[300px] -top-[300px] size-[800px] rounded-full bg-[radial-gradient(closest-side,rgba(30,111,234,0.35),transparent)]"
        />
        <Container className="relative">
          <ScrollReveal className="mx-auto mb-12 max-w-3xl text-center sm:mb-14">
            <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-[#22d3ee]">
              <span className="h-px w-7 bg-gradient-to-r from-[#1e6fea] to-[#22d3ee]" />
              What we do
              <span className="h-px w-7 bg-gradient-to-r from-[#22d3ee] to-[#1e6fea]" />
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] sm:text-5xl">
              <span className="block">Designed for security</span>
              <span className="mt-1 block">Built for business</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-[#c3d0ec] sm:text-lg">
              Every service we offer is built on a security-first
              mindset - from cybersecurity and AI to consulting and technology
              solutions - helping organizations reduce risk while accelerating
              digital transformation.
            </p>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whatWeDoServices.map(
              ({ slug, title, description, icon: Icon, image, imagePosition }, index) => (
                <ScrollReveal key={slug} delay={index * 40} className="h-full">
                  <Link
                    id={slug}
                    href={`/services/${slug}`}
                    className="group relative flex h-full min-h-[400px] scroll-mt-28 flex-col overflow-hidden rounded-[22px] border border-white/15 bg-[#071330] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/30 motion-reduce:transition-none sm:min-h-[420px]"
                  >
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
                      className={`object-cover ${imagePosition} opacity-65 transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none`}
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071330]/95 via-[#071330]/45 to-[#071330]/15"
                    />
                    <span className="relative z-10 mb-1 grid size-12 shrink-0 place-items-center rounded-2xl border border-white/20 bg-gradient-to-br from-[#1e6fea]/90 to-[#22d3ee]/85 text-white backdrop-blur-sm">
                      <Icon aria-hidden="true" size={23} strokeWidth={1.8} />
                    </span>
                    <div className="relative z-10 mt-auto pt-12">
                      <h3 className="text-lg font-bold leading-6 text-white">
                        {title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-[#dbe7ff]">
                        {description}
                      </p>
                    </div>
                    <span className="relative z-10 inline-flex items-center gap-2 pt-5 text-sm font-semibold text-[#8fc8ff]">
                      Explore Services
                      <ArrowRight
                        aria-hidden="true"
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                      />
                    </span>
                  </Link>
                </ScrollReveal>
              ),
            )}
          </div>
        </Container>
      </section>

      <section
        id="how-we-work"
        className="relative scroll-mt-28 overflow-hidden bg-[#f4f7fd] py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-0 size-[32rem] rounded-full bg-[#1e6fea]/10 blur-3xl"
        />
        <Container className="relative">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700 shadow-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-blue-600"
              />
              How we work
            </p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[1.08] tracking-[-0.04em] text-[#0b1b3d] sm:text-5xl">
              A process that doesn&apos;t skip steps
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              The same four stages, whether it&apos;s a two-week engagement or a
              multi-year build.
            </p>
          </ScrollReveal>

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-3 lg:gap-y-0 xl:gap-x-0">
            {processSteps.map(
              ({ number, title, description, icon: Icon }, index) => {
                const isAccent = index % 2 === 0;

                return (
                  <ScrollReveal
                    key={number}
                    className="relative flex justify-center"
                    delay={index * 35}
                  >
                    {index < processSteps.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="absolute left-full top-1/2 z-0 hidden h-px w-3 bg-blue-200 lg:block xl:left-[calc(50%_+_8rem)] xl:w-[calc(100%_-_16rem)]"
                      />
                    )}
                    <article
                      className={`relative z-10 flex aspect-square w-full max-w-[15rem] flex-col items-center justify-center rounded-full border p-5 text-center shadow-[0_14px_36px_rgba(11,27,61,0.1)] transition-all duration-200 hover:scale-[1.02] hover:shadow-[0_22px_48px_rgba(30,111,234,0.18)] sm:max-w-[15rem] xl:max-w-[16rem] ${
                        isAccent
                          ? "border-[#1e6fea] bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] text-white"
                          : "border-blue-100 bg-white text-[#0b1b3d]"
                      }`}
                    >
                      <span
                        className={`mb-2 flex size-9 items-center justify-center rounded-2xl ${
                          isAccent
                            ? "bg-white/10 text-[#8fc8ff]"
                            : "bg-blue-50 text-blue-700"
                        }`}
                      >
                        <Icon aria-hidden="true" size={17} strokeWidth={1.8} />
                      </span>
                      <p
                        className={`text-[9px] font-bold uppercase tracking-[0.12em] ${
                          isAccent ? "text-[#8fc8ff]" : "text-blue-700"
                        }`}
                      >
                        Stage {number}
                      </p>
                      <h3
                        className={`mt-1 text-lg font-bold leading-5 sm:text-xl ${
                          isAccent ? "text-white" : "text-[#0b1b3d]"
                        }`}
                      >
                        {title}
                      </h3>
                      <p
                        className={`mt-1.5 max-w-[12rem] text-sm leading-5 ${
                          isAccent ? "text-[#d7e5ff]" : "text-slate-600"
                        }`}
                      >
                        {description}
                      </p>
                    </article>
                  </ScrollReveal>
                );
              },
            )}
          </div>
        </Container>
      </section>

      <section
        id="values"
        className="scroll-mt-28 bg-white py-20 sm:py-24 lg:py-28"
      >
        <Container>
          <ScrollReveal className="mx-auto max-w-[820px] text-center">
            <h2 className="text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              Delivering with confidence
            </h2>
            <p className="mt-[18px] text-base leading-7 text-[#5b6472] sm:text-[17.5px] sm:leading-8">
              REPOX Technology is a global technology services firm helping
              enterprises and growth companies modernise platforms, adopt AI
              responsibly, and build capability centres that actually work. With
              consultants spread across Australia and India, we&apos;re a
              trusted delivery partner for organisations navigating a
              fast-moving, high-stakes technology landscape.
            </p>
            <p className="mt-[18px] text-base leading-7 text-[#5b6472] sm:text-[17.5px] sm:leading-8">
              From consulting and delivery to security, data, and talent, REPOX
              Technology brings one team across the whole journey — GCC &amp;
              Outsourcing, Strategy &amp; Consulting, AI Automation &amp; Data,
              Education &amp; Training, Cyber Security, Talent &amp;
              Augmentation, and Technology Solutions.
            </p>
          </ScrollReveal>

          <h2 className="mt-[72px] text-center text-[clamp(28px,3vw,38px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d] sm:mt-[90px]">
            Our values
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
            {companyValues.map(({ title, description, icon: Icon }, index) => (
              <ScrollReveal key={title} delay={index * 30} className="h-full">
                <article className="h-full rounded-[20px] border border-[#e3e8f2] bg-[#f4f7fd] p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_50px_-20px_rgba(11,27,61,0.25)] sm:p-8">
                  <span className="mb-[22px] grid size-[50px] place-items-center rounded-full border border-[#cfe0ff] bg-white text-[#1e6fea]">
                    <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                  </span>
                  <div>
                    <h3 className="mb-2 text-[19px] font-bold leading-7 text-[#0b1b3d]">
                      {title}
                    </h3>
                    <p className="text-[15px] leading-6 text-[#5b6472]">
                      {description}
                    </p>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* <section className="bg-[#f4f7fd] py-16 sm:py-20 lg:py-24">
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
      </section> */}
    </main>
  );
}
