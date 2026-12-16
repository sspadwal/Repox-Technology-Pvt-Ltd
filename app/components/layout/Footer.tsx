import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import Container from "../ui/Container";

export default function Footer() {
  return (
    <footer className="mt-auto bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-10 py-12 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4 lg:gap-12">
          <div className="sm:col-span-2">
            <Link
              href="/"
              aria-label="Repox home"
              className="inline-flex rounded-md bg-white p-2"
            >
              <Image
                src="/REPOX_logo.svg"
                alt=""
                width={2048}
                height={1024}
                className="h-auto w-52"
              />
            </Link>
            <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-400 sm:mx-0">
              Practical technology solutions built around your <br />business,
              helping your team work smarter and <br /> grow securely.
            </p>
            <p className="mt-6 text-sm font-semibold text-slate-300">
              Follow us
            </p>
            <nav
              aria-label="Social media"
              className="mt-3 flex items-center justify-center gap-3 sm:justify-start"
            >
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-[18px]"
                >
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
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-[18px]"
                  fill="currentColor"
                >
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12s0-3.9-.5-5.8Z" />
                  <path d="M9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" fill="#020617" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-[18px]"
                  fill="currentColor"
                >
                  <path d="M24 12.1C24 5.4 18.6 0 12 0S0 5.4 0 12.1C0 18.1 4.4 23.1 10.1 24v-8.4H7.1v-3.5h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9v2.3h3.4l-.5 3.5h-2.9V24c5.8-.9 10.2-5.9 10.2-11.9Z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition-colors hover:border-white/30 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="size-[18px]"
                  fill="currentColor"
                >
                  <path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.2 2.4 4.2 5.5v6.3ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.5V9h3.6v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.8v20.4C0 23.2.8 24 1.8 24h20.4c1 0 1.8-.8 1.8-1.8V1.8c0-1-.8-1.8-1.8-1.8Z" />
                </svg>
              </a>
            </nav>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link className="hover:text-white" href="/">
                  Home
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/#why-repox">
                  About
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/#contact">
                  Contact
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/#service-cards">
                  Services
                </Link>
              </li>
              <li>
                <Link className="hover:text-white" href="/careers">
                  Careers
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Get in touch</h2>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <a
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                  href="mailto:info@repoxtechnology.com"
                >
                  <Mail
                    aria-hidden="true"
                    className="shrink-0 text-blue-400"
                    size={17}
                  />
                  <span className="break-all">info@repoxtechnology.com</span>
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-3 transition-colors hover:text-white"
                  href="tel:+917744821702"
                >
                  <Phone
                    aria-hidden="true"
                    className="shrink-0 text-blue-400"
                    size={17}
                  />
                  <span>+91 77448 21702</span>
                </a>
              </li>
              <li className="flex items-start justify-center gap-3 text-left leading-6 sm:justify-start">
                <MapPin
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-blue-400"
                  size={17}
                />
                <span>
                  Murbad, Thane, Maharashtra,
                  <br />
                  India 421401
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-center text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>
            &copy; Repox Technology. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
