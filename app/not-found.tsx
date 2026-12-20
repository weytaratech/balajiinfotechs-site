import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center px-6 py-24">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-red">404 Error</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-navy sm:text-5xl">Page not found</h1>
        <p className="mt-4 max-w-md text-slate-500">
          The page you requested does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-lg border-2 border-navy bg-brand-red px-6 py-3 font-display text-sm font-bold uppercase tracking-[0.16em] text-white shadow-[5px_5px_0_#17140f] transition hover:-translate-y-0.5"
        >
          Back to home
        </Link>
      </div>
    </section>
  );
}
