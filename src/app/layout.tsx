import type { Metadata } from "next";
import { Hanken_Grotesk, Young_Serif } from "next/font/google";
import "./globals.css";

const youngSerif = Young_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-young-serif",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flavora — Galle Road, Colombo",
  description:
    "Charcoal grill, wood oven and rice & curry on Galle Road, Colombo 03. Open Tuesday to Sunday.",
  openGraph: {
    title: "Flavora — Galle Road, Colombo",
    description: "Charcoal grill, wood oven and rice & curry on Galle Road, Colombo 03.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${youngSerif.variable} ${hanken.variable}`}>
      <body>{children}</body>
    </html>
  );
}
