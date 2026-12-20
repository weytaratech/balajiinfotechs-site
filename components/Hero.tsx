import Image from "next/image";
import { BUSINESS, whatsappLink } from "@/lib/data";
import { CheckIcon, ClockIcon, MapPinIcon, PhoneIcon } from "@/components/icons";
import MotionReveal from "@/components/MotionReveal";

const PANEL_ROWS = [
  { icon: "check", title: "Sales • Installation • Configuration", text: "Supply, deployment & commissioning" },
  { icon: "check", title: "Service • AMC", text: "Support & annual maintenance contracts" },
  { icon: "pin", title: "Parvati, Pune 411009", text: "Plot No.505 & 506, Shop No. H, Sai Darshan Apartment" },
];

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[radial-gradient(900px_480px_at_85%_-10%,rgba(217,167,158,.55),transparent_60%),radial-gradient(700px_380px_at_-10%_115%,rgba(200,32,58,.14),transparent_55%),linear-gradient(120deg,#fbf6ee_0%,#f3e7d7_55%,#e9cdbd_100%)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(23,20,15,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(23,20,15,.06)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(90deg,transparent,#000_24%,#000_76%,transparent)]"
      />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-clay/50 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-skate-red/20 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-12 px-6 py-16 min-[1024px]:grid-cols-[minmax(0,1.05fr)_minmax(350px,.85fr)] min-[1024px]:gap-14 min-[1024px]:py-20">
        <div className="min-w-0 text-skate-ink">
          <MotionReveal>
          <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.02em] text-skate-ink [text-wrap:balance]">
            Balaji Infotech
            <br />
            <span className="text-skate-red">All IT Solutions</span>
          </h1>
          <p className="mt-5 max-w-[600px] text-lg leading-relaxed text-slate-500 [overflow-wrap:anywhere]">
            Professional IT, security &amp; communication solutions for offices, industries, schools,
            hospitals, commercial buildings &amp; residential projects —{" "}
            <strong className="text-skate-ink">Sales • Installation • Configuration • Service • AMC.</strong>
          </p>



          <div className="mt-6 grid max-w-[600px] gap-3 min-[600px]:grid-cols-3" aria-label="Popular solutions">
            {[
              { href: "#cat-epabx", label: "EPABX", text: "IP EPABX / Intercom" },
              { href: "#cat-cctv", label: "IP CCTV", text: "Camera & Surveillance" },
              { href: "#cat-access", label: "Access Control", text: "Biometric & Door Access" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="block rounded-[10px] border border-skate-ink bg-white px-4 py-3 backdrop-blur transition hover:-translate-y-0.5 hover:border-skate-ink hover:shadow-[5px_5px_0_#c8203a]"
              >
                <span className="block font-display text-[0.92rem] font-bold uppercase text-skate-ink">{item.label}</span>
                <small className="mt-0.5 block text-[0.78rem] text-slate-500">{item.text}</small>
              </a>
            ))}
          </div>
          </MotionReveal>
        </div>

        <MotionReveal delay={0.15} y={36} className="min-w-0">
        <aside
          aria-label="Quick contact"
          className="relative min-h-[420px] overflow-hidden rounded-3xl border-2 border-skate-ink shadow-[10px_10px_0_#17140f]"
        >
          <Image
            src="/assets/images/cctv/cctv_1.png"
            alt="IP CCTV surveillance cameras"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(160deg,rgba(7,22,40,.95),rgba(10,31,58,.84))]" />
          <div aria-hidden="true" className="scan-line" />
          <span aria-hidden="true" className="absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-brand-light/80" />
          <span aria-hidden="true" className="absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-brand-light/80" />
          <span aria-hidden="true" className="absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-brand-light/80" />
          <span aria-hidden="true" className="absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-brand-light/80" />
          <span className="absolute -rotate-6 bottom-6 right-6 rounded-full border-2 border-skate-ink bg-skate-red px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_0_24px_rgba(34,211,238,0.35)]">Pune • Install • AMC</span>
          <div className="relative p-7 text-slate-200 min-[600px]:p-8">
            <h2 className="font-display text-[1.42rem] font-bold leading-snug text-white">
              One Stop Solution for Your IT &amp; Security Needs
            </h2>
            <div className="mt-2">
              {PANEL_ROWS.map((row) => (
                <div key={row.title} className="flex gap-3 border-b border-white/15 py-3.5 last:border-b-0">
                  <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-brand-blue/20 text-[#8ec9f0]">
                    {row.icon === "pin" ? <MapPinIcon className="h-5 w-5" /> : <CheckIcon className="h-5 w-5" />}
                  </span>
                  <div className="min-w-0">
                    <strong className="block text-[0.95rem] text-white [overflow-wrap:anywhere]">{row.title}</strong>
                    <span className="block text-[0.88rem] text-slate-300 [overflow-wrap:anywhere]">{row.text}</span>
                  </div>
                </div>
              ))}
              <div className="flex gap-3 border-b border-white/15 py-3.5">
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-brand-blue/20 text-[#8ec9f0]">
                  <ClockIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <strong className="block text-[0.95rem] text-white">Call / Mobile</strong>
                  <span className="block text-[0.88rem] text-slate-300 [overflow-wrap:anywhere]">
                    9623007657 • 9011904921 • 020 24429191
                  </span>
                </div>
              </div>
              <div className="flex gap-3 py-3.5">
                <span className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] bg-brand-blue/20 text-[#8ec9f0]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <strong className="block text-[0.95rem] text-white [overflow-wrap:anywhere]">{BUSINESS.email}</strong>
                  <span className="block text-[0.88rem] text-slate-300 [overflow-wrap:anywhere]">{BUSINESS.emailAlt}</span>
                </div>
              </div>
            </div>
          </div>
        </aside>
        </MotionReveal>
      </div>
    </section>
  );
}
