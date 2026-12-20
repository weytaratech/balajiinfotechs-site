"use client";

import { useState, type FormEvent } from "react";
import { BUSINESS, SERVICE_OPTIONS, whatsappLink } from "@/lib/data";
import SectionHead from "@/components/SectionHead";
import { CheckIcon, MailIcon, MapPinIcon, PhoneIcon } from "@/components/icons";

type Errors = Partial<Record<"name" | "mobile" | "service" | "message", string>>;

const inputClass =
  "w-full rounded-xl border border-skate-ink bg-[#f7fafc] px-3.5 py-3 text-[0.95rem] text-skate-ink placeholder:text-slate-500 transition focus:border-skate-red focus:bg-[#f7fafc] focus:shadow-[0_0_0_4px_rgba(34,211,238,0.18)] focus:outline-none";

function normalizeMobile(value: string): string {
  const digits = value.replace(/[^0-9]/g, "");
  return digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
}

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const mobile = normalizeMobile(String(data.get("mobile") ?? ""));
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const message = String(data.get("message") ?? "").trim().slice(0, 800);

    const nextErrors: Errors = {};
    if (!name) nextErrors.name = "Please enter your name.";
    if (!/^[0-9]{10}$/.test(mobile)) nextErrors.mobile = "Please enter a valid 10-digit mobile number.";
    if (!service) nextErrors.service = "Please select a product or service.";
    if (!message) nextErrors.message = "Please enter your requirement.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = [
      "New Enquiry – Balaji Infotech website",
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      `Email: ${email || "-"}`,
      `Interested in: ${service}`,
      `Location: ${city || "-"}`,
      `Message: ${message}`,
    ].join("\n");

    const url = whatsappLink(text);
    setFallbackUrl(url);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  }

  return (
    <section id="contact" className="relative scroll-mt-[112px] overflow-hidden bg-[linear-gradient(180deg,#ffffff,#f4f7fb)] py-[88px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(10,31,58,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(10,31,58,.045)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(180deg,transparent,#000_25%,#000_75%,transparent)]" />
      <div className="relative mx-auto max-w-[1240px] px-6">
        <SectionHead
          eyebrow="Contact Balaji Infotech"
          title="Request a Quote / Get in Touch"
        />

        <div className="grid items-start gap-12 min-[1025px]:grid-cols-[.9fr_1.1fr]">
          <div className="rounded-[24px] border-2 border-skate-ink bg-skate-ink p-8 text-slate-300 shadow-[10px_10px_0_#c8203a]">
            <h3 className="font-display text-xl font-bold text-white">Contact Details</h3>
            <ul className="mt-5">
              <li className="flex gap-3.5 border-b border-white/15 py-4">
                <MapPinIcon className="mt-1 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <strong className="block text-white">Office Address</strong>
                  <span className="text-[0.92rem] text-slate-300">{BUSINESS.address}, India</span>
                  <br />
                  <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-[0.92rem] text-slate-300 underline-offset-4 transition hover:text-white hover:underline">
                    Open in Google Maps
                  </a>
                </div>
              </li>
              <li className="flex gap-3.5 border-b border-white/15 py-4">
                <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <strong className="block text-white">Mobile</strong>
                  <span className="text-[0.92rem] text-slate-300">
                    <a href="tel:+919623007657" className="transition hover:text-white">{BUSINESS.mobileDisplay}</a>
                    {" / "}
                    <a href="tel:+919011904921" className="transition hover:text-white">{BUSINESS.mobile2Display}</a>
                  </span>
                </div>
              </li>
              <li className="flex gap-3.5 border-b border-white/15 py-4">
                <PhoneIcon className="mt-1 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <strong className="block text-white">Office</strong>
                  <a href="tel:+912024429191" className="text-[0.92rem] text-slate-300 transition hover:text-white">
                    {BUSINESS.landlineDisplay}
                  </a>
                </div>
              </li>
              <li className="flex gap-3.5 border-b border-white/15 py-4">
                <MailIcon className="mt-1 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <strong className="block text-white">Email</strong>
                  <a href={`mailto:${BUSINESS.email}`} className="block break-all text-[0.92rem] text-slate-300 transition hover:text-white">
                    {BUSINESS.email}
                  </a>
                  <a href={`mailto:${BUSINESS.emailAlt}`} className="block break-all text-[0.92rem] text-slate-300 transition hover:text-white">
                    {BUSINESS.emailAlt}
                  </a>
                </div>
              </li>
              <li className="flex gap-3.5 py-4">
                <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-clay" />
                <div>
                  <strong className="block text-white">Contact Person</strong>
                  <span className="text-[0.92rem] text-slate-300">{BUSINESS.contactPerson}</span>
                </div>
              </li>
            </ul>
          </div>

          <form
            id="quoteForm"
            noValidate
            onSubmit={onSubmit}
            className="rounded-2xl border border-skate-ink bg-white/90 p-8 shadow-lift backdrop-blur"
          >
            <h3 className="font-display text-xl font-bold text-skate-ink">Send Your Requirement</h3>

            <div className="mt-6 grid gap-4 min-[600px]:grid-cols-2">
              <div>
                <label htmlFor="fName" className="mb-1.5 block text-[0.86rem] font-semibold text-skate-ink">Name *</label>
                <input id="fName" name="name" type="text" placeholder="Your name" className={inputClass} aria-invalid={Boolean(errors.name)} />
                {errors.name ? <p role="alert" className="mt-1.5 text-[0.82rem] text-[#b42318]">{errors.name}</p> : null}
              </div>
              <div>
                <label htmlFor="fPhone" className="mb-1.5 block text-[0.86rem] font-semibold text-skate-ink">Mobile *</label>
                <input id="fPhone" name="mobile" type="tel" inputMode="tel" placeholder="10-digit mobile number" className={inputClass} aria-invalid={Boolean(errors.mobile)} />
                {errors.mobile ? <p role="alert" className="mt-1.5 text-[0.82rem] text-[#b42318]">{errors.mobile}</p> : null}
              </div>
              <div>
                <label htmlFor="fEmail" className="mb-1.5 block text-[0.86rem] font-semibold text-skate-ink">Email</label>
                <input id="fEmail" name="email" type="email" placeholder="you@example.com" className={inputClass} />
              </div>
              <div>
                <label htmlFor="fCity" className="mb-1.5 block text-[0.86rem] font-semibold text-skate-ink">City / Location</label>
                <input id="fCity" name="city" type="text" placeholder="City" defaultValue="Pune" className={inputClass} />
              </div>
              <div className="min-[600px]:col-span-2">
                <label htmlFor="fService" className="mb-1.5 block text-[0.86rem] font-semibold text-skate-ink">Product / Service *</label>
                <select id="fService" name="service" defaultValue="" className={inputClass} aria-invalid={Boolean(errors.service)}>
                  <option value="">Select a product or service…</option>
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                {errors.service ? <p role="alert" className="mt-1.5 text-[0.82rem] text-[#b42318]">{errors.service}</p> : null}
              </div>
              <div className="min-[600px]:col-span-2">
                <label htmlFor="fMessage" className="mb-1.5 block text-[0.86rem] font-semibold text-skate-ink">Requirement *</label>
                <textarea
                  id="fMessage"
                  name="message"
                  placeholder="Describe your project or requirement…"
                  className={`${inputClass} min-h-[120px] resize-y`}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message ? <p role="alert" className="mt-1.5 text-[0.82rem] text-[#b42318]">{errors.message}</p> : null}
              </div>
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-skate-ink bg-skate-red px-6 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[5px_5px_0_#17140f] transition hover:-translate-y-0.5 hover:brightness-110"
            >
              Request a Quote
            </button>
            {fallbackUrl ? (
              <div role="status" className="mt-4 rounded-[10px] border border-green-300 bg-green-50 px-4 py-3.5 text-[0.92rem] text-green-900">
                Thank you! WhatsApp should open with your pre-filled enquiry.{" "}
                <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-4">
                  Tap here if WhatsApp didn&apos;t open
                </a>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
