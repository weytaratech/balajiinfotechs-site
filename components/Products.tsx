import Image from "next/image";
import { PRODUCTS, SECONDARY_SERVICES, whatsappLink } from "@/lib/data";
import SectionHead from "@/components/SectionHead";
import MotionReveal from "@/components/MotionReveal";
import { ArrowRightIcon } from "@/components/icons";

export default function Products() {
  return (
    <section id="products" className="scroll-mt-[112px] bg-[linear-gradient(180deg,#ffffff,#f4f7fb)] py-[88px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <SectionHead
          eyebrow="Our Products & Services"
          title="Complete IT, Security & Communication Solutions"
        />

        <div className="grid gap-6 min-[600px]:grid-cols-2 min-[1024px]:grid-cols-3 2xl:grid-cols-4">
          {PRODUCTS.map((product, index) => (
            <MotionReveal key={product.id} delay={index * 0.05} className="h-full">
            <article
              id={product.id}
              className="group relative flex h-full scroll-mt-[112px] flex-col overflow-hidden rounded-2xl border-2 border-skate-ink bg-white shadow-[6px_6px_0_#17140f] transition duration-300 hover:-translate-y-1.5 hover:shadow-[6px_6px_0_#17140f]"
            >
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 top-0 z-10 h-1.5 origin-left scale-x-0 bg-skate-red transition-transform duration-300 group-hover:scale-x-100"
              />
              <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(180deg,transparent,rgba(7,20,38,.35))]" />
                <span className="absolute left-3 top-3 -rotate-3 rounded-full border-2 border-skate-ink bg-cream px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.16em] text-skate-ink shadow-[6px_6px_0_#17140f]">{product.title}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-[1.05rem] font-bold uppercase leading-snug text-skate-ink">{product.subtitle}</h3>
                <div className="mt-auto pt-4">
                  <a
                    href={whatsappLink(`Hi, I want a quote for ${product.subtitle}`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-skate-ink bg-skate-red px-4 py-3 font-display text-[11px] font-bold uppercase tracking-[0.18em] text-white shadow-[5px_5px_0_#17140f] transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    Request a Quote
                    <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
