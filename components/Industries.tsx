import { INDUSTRIES } from "@/lib/data";
import SectionHead from "@/components/SectionHead";
import { ProductIcon } from "@/components/icons";

export default function Industries() {
  return (
    <section id="industries" className="scroll-mt-[112px] bg-[linear-gradient(180deg,#ffffff,#f4f7fb)] py-[88px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <SectionHead
          eyebrow="Who We Serve"
          title="Solutions for Offices, Industries, Schools, Hospitals, Commercial & Residential"
          text="Professional IT, security & communication solutions across building types."
        />
        <div className="grid gap-5 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-3">
          {INDUSTRIES.map((industry) => (
            <article
              key={industry.title}
              className="rounded-xl border-2 border-skate-ink bg-white p-7 shadow-[6px_6px_0_#17140f] transition duration-300 hover:-translate-y-1 hover:shadow-[5px_5px_0_#c8203a]"
            >
              <span className="mb-4 flex h-[58px] w-[58px] items-center justify-center rounded-[12px] border border-transparent bg-skate-red text-white shadow-[0_12px_28px_rgba(0,113,197,.28)]">
                <ProductIcon name={industry.icon} className="h-7 w-7" />
              </span>
              <h3 className="font-display text-[1.06rem] font-bold text-skate-ink">{industry.title}</h3>
              <p className="mt-2 text-[0.9rem] leading-relaxed text-slate-500">{industry.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
