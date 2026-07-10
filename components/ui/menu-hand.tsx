"use client";

import { useState } from "react";
import { CardCorner, SUIT_GLYPH, type Suit } from "./playing-card";

type Dish = {
  rank: string;
  suit: Suit;
  name: string;
  note: string;
};

// Only dishes/details we could actually source (eatbu listing + aggregator
// descriptions) — no invented dish names, prices or preparation claims.
const DISHES: Dish[] = [
  {
    rank: "A",
    suit: "gold",
    name: "Hobotnica ispod peke",
    note: "Kuhana ispod peke, na tradicionalan dalmatinski način.",
  },
  {
    rank: "K",
    suit: "gold",
    name: "Janjetina",
    note: "Konoba je poznata upravo po peki i janjetini pripremljenoj na starinski način.",
  },
  {
    rank: "Q",
    suit: "red",
    name: "Dagnje na buzaru",
    note: "Školjke pripremljene u začinjenom umaku, dio ponude plodova mora.",
  },
  {
    rank: "J",
    suit: "black",
    name: "Rižoto od plodova mora",
    note: "Domaći rižoto s morskim darovima iz susjedstva.",
  },
  {
    rank: "10",
    suit: "black",
    name: "Biftek s papar umakom",
    note: "Meso pripremljeno u umaku od papra, s ponude mesnih jela.",
  },
  {
    rank: "9",
    suit: "black",
    name: "Pečeno odojče",
    note: "Klasika konobe za veće stolove i obiteljska slavlja.",
  },
  {
    rank: "8",
    suit: "olive",
    name: "Salate iz vlastitog vrta",
    note: "Povrće koje obitelj sama uzgaja, uz domaće maslinovo ulje.",
  },
];

/**
 * MenuHand — the jelovnik as a dealt hand of cards. Tap/click a card to
 * flip it and reveal the note on its back face, like turning a card over
 * at the table. Click-based (not hover-only) so it works on touch.
 */
export function MenuHand() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({});

  function toggle(i: number) {
    setFlipped((prev) => ({ ...prev, [i]: !prev[i] }));
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {DISHES.map((dish, i) => {
        const isFlipped = !!flipped[i];
        return (
          <button
            key={dish.name}
            type="button"
            onClick={() => toggle(i)}
            aria-pressed={isFlipped}
            className="card-flip-perspective aspect-[3/4.2] w-full text-left"
          >
            <div
              className="card-flip-inner relative h-full w-full"
              style={{ transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)" }}
            >
              {/* Face */}
              <div className="card-flip-face card-face absolute inset-0 flex flex-col items-center justify-between p-3.5 sm:p-4">
                <CardCorner rank={dish.rank} suit={dish.suit} className="self-start" />
                <span className="text-center text-2xl opacity-80" style={{ color: "var(--" + (dish.suit === "red" ? "suit-red" : dish.suit === "olive" ? "olive" : dish.suit === "gold" ? "gold" : "suit-black") + ")" }}>
                  {SUIT_GLYPH[dish.suit]}
                </span>
                <span className="font-display text-center text-sm leading-tight tracking-[var(--tracking-display)] sm:text-base">
                  {dish.name}
                </span>
                <span className="text-label text-[0.55rem] text-muted-foreground/70">Okreni</span>
              </div>

              {/* Back */}
              <div className="card-flip-face card-flip-back absolute inset-0 flex flex-col justify-between bg-suit-black p-4 text-[var(--gold)]">
                <CardCorner rank={dish.rank} suit={dish.suit} className="self-start opacity-80" />
                <p className="font-display text-sm italic leading-snug tracking-[var(--tracking-display)] text-[color:var(--card)]">
                  {dish.note}
                </p>
                <span className="text-label text-[0.55rem] text-[color:var(--gold)]/70">{dish.name}</span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
