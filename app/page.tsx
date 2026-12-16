import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  CloudUpload,
  Headset,
  Mail,
  MapPin,
  MonitorCheck,
  Phone,
  Search,
  ShieldCheck,
} from "lucide-react";
import Container from "./components/ui/Container";
import ContactForm from "./components/ui/ContactForm";
import ScrollReveal from "./components/ui/ScrollReveal";

const heroImageBlurDataUrl =
  "data:image/webp;base64,UklGRpoAAABXRUJQVlA4WAoAAAAQAAAACQAABgAAQUxQSDoAAAART6A0ABI2TaPjSJokGRGB7eeNbCiKJKkZ0h8cBC0IQUUykBwcgvEQ0f/ky5DkEde7ps4uzpfeFBAAVlA4IDoAAADQAQCdASoKAAcABIByJaACdAC89p9qAAD+zDLus2oCDso8HY+4SH51mCgiknc9Pp5VSofgeVBK00gA";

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

const reasons = [
  {
    number: "01",
    title: "Solutions tailored to your needs",
    description:
      "We start with your business priorities and recommend technology that fits your goals and constraints.",
  },
  {
    number: "02",
    title: "Security considered from the start",
    description:
      "We factor security and risk into technology planning and implementation—not as an afterthought.",
  },
  {
    number: "03",
    title: "Support through the journey",
    description:
      "Get guidance from planning through implementation, with ongoing IT support as your needs evolve.",
  },
];

