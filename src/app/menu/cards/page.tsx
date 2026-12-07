import type { Metadata } from "next";
import Link from "next/link";
import QrCode from "@/components/ui/QrCode";
import PrintButton from "./PrintButton";

export const metadata: Metadata = {
  title: "Table cards — Flavora",
  robots: { index: false },
};

const TABLES = Array.from({ length: 12 }, (_, i) => i + 1);

/** A printable A4 sheet of table cards; each QR opens the phone menu for that table. */
export default function TableCards() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-10 print:max-w-none print:p-0">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 print:hidden">
        <div>
          <Link href="/#menu" className="label link">
            &larr; Back to the site
          </Link>
          <h1 className="mt-4 font-display text-4xl">Table cards</h1>
          <p className="mt-2 max-w-md text-[0.9375rem] text-muted">
            Twelve cards, one per table. Print on card stock, cut along the lines, and each code
            opens the menu with its table number.
          </p>
        </div>
        <PrintButton />
      </div>

      <div className="grid grid-cols-2 border-l border-t border-dashed border-ink/40 sm:grid-cols-3 print:grid-cols-3">
        {TABLES.map((n) => (
          <div
            key={n}
            className="flex break-inside-avoid flex-col items-center border-b border-r border-dashed border-ink/40 px-4 py-6 text-center"
          >
            <p className="font-display text-2xl">Flavora</p>
            <QrCode
              path={`/menu?table=${n}`}
              label={`QR code for table ${n}`}
              className="my-4 w-28 sm:w-32"
            />
            <p className="text-sm">Scan for the menu</p>
            <p className="label mt-1">Table {n}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
