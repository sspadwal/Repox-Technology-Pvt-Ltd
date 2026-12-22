import Link from "next/link";
import Image from "next/image";
import {
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Settings,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import Container from "../ui/Container";

const footerSections = [
  {
    title: "Services",
    links: [
      ["GCC & Outsourcing", "/#service-cards"],
      ["Strategy & Consulting", "/#service-cards"],
      ["AI Automation & Data", "/#service-cards"],
      ["Education & Training", "/#service-cards"],
      ["Cyber Security", "/#service-cards"],
      ["Talent & Augmentation", "/#service-cards"],
      ["Technology Solutions", "/#service-cards"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About Us", "/#about"],
      ["Leadership", "#"],
      ["Careers", "/careers"],
      ["Locations", "/#presence"],
      ["Partnerships", "#"],
      ["Contact Us", "/contact"],
    ],
  },
  {
    title: "Domains",
    links: [
      ["FSI", "/#industries"],
      ["Telecom & Media", "/#industries"],
      ["Healthcare", "/#industries"],
      ["Manufacturing", "/#industries"],
    ],
  },
];

const pillars = [
  { label: "GLOBAL", Icon: Globe },
  { label: "TECHNOLOGY", Icon: Settings },
  { label: "RELIABLE", Icon: ShieldCheck },
  { label: "INNOVATIVE", Icon: TrendingUp },
];

const socialLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    hoverClass:
      "hover:border-[#0a66c2] hover:bg-[#0a66c2] hover:shadow-[#0a66c2]/30",
    icon: (
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.44-2.13 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.26 2.37 4.26 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.73V1.73C24 .77 23.21 0 22.23 0Z" />
    ),
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/917066266165",
    hoverClass:
      "hover:border-[#25d366] hover:bg-[#25d366] hover:shadow-[#25d366]/30",
    icon: (
      <path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a7.6 7.6 0 0 1-3.8-3.3c-.3-.5.3-.5.8-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm0-21.6A11.8 11.8 0 0 0 1.9 17.8L.2 24l6.3-1.7A11.8 11.8 0 1 0 12 .2z" />
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
    hoverClass:
      "hover:border-[#d62976] hover:bg-gradient-to-br hover:from-[#feda75] hover:via-[#d62976] hover:to-[#4f5bd5] hover:shadow-[#d62976]/30",
    icon: (
      <>
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle
          cx="12"
          cy="12"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
        <circle cx="17.5" cy="6.5" r="1" />
      </>
    ),
  },
  {
    label: "X (Twitter)",
    href: "https://x.com/",
    hoverClass:
      "hover:border-white/30 hover:bg-black hover:shadow-black/30",
    icon: (
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-5-7.5L5.4 22H2.2l7.3-8.4L1.8 2h6.4l4.5 6.8L18.9 2Zm-1.1 17.9h1.7L7.3 4H5.5l12.3 15.9Z" />
    ),
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/",
    hoverClass:
      "hover:border-[#ff0033] hover:bg-[#ff0033] hover:shadow-[#ff0033]/30",
    icon: (
      <>
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12s0-3.9-.5-5.8Z" />
        <path d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" fill="#071330" />
      </>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-[#071330] text-[#9fb1d6]">
      <ul
        aria-label="Our values"
        className="flex flex-wrap justify-center border-b border-white/[0.08]"
      >
        {pillars.map(({ label, Icon }) => (
          <li
            key={label}
            className="flex items-center gap-3 px-5 py-5 text-xs font-semibold tracking-[0.14em] text-[#dbe5fa] sm:px-8 sm:py-[30px]"
          >
            <Icon aria-hidden="true" className="size-[18px] text-[#22d3ee]" />
            {label}
          </li>
        ))}
      </ul>

      <Container>
        <div className="grid gap-10 py-12 text-center text-sm leading-6 sm:grid-cols-2 sm:text-left lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.1fr] lg:gap-12 lg:py-[70px] lg:pb-[50px]">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="Repox home"
              className="inline-flex rounded-md bg-white p-2"
            >
              <Image
                src="/repox-logo.png"
                alt=""
                width={872}
                height={183}
                className="h-11 w-auto"
              />
            </Link>
            <p className="mt-5 max-w-[340px]">
              A global technology services company combining consulting,
              engineering delivery, security, and talent - built to actually get
              used.
            </p>
            <nav
              aria-label="Social media"
              className="mt-5 flex justify-center gap-2.5 sm:justify-start"
            >
              {socialLinks.map(({ label, href, hoverClass, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  target="_blank"
                  rel="noreferrer"
                  className={`group inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-[#9fb1d6] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:text-white hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee] ${hoverClass}`}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="size-[17px] transition-transform duration-300 group-hover:scale-110"
                    fill="currentColor"
                  >
                    {icon}
                  </svg>
                </a>
              ))}
            </nav>
            <address className="mt-5 grid justify-items-center gap-3 not-italic sm:justify-items-start">
              
              <a
                className="flex items-center justify-center gap-2.5 transition-colors hover:text-white sm:justify-start"
                href="mailto:info@repoxtechnology.com"
              >
                <Mail
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#22d3ee]"
                />
                info@repoxtechnology.com
              </a>
              <a
                className="flex items-center justify-center gap-2.5 transition-colors hover:text-white sm:justify-start"
                href="tel:+917066266165"
              >
                <Phone
                  aria-hidden="true"
                  className="size-4 shrink-0 text-[#22d3ee]"
                />
                +91 7066266165
              </a>
              <div className="flex items-start justify-center gap-2.5 sm:justify-start">
                <MapPin
                  aria-hidden="true"
                  className="mt-1 size-4 shrink-0 text-[#22d3ee]"
                />
                <span>Murbad, Thane, Maharashtra, India 421401</span>
              </div>
            </address>
          </div>

          {footerSections.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <h2 className="mb-[18px] text-[15px] font-bold text-white">
                {title}
              </h2>
              <ul className="grid gap-2.5">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      className="transition-colors hover:text-white"
                      href={href}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Global presence">
            <h2 className="mb-[18px] text-[15px] font-bold text-white">
              Global Presence
            </h2>
            <ul className="grid gap-2.5">
              <li>
                <strong className="text-[#dbe5fa]">Australia:</strong> Sydney,
                Melbourne
              </li>
              <li>
                <strong className="text-[#dbe5fa]">India:</strong> Bangalore,
                Chennai, Pune, Hyderabad
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-wrap justify-center gap-5 border-t border-white/[0.08] py-6 text-center text-[13px] sm:justify-between sm:text-left">
          <p>© 2026 REPOX Technology. All rights reserved.</p>
          <nav
            aria-label="Legal"
            className="flex flex-wrap justify-center gap-x-[22px] gap-y-2"
          >
            <Link className="transition-colors hover:text-white" href="#">
              Privacy Policy
            </Link>
            <Link className="transition-colors hover:text-white" href="#">
              Terms of Service
            </Link>
            <Link className="transition-colors hover:text-white" href="#">
              Cookie Policy
            </Link>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
