import SectionHead from "@/components/SectionHead";

const STATS = [
  { title: "Sales", text: "Genuine products and complete solutions" },
  { title: "Installation", text: "Professional deployment and commissioning" },
  { title: "Service", text: "Responsive support and maintenance" },
  { title: "AMC", text: "Annual maintenance contracts" },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative scroll-mt-[112px] overflow-hidden bg-[linear-gradient(135deg,#071426,#0d3b66)] py-[88px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:linear-gradient(180deg,transparent,#000_30%,#000_70%,transparent)]" />
      <div className="relative mx-auto max-w-[1240px] px-6">
        <SectionHead
          dark
          eyebrow="Why Choose Us"
          title="Reliable Installation, Support & AMC"
        />
        <div className="grid gap-6 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-4">
          {STATS.map((stat) => (
            <div
              key={stat.title}
              className="glass-dark rounded-xl p-6 text-center shadow-[0_18px_45px_rgba(0,0,0,.25)] transition hover:-translate-y-1 hover:border-brand-light/50"
            >
              <div className="font-display text-[1.45rem] font-bold text-white">{stat.title}</div>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-300">{stat.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
