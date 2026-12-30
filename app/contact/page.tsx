import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Mail, Phone } from "lucide-react";
import Container from "../components/ui/Container";
import ContactForm from "../components/ui/ContactForm";
import ScrollReveal from "../components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact REPOX Technology",
  description:
    "Contact REPOX Technology to discuss cybersecurity solutions, consulting, AI automation, engineering, and delivery needs across Australia, India, and worldwide.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: "https://repoxtechnology.com/contact",
    title: "Contact REPOX Technology",
    description:
      "Speak with REPOX Technology about cybersecurity, consulting, AI automation, and engineering delivery.",
    images: [{ url: "/contact.jpg", alt: "Contact REPOX Technology" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact REPOX Technology",
    description:
      "Speak with REPOX Technology about cybersecurity, consulting, and delivery.",
    images: ["/contact.jpg"],
  },
};

export default function ContactPage() {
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
                Contact us
              </li>
            </ol>
          </nav>
        </Container>
      </section>

      <section className="bg-white py-14 sm:py-20 lg:py-24">
        <Container>
          <div className="grid overflow-hidden rounded-3xl border border-blue-100 shadow-[0_12px_36px_rgba(37,99,235,0.08)] md:grid-cols-2">
            <ScrollReveal className="h-full">
              <div className="h-full bg-[#071330] p-7 sm:p-10 lg:p-12">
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
            </ScrollReveal>

            <ScrollReveal className="h-full" delay={100}>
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
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <section className="bg-[#071330] py-14 text-white sm:py-20">
        <Container>
          <ScrollReveal className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#22d3ee]">
              Global presence
            </p>
            <h2 className="mt-3 text-[clamp(30px,3.8vw,46px)] font-bold leading-tight tracking-[-0.04em]">
              Connected across locations
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base leading-7 text-[#c3d0ec]">
              Our teams work across Australia and India to support projects
              around the world.
            </p>
            <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[radial-gradient(800px_400px_at_70%_60%,rgba(30,111,234,0.25),transparent),rgba(255,255,255,0.02)] p-3 sm:p-6">
              <div className="relative">
                <Image
                  src="/hero-map.svg"
                  alt="Illustrated global delivery network connecting REPOX locations"
                  width={1000}
                  height={460}
                  sizes="(max-width: 1280px) 100vw, 1152px"
                  className="h-auto w-full opacity-90"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <span className="absolute left-[71.5%] top-[58%] -translate-x-1/2 whitespace-nowrap rounded-md bg-[#071330]/90 px-2 py-0.5 text-[11px] font-bold uppercase leading-none tracking-wider text-[#22d3ee] ring-1 ring-[#22d3ee]/25 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    India
                  </span>
                  <span className="absolute left-[69%] top-[34%] -translate-x-full whitespace-nowrap rounded-md bg-[#071330]/85 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white ring-1 ring-white/10 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    Pune
                  </span>
                  <span className="absolute left-[74%] top-[34%] whitespace-nowrap rounded-md bg-[#071330]/85 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white ring-1 ring-white/10 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    Hyderabad
                  </span>
                  <span className="absolute left-[69%] top-[46%] -translate-x-full whitespace-nowrap rounded-md bg-[#071330]/85 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white ring-1 ring-white/10 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    Bangalore
                  </span>
                  <span className="absolute left-[74%] top-[46%] whitespace-nowrap rounded-md bg-[#071330]/85 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white ring-1 ring-white/10 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    Chennai
                  </span>
                  <span className="absolute left-[87%] top-[79%] -translate-x-full whitespace-nowrap rounded-md bg-[#071330]/90 px-2 py-0.5 text-[11px] font-bold uppercase leading-none tracking-wider text-[#22d3ee] ring-1 ring-[#22d3ee]/25 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    Australia
                  </span>
                  <span className="absolute left-[88%] top-[68%] -translate-x-full whitespace-nowrap rounded-md bg-[#071330]/85 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white ring-1 ring-white/10 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    Sydney
                  </span>
                  <span className="absolute left-[87%] top-[90%] -translate-x-full whitespace-nowrap rounded-md bg-[#071330]/85 px-1.5 py-0.5 text-[11px] font-semibold leading-none text-white ring-1 ring-white/10 backdrop-blur-sm sm:px-2.5 sm:py-1 sm:text-sm md:text-base">
                    Melbourne
                  </span>
                </div>
              </div>
            </div>
            <div className="mt-5 grid gap-3 text-left text-sm leading-6 sm:grid-cols-2">
              <p className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <strong className="text-[#22d3ee]">Australia</strong>
                <br />
                Sydney and Melbourne
              </p>
              <p className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
                <strong className="text-[#22d3ee]">India</strong>
                <br />
                Bangalore, Chennai, Pune, and Hyderabad
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </main>
  );
}
