import JokerHero from "@/components/ui/joker-hero";
import { SiteChrome } from "@/components/ui/site-chrome";
import { PlayingCard } from "@/components/ui/playing-card";
import { DealCard } from "@/components/ui/deal-card";
import { MenuHand } from "@/components/ui/menu-hand";
import { FooterDeck } from "@/components/ui/footer-deck";

export default function Home() {
  return (
    <main className="w-full">
      <SiteChrome />
      <JokerHero />

      {/* Priča — Story */}
      <section id="prica" className="bg-felt px-4 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <DealCard direction="left">
            <p className="text-label mb-4 text-muted-foreground">Prva karta · Priča</p>
            <h2 className="font-display text-3xl italic leading-tight tracking-[var(--tracking-display)] text-foreground sm:text-4xl">
              Obiteljska konoba u vrtu
            </h2>
          </DealCard>

          <DealCard direction="right" delay={0.1}>
            <PlayingCard rank="A" suit="black">
              <p className="text-sm leading-relaxed text-card-foreground/85 sm:text-base">
                Konoba Đoker vodi obitelj Bačkov, u vrtu obiteljske kuće, nedaleko od
                centra Pakoštana — na mjestu između mora i Vranskog jezera. Mjesto je
                zamišljeno kao domaći stol pod krošnjama: opušteno, zeleno i bez žurbe.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-card-foreground/85 sm:text-base">
                Konoba ima oko 100 mjesta, na terasi i u zatvorenom dijelu, pa je jednako
                prikladna za večeru u dvoje kao i za veće obiteljske stolove.
              </p>
            </PlayingCard>
          </DealCard>
        </div>
      </section>

      {/* Vrt — Garden / philosophy */}
      <section id="vrt" className="px-4 py-20 md:px-10 md:py-28" style={{ backgroundColor: "var(--muted)" }}>
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1.1fr_1fr] md:items-center">
          <DealCard direction="left" className="md:order-2">
            <PlayingCard rank="K" suit="olive">
              <p className="text-sm leading-relaxed text-card-foreground/85 sm:text-base">
                Povrće za salate raste u vlastitom vrtu obitelji. Maslinovo ulje i vino
                na stolu su također domaći, iz vlastite proizvodnje — isti duh koji
                vodi i pripremu jela ispod peke.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-card-foreground/85 sm:text-base">
                Kartaška metafora u imenu konobe nije slučajna: svaki obrok je pomalo
                džoker — iznenađenje sezone, ono što je vrt tog dana ponudio.
              </p>
            </PlayingCard>
          </DealCard>

          <DealCard direction="right" delay={0.1} className="md:order-1">
            <p className="text-label mb-4 text-muted-foreground">Druga karta · Vrt</p>
            <h2 className="font-display text-3xl italic leading-tight tracking-[var(--tracking-display)] text-foreground sm:text-4xl">
              Iz vlastitog uzgoja
            </h2>
          </DealCard>
        </div>
      </section>

      {/* Jelovnik — Menu hand */}
      <section id="jelovnik" className="bg-felt px-4 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-5xl">
          <DealCard direction="up">
            <p className="text-label mb-3 text-center text-muted-foreground">Treća karta · Jelovnik</p>
            <h2 className="font-display mb-3 text-center text-3xl italic leading-tight tracking-[var(--tracking-display)] text-foreground sm:text-4xl">
              Ruka specijaliteta
            </h2>
            <p className="mx-auto mb-12 max-w-xl text-center text-sm leading-relaxed text-muted-foreground">
              Mediteranska i dalmatinska kuhinja — peka, janjetina i plodovi mora.
              Dodirnite kartu da je okrenete.
            </p>
          </DealCard>

          <MenuHand />

          <p className="mt-8 text-center text-xs text-muted-foreground/70">
            Puni jelovnik dostupan u konobi. Plaćanje isključivo gotovinom.
          </p>
        </div>
      </section>

      {/* Dojmovi — reviews / ambiance */}
      <section id="ocjene" className="px-4 py-20 md:px-10 md:py-28" style={{ backgroundColor: "var(--muted)" }}>
        <div className="mx-auto max-w-5xl">
          <DealCard direction="left" className="mb-8">
            <p className="text-label mb-3 text-muted-foreground">Četvrta karta · Dojmovi</p>
            <h2 className="font-display text-3xl italic leading-tight tracking-[var(--tracking-display)] text-foreground sm:text-4xl">
              Kako nas vide gosti
            </h2>
          </DealCard>

          <div className="grid gap-5 sm:grid-cols-3">
            <DealCard direction="up" delay={0}>
              <PlayingCard rank="Q" suit="gold" className="h-full text-center">
                <p className="font-display text-4xl italic tracking-[var(--tracking-display)]">4.5 / 5</p>
                <p className="mt-2 text-sm text-card-foreground/70">Ocjena na Restaurant Guru</p>
              </PlayingCard>
            </DealCard>
            <DealCard direction="up" delay={0.08}>
              <PlayingCard rank="J" suit="red" className="h-full text-center">
                <p className="font-display text-4xl italic tracking-[var(--tracking-display)]">#2</p>
                <p className="mt-2 text-sm text-card-foreground/70">od 52 konobe u Pakoštanu</p>
              </PlayingCard>
            </DealCard>
            <DealCard direction="up" delay={0.16}>
              <PlayingCard rank="10" suit="black" className="h-full text-center">
                <p className="font-display text-4xl italic tracking-[var(--tracking-display)]">476</p>
                <p className="mt-2 text-sm text-card-foreground/70">recenzija gostiju</p>
              </PlayingCard>
            </DealCard>
          </div>
        </div>
      </section>

      {/* Lokacija — Contact */}
      <section id="lokacija" className="bg-felt px-4 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[1fr_1.1fr] md:items-center">
          <DealCard direction="left">
            <p className="text-label mb-4 text-muted-foreground">Zadnja karta · Lokacija</p>
            <h2 className="font-display text-3xl italic leading-tight tracking-[var(--tracking-display)] text-foreground sm:text-4xl">
              Nađite nas u Pakoštanu
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Između mora i Vranskog jezera, u vrtu blizu centra mjesta. Otvoreno
              svaki dan.
            </p>
          </DealCard>

          <DealCard direction="right" delay={0.1}>
            <PlayingCard rank="K" suit="black">
              <dl className="grid gap-4 text-sm sm:text-base">
                <div>
                  <dt className="text-label text-card-foreground/50">Adresa</dt>
                  <dd className="mt-1 text-card-foreground">Ul. kraljice Jelene 27, 23211 Pakoštane</dd>
                </div>
                <div>
                  <dt className="text-label text-card-foreground/50">Telefon</dt>
                  <dd className="mt-1">
                    <a href="tel:+385953985560" className="text-card-foreground underline decoration-suit-red/40 underline-offset-4 hover:text-suit-red">
                      +385 95 398 5560
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-label text-card-foreground/50">Radno vrijeme</dt>
                  <dd className="mt-1 text-card-foreground">Svaki dan · 12:00 – 24:00</dd>
                </div>
                <div>
                  <dt className="text-label text-card-foreground/50">Napomena</dt>
                  <dd className="mt-1 text-card-foreground">Plaćanje isključivo gotovinom</dd>
                </div>
              </dl>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Konoba+%C4%90oker+Ulica+kraljice+Jelene+27+Pako%C5%A1tane"
                target="_blank"
                rel="noreferrer noopener"
                className="text-label mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-primary-foreground transition-colors duration-(--duration-micro) hover:bg-suit-black hover:text-[var(--gold)]"
              >
                Otvori kartu
              </a>
            </PlayingCard>
          </DealCard>
        </div>
      </section>

      <FooterDeck />
    </main>
  );
}
