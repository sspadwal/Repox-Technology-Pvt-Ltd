import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Compass,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Landmark,
  Layers,
  Mail,
  MapPin,
  Phone,
  Radio,
  Scale,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  Users,
  Zap,
} from "lucide-react";
import Container from "./components/ui/Container";
import ContactForm from "./components/ui/ContactForm";
import ScrollReveal from "./components/ui/ScrollReveal";
import type { ServiceIconName } from "./data/services";
import type { LucideIcon } from "lucide-react";

const serviceIconMap: Record<ServiceIconName, LucideIcon> = {
  Building2,
  Compass,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Users,
  Layers,
};

const whatWeDoServices = [
  {
    slug: "cyber-security",
    title: "Cybersecurity Solutions",
    description:
      "Protect critical systems, data, and digital assets against evolving cyber threats.",
    icon: serviceIconMap.ShieldCheck,
    image: "/services/cyber.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "strategy-consulting",
    title: "Security Consulting & Strategy",
    description:
      "Build a stronger security roadmap aligned with your business goals and risks.",
    icon: serviceIconMap.Compass,
    image: "/services/consulting.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "ai-automation-data",
    title: "AI Security & Automation",
    description:
      "Use intelligent solutions to improve security operations and accelerate response.",
    icon: serviceIconMap.Cpu,
    image: "/services/ai.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "education-training",
    title: "Security Training & Awareness",
    description:
      "Empower teams with the knowledge to identify and prevent cyber risks.",
    icon: serviceIconMap.GraduationCap,
    image: "/services/corporate_training.jpg",
    imagePosition: "object-[50%_25%]",
  },
  {
    slug: "talent-augmentation",
    title: "Cybersecurity Talent & Expertise",
    description:
      "Access skilled security professionals to strengthen your cybersecurity capabilities.",
    icon: serviceIconMap.Users,
    image: "/services/talent.jpg",
    imagePosition: "object-center",
  },
  {
    slug: "technology-solutions",
    title: "Secure Technology Solutions",
    description:
      "Implement secure technologies that protect and support your digital operations.",
    icon: serviceIconMap.Layers,
    image: "/services/technology.jpg",
    imagePosition: "object-center",
  },
];

const reasons = [
  {
    title: "Security-first, not security-after",
    description:
      "We build protection into every solution from the beginning, not as an afterthought.",
    icon: Target,
  },
  {
    title: "Expertise backed by execution",
    description:
      "Our strategies are designed for real-world implementation, not just recommendations on paper.",
    icon: ShieldCheck,
  },
  {
    title: "Proactive threat thinking",
    description:
      "We focus on identifying risks early and strengthening defenses before attacks happen.",
    icon: ShieldCheck,
  },
  {
    title: "Vendor-neutral security guidance",
    description:
      "We recommend the right approach for your business, not the tools we want to sell.",
    icon: Scale,
  },
  {
    title: "Flexible security engagement",
    description:
      "From assessments to ongoing support, we adapt our services around your security needs.",
    icon: SlidersHorizontal,
  },
];


