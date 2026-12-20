"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { BUSINESS, NAV_LINKS, whatsappLink } from "@/lib/data";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    if (!("IntersectionObserver" in window) || sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className="hidden bg-skate-ink text-[0.8rem] text-slate-300 md:block">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-2">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
            <a href="tel:+919623007657" className="inline-flex items-center gap-1.5 hover:text-white">
              <PhoneIcon className="h-3.5 w-3.5" /> +91 96230 07657
            </a>
            <a href={`mailto:${BUSINESS.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <MailIcon className="h-3.5 w-3.5" /> {BUSINESS.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5" /> Pune, Maharashtra 411009
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href={BUSINESS.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-white">Instagram</a>
            <a href={BUSINESS.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="hover:text-white">Facebook</a>
            <a href={BUSINESS.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-white">LinkedIn</a>
          </div>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 border-b border-skate-ink bg-white/85 shadow-[0_10px_40px_rgba(10,31,58,.08)] backdrop-blur-xl transition-shadow ${
          scrolled ? "shadow-[0_8px_28px_rgba(10,31,58,.10)]" : ""
        }`}
      >
        <div className="relative mx-auto flex max-w-[1240px] items-center justify-between gap-6 px-6 py-2">
          <a href="#home" aria-label="Balaji Infotech home" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
            <picture>
              <source srcSet="/assets/logo-mobile.webp" media="(max-width: 768px)" />
              <source srcSet="/assets/logo.webp" type="image/webp" />
              <Image
                src="/assets/logo.webp"
                alt="Balaji Infotech logo"
                width={600}
                height={282}
                priority
                className="h-[52px] w-auto max-w-[180px] object-contain min-[600px]:h-16 min-[600px]:max-w-[240px] min-[1024px]:h-[88px] min-[1024px]:max-w-[320px]"
              />
            </picture>
          </a>

          <nav
            id="navLinks"
            aria-label="Main navigation"
            className={`${
              open
                ? "absolute left-0 right-0 top-full flex flex-col items-stretch gap-1 border-b border-skate-ink bg-white px-6 py-4 shadow-lift"
                : "hidden"
            } min-[1024px]:static min-[1024px]:flex min-[1024px]:flex-row min-[1024px]:items-center min-[1024px]:border-0 min-[1024px]:p-0 min-[1024px]:shadow-none`}
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`relative inline-flex min-h-[44px] items-center rounded-full px-3.5 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-skate-ink transition hover:bg-white min-[1024px]:py-2 ${
                  active === link.href.slice(1) ? "bg-skate-ink !text-cream hover:!text-cream" : ""
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1 left-3.5 right-3.5 h-0.5 bg-skate-red transition-transform duration-200 ${
                    "scale-x-0"
                  }`}
                />
              </a>
            ))}
            <a
              href={whatsappLink("Hi, I want a quote")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center rounded-full border-2 border-skate-ink bg-skate-red px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[5px_5px_0_#17140f] transition hover:-translate-y-0.5 hover:brightness-110 min-[1024px]:ml-3 min-[1024px]:mt-0"
            >
              Get a Quote
            </a>
          </nav>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[10px] border border-skate-ink text-skate-ink min-[1024px]:hidden"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className="h-6 w-6">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
        <div aria-hidden="true" className="h-[3px] bg-[linear-gradient(90deg,#0071c5,#4aa3e0,#7dd3fc,#c8102e)]" />
      </header>
    </>
  );
}
