import { BUSINESS, PRODUCTS, SECONDARY_SERVICES } from "@/lib/data";
import { MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";

const QUICK_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products & Services" },
  { href: "#industries", label: "Industries" },
  { href: "#brands", label: "Brands" },
  { href: "#about", label: "About" },
  { href: "#why-us", label: "Why Us / AMC" },
  { href: "#contact", label: "Contact / Request a Quote" },
  { href: "/credits", label: "Image Credits" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-[#071426] text-slate-200">
      <div aria-hidden="true" className="h-1 bg-[linear-gradient(90deg,#c8203a,#d9a79e,#f6efe5,#0071c5)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(180deg,#000,transparent_78%)]" />
      <div className="relative mx-auto max-w-[1240px] px-6 pb-11 pt-[70px]">
        <div className="grid gap-10 min-[1025px]:grid-cols-[1.4fr_1fr_1.2fr_1.2fr]">
          <div>
            <p className="text-[0.92rem] leading-relaxed text-slate-300/90">
              Complete IT, Security &amp; Communication Solutions for offices, industries, schools, hospitals,
              commercial buildings and residential projects.
            </p>
          </div>

          <nav aria-label="Quick links">
            <h4 className="mb-[18px] font-display text-[0.95rem] font-bold uppercase tracking-[0.16em] text-cream">Quick Links</h4>
            <ul className="space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="inline-block text-[0.92rem] text-slate-300/85 transition hover:translate-x-1 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products and services">
            <h4 className="mb-[18px] font-display text-[0.95rem] font-bold uppercase tracking-[0.16em] text-cream">Products &amp; Services</h4>
            <ul className="space-y-2.5">
              {PRODUCTS.map((product) => (
                <li key={product.id}>
                  <a href={`#${product.id}`} className="inline-block text-[0.92rem] text-slate-300/85 transition hover:translate-x-1 hover:text-white">
                    {product.subtitle}
                  </a>
                </li>
              ))}
              {SECONDARY_SERVICES.map((service) => (
                <li key={service.id}>
                  <a href={`#${service.id}`} className="inline-block text-[0.92rem] text-slate-300/85 transition hover:translate-x-1 hover:text-white">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h4 className="mb-[18px] font-display text-[0.95rem] font-bold uppercase tracking-[0.16em] text-cream">Contact</h4>
            <ul className="space-y-3 text-[0.92rem] text-slate-300/85">
              <li className="flex gap-2.5">
                <MapPinIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-clay" />
                <span>{BUSINESS.address}, India</span>
              </li>
              <li className="flex gap-2.5">
                <PhoneIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-clay" />
                <span>
                  <a href="tel:+919623007657" className="transition hover:text-white hover:underline hover:underline-offset-4">{BUSINESS.mobileDisplay}</a>
                  {" / "}
                  <a href="tel:+919011904921" className="transition hover:text-white hover:underline hover:underline-offset-4">{BUSINESS.mobile2Display}</a>
                </span>
              </li>
              <li className="flex gap-2.5">
                <PhoneIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-clay" />
                <a href="tel:+912024429191" className="transition hover:text-white hover:underline hover:underline-offset-4">{BUSINESS.landlineDisplay}</a>
              </li>
              <li className="flex gap-2.5">
                <MailIcon className="mt-0.5 h-[18px] w-[18px] shrink-0 text-clay" />
                <span>
                  <a href={`mailto:${BUSINESS.email}`} className="break-all transition hover:text-white">{BUSINESS.email}</a>
                  <br />
                  <a href={`mailto:${BUSINESS.emailAlt}`} className="break-all transition hover:text-white">{BUSINESS.emailAlt}</a>
                </span>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.07] text-slate-200 transition hover:border-clay hover:bg-skate-red hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-[19px] w-[19px]">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" />
                </svg>
              </a>
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.07] text-slate-200 transition hover:border-clay hover:bg-skate-red hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-[19px] w-[19px]">
                  <path d="M14 9h3V6h-3a4 4 0 0 0-4 4v2H7v3h3v7h3v-7h3l1-3h-4V9a1 1 0 0 1 1-1z" />
                </svg>
              </a>
              <a
                href={BUSINESS.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-[10px] border border-white/15 bg-white/[0.07] text-slate-200 transition hover:border-clay hover:bg-skate-red hover:text-white"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-[19px] w-[19px]">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 10v7m0-10v.01M12 17v-4a2 2 0 0 1 4 0v4m0-4v-3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-[22px] text-[0.85rem] text-slate-400">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-3 px-6">
          <span>© {year} Balaji Infotech – All IT Solutions. All rights reserved.</span>
          <span>Reference images credited on Image Credits.</span>
        </div>
      </div>
    </footer>
  );
}
