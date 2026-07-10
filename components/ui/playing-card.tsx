import { cn } from "@/lib/utils";

type Suit = "red" | "black" | "olive" | "gold";

const SUIT_GLYPH: Record<Suit, string> = {
  red: "♥",
  black: "♠",
  olive: "♣",
  gold: "★",
};

const SUIT_COLOR: Record<Suit, string> = {
  red: "text-suit-red",
  black: "text-suit-black",
  olive: "text-olive",
  gold: "text-[var(--gold)]",
};

/**
 * PlayingCard — the base "card module" every content block on the site is
 * built from. It carries a printed corner index (rank + suit), like an
 * actual playing card, so every section of the page literally reads as a
 * hand being laid on the table.
 */
export function PlayingCard({
  rank,
  suit = "black",
  className,
  children,
  cornerClassName,
}: {
  rank: string;
  suit?: Suit;
  className?: string;
  children: React.ReactNode;
  cornerClassName?: string;
}) {
  return (
    <div className={cn("card-face relative overflow-hidden p-7 sm:p-9", className)}>
      <CardCorner rank={rank} suit={suit} className={cn("absolute left-4 top-4", cornerClassName)} />
      <CardCorner
        rank={rank}
        suit={suit}
        className={cn("absolute bottom-4 right-4 rotate-180", cornerClassName)}
      />
      <div className="relative">{children}</div>
    </div>
  );
}

export function CardCorner({
  rank,
  suit,
  className,
}: {
  rank: string;
  suit: Suit;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "text-label pointer-events-none flex select-none flex-col items-center leading-none opacity-70",
        SUIT_COLOR[suit],
        className,
      )}
      style={{ fontSize: "var(--card-index-size)" }}
    >
      <span className="font-semibold">{rank}</span>
      <span className="text-sm">{SUIT_GLYPH[suit]}</span>
    </span>
  );
}

export { SUIT_GLYPH };
export type { Suit };
