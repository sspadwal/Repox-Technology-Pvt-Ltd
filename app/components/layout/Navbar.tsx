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
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { servicesData } from "@/app/data/services";
import Container from "../ui/Container";

const navLinks: Array<{ name: string; href?: string }> = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Services" },
  { name: "Careers", href: "/careers" },
];

const serviceMenuItems = servicesData.map((service) => ({
  name: service.homeTitle,
  href: `/services/${service.slug}`,
}));

export default function Navbar() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const linkClassName =
    "text-sm font-medium text-[#0b1b3d] hover:text-[#1e6fea]";

  useEffect(() => {
    const handlePointerDown = (event: globalThis.MouseEvent) => {
      if (
        dropdownRef.current &&
        event.target instanceof Node &&
        !dropdownRef.current.contains(event.target)
      ) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMobileMenu = (event: MouseEvent<HTMLAnchorElement>) => {
    const nestedMenu = event.currentTarget.closest("details");
    if (nestedMenu instanceof HTMLDetailsElement) {
      nestedMenu.open = false;
    }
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
            +91 7066266165
          </a>
          <a
            href="mailto:shailesh.padwal@repoxtechnology.com"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap transition-colors hover:text-white"
          >
            <Mail aria-hidden="true" size={14} />
            shailesh.padwal@repoxtechnology.com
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
              sizes="230px"
              className="h-12 w-auto"
              loading="eager"
              fetchPriority="high"
            />
          </Link>

          <div className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) =>
              link.name === "Services" ? (
                <div
                  key={link.name}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    type="button"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    aria-controls="desktop-services-menu"
                    onClick={() => setServicesOpen((open) => !open)}
                    className={`${linkClassName} inline-flex cursor-pointer items-center gap-1.5`}
                  >
                    {link.name}
                    <ChevronDown
                      aria-hidden="true"
                      size={15}
                      className={`transition-transform duration-150 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  <div
                    className={`absolute left-1/2 top-full z-20 w-72 -translate-x-1/2 pt-3 transition-[opacity,visibility] duration-150 ${
                      servicesOpen
                        ? "pointer-events-auto visible opacity-100"
                        : "pointer-events-none invisible opacity-0"
                    }`}
                  >
                    <ul
                      id="desktop-services-menu"
                      className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/10"
                    >
                      <li className="mb-1 border-b border-slate-100 pb-1">
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="block rounded-xl px-3 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#1e6fea] hover:bg-[#f4f7fd]"
                        >
                          All Services Overview
                        </Link>
                      </li>
                      {serviceMenuItems.map((service) => (
                        <li key={service.name}>
                          <Link
                            href={service.href}
                            onClick={() => setServicesOpen(false)}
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
                  href={link.href ?? "/"}
                  className={linkClassName}
                >
                  {link.name}
                </Link>
              ),
            )}
          </div>
          <a
            href="tel:+917066266165"
            aria-label="Call +91 7066266165"
            title="Call +91 7066266165"
            className="nav-call-btn group relative hidden size-11 items-center justify-center rounded-full bg-gradient-to-r from-[#1e6fea] to-[#22d3ee] text-white ring-4 ring-[#1e6fea]/15 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1e6fea] lg:inline-flex lg:justify-self-end"
          >
            <span
              aria-hidden="true"
              className="nav-call-ring pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-[#1e6fea]/45 to-[#22d3ee]/45"
            />
            <Phone
              aria-hidden="true"
              size={19}
              className="nav-call-icon relative z-10"
            />
          </a>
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
                      <li>
                        <Link
                          href="/services"
                          onClick={closeMobileMenu}
                          className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#1e6fea] hover:bg-[#f4f7fd]"
                        >
                          All Services Overview
                        </Link>
                      </li>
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
                    href={link.href ?? "/"}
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
