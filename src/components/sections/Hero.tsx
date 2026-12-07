import LazyVideo from "@/components/ui/LazyVideo";
import { heroVideo, restaurant } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="relative h-[100svh] min-h-[560px] overflow-hidden bg-ink text-paper">
      <LazyVideo
        eager
        src={heroVideo.src}
        poster={heroVideo.poster}
        className="absolute inset-0 size-full object-cover"
      />
      {/* Bottom shade only, so the footage stays bright up top. */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />

      <div className="wrap relative flex h-full flex-col justify-end pb-10 sm:pb-14">
        <h1 className="max-w-[14ch] font-display text-[clamp(2.75rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.01em]">
          Fire, rice, and whatever the market had.
        </h1>

        <div className="mt-8 flex flex-col gap-6 border-t border-paper/30 pt-5 text-[0.9375rem] sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-paper/85">
            A small kitchen on Galle Road. Charcoal grill, a wood oven and a rice &amp; curry lunch
            that sells out most days by two.
          </p>
          <div className="flex gap-8 text-paper/85">
            <p>
              {restaurant.address[0]}
              <br />
              {restaurant.address[1]}
            </p>
            <p>
              Tue – Sun
              <br />
              <a href="#visit" className="link text-paper">
                Book a table
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