const deliveryHubs = [
  {
    country: "Australia",
    columnsClass: "grid gap-4 sm:grid-cols-2 lg:max-w-[66%]",
    locations: [
      { name: "Sydney", description: "HQ & ANZ Hub" },
      { name: "Melbourne", description: "ANZ Hub" },
    ],
  },
  {
    country: "India",
    columnsClass: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
    locations: [
      { name: "Bangalore", description: "Innovation Hub" },
      { name: "Chennai", description: "Delivery Hub" },
      { name: "Pune", description: "Engineering Hub" },
      { name: "Hyderabad", description: "Technology Hub" },
    ],
  },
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


const industries = [
  {
    title: "FSI",
    description: "Banking, payments & compliance",
    icon: Landmark,
    image: "/Industries/banking.jpg",
  },
  {
    title: "Telecom & Media",
    description: "Networks, OTT & content platforms",
    icon: Radio,
    image: "/Industries/media.jpg",
  },
  {
    title: "Retail",
    description: "Commerce, POS & supply chain",
    icon: ShoppingBag,
    image: "/Industries/retail.jpg",
  },
  {
    title: "Healthcare",
    description: "Care delivery & health data",
    icon: HeartPulse,
    image: "/Industries/healthcare.jpg",
  },
  {
    title: "Manufacturing",
    description: "Plant systems & IIoT",
    icon: Factory,
    image: "/Industries/manufacturing.jpg",
  },
  {
    title: "Energy",
    description: "Grid, utilities & sustainability",
    icon: Zap,
    image: "/Industries/energy.jpg",
  },
  {
    title: "Government",
    description: "Public sector digital services",
    icon: Building2,
    image: "/Industries/goverment.jpg",
  },
  {
    title: "Professional Services",
    description: "Firms, advisory & operations",
    icon: Briefcase,
    image: "/Industries/corporate.jpg",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero-background relative flex min-h-0 items-center overflow-hidden py-20 text-white sm:py-24 lg:min-h-[calc(100svh-130px)] lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        >
          <Image
            src="/hero-map.svg"
            alt=""
            width={1000}
            height={460}
            priority
            fetchPriority="high"
            sizes="115vw"
            className="h-auto w-[115%] max-w-[1700px] opacity-90"
          />
        </div>
        <Container className="relative z-10">
          <div className="relative z-10 mx-auto flex max-w-[900px] flex-col items-center text-center">
            
            <h1 className="max-w-[900px] text-[clamp(24px,4.8vw,54px)] font-semibold leading-[1.12] tracking-[-0.035em] text-white">
              <span className="block">
                We{" "}
                <span className="-mr-[0.15em] bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text pr-[0.15em] font-semibold italic text-transparent">
                  secure
                </span>{" "}
                what your
              </span>
              <span className="mt-1 block">
                business{" "}
                <span className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text pr-[0.15em] font-semibold italic text-transparent">
                  cannot afford
                </span>{" "}{" "}
                 to lose
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-[600px] text-[18px] leading-[1.6] text-[#c3d0ec] sm:text-[19px]">
              REPOX Technology helps organizations protect critical systems, sensitive data, and digital infrastructure with proactive cybersecurity solutions built to defend against evolving threats.
            </p>

            
          </div>
        </Container>
      </section>

      <section
        id="about"
        className="relative overflow-hidden bg-[#f4f7fd] py-20 sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 -top-32 size-[34rem] rounded-full bg-[#22d3ee]/10 blur-3xl"
        />
        <Container className="relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.85fr] xl:gap-16">
            <ScrollReveal>
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1e6fea] shadow-sm">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-[#22d3ee]"
                />
                About us
              </p>
              <h2 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#0b1b3d] sm:text-5xl">
                Advancing{" "}
                <span className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                  Security
                </span>{" "}
                In A Connected Era
              </h2>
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
                
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section
        id="what-we-do"
        className="relative overflow-hidden bg-[#071330] py-20 text-white sm:py-24 lg:py-28"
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
              (
                { slug, title, description, icon: Icon, image, imagePosition },
                index,
              ) => (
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

      <section id="industries" className="bg-[#f4f7fd] py-20 sm:py-24 lg:py-28">
        <Container>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700 shadow-sm">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-blue-600"
              />
              Industries we serve
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-[-0.035em] text-[#0b1b3d] sm:text-5xl">
              <span className="block">Different industries</span>
              <span className="mt-1 block">Different threats</span>
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              Cyber risks look different everywhere. Our approach adapts to the
              unique environments, requirements, and challenges of your
              business.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {industries.map(
              ({ title, description, icon: Icon, image }, index) => (
                <ScrollReveal key={title} delay={index * 45} className="h-full">
                  <article className="group relative isolate flex h-full min-h-[310px] flex-col overflow-hidden rounded-[24px] bg-[#071330] p-6 shadow-[0_14px_38px_rgba(11,27,61,0.12)] transition-transform duration-300 [transform:translateZ(0)] hover:-translate-y-1 motion-reduce:transition-none sm:min-h-[330px]">
                    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[24px] [clip-path:inset(0_round_24px)]">
                      <Image
                        src={image}
                        alt={title}
                        fill
                        sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                      />

                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#071330]/95 via-[#071330]/45 to-[#071330]/20"
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 z-20 rounded-[24px] ring-1 ring-inset ring-[#d6e2f5]/50 transition-shadow duration-300 group-hover:ring-white/40 motion-reduce:transition-none"
                    />

                    <div className="relative z-10 flex items-start">
                      <span className="grid size-12 place-items-center rounded-2xl border border-white/25 bg-white/15 text-white backdrop-blur-sm">
                        <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                      </span>
                    </div>

                    <div className="relative z-10 mt-auto pt-12">
                      <span
                        aria-hidden="true"
                        className="mb-3 block h-0.5 w-7 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee]"
                      />
                      <h3 className="text-xl font-bold leading-snug tracking-[-0.02em] text-white">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-5 text-[#dbe7ff]/90">
                        {description}
                      </p>
                    </div>
                  </article>
                </ScrollReveal>
              ),
            )}
          </div>
        </Container>
      </section>

      <section id="why-repox" className="bg-white py-14 sm:py-16 lg:py-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <ScrollReveal>
              <span className="mb-[14px] inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#1e6fea]">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-7 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee]"
                />
                Why REPOX
              </span>
              <h2 className="mb-[34px] text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.08] tracking-[-0.035em] text-[#0b1b3d]">
                What makes us different
              </h2>
              <div className="grid gap-3.5">
                {reasons.map(({ title, description, icon: Icon }) => (
                  <article
                    key={title}
                    className="flex gap-[18px] rounded-2xl border border-[#e3e8f2] bg-white px-6 py-4 transition-all duration-200 hover:translate-x-1.5 hover:border-[#bcd2fb] hover:shadow-[0_16px_40px_-22px_rgba(30,111,234,0.5)]"
                  >
                    <span className="grid size-[46px] shrink-0 place-items-center rounded-xl bg-gradient-to-br from-[#1e6fea] to-[#22d3ee] text-white">
                      <Icon aria-hidden="true" size={22} strokeWidth={1.8} />
                    </span>
                    <div>
                      <h3 className="text-[16.5px] font-bold leading-6 text-[#0b1b3d]">
                        {title}
                      </h3>
                      <p className="text-[14.5px] leading-6 text-[#5b6472]">
                        {description}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div className="grid grid-cols-2 grid-rows-[240px_240px] gap-4">
                <div className="group relative row-span-2 overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0f2a6b] to-[#1e6fea] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(11,27,61,0.2)] motion-reduce:transition-none">
                  <Image
                    src="/collaboration.jpg"
                    alt="Team collaborating"
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="group relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#1e6fea] to-[#22d3ee] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(11,27,61,0.2)] motion-reduce:transition-none">
                  <Image
                    src="/cybersecurity.jpg"
                    alt="Cybersecurity technology"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
                <div className="group relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0f2a6b] to-[#1e6fea] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(11,27,61,0.2)] motion-reduce:transition-none">
                  <Image
                    src="/global.jpg"
                    alt="Global technology network"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>


      <section
        id="presence"
        className="relative overflow-hidden bg-[#071330] py-20 text-white sm:py-24 lg:py-28"
      >
        <Container>
          <ScrollReveal className="mb-10 text-center sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#22d3ee]">
              Global presence
            </span>
            <h2 className="mt-3 text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.08] tracking-[-0.035em]">
              Where we deliver from
            </h2>
            <p className="mt-4 text-base text-[#9fb1d6] sm:text-[17.5px]">
              Six hubs, one connected delivery model.
            </p>
          </ScrollReveal>

          <ScrollReveal>
            <div className="relative mb-[34px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-[radial-gradient(800px_400px_at_70%_60%,rgba(30,111,234,0.25),transparent),rgba(255,255,255,0.02)] p-3 sm:p-6">
              <div className="relative aspect-[7/5] overflow-hidden">
                <Image
                  src="/hero-map.svg"
                  alt="Map highlighting delivery hubs in Australia and India"
                  width={1000}
                  height={460}
                  className="absolute left-[-133.333%] top-[-40%] w-[238.095%] max-w-none"
                />
                <svg
                  aria-hidden="true"
                  viewBox="560 120 420 300"
                  className="absolute inset-0 h-full w-full"
                >
                  <g
                    fill="#dbe5fa"
                    fontFamily="Inter, sans-serif"
                    fontSize="11"
                    fontWeight="600"
                    paintOrder="stroke"
                    stroke="#071330"
                    strokeWidth="5"
                  >
                    <text x="884" y="371.6">
                      Sydney
                    </text>
                    <text x="850.7" y="406.7">
                      Melbourne
                    </text>
                    <text x="665.5" y="233.4">
                      Bangalore
                    </text>
                    <text x="731" y="233.1">
                      Chennai
                    </text>
                    <text x="677.2" y="199.9">
                      Pune
                    </text>
                    <text x="726" y="203.7">
                      Hyderabad
                    </text>
                  </g>
                </svg>
              </div>
            </div>
          </ScrollReveal>

          {deliveryHubs.map(
            ({ country, columnsClass, locations }, groupIndex) => (
              <section
                key={country}
                className={groupIndex === 0 ? "mt-[34px]" : "mt-10"}
              >
                <ScrollReveal className="mb-4 flex items-center gap-2.5 text-[#22d3ee]">
                  <Globe aria-hidden="true" size={22} />
                  <h3 className="text-xl font-bold">{country}</h3>
                </ScrollReveal>
                <div className={columnsClass}>
                  {locations.map(({ name, description }, index) => (
                    <ScrollReveal
                      key={name}
                      delay={index * 30}
                      className="h-full"
                    >
                      <article className="flex h-full items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.04] px-5 py-5 transition-all duration-300 hover:border-[#3b9bff]/40 hover:bg-[#1e6fea]/[0.16]">
                        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#22d3ee]/[0.12] text-[#22d3ee]">
                          <MapPin aria-hidden="true" size={20} />
                        </span>
                        <div>
                          <h4 className="text-[17px] font-bold text-white">
                            {name}
                          </h4>
                          <p className="text-[13.5px] text-[#9fb1d6]">
                            {description}
                          </p>
                        </div>
                      </article>
                    </ScrollReveal>
                  ))}
                </div>
              </section>
            ),
          )}
        </Container>
      </section>

      <section id="contact" className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <ScrollReveal>
            <div className="grid overflow-hidden rounded-3xl border border-blue-100 shadow-[0_12px_36px_rgba(37,99,235,0.08)] md:grid-cols-2">
              <div className="bg-[#071330] p-7 sm:p-10 lg:p-12">
                <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-blue-600"
                  />
                  Get in Touch
                </p>
                <h2 className="mt-5 text-[clamp(30px,3.6vw,46px)] font-semibold leading-[1.08] tracking-[-0.035em] text-white">
                  Let&apos;s discuss your technology goals
                </h2>
                <p className="mt-4 max-w-md text-base leading-7 text-[#c3d0ec]">
                  Talk with our team about your needs and the right next step
                  for your business.
                </p>
                <ContactForm />
              </div>

              <div
                className="flex h-full min-w-0 flex-col items-center justify-center gap-3 bg-center bg-cover p-7 sm:p-10 lg:p-12"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0.38)), url('/contact_bg.svg')",
                }}
              >
                

                <div className="flex w-full max-w-[380px] items-center gap-2 rounded-2xl border border-white/70 bg-white/85 px-3 py-6 text-left shadow-sm transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:gap-3 sm:px-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Phone aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-base font-bold uppercase tracking-[0.14em] text-transparent">
                      Mobile
                    </p>
                    <a
                      href="tel:+917066266165"
                      className="mt-1 inline-block break-all text-[15px] font-medium text-slate-700 hover:text-blue-700"
                    >
                      +91 7066266165
                    </a>
                  </div>
                </div>

                <div className="flex w-full max-w-[380px] items-center gap-2 rounded-2xl border border-white/70 bg-white/85 px-3 py-6 text-left shadow-sm transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:gap-3 sm:px-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Mail aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-base font-bold uppercase tracking-[0.14em] text-transparent">
                      Email
                    </p>
                    <a
                      href="mailto:shailesh.padwal@repoxtechnology.com"
                      className="mt-1 inline-block break-all text-[15px] font-medium text-slate-700 hover:text-blue-700"
                    >
                      shailesh.padwal@repoxtechnology.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </main>
  );
}