const processSteps = [
  {
    number: "01",
    title: "Discover your business",
    description:
      "We understand your goals, teams, challenges, and priorities before recommending a path.",
    icon: Search,
  },
  {
    number: "02",
    title: "Assess your systems",
    description:
      "We review your current technology, identify gaps, and surface risks and opportunities.",
    icon: MonitorCheck,
  },
  {
    number: "03",
    title: "Plan the right solution",
    description:
      "We create a practical roadmap aligned with your needs, budget, and future growth.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Implement and migrate",
    description:
      "We deploy and integrate your solution with care to minimize disruption to daily work.",
    icon: CloudUpload,
  },
  {
    number: "05",
    title: "Test and secure",
    description:
      "We verify everything works as expected and address security requirements before handoff.",
    icon: ShieldCheck,
  },
  {
    number: "06",
    title: "Support and improve",
    description:
      "We provide ongoing assistance and help your technology evolve as your business changes.",
    icon: Headset,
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
      <section className="relative flex min-h-0 items-start overflow-hidden bg-[#cbdcf5] pb-10 pt-24 text-slate-950 sm:pb-12 sm:pt-28 lg:min-h-[100svh] lg:items-center lg:pb-16 lg:pt-20">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div className="relative z-10 max-w-xl">
              <p className="mb-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 sm:text-sm">
                {/* <span className="h-px w-9 bg-blue-600" /> */}
                Repox Technology Private Limited
              </p>

              <h1 className="text-[1.65rem] font-bold leading-[1.1] tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-[2.25rem] xl:text-5xl">
                <span className="block whitespace-nowrap">
                  Innovative technology.
                </span>
                <span className="mt-1 block whitespace-nowrap text-blue-700">
                  A smarter tomorrow.
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
                We help businesses work smarter with cloud solutions,
                cybersecurity, IT consulting, and digital transformation.
              </p>

              <div className="mt-8 flex w-full flex-nowrap items-center gap-3 sm:w-auto">
                <Link
                  href="/#service-cards"
                  className="group inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-blue-700 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/15 transition-all hover:-translate-y-0.5 hover:bg-blue-800 sm:flex-none sm:px-6"
                >
                  Our Services
                  <ArrowRight
                    aria-hidden="true"
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  />
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full border border-slate-300 bg-white/80 px-4 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-white sm:flex-none sm:px-6"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            <div className="relative mx-auto mt-8 hidden aspect-[1.15] w-full max-w-[460px] items-center justify-center md:flex lg:ml-auto lg:mt-0 lg:max-w-[680px]">
              <Image
                src="/hero_image.webp"
                alt="Repox technology illustration featuring cloud security, global connectivity, and data infrastructure"
                fill
                preload
                fetchPriority="high"
                placeholder="blur"
                blurDataURL={heroImageBlurDataUrl}
                sizes="(min-width: 1024px) 52vw, (min-width: 768px) 460px, 100vw"
                className="scale-110 object-contain drop-shadow-[0_24px_28px_rgba(29,78,216,0.22)]"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-white pb-20 pt-12 sm:pb-24 sm:pt-16">
        <Container>
          <ScrollReveal>
            <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                  <span aria-hidden="true" className="size-1.5 rounded-full bg-blue-600" />
                  Our Services
                </p>
                <h2 className="max-w-3xl text-[1.65rem] font-bold leading-[1.1] tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-[2.25rem] xl:text-5xl">
                  Technology built around your{" "}
                  <span className="text-blue-700">business</span>
                </h2>
              </div>
              <div className="border-l-2 border-blue-200 pl-5 lg:justify-self-end">
                <p className="max-w-sm text-sm leading-6 text-slate-600 sm:text-base">
                  From cloud to cybersecurity, we help you innovate, scale, and
                  stay secure.
                </p>
                <Link
                  href="#service-cards"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 underline decoration-blue-300 underline-offset-4 transition-colors hover:text-blue-800"
                >
                  Explore all services
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </div>
          </ScrollReveal>

          <div
            id="service-cards"
            className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3 lg:gap-4"
          >
            {services.map(({ id, title, description, icon }, index) => (
              <ScrollReveal
                key={title}
                className="h-full"
                delay={index * 20}
              >
                <article
                  id={id}
                  className="flex h-full min-h-64 flex-col items-center justify-center rounded-2xl border border-blue-100 bg-white p-4 text-center shadow-[0_8px_24px_rgba(37,99,235,0.06)] transition-transform duration-200 ease-out hover:-translate-y-1 hover:border-blue-200 motion-reduce:transition-none sm:p-5"
                >
                  <div className="mt-1 flex h-[68px] w-full items-center justify-center">
                    <Image
                      src={icon}
                      alt=""
                      aria-hidden="true"
                      width={64}
                      height={64}
                      className="h-16 w-16 object-contain drop-shadow-sm"
                    />
                  </div>
                  <h3 className="mt-4 min-h-12 text-lg font-bold leading-6 text-slate-950 sm:text-xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="why-repox" className="py-20 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-blue-600" />
                Why Repox
              </p>
              <h2 className="mt-4 text-[1.65rem] font-bold leading-[1.1] tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-[2.25rem] xl:text-5xl">
                A technology partner focused on your{" "}
                <span className="text-blue-700">business goals</span>
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                Technology should make work simpler and help your business move
                forward. We focus on solutions that support the way you work.
              </p>
            </div>
          </ScrollReveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {reasons.map(({ number, title, description }, index) => (
              <ScrollReveal
                key={number}
                className="h-full"
                delay={index * 20}
              >
                <article className="h-full rounded-2xl border border-blue-100 bg-white p-6 shadow-[0_8px_24px_rgba(37,99,235,0.06)] sm:p-8">
                  <p className="text-sm font-bold tracking-[0.12em] text-blue-700">
                    {number}
                  </p>
                  <h3 className="mt-4 text-xl font-bold leading-6 text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f8ff] py-20 sm:py-24">
        <Container>
          <ScrollReveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-blue-600"
                />
                Our Process
              </p>
              <h2 className="mt-4 text-[1.65rem] font-bold leading-[1.1] tracking-[-0.045em] text-slate-950 sm:text-4xl lg:text-[2.25rem] xl:text-5xl">
                How we build your{" "}
                <span className="text-blue-700">technology roadmap</span>
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
                Every engagement starts with understanding your business, then
                moves through thoughtful planning, secure implementation, and
                ongoing support.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative mx-auto mt-12 max-w-5xl">
            <div
              aria-hidden="true"
              className="absolute bottom-6 left-6 top-6 w-px bg-blue-200 md:bottom-4 md:left-1/2 md:top-4 md:-translate-x-1/2"
            />
            <div className="space-y-5 md:space-y-6">
              {processSteps.map(
                ({ number, title, description, icon: Icon }, index) => {
                  const isLeft = index % 2 === 0;

                  return (
                    <ScrollReveal
                      key={number}
                      className="relative"
                      delay={index * 20}
                    >
                      <div className="group relative grid grid-cols-[3rem_minmax(0,1fr)] items-center gap-4 md:grid-cols-[minmax(0,1fr)_4.5rem_minmax(0,1fr)] md:gap-6">
                        <article
                          className={`col-start-2 row-start-1 w-full rounded-2xl border border-blue-100 bg-white p-4 shadow-[0_8px_24px_rgba(37,99,235,0.06)] sm:p-5 ${
                            isLeft
                              ? "md:col-start-1 md:max-w-[360px] md:justify-self-end"
                              : "md:col-start-3 md:max-w-[360px] md:justify-self-start"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-xl font-bold text-blue-700">
                              {number}
                            </span>
                            <h3 className="text-base font-bold leading-5 text-slate-950 sm:text-lg">
                              {title}
                            </h3>
                          </div>
                          <p className="mt-2 text-sm leading-5 text-slate-600">
                            {description}
                          </p>
                        </article>

                        <div className="z-10 col-start-1 row-start-1 flex justify-center md:col-start-2">
                          <div className="rounded-2xl bg-[#f4f8ff] p-2 transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none">
                            <div className="flex size-12 items-center justify-center rounded-xl border border-blue-100 bg-white text-blue-700 shadow-sm sm:size-14">
                              <Icon
                                aria-hidden="true"
                                size={22}
                                strokeWidth={1.8}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                },
              )}
            </div>
          </div>
        </Container>
      </section>

      <section id="contact" className="bg-white py-16 sm:py-20">
        <Container>
          <ScrollReveal>
            <div className="grid overflow-hidden rounded-3xl border border-blue-100 shadow-[0_12px_36px_rgba(37,99,235,0.08)] md:grid-cols-2">
              <div className="bg-[#cbdcf5] p-7 sm:p-10 lg:p-12">
                <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-blue-700">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-blue-600"
                  />
                  Get in Touch
                </p>
                <h2 className="mt-5 text-3xl font-bold leading-tight tracking-[-0.04em] text-slate-950 sm:text-4xl">
                  Let's discuss your{" "}
                  <span className="text-blue-700">technology goals</span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-7 text-slate-600">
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
                    <p className="whitespace-nowrap text-base font-bold uppercase text-blue-700">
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
                    <p className="text-base font-bold uppercase tracking-[0.14em] text-blue-700">
                      Mobile
                    </p>
                    <a
                      href="tel:+917744821702"
                      className="mt-1 inline-block break-all text-[15px] font-medium text-slate-700 hover:text-blue-700"
                    >
                      +91 77448 21702
                    </a>
                  </div>
                </div>

                <div className="flex min-h-28 w-full max-w-[380px] flex-1 items-center gap-2 rounded-2xl border border-white/70 bg-white/85 p-3 shadow-sm transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-md sm:gap-3 sm:p-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                    <Mail aria-hidden="true" size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-base font-bold uppercase tracking-[0.14em] text-blue-700">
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
