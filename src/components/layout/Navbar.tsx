"use client";

import { useEffect, useState } from "react";

const links = [
  { label: "Kitchen", href: "#kitchen" },
  { label: "Menu", href: "#menu" },
  { label: "Photos", href: "#photos" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const light = !solid && !open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        light ? "text-paper" : "border-b border-line bg-paper text-ink"
      }`}
    >
      <div className="wrap flex h-16 items-center justify-between">
        <a href="#top" className="font-display text-2xl leading-none">
          Flavora
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 text-[0.9375rem] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="opacity-80 transition-opacity hover:opacity-100">
              {l.label}
            </a>
          ))}
          <a
            href="#visit"
            className={`border px-4 py-2 transition-colors ${
              light
                ? "border-paper/60 hover:bg-paper hover:text-ink"
                : "border-ink hover:bg-ink hover:text-paper"
            }`}
          >
            Book a table
          </a>
        </nav>

        <button
          type="button"
          className="text-[0.9375rem] md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="wrap grid pb-6 md:hidden">
          {[...links, { label: "Book a table", href: "#visit" }].map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line py-3 font-display text-2xl"
            >
              {l.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
