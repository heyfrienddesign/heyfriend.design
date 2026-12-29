"use client";

import { useState } from "react";
import { NAV_LINKS } from "@/lib/content";
import { QuoteButton } from "@/components/QuoteButton";
import { SmileMark } from "@/components/SmileMark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5 text-ink">
          <SmileMark className="h-9 w-9 text-orange" />
          <span className="display text-2xl leading-none sm:text-[1.7rem]">
            Hey Friend
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-[0.14em] text-ink-soft transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <QuoteButton>Get a Free Quote</QuoteButton>
        </nav>

        <button
          type="button"
          className="border-2 border-ink px-3 py-2 text-xs font-semibold uppercase tracking-widest md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open ? (
        <nav
          id="mobile-nav"
          className="border-t-2 border-ink px-4 py-4 md:hidden"
          aria-label="Mobile"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-base font-semibold uppercase tracking-[0.12em]"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <QuoteButton className="mt-2 w-full">Get a Free Quote</QuoteButton>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
