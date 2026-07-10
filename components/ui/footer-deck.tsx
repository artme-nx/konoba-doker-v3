import { CardCorner } from "./playing-card";

/**
 * FooterDeck — the closing card. Styled like a face-down deck being set
 * down at the end of the meal: dark card-back pattern, corner index,
 * contact + social laid out as the last card in the hand.
 */
export function FooterDeck() {
  return (
    <footer className="relative overflow-hidden bg-suit-black px-4 py-14 text-[color:var(--card)] md:px-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, var(--gold) 0, var(--gold) 1px, transparent 1px, transparent 14px)",
        }}
      />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <CardCorner rank="JK" suit="gold" className="opacity-90" />

        <p className="font-display text-2xl italic tracking-[var(--tracking-display)]">Konoba Đoker</p>

        <div className="text-label flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[color:var(--card)]/70">
          <a href="tel:+385953985560" className="transition-colors hover:text-[var(--gold)]">
            +385 95 398 5560
          </a>
          <a href="mailto:tbackov@gmail.com" className="transition-colors hover:text-[var(--gold)]">
            tbackov@gmail.com
          </a>
          <span>Ul. kraljice Jelene 27, Pakoštane</span>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://www.instagram.com/konoba_doker/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-label transition-colors hover:text-[var(--gold)]"
          >
            Instagram
          </a>
          <span aria-hidden className="opacity-30">
            ♠
          </span>
          <a
            href="https://www.facebook.com/Konobadoker/"
            target="_blank"
            rel="noreferrer noopener"
            className="text-label transition-colors hover:text-[var(--gold)]"
          >
            Facebook
          </a>
        </div>

        <p className="text-label mt-4 text-[color:var(--card)]/40">
          © {new Date().getFullYear()} Konoba Đoker, Pakoštane
        </p>
      </div>
    </footer>
  );
}
