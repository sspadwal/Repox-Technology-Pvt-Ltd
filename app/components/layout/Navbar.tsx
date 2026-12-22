"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ChevronDown,
  Mail,
  Menu,
  Phone,
  X,
} from "lucide-react";
import { type MouseEvent } from "react";
import Container from "../ui/Container";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/#why-repox" },
  { name: "Contact", href: "/contact" },
  { name: "Services", href: "/#service-cards" },
  { name: "Careers", href: "/careers" },
];

const serviceMenuItems = [
  { name: "Cloud Solutions", href: "/#cloud-solutions" },
  { name: "Cyber Security", href: "/#cyber-security" },
  { name: "IT Consulting", href: "/#it-consulting" },
  { name: "Digital Transformation", href: "/#digital-transformation" },
  { name: "Innovative Solutions", href: "/#innovative-solutions" },
  { name: "Managed IT Services", href: "/#managed-it-services" },
];

export default function Navbar() {
  const linkClassName =
    "text-sm font-medium text-[#0b1b3d] hover:text-[#1e6fea]";

  const closeMobileMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    const menu = event.currentTarget.closest("details.mobile-nav-disclosure");
    if (menu instanceof HTMLDetailsElement) {
      menu.open = false;
    }
  };

  return (
    <>
      <div className="bg-[#071330] text-[12px] text-[#b9c6e4] sm:text-[13px]">
        <Container className="flex h-[42px] items-center justify-end gap-3 text-[11px] sm:gap-6 sm:text-[13px]">
          <a
            href="tel:+917066266165"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
          >
            <Phone aria-hidden="true" size={14} />
            7066266165
          </a>
          <a
            href="mailto:info@repoxtechnology.com"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
          >
            <Mail aria-hidden="true" size={14} />
            info@repoxtechnology.com
          </a>
        </Container>
      </div>
      <header className="site-navbar sticky top-0 z-50 w-full shadow-sm">
        <nav aria-label="Main navigation" className="relative">
        <Container className="grid h-[88px] w-full grid-cols-[1fr_auto] items-center lg:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="Repox home"
            className="inline-flex"
          >
            <Image
              src="/repox-logo.png"
              alt=""
              width={872}
              height={183}
              className="h-12 w-auto"
              loading="eager"
              fetchPriority="high"
            />
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) =>
              link.name === "Services" ? (
                <div key={link.name} className="group relative">
                  <Link
                    href={link.href}
                    aria-haspopup="true"
                    aria-controls="desktop-services-menu"
                    className={`${linkClassName} inline-flex items-center gap-1.5`}
                  >
                    {link.name}
                    <ChevronDown
                      aria-hidden="true"
                      size={15}
                      className="transition-transform group-hover:rotate-180 group-focus-within:rotate-180"
                    />
                  </Link>
                  <div className="invisible pointer-events-none absolute left-1/2 top-full z-20 w-72 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-hover:pointer-events-auto group-hover:visible group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:visible group-focus-within:opacity-100">
                    <ul
                      id="desktop-services-menu"
                      className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/10"
                    >
                      {serviceMenuItems.map((service) => (
                        <li key={service.name}>
                          <Link
                            href={service.href}
                            className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#0b1b3d] hover:bg-[#f4f7fd] hover:text-[#1e6fea]"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.name}
                  href={link.href}
                  className={linkClassName}
                >
                  {link.name}
                </Link>
              ),
            )}
          </div>
          <Link
            href="/contact"
            className="hidden rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-blue-700/20 hover:brightness-110 lg:inline-flex lg:justify-self-end"
          >
            Contact Us
          </Link>
        </Container>
        <details className="mobile-nav-disclosure group lg:hidden">
          <summary
            aria-label="Toggle mobile navigation"
            aria-controls="mobile-navigation"
            className="absolute right-5 top-1/2 z-10 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer list-none items-center justify-center rounded-xl text-[#0b1b3d] hover:bg-[#f4f7fd] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1e6fea] [&::-webkit-details-marker]:hidden"
          >
            <span className="group-open:hidden">
              <Menu aria-hidden="true" size={23} />
            </span>
            <span className="hidden group-open:inline-flex">
              <X aria-hidden="true" size={23} />
            </span>
          </summary>
          <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full z-50 mt-1 rounded-2xl border border-slate-200 bg-white py-4 shadow-lg shadow-slate-900/10"
          >
            <Container className="flex flex-col gap-1">
              {navLinks.map((link) =>
                link.name === "Services" ? (
                  <details key={link.name} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium text-[#0b1b3d] hover:bg-[#f4f7fd] [&::-webkit-details-marker]:hidden">
                      {link.name}
                      <ChevronDown
                        aria-hidden="true"
                        size={16}
                        className="transition-transform group-open:rotate-180"
                      />
                    </summary>
                    <ul className="ml-3 flex flex-col border-l border-blue-100 pl-3">
                      {serviceMenuItems.map((service) => (
                        <li key={service.name}>
                          <Link
                            href={service.href}
                            onClick={closeMobileMenu}
                            className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#5b6472] hover:bg-[#f4f7fd] hover:text-[#1e6fea]"
                          >
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ) : (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="rounded-xl px-3 py-2.5 text-sm font-medium text-[#0b1b3d] hover:bg-[#f4f7fd] hover:text-[#1e6fea]"
                  >
                    {link.name}
                  </Link>
                ),
              )}
            </Container>
          </div>
        </details>
      </nav>
      </header>
    </>
  );
}
