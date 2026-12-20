import { BUSINESS, whatsappLink } from "@/lib/data";
import { CheckIcon } from "@/components/icons";

const PILLARS = [
  { title: "Sales", text: "IT & security products & systems" },
  { title: "Installation", text: "Cabling, hardware, systems & infrastructure" },
  { title: "Configuration", text: "System setup & commissioning" },
  { title: "Service", text: "Repairs, support & maintenance" },
  { title: "AMC", text: "Annual maintenance contracts" },
];

const FACTS: [string, string][] = [
  ["Company", "Balaji Infotech"],
  ["Products & Services", "Complete IT, Security & Communication"],
  ["Contact Person", BUSINESS.contactPerson],
  ["Phone", "9623007657 / 9011904921"],
  ["Office", "020 24429191"],
  ["Email", BUSINESS.email],
  ["Website", "balajiinfotechs.com"],
  ["City", "Pune, Maharashtra"],
  ["Pin Code", "411009"],
  ["GST", BUSINESS.gst],
  ["PAN", BUSINESS.pan],
];

export default function About() {
  return (
    <section id="about" className="scroll-mt-[112px] bg-[#f7fafc] py-[88px]">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-6 min-[1025px]:grid-cols-[1.1fr_.9fr]">
        <div>
          <span className="inline-flex items-center gap-2.5 text-[0.78rem] font-bold uppercase tracking-[0.11em] text-skate-red">
            <span aria-hidden="true" className="h-0.5 w-[26px] bg-skate-red" />
            About Balaji Infotech
          </span>
          <h2 className="mt-3 font-display text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold leading-tight tracking-[-0.02em] text-skate-ink">
            Balaji Infotech Professional IT • Security • Communication Solutions
          </h2>
          <p className="mt-4 leading-relaxed text-slate-500">
            BALAJI INFOTECH – ALL IT SOLUTIONS provides complete IT, security &amp; communication solutions
            for offices, industries, schools, hospitals, commercial buildings and residential projects.
            We are a one-stop solution for your IT &amp; security needs.
          </p>
          <p className="mt-4 leading-relaxed text-slate-500">
            Our work covers sales, installation, configuration, service and AMC across IP CCTV surveillance,
            IP EPABX / intercom, face recognition biometric attendance, door access control, AHUJA public
            address, Ravel / Agni fire alarm panels, fire detectors, UPS / inverter, server racks, patch
            panels, LAN / CCTV / telephone / fire alarm / PA / electrical cabling, and system installation,
            configuration &amp; maintenance.
          </p>
          <a
            href={whatsappLink("Hi, I want to talk to Balaji Infotech")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[48px] items-center justify-center rounded-full border-2 border-skate-ink bg-skate-red px-6 py-3.5 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[5px_5px_0_#17140f] transition hover:-translate-y-0.5 hover:brightness-110"
          >
            Talk to Balaji Infotech
          </a>
        </div>

        <aside className="h-fit rounded-2xl border border-skate-ink border-t-4 border-t-brand-blue bg-white p-8 shadow-lift">
          <h3 className="font-display text-xl font-bold text-skate-ink">Company Details</h3>
          <dl className="mt-5">
            {FACTS.map(([label, value]) => (
              <div key={label} className="flex items-baseline justify-between gap-6 border-b border-skate-ink py-2.5 text-[0.92rem] last:border-b-0">
                <dt className="shrink-0 text-slate-500">{label}</dt>
                <dd className="text-right font-semibold text-skate-ink [overflow-wrap:anywhere]">{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
