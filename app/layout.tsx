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
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
