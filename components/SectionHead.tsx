import MotionReveal from "@/components/MotionReveal";

type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  dark?: boolean;
};

export default function SectionHead({ eyebrow, title, text, dark }: Props) {
  return (
    <MotionReveal className="mb-10 max-w-[820px]">
      <span
        className={`inline-flex items-center gap-2.5 text-[0.78rem] font-bold uppercase tracking-[0.11em] ${
          dark ? "text-[#d9a79e]" : "text-skate-red"
        }`}
      >
        <span aria-hidden="true" className="h-0.5 w-[26px] bg-skate-red" />
        {eyebrow}
      </span>
      <h2
        className={`mt-3 font-display text-[clamp(2rem,4vw,3rem)] font-bold uppercase leading-[0.98] tracking-[-0.01em] [text-wrap:balance] ${
          dark ? "text-white" : "text-skate-ink"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p className={`mt-3 text-base leading-relaxed ${dark ? "text-slate-300" : "text-slate-500"}`}>{text}</p>
      ) : null}
    </MotionReveal>
  );
}
