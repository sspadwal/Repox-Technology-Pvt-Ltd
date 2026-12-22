import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  Check,
  ClipboardCheck,
  Clock3,
  CloudUpload,
  Compass,
  Cpu,
  Factory,
  Globe,
  GraduationCap,
  Headset,
  HeartPulse,
  Landmark,
  Layers,
  Mail,
  MapPin,
  Phone,
  Radio,
  Scale,
  Search,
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

const services = [
  {
    id: "cloud-solutions",
    title: "Cloud Solutions",
    description:
      "Move and manage workloads in secure cloud environments built to scale with your business.",
    icon: "/services/cloud.svg",
  },
  {
    id: "cyber-security",
    title: "Cyber Security",
    description:
      "Strengthen your defenses with practical security planning, monitoring, and protection for business data.",
    icon: "/services/cyber-security.svg",
  },
  {
    id: "it-consulting",
    title: "IT Consulting",
    description:
      "Get expert guidance to plan technology investments, improve systems, and reach business goals.",
    icon: "/services/it-consulting.svg",
  },
  {
    id: "digital-transformation",
    title: "Digital Transformation",
    description:
      "Modernize daily operations with connected tools, streamlined processes, and better digital experiences.",
    icon: "/services/digital-transformation.svg",
  },
  {
    id: "innovative-solutions",
    title: "Innovative Solutions",
    description:
      "Turn new ideas into practical technology solutions that solve challenges and unlock opportunities.",
    icon: "/services/innovative-solutions.svg",
  },
  {
    id: "managed-it-services",
    title: "Managed IT Services",
    description:
      "Keep technology running smoothly with ongoing support, maintenance, and proactive care.",
    icon: "/services/managed-it.svg",
  },
];

const whatWeDoServices = [
  {
    title: "GCC & Outsourcing",
    description:
      "Set up, run, and scale your own Global Capability Centre without the guesswork.",
    icon: Building2,
  },
  {
    title: "Strategy & Consulting",
    description:
      "Turning business goals into a technology roadmap you can actually execute.",
    icon: Compass,
  },
  {
    title: "AI Automation & Data",
    description: "Automation and AI built for real workflows, not demos.",
    icon: Cpu,
  },
  {
    title: "Education & Training",
    description:
      "Structured learning programs that build technology and security capability in-house.",
    icon: GraduationCap,
  },
  {
    title: "Cyber Security",
    description:
      "Practical security that reduces risk without slowing your business down.",
    icon: ShieldCheck,
  },
  {
    title: "Talent & Augmentation",
    description:
      "On-demand engineering and consulting talent that plugs straight into your team.",
    icon: Users,
  },
  {
    title: "Technology Solutions",
    description:
      "Implementation and support across the platforms your business already runs on.",
    icon: Layers,
  },
];

const reasons = [
  {
    title: "Consulting-led, delivery-proven",
    description: "Every strategy is tested against real execution.",
    icon: Target,
  },
  {
    title: "Security and AI, built in",
    description: "Not bolted on after the fact.",
    icon: ShieldCheck,
  },
  {
    title: "Delivery across time zones",
    description: "Australia, India, and beyond.",
    icon: Clock3,
  },
  {
    title: "Vendor-neutral guidance",
    description: "We recommend what fits, not what sells.",
    icon: Scale,
  },
  {
    title: "Engagement models that flex",
    description: "Project, retainer, or embedded team - your call.",
    icon: SlidersHorizontal,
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
    icon: Users,
  },
  {
    title: "Client obsessed",
    description: "Your experience is part of how we measure success.",
    icon: MapPin,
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
    title: "Consulting-led, delivery-proven",
    description: "Every strategy is tested against real execution.",
  },
  {
    title: "Security and AI, built in",
    description: "Not bolted on after the fact.",
  },
  {
    title: "Delivery across time zones",
    description: "Australia, India, and beyond.",
  },
  {
    title: "Vendor-neutral guidance",
    description: "We recommend what fits, not what sells.",
  },
];

