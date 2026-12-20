import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Image Credits – Balaji Infotech",
  description: "Attribution for reference images used on the Balaji Infotech website.",
};

const NOTES = [
  "Reference product imagery is sourced from Wikimedia Commons under CC0, CC BY, and CC BY-SA licences.",
  "Product names and brands referenced in page copy belong to their respective owners; reference imagery does not imply endorsement.",
  "Business photography specific to Balaji Infotech can replace reference images.",
  "Brand logos are sourced from official brand websites and Wikimedia Commons (Panasonic) for partner identification.",
  "Video Door Phone and Smart Door Lock currently use internal placeholder imagery until real product photos are added.",
];

const CATEGORIES = [
  "cctv",
  "epabx",
  "face",
  "access",
  "pa",
  "firepanel",
  "firedetector",
  "ups",
  "networking",
  "serverrack",
  "cabling",
  "telephone",
  "electrical",
];

export default function CreditsPage() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-6">
        <Link href="/" className="font-semibold text-brand-blue underline-offset-4 hover:underline">
          ← Back to home
        </Link>
        <h1 className="mt-6 font-display text-4xl font-bold text-navy">Image Credits</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-slate-500">
          Reference images on this site are sourced from Wikimedia Commons and are used with attribution.
          Product names and brands referenced in page copy belong to their respective owners; reference
          imagery does not imply endorsement. Business photography specific to Balaji Infotech can replace
          reference images.
        </p>

        <ul className="mt-8 space-y-3">
          {NOTES.map((note) => (
            <li key={note} className="rounded-xl border border-slate-200 bg-mist px-5 py-4 text-slate-600">
              {note}
            </li>
          ))}
        </ul>

        <h2 className="mt-10 font-display text-2xl font-bold text-navy">Reference image categories</h2>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => (
            <span key={category} className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-600">
              {category}
            </span>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-slate-500">
          The previous static credits table is preserved in the project history under{" "}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[0.85em] text-navy">legacy-static/credits.html</code>.
        </p>
      </div>
    </section>
  );
}
