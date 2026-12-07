"use client";

import { useRef } from "react";
import LazyVideo from "@/components/ui/LazyVideo";
import { kitchenDay } from "@/data/site";

export default function KitchenDay() {
  const track = useRef<HTMLOListElement>(null);

  const nudge = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 24), behavior: "smooth" });
  };

  return (
    <section id="kitchen" className="bg-ink py-24 text-paper md:py-32">
      <div className="wrap flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-4 text-[0.8125rem] text-paper/60">A Saturday, start to finish</p>
          <h2 className="max-w-[16ch] font-display text-[clamp(2.25rem,5vw,4rem)] leading-[1.02]">
            Sixteen hours in the kitchen
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => nudge(-1)}
            aria-label="Previous clip"
            className="size-11 border border-paper/30 text-lg transition-colors hover:bg-paper hover:text-ink"
          >
            &larr;
          </button>
          <button
            type="button"
            onClick={() => nudge(1)}
            aria-label="Next clip"
            className="size-11 border border-paper/30 text-lg transition-colors hover:bg-paper hover:text-ink"
          >
            &rarr;
          </button>
        </div>
      </div>

      <ol
        ref={track}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 md:scroll-px-[max(1.25rem,calc((100vw_-_78rem)/2))] md:px-[max(1.25rem,calc((100vw_-_78rem)/2))]"
      >
        {kitchenDay.map((m) => (
          <li key={m.time} className="w-[78vw] max-w-[360px] shrink-0 snap-start">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink-2">
              <LazyVideo
                src={m.video.src}
                poster={m.video.poster}
                className="size-full object-cover"
              />
            </div>
            <div className="mt-4 flex items-baseline gap-4 border-t border-paper/20 pt-4">
              <span className="font-display text-2xl tabular-nums text-paper">{m.time}</span>
              <span className="text-[0.9375rem]">{m.title}</span>
            </div>
            <p className="mt-2 text-[0.9375rem] text-paper/60">{m.note}</p>
          </li>
        ))}
        <li aria-hidden className="w-px shrink-0" />
      </ol>
    </section>
  );
}
