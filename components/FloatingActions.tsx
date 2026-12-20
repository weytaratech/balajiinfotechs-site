"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/data";
import { WhatsAppIcon } from "@/components/icons";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function backToTop() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  }

  return (
    <div className="fixed bottom-5 right-5 z-[90] flex flex-col items-end gap-3 min-[600px]:bottom-7 min-[600px]:right-7">
      <a
        href={whatsappLink("Hi, I want a quote from Balaji Infotech")}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-lift ring-4 ring-[#25d366]/25 transition hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(37,211,102,.35)]"
      >
        <WhatsAppIcon className="h-7 w-7" />
      </a>
      <button
        type="button"
        onClick={backToTop}
        aria-label="Back to top"
        title="Back to top"
        className={`flex h-12 w-12 items-center justify-center rounded-xl border border-skate-ink bg-cream text-skate-ink shadow-[4px_4px_0_#17140f] backdrop-blur transition hover:border-skate-red hover:text-skate-red ${
          showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="h-5 w-5">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
