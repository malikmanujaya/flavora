import { codeMithuru, restaurant } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="wrap grid gap-10 py-16 text-[0.9375rem] md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">Flavora</p>
          <p className="mt-3 max-w-xs text-paper/60">
            {restaurant.address.join(", ")}. Closed Mondays.
          </p>
        </div>
        <div>
          <p className="mb-3 text-paper/50">Elsewhere</p>
          <ul className="space-y-1.5">
            <li>
              <a href="#top" className="link">Instagram</a>
            </li>
            <li>
              <a href="#top" className="link">Google Maps</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-paper/50">Want a site like this?</p>
          <p>
            Designed and built by{" "}
            <a href={codeMithuru.whatsapp} target="_blank" rel="noreferrer" className="link">
              CodeMithuru
            </a>
            .
          </p>
          <ul className="mt-2 space-y-1 text-paper/60">
            <li>
              <a href={codeMithuru.whatsapp} target="_blank" rel="noreferrer" className="hover:text-paper">
                WhatsApp {codeMithuru.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${codeMithuru.email}`} className="hover:text-paper">
                {codeMithuru.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Wordmark sized to the container width, so it lines up with the columns above at any screen size. */}
      <div className="wrap @container pb-6">
        <p
          aria-hidden
          className="select-none whitespace-nowrap font-display text-[25.8cqw] leading-[0.85] text-paper/[0.07]"
        >
          Flavora
        </p>
      </div>

      <div className="border-t border-paper/15">
        <div className="wrap flex items-center justify-between gap-4 py-5 text-[0.8125rem] text-paper/50">
          <p>&copy; {new Date().getFullYear()} Flavora. All rights reserved.</p>
          <a href="#top" className="transition-colors hover:text-paper">
            Back to top &uarr;
          </a>
        </div>
      </div>
    </footer>
  );
}
