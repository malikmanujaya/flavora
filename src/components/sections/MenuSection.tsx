"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import QrCode from "@/components/ui/QrCode";
import { menu, price } from "@/data/site";

export default function MenuSection() {
  const [image, setImage] = useState({ src: menu[0].image, label: menu[0].items[0].name });

  return (
    <section id="menu" className="wrap py-24 md:py-36">
      <div className="mb-14 flex flex-col justify-between gap-4 border-b border-ink pb-6 sm:flex-row sm:items-end">
        <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] leading-none">Menu</h2>
        <p className="label max-w-xs sm:text-right">
          Dinner, December. Prices in rupees, service not included. <span className="text-ink">(v)</span>{" "}
          vegetarian.
        </p>
      </div>

      <div className="grid gap-16 md:grid-cols-12 md:gap-10">
        {/* Photo follows whatever you're reading — desktop only. */}
        <div className="hidden md:col-span-5 md:block">
          <div className="sticky top-24">
            <div className="relative aspect-[4/5] overflow-hidden bg-paper-2">
              {menu.flatMap((g) => [g.image, ...g.items.map((i) => i.image)])
                .filter((src, i, all): src is string => Boolean(src) && all.indexOf(src) === i)
                .map((src) => (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    fill
                    sizes="40vw"
                    className={`object-cover transition-opacity duration-500 ${
                      src === image.src ? "opacity-100" : "opacity-0"
                    }`}
                  />
                ))}
            </div>
            <p className="label mt-3" aria-live="polite">
              {image.label}
            </p>
          </div>
        </div>

        <div className="space-y-16 md:col-span-7 md:pl-6">
          {menu.map((group) => (
            <div key={group.title}>
              <div className="mb-6 flex items-baseline justify-between gap-4">
                <h3 className="font-display text-3xl">{group.title}</h3>
                {group.blurb && <p className="label text-right">{group.blurb}</p>}
              </div>
              <ul className="space-y-5">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    onMouseEnter={() => setImage({ src: item.image ?? group.image, label: item.name })}
                    className="group cursor-default"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[1.0625rem] font-medium transition-colors group-hover:text-chili">
                        {item.name}
                        {item.veg && <span className="ml-1.5 text-sm font-normal text-muted">(v)</span>}
                      </span>
                      <span className="leader" aria-hidden />
                      <span className="tabular-nums">{price(item.price)}</span>
                    </div>
                    <p className="text-[0.9375rem] text-muted">{item.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <p className="border-t border-line pt-6 text-[0.9375rem] text-muted">
            Allergies? Tell whoever&rsquo;s serving you. Most things can be made without nuts or
            dairy, and the kitchen is happy to adjust the heat.
          </p>
        </div>
      </div>

      {/* Phone menu: QR on desktop, a plain link on phones (you can't scan your own screen). */}
      <div className="mt-20 grid items-center gap-8 border border-ink p-6 sm:grid-cols-[auto_1fr] sm:p-8">
        <div className="hidden w-36 bg-paper p-2 sm:block">
          <QrCode path="/menu" label="QR code that opens the Flavora menu on your phone" />
        </div>
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl">
              <span className="sm:hidden">Take the menu with you</span>
              <span className="hidden sm:inline">Scan it, take it with you</span>
            </h3>
            <p className="mt-2 max-w-md text-[0.9375rem] text-muted">
              Point your phone camera at the code for the menu in your pocket. Every table has one
              too &mdash; no app, no download.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-[0.9375rem]">
            <Link href="/menu" className="btn">
              Open phone menu
            </Link>
            <Link href="/menu/cards" className="link hidden sm:inline">
              Print table cards
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
