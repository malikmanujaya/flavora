import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

export default function Intro() {
  return (
    <section className="wrap grid gap-12 py-24 md:grid-cols-12 md:gap-8 md:py-36">
      <Reveal className="md:col-span-7 md:pr-8">
        <p className="label mb-6">Since 2019</p>
        <p className="font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.15]">
          We started with one grill and a borrowed rice cooker. The menu still changes when the
          fish market does, and the curry is still made the way Ruwan&rsquo;s aunt taught him
          &mdash; <span className="text-chili">slowly, and with too much garlic.</span>
        </p>
        <div className="mt-10 grid max-w-lg gap-6 text-muted sm:grid-cols-2">
          <p>
            Vegetables come from two farms outside Nuwara Eliya. Seafood is bought at Peliyagoda
            every morning except Monday, which is why we&rsquo;re closed on Monday.
          </p>
          <p>
            Forty seats inside, twelve on the verandah. Walk-ins are welcome at lunch. Dinner gets
            busy, so book if you can.
          </p>
        </div>
      </Reveal>

      <div className="relative md:col-span-5">
        <Reveal className="relative aspect-[4/5] w-full overflow-hidden">
          <Image
            src="/images/chef.webp"
            alt="Chef plating under copper heat lamps"
            fill
            sizes="(min-width: 768px) 40vw, 100vw"
            className="object-cover"
          />
        </Reveal>
        <p className="label mt-3">Ruwan, head chef, at the pass.</p>
        <Reveal
          delay={150}
          className="relative -mt-24 ml-auto hidden aspect-[3/2] w-2/3 overflow-hidden border-8 border-paper md:-mr-10 md:block"
        >
          <Image
            src="/images/interior-main.webp"
            alt="Plates and wine glasses on a candlelit table"
            fill
            sizes="25vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}
