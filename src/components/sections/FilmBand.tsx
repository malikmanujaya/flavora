import LazyVideo from "@/components/ui/LazyVideo";
import { filmBand } from "@/data/site";

export default function FilmBand() {
  return (
    <section className="relative h-[80svh] min-h-[480px] overflow-hidden bg-ink text-paper">
      <LazyVideo
        src={filmBand.src}
        poster={filmBand.poster}
        className="absolute inset-0 size-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <figure className="wrap relative flex h-full flex-col justify-center">
        <blockquote className="max-w-[20ch] font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.08]">
          &ldquo;If it&rsquo;s not good enough for staff lunch, it doesn&rsquo;t go on the menu.&rdquo;
        </blockquote>
        <figcaption className="mt-6 text-[0.9375rem] text-paper/75">Ruwan Perera, head chef</figcaption>
      </figure>
    </section>
  );
}
