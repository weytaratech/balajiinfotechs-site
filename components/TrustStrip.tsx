import { TRUST_ITEMS } from "@/lib/data";
import { CheckIcon } from "@/components/icons";

export default function TrustStrip() {
  const loop = [...TRUST_ITEMS, ...TRUST_ITEMS];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-skate-ink py-[18px]" aria-label="Key services">
      <div className="marquee-track flex w-max gap-3 pr-3 hover:[animation-play-state:paused]">
        {loop.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= TRUST_ITEMS.length || undefined}
            className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-white/15 bg-white/[0.07] px-4 py-2.5 text-[0.88rem] font-semibold text-white backdrop-blur"
          >
            <CheckIcon className="h-[18px] w-[18px] text-clay" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
