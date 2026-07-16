import type { Metadata } from "next";
import { Newsreader, Inter, Geist_Mono } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Konoba Đoker — obiteljska konoba, Pakoštane",
  description:
    "Konoba Đoker — obiteljska konoba u vrtu kraljice Jelene 27, Pakoštane. Domaća dalmatinska kuhinja: peka, janjetina, riba na buzaru, povrće i maslinovo ulje iz vlastitog uzgoja.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="hr"
      className={`${newsreader.variable} ${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-felt">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Restaurant",
              name: "Konoba Đoker",
              description:
                "Obiteljska konoba u Pakoštanima, između mora i Vranskog jezera. Peka, janjetina, riba na buzaru, povrće iz vlastitog vrta.",
              servesCuisine: ["Dalmatinska", "Riba i plodovi mora", "Roštilj"],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Ul. kraljice Jelene 27",
                addressLocality: "Pakoštane",
                postalCode: "23211",
                addressRegion: "Zadarska županija",
                addressCountry: "HR",
              },
              telephone: "+385953985560",
              url: "https://artme-nx.github.io/konoba-doker-v3/",
              priceRange: "€€",
              acceptsReservations: "True",
              openingHours: ["Mo-Sa 10:30-23:00", "Su 12:00-23:00"],
            }),
          }}
        />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