const processSteps = [
  {
    title: "Understand",
    description:
      "Start with your goals, constraints and existing systems - not a template.",
    icon: Search,
  },
  {
    title: "Architect",
    description:
      "Design the technology, security, and people plan together, not in silos.",
    icon: ClipboardCheck,
  },
  {
    title: "Build",
    description:
      "Deliver with global teams and frameworks that have shipped before.",
    icon: CloudUpload,
  },
  {
    title: "Scale",
    description: "Hand off to a managed model that grows as you do.",
    icon: Headset,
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

const clientMarkets = [
  { city: "Dubai", country: "United Arab Emirates" },
  { city: "Australia", country: "Australia" },
  { city: "United Kingdom", country: "United Kingdom" },
];

export default function Home() {
  return (
    <main>
      <section className="hero-background relative flex min-h-0 items-start overflow-hidden pb-10 pt-[110px] text-white max-[560px]:pt-[70px] sm:pb-12 lg:min-h-[calc(100svh-130px)] lg:pb-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
        >
          <Image
            src="/hero-map.svg"
            alt=""
            width={1000}
            height={460}
            sizes="115vw"
            className="h-auto w-[115%] max-w-[1700px] translate-x-[12%] opacity-90"
          />
        </div>
        <Container className="relative z-10">
          <div className="relative z-10 max-w-[680px]">
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/[0.18] bg-white/[0.05] py-2 pl-2 pr-4 text-[13.5px] text-[#cfe0ff]">
              <span className="rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-2.5 py-1 text-[11px] font-bold tracking-[0.06em] text-white">
                REPOX
              </span>
              <span>REPOX Technology Services</span>
            </div>

            <h1 className="text-[clamp(28px,8vw,40px)] font-extrabold leading-[1.15] tracking-[-0.035em] text-white sm:text-[clamp(40px,5.6vw,72px)]">
              <span className="block whitespace-nowrap">
                Global technology,
              </span>
              <span className="mt-1 block whitespace-nowrap bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                delivered reliably.
              </span>
            </h1>

            <p className="mt-6 max-w-[580px] text-[19px] leading-[1.6] text-[#c3d0ec]">
              <span className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text font-semibold text-transparent">
                REPOX Technology
              </span>{" "}
              partners with enterprises and growing businesses to modernise
              platforms, secure critical systems, and scale delivery teams
              across time zones.
            </p>

            <div className="mt-8 flex w-full flex-nowrap items-center gap-3 sm:w-auto">
              <Link
                href="/contact"
                className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-4 py-3.5 text-[15px] font-semibold text-white shadow-lg shadow-blue-900/30 transition-all hover:-translate-y-0.5 hover:brightness-110 sm:flex-none sm:px-6"
              >
                Contact Us
                {/* <ArrowRight
                  aria-hidden="true"
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                /> */}
              </Link>
              <Link
                href="/services"
                className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full border border-white/30 bg-white/[0.04] px-4 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-white/[0.12] sm:flex-none sm:px-6"
              >
                Services
              </Link>
            </div>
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
                Who we are
              </p>
              <h2 className="mt-5 text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
                Consulting-led,
                <br />
                <span className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                  delivery-backed.
                </span>
              </h2>
              <p className="mt-6 max-w-[680px] text-base leading-7 text-[#5b6472] sm:text-lg sm:leading-8">
                REPOX Technology is a global technology services company built
                around one idea: strategy only matters if it gets delivered.
                We pair experienced consultants with engineering teams to help
                organisations modernise their platforms, adopt AI responsibly,
                harden their security posture, stand up global capability
                centres, and grow their teams with confidence.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {aboutHighlights.map(({ title, description }) => (
                  <article
                    key={title}
                    className="group flex gap-3 rounded-2xl border border-[#e3e8f2] bg-white p-4 shadow-[0_8px_24px_rgba(11,27,61,0.04)] transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_32px_rgba(30,111,234,0.1)]"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf3ff] text-[#1e6fea] transition-colors group-hover:bg-[#1e6fea] group-hover:text-white">
                      <Check aria-hidden="true" size={17} strokeWidth={2.5} />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold leading-5 text-[#0b1b3d]">
                        {title}
                      </h3>
                      <p className="mt-1 text-sm leading-5 text-[#5b6472]">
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
                  className="object-cover object-center opacity-80"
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
            <h2 className="mt-4 text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em]">
              Services built to be used, not just pitched
            </h2>
            <p className="mt-4 text-base leading-7 text-[#9fb1d6] sm:text-lg">
              From standing up a delivery centre to defending your systems,
              each service is designed to plug straight into how you already
              work.
            </p>
          </ScrollReveal>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {whatWeDoServices.map(
              ({ title, description, icon: Icon }, index) => {
                const isWide = index === whatWeDoServices.length - 1;

                return (
                  <ScrollReveal
                    key={title}
                    delay={index * 35}
                    className={isWide ? "md:col-span-2 lg:col-span-3" : ""}
                  >
                    <Link
                      href="#contact"
                      className={`group relative flex h-full overflow-hidden rounded-[22px] border border-white/10 bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#3b9bff]/50 hover:shadow-[0_30px_60px_-30px_rgba(30,111,234,0.7)] sm:p-[30px] ${
                        isWide
                          ? "min-h-[190px] flex-col gap-6 md:flex-row md:items-center md:gap-8"
                          : "min-h-[320px] flex-col"
                      }`}
                    >
                      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-600/30 to-cyan-300/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                      <span
                        className={`relative z-10 grid size-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#1e6fea] to-[#22d3ee] text-white shadow-[0_10px_24px_rgba(30,111,234,0.3)] ${
                          isWide ? "" : "mb-1"
                        }`}
                      >
                        <Icon aria-hidden="true" size={26} strokeWidth={1.8} />
                      </span>
                      <div className={`relative z-10 ${isWide ? "flex-1" : ""}`}>
                        <h3 className="text-xl font-bold leading-7 text-white">
                          {title}
                        </h3>
                        <p className="mt-2 text-[15.5px] leading-6 text-[#b6c4e2]">
                          {description}
                        </p>
                      </div>
                      <span
                        className={`relative z-10 inline-flex items-center gap-2 text-sm font-semibold text-[#8fc8ff] ${
                          isWide ? "md:ml-auto" : "mt-auto pt-6"
                        }`}
                      >
                        Explore Services
                        <ArrowRight
                          aria-hidden="true"
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </ScrollReveal>
                );
              },
            )}
          </div>
        </Container>
      </section>

      <section
        id="how-we-work"
        className="relative overflow-hidden bg-[#f4f7fd] py-20 sm:py-24 lg:py-28"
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
            <h2 className="mt-4 text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              A process that doesn&apos;t skip steps
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              The same four stages, whether it&apos;s a two-week engagement or
              a multi-year build.
            </p>
          </ScrollReveal>

          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-3 lg:gap-y-0 xl:gap-x-0">
            {processSteps.map(
              ({ title, description, icon: Icon }, index) => {
                const isAccent = index % 2 === 0;

                return (
                  <ScrollReveal
                    key={title}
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
                        <Icon
                          aria-hidden="true"
                          size={17}
                          strokeWidth={1.8}
                        />
                      </span>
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
            <h2 className="mt-4 text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              Domain depth, not just tech skills
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
              We bring context from your sector, not a one-size-fits-all
              playbook.
            </p>
          </ScrollReveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
            {industries.map(({ title, description, icon: Icon, image }) => (
              <ScrollReveal key={title} className="h-full">
                <article className="relative flex h-full min-h-[310px] flex-col overflow-hidden rounded-[24px] border border-[#d6e2f5]/80 bg-[#071330] p-6 shadow-[0_14px_38px_rgba(11,27,61,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#3b9bff]/60 hover:shadow-[0_20px_40px_rgba(15,42,107,0.28)] motion-reduce:transition-none sm:min-h-[330px]">
                    <Image
                      src={image}
                      alt={title}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-center"
                    />

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#071330]/95 via-[#071330]/45 to-[#071330]/20"
                    />

                    <div className="relative z-10">
                      <span className="grid size-12 place-items-center rounded-2xl border border-white/25 bg-white/15 text-white shadow-[0_8px_24px_rgba(7,19,48,0.25)] backdrop-blur-md">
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
            ))}
          </div>
        </Container>
      </section>

      <section id="why-repox" className="bg-white py-20 sm:py-24 lg:py-28">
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
              <h2 className="mb-[34px] text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
                What makes us different
              </h2>
              <div className="grid gap-3.5">
                {reasons.map(({ title, description, icon: Icon }) => (
                  <article
                    key={title}
                    className="flex gap-[18px] rounded-2xl border border-[#e3e8f2] bg-white px-6 py-[22px] transition-all duration-200 hover:translate-x-1.5 hover:border-[#bcd2fb] hover:shadow-[0_16px_40px_-22px_rgba(30,111,234,0.5)]"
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
                    className="object-cover opacity-80 transition-[opacity,transform] duration-500 ease-out group-hover:scale-105 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                </div>
                <div className="group relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#1e6fea] to-[#22d3ee] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(11,27,61,0.2)] motion-reduce:transition-none">
                  <Image
                    src="/cybersecurity.jpg"
                    alt="Cybersecurity technology"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                    className="object-cover opacity-80 transition-[opacity,transform] duration-500 ease-out group-hover:scale-105 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                </div>
                <div className="group relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#0f2a6b] to-[#1e6fea] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(11,27,61,0.2)] motion-reduce:transition-none">
                  <Image
                    src="/global.jpg"
                    alt="Global technology network"
                    fill
                    sizes="(max-width: 900px) 100vw, 25vw"
                    className="object-cover opacity-80 transition-[opacity,transform] duration-500 ease-out group-hover:scale-105 group-hover:opacity-100 motion-reduce:transition-none"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section
        id="welcome"
        className="relative overflow-hidden bg-[#071330] py-20 text-white sm:py-24 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#071330_30%,rgba(7,19,48,0.55)),linear-gradient(135deg,#0F2A6B,#1E6FEA)]"
        >
          <div className="absolute inset-y-0 right-0 w-[55%]">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1400&auto=format&fit=crop"
              alt=""
              fill
              unoptimized
              sizes="55vw"
              className="object-cover opacity-45 [mask-image:linear-gradient(90deg,transparent,#000_40%)]"
            />
          </div>
        </div>
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-[60px]">
            <ScrollReveal>
              <span className="mb-[14px] inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.18em] text-[#22d3ee]">
                <span
                  aria-hidden="true"
                  className="h-0.5 w-7 rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee]"
                />
                REPOX Technology Services
              </span>
              <h2 className="text-[clamp(38px,5vw,64px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-white">
                Welcome to{" "}
                <span className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                  REPOX Technology
                </span>
              </h2>
              <p className="mt-5 max-w-[540px] text-lg leading-8 text-[#c3d0ec] sm:text-[19px]">
                A global technology consulting and delivery team, built for
                organisations that can&apos;t afford to guess.
              </p>
            </ScrollReveal>
            <ScrollReveal className="justify-self-start lg:justify-self-end">
              <div className="rounded-[22px] bg-white px-8 py-7 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]">
                <Image
                  src="/repox-logo.png"
                  alt="REPOX Technology logo"
                  width={872}
                  height={183}
                  className="h-auto w-[220px] sm:w-[260px]"
                />
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section id="values" className="bg-white py-20 sm:py-24 lg:py-28">
        <Container>
          <ScrollReveal className="mx-auto max-w-[820px] text-center">
            <h2 className="text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d]">
              Delivering with confidence
            </h2>
            <p className="mt-[18px] text-base leading-7 text-[#5b6472] sm:text-[17.5px] sm:leading-8">
              REPOX Technology is a global technology services firm helping
              enterprises and growth companies modernise platforms, adopt AI
              responsibly, and build capability centres that actually work.
              With consultants spread across Australia and India, we&apos;re a
              trusted delivery partner for organisations navigating a
              fast-moving, high-stakes technology landscape.
            </p>
            <p className="mt-[18px] text-base leading-7 text-[#5b6472] sm:text-[17.5px] sm:leading-8">
              From consulting and delivery to security, data, and talent, REPOX
              Technology brings one team across the whole journey - GCC &amp;
              Outsourcing, Strategy &amp; Consulting, AI Automation &amp; Data,
              Education &amp; Training, Cyber Security, Talent &amp;
              Augmentation, and Technology Solutions.
            </p>
          </ScrollReveal>

          <h2 className="mt-[72px] text-center text-[clamp(28px,3vw,38px)] font-bold leading-tight tracking-[-0.04em] text-[#0b1b3d] sm:mt-[90px]">
            Our values
          </h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4">
            {companyValues.map(
              ({ title, description, icon: Icon }, index) => (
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
              ),
            )}
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-20 sm:py-24 lg:py-28">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src="/global.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#071330]/75 via-[#0f2a6b]/55 to-[#071330]/80" />
        </div>
        <Container className="relative z-10">
          <ScrollReveal className="mb-[46px] text-center">
            <h2 className="text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-white">
              A global technology and delivery partner
            </h2>
          </ScrollReveal>
          <div className="grid gap-[22px] md:grid-cols-3">
            <ScrollReveal delay={0} className="h-full">
              <article className="h-full rounded-[22px] border border-white/25 bg-white/10 p-8 text-center shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 sm:p-[36px_30px]">
                <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm">
                  <Users aria-hidden="true" size={25} strokeWidth={1.8} />
                </span>
                <h3 className="text-xl font-bold text-cyan-200">
                  Expertise at scale
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-blue-50">
                  <strong className="text-white">5,000+ consultants</strong>{" "}
                  delivering across every engagement.
                </p>
              </article>
            </ScrollReveal>
            <ScrollReveal delay={30} className="h-full">
              <article className="h-full rounded-[22px] border border-white/25 bg-white/10 p-8 text-center shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 sm:p-[36px_30px]">
                <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm">
                  <Globe aria-hidden="true" size={25} strokeWidth={1.8} />
                </span>
                <h3 className="text-xl font-bold text-cyan-200">
                  Eyes on delivery, always
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-blue-50">
                  Round-the-clock coverage across our{" "}
                  <strong className="text-white">6 global hubs</strong>.
                </p>
              </article>
            </ScrollReveal>
            <ScrollReveal delay={60} className="h-full">
              <article className="h-full rounded-[22px] border border-white/25 bg-white/10 p-8 text-center shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-white/20 sm:p-[36px_30px]">
                <span className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-sm">
                  <Layers aria-hidden="true" size={25} strokeWidth={1.8} />
                </span>
                <h3 className="text-xl font-bold text-cyan-200">
                  Built for global business
                </h3>
                <p className="mt-2 text-[15px] leading-6 text-blue-50">
                  Serving clients across{" "}
                  <strong className="text-white">30+ countries</strong>.
                </p>
              </article>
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
            <h2 className="mt-3 text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em]">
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
                    <text x="884" y="371.6">Sydney</text>
                    <text x="850.7" y="406.7">Melbourne</text>
                    <text x="665.5" y="233.4">Bangalore</text>
                    <text x="731" y="233.1">Chennai</text>
                    <text x="677.2" y="199.9">Pune</text>
                    <text x="726" y="203.7">Hyderabad</text>
                  </g>
                </svg>
              </div>
            </div>
          </ScrollReveal>

          {deliveryHubs.map(({ country, columnsClass, locations }, groupIndex) => (
            <section key={country} className={groupIndex === 0 ? "mt-[34px]" : "mt-10"}>
              <ScrollReveal className="mb-4 flex items-center gap-2.5 text-[#22d3ee]">
                <Globe aria-hidden="true" size={22} />
                <h3 className="text-xl font-bold">{country}</h3>
              </ScrollReveal>
              <div className={columnsClass}>
                {locations.map(({ name, description }, index) => (
                  <ScrollReveal key={name} delay={index * 30} className="h-full">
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
          ))}
        </Container>
      </section>

      <section className="relative isolate overflow-hidden py-20 text-center text-white sm:py-24 lg:py-28">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src="/get_started.jfif"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b1b3d]/90 via-[#0f2a6b]/85 to-[#1e6fea]/75" />
        </div>
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[-50%] size-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(34,211,238,0.18),transparent)]"
        />
        <Container className="relative z-10">
          <ScrollReveal>
            <h2 className="text-[clamp(34px,4.4vw,56px)] font-bold leading-tight tracking-[-0.04em]">
              Ready to move faster?
            </h2>
            <p className="mx-auto mt-[18px] mb-[38px] max-w-[600px] text-[18.5px] leading-8 text-[#c3d0ec]">
              Tell us what you&apos;re building or fixing - we&apos;ll tell you
              honestly if we&apos;re the right fit.
            </p>
            <div className="flex flex-wrap justify-center gap-[14px]">
              <Link
                href="tel:+917066266165"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-semibold text-[#0f2a6b] transition-transform hover:-translate-y-0.5"
              >
                <Phone aria-hidden="true" size={18} />
                Talk to Our Team
              </Link>
              <Link
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/[0.04] px-6 py-3.5 font-semibold text-white transition-colors hover:bg-white/[0.12]"
              >
                See What We Do
              </Link>
            </div>
          </ScrollReveal>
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
                <h2 className="mt-5 text-[clamp(30px,3.6vw,46px)] font-bold leading-tight tracking-[-0.04em] text-white">
                  Let&apos;s discuss your{" "}
                  <span className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-transparent">
                    technology goals
                  </span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-7 text-[#c3d0ec]">
                  Talk with our team about your needs and the right next step
                  for your business.
                </p>
                <ContactForm />
              </div>

              <div
                className="flex min-w-0 flex-col items-center gap-3 bg-center bg-cover p-7 sm:p-10 lg:p-12"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255, 255, 255, 0.38), rgba(255, 255, 255, 0.38)), url('/contact_bg.svg')",
                }}
              >
                <div className="flex min-h-32 w-full max-w-[380px] flex-1 items-center gap-2 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-sm transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:min-h-28 sm:gap-3 sm:p-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <MapPin aria-hidden="true" size={21} />
                  </span>
                  <div className="min-w-0">
                    <p className="whitespace-nowrap bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-base font-bold uppercase text-transparent">
                      Registered Address
                    </p>
                    <address className="mt-1 text-[15px] leading-5 text-slate-700 not-italic">
                      2088, Ganesh Nagar, Murbad, Thane,
                      <br />
                      Maharashtra, India 421401
                    </address>
                  </div>
                </div>

                <div className="flex min-h-28 w-full max-w-[380px] flex-1 items-center gap-2 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-sm transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:gap-3 sm:p-4">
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

                <div className="flex min-h-28 w-full max-w-[380px] flex-1 items-center gap-2 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-sm transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:gap-3 sm:p-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Mail aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] bg-clip-text text-base font-bold uppercase tracking-[0.14em] text-transparent">
                      Email
                    </p>
                    <a
                      href="mailto:info@repoxtechnology.com"
                      className="mt-1 inline-block break-all text-[15px] font-medium text-slate-700 hover:text-blue-700"
                    >
                      info@repoxtechnology.com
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
