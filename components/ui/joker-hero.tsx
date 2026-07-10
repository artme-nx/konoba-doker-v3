"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { CardCorner } from "./playing-card";

const QUICK_HAND = [
  { rank: "P", suit: "black" as const, label: "Priča", href: "#prica", rotate: -9 },
  { rank: "V", suit: "olive" as const, label: "Vrt", href: "#vrt", rotate: -3 },
  { rank: "J", suit: "red" as const, label: "Jelovnik", href: "#jelovnik", rotate: 3 },
  { rank: "L", suit: "gold" as const, label: "Lokacija", href: "#lokacija", rotate: 9 },
];

/**
 * JokerHero — the "deal". A single oversized Joker card is dealt face-up
 * onto the table on load; a fanned hand of four smaller index cards is
 * dealt underneath it as the quick-nav. This replaces a conventional
 * hero+nav bar with the card motif itself as page structure.
 */
export default function JokerHero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "back.out(1.6)" } });

        tl.from("[data-joker-card]", {
          y: -140,
          rotate: -18,
          autoAlpha: 0,
          scale: 0.85,
          duration: 0.9,
        })
          .from(
            "[data-joker-line]",
            { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.08, ease: "power2.out" },
            "-=0.35",
          )
          .from(
            "[data-hand-card]",
            { y: 90, autoAlpha: 0, rotate: 0, duration: 0.55, stagger: 0.08 },
            "-=0.3",
          );
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[92svh] w-full flex-col items-center overflow-hidden bg-felt px-4 pb-28 pt-14 text-foreground md:pt-20"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[image:var(--table-vignette)]" />

      <p data-joker-line className="text-label text-center text-muted-foreground">
        Obiteljska konoba · Pakoštane
      </p>

      {/* The Joker card itself — the hero */}
      <div
        data-joker-card
        className="card-face relative mt-8 w-full max-w-md -rotate-2 p-8 text-center sm:p-10"
        style={{ boxShadow: "var(--card-shadow-lift)" }}
      >
        <CardCorner rank="JK" suit="gold" className="absolute left-5 top-5" />
        <CardCorner rank="JK" suit="gold" className="absolute bottom-5 right-5 rotate-180" />

        <JesterMark />

        <h1
          data-joker-line
          className="font-display mt-6 text-4xl italic leading-[0.95] tracking-[var(--tracking-display)] sm:text-5xl"
        >
          Konoba Đoker
        </h1>
        <p data-joker-line className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
          Karte su podijeljene. Večera vas čeka u vrtu, na putu između mora i Vranskog jezera.
        </p>

        <div data-joker-line className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#jelovnik"
            className="text-label rounded-full bg-primary px-6 py-3 text-primary-foreground transition-colors duration-(--duration-micro) hover:bg-suit-black hover:text-[var(--gold)]"
          >
            Pogledaj jelovnik
          </a>
          <a
            href="tel:+385953985560"
            className="text-label rounded-full border border-suit-black/25 px-6 py-3 text-suit-black transition-colors duration-(--duration-micro) hover:border-suit-black hover:bg-suit-black hover:text-[var(--gold)]"
          >
            Nazovi konobu
          </a>
        </div>
      </div>

      {/* Fanned hand — quick nav dealt underneath the Joker */}
      <div className="mt-12 flex items-end justify-center">
        {QUICK_HAND.map((card, i) => (
          <a
            key={card.href}
            href={card.href}
            data-hand-card
            style={{
              transform: `rotate(${card.rotate}deg) translateY(${Math.abs(card.rotate) * 1.4}px)`,
              marginLeft: i === 0 ? 0 : "-1.75rem",
              zIndex: i,
            }}
            className="card-face group flex h-28 w-20 shrink-0 flex-col items-center justify-between border border-[color:var(--card-muted)] p-2.5 text-center transition-transform duration-(--duration-base) ease-(--ease-deal) hover:-translate-y-3 hover:rotate-0 sm:h-32 sm:w-24"
          >
            <CardCorner rank={card.rank} suit={card.suit} />
            <span className="text-label text-[0.6rem] leading-tight text-card-foreground/80 group-hover:text-card-foreground">
              {card.label}
            </span>
            <span aria-hidden className="text-lg opacity-0" />
          </a>
        ))}
      </div>
    </section>
  );
}

function JesterMark() {
  // Restrained, tasteful jester-cap accent (three points + bells) —
  // the one literal "joker" graphic on the page, used once, small.
  return (
    <svg
      aria-hidden
      width="46"
      height="30"
      viewBox="0 0 46 30"
      fill="none"
      className="mx-auto text-primary"
    >
      <path
        d="M3 27C3 15 9 4 13 11c2 4 1 8-1 10 4-9 12-15 15-8 2 5-1 10-4 12 5-6 13-10 16-3"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="27.5" r="1.6" fill="var(--gold)" />
      <circle cx="23" cy="24.5" r="1.6" fill="var(--gold)" />
      <circle cx="42" cy="21.5" r="1.6" fill="var(--gold)" />
    </svg>
  );
}
