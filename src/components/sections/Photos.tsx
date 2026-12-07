"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { photos } from "@/data/site";

const spans = {
  tall: "md:col-span-4 md:row-span-2 aspect-[3/4] md:aspect-auto",
  wide: "md:col-span-8 aspect-[3/2] md:aspect-auto",
  small: "md:col-span-4 aspect-square md:aspect-auto",
};

export default function Photos() {
  const [active, setActive] = useState<number | null>(null);

  const step = useCallback(
    (dir: number) =>
      setActive((i) => (i === null ? i : (i + dir + photos.length) % photos.length)),
    [],
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, step]);

  return (
    <section id="photos" className="wrap py-24 md:py-36">
      <div className="mb-10 flex items-end justify-between gap-6">
        <h2 className="font-display text-[clamp(2.25rem,5vw,4rem)] leading-none">From the room</h2>
        <p className="label hidden sm:block">Tap a photo to see it larger</p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:auto-rows-[220px] md:grid-cols-12 lg:auto-rows-[260px]">
        {photos.map((p, i) => (
          <figure key={p.src} className={`group relative overflow-hidden bg-paper-2 ${spans[p.span]}`}>
            <button
              type="button"
              onClick={() => setActive(i)}
              className="absolute inset-0 size-full"
              aria-label={`Open photo: ${p.caption}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 60vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="pointer-events-none absolute bottom-0 left-0 bg-paper px-3 py-1.5 text-[0.8125rem]">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>

      {active !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={photos[active].caption}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/95 text-paper"
          onClick={() => setActive(null)}
        >
          <div className="wrap flex h-16 items-center justify-between text-[0.9375rem]">
            <span className="tabular-nums text-paper/60">
              {active + 1} / {photos.length}
            </span>
            <button type="button" onClick={() => setActive(null)} autoFocus>
              Close
            </button>
          </div>
          <div className="relative mx-5 mb-5 flex-1" onClick={(e) => e.stopPropagation()}>
            <Image
              src={photos[active].src}
              alt={photos[active].alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <div
            className="wrap flex items-center justify-between pb-6 text-[0.9375rem]"
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" onClick={() => step(-1)}>
              &larr; Prev
            </button>
            <p className="text-paper/80">{photos[active].caption}</p>
            <button type="button" onClick={() => step(1)}>
              Next &rarr;
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
