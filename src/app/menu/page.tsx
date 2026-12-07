import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { menu, price, restaurant } from "@/data/site";

export const metadata: Metadata = {
  title: "Menu — Flavora",
  description: "Tonight's menu at Flavora, Galle Road, Colombo 03.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** The page a table QR code opens: a phone-first menu, nothing else. */
export default async function PhoneMenu({
  searchParams,
}: {
  searchParams: Promise<{ table?: string }>;
}) {
  const { table } = await searchParams;
  const tableNo = table && /^\d{1,3}$/.test(table) ? table : null;

  return (
    <div className="mx-auto min-h-svh max-w-xl">
      <header className="px-5 pb-6 pt-8">
        <div className="flex items-baseline justify-between">
          <Link href="/" className="font-display text-3xl">
            Flavora
          </Link>
          {tableNo && <span className="label">Table {tableNo}</span>}
        </div>
        <p className="mt-3 text-[0.9375rem] text-muted">
          Prices in rupees, service not included. (v) vegetarian. Order with your server whenever
          you&rsquo;re ready.
        </p>
      </header>

      <nav
        aria-label="Menu sections"
        className="no-scrollbar sticky top-0 z-10 flex gap-2 overflow-x-auto border-y border-line bg-paper px-5 py-3"
      >
        {menu.map((g) => (
          <a
            key={g.title}
            href={`#${slug(g.title)}`}
            className="shrink-0 border border-line px-3 py-1.5 text-sm transition-colors hover:border-ink"
          >
            {g.title}
          </a>
        ))}
      </nav>

      <main className="px-5">
        {menu.map((group) => (
          <section key={group.title} id={slug(group.title)} className="scroll-mt-16 pt-10">
            <h2 className="font-display text-3xl">{group.title}</h2>
            {group.blurb && <p className="label mt-1">{group.blurb}</p>}
            <ul className="mt-5 divide-y divide-line border-t border-line">
              {group.items.map((item) => (
                <li key={item.name} className="flex gap-4 py-4">
                  {item.image && (
                    <div className="relative size-16 shrink-0 overflow-hidden bg-paper-2">
                      <Image src={item.image} alt="" fill sizes="64px" className="object-cover" />
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-medium">
                        {item.name}
                        {item.veg && <span className="ml-1.5 text-sm font-normal text-muted">(v)</span>}
                      </span>
                      <span className="shrink-0 tabular-nums">{price(item.price)}</span>
                    </div>
                    <p className="text-[0.9375rem] text-muted">{item.note}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <p className="mt-10 border-t border-line pt-6 text-[0.9375rem] text-muted">
          Allergies? Tell whoever&rsquo;s serving you. Most things can be made without nuts or dairy.
        </p>
      </main>

      <footer className="mt-12 bg-ink px-5 py-10 text-[0.9375rem] text-paper">
        <p className="font-display text-2xl">Flavora</p>
        <p className="mt-2 text-paper/60">
          {restaurant.address.join(", ")} · {restaurant.phone}
        </p>
        <Link href="/" className="link mt-6 inline-block">
          Visit our website
        </Link>
      </footer>
    </div>
  );
}
