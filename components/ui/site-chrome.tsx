"use client";

import { useEffect, useRef, useState } from "react";

const NAV_LINKS = [
  { href: "#prica", label: "Priča" },
  { href: "#vrt", label: "Vrt" },
  { href: "#jelovnik", label: "Jelovnik" },
  { href: "#ocjene", label: "Dojmovi" },
  { href: "#lokacija", label: "Lokacija" },
];

/**
 * SiteChrome renders the header and the mobile nav overlay as DOM
 * SIBLINGS (not nested). A backdrop-blur on a header wrapper clips a
 * fixed-position nav that lives inside it on iOS Safari, so the overlay
 * must be a sibling that mounts its own fixed layer independently.
 */
export function SiteChrome() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border/60 bg-background/80 px-4 py-4 backdrop-blur-sm md:px-10">
        <a href="#top" className="flex items-baseline gap-2">
          <span className="font-display text-xl italic tracking-[var(--tracking-display)] text-[var(--gold)]">
            Đ
          </span>
          <span className="font-display text-lg tracking-[var(--tracking-display)]">
            Konoba Đoker
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-label text-muted-foreground transition-colors duration-(--duration-micro) hover:text-[var(--gold)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+385953985560"
            className="text-label rounded-full bg-primary px-5 py-2.5 text-primary-foreground transition-colors duration-(--duration-micro) hover:bg-[var(--gold)] hover:text-suit-black"
          >
            +385 95 398 5560
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Otvori izbornik"
          aria-expanded={open}
          className="flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
            <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </header>

      {/* Sibling of <header>, not a child — fixed overlay is never clipped by header's backdrop-blur */}
      <div
        ref={panelRef}
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col bg-background/98 backdrop-blur-md transition-opacity duration-(--duration-base) md:hidden ${
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-4">
          <span className="font-display text-lg tracking-[var(--tracking-display)]">Konoba Đoker</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Zatvori izbornik"
            className="flex size-10 items-center justify-center rounded-full border border-border text-foreground"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
              <path d="M4 4l10 10M14 4 4 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <nav className="flex flex-1 flex-col items-center justify-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-display text-3xl italic tracking-[var(--tracking-display)] text-foreground transition-colors duration-(--duration-micro) hover:text-[var(--gold)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+385953985560"
            className="text-label mt-4 rounded-full bg-primary px-6 py-3 text-primary-foreground"
          >
            +385 95 398 5560
          </a>
        </nav>
      </div>
    </>
  );
}
