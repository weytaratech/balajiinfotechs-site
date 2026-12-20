import Image from "next/image";
import { BRANDS } from "@/lib/data";
import SectionHead from "@/components/SectionHead";

export default function Brands() {
  return (
    <section id="brands" className="scroll-mt-[112px] border-y-2 border-skate-ink bg-[linear-gradient(135deg,#071426,#0d3b66)] py-[88px]">
      <div className="mx-auto max-w-[1240px] px-6">
        <SectionHead
          dark
          eyebrow="Brands We Partner With"
          title="Trusted Brands Behind Every Solution"
        />
        <div className="grid grid-cols-2 items-center justify-items-center gap-4 min-[600px]:grid-cols-4 min-[600px]:gap-6 min-[1024px]:grid-cols-7">
          {BRANDS.map((brand) => (
            <div
              key={brand.name}
              className="flex min-h-[104px] w-full items-center justify-center rounded-2xl border border-white/10 bg-white/95 p-5 opacity-90 shadow-[0_18px_45px_rgba(0,0,0,0.35)] transition duration-300 hover:-translate-y-1 hover:border-skate-red hover:opacity-100 hover:shadow-[0_18px_45px_rgba(200,32,58,0.20)]"
            >
              <Image
                src={brand.logo}
                alt={brand.name}
                width={400}
                height={140}
                loading="lazy"
                className="max-h-16 w-full object-contain transition duration-300 hover:scale-[1.04]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
