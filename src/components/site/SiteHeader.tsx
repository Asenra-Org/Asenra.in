"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { nav } from "./site";

function Brand() {
  return (
    <Link
      href="/"
      aria-label="Asenra home"
      className="inline-flex items-center gap-2 transition-opacity hover:opacity-80"
    >
      <Image
        src="/brand-mark.png"
        alt=""
        width={229}
        height={203}
        priority
        className="h-[18px] w-auto"
      />
      <span className="text-[18px] font-medium tracking-[-0.04em] text-ink">
        Asen<span className="text-[rgba(252,252,250,0.5)]">ra</span>
      </span>
    </Link>
  );
}

const bookCall =
  "cta-primary inline-flex h-9 items-center justify-center whitespace-nowrap rounded-[999px] px-4 text-[14px] font-medium transition-[filter] hover:brightness-110";

/**
 * Floating glass pill navigation. Centred and compact on desktop; a full-width
 * bar with a drop-down drawer on mobile.
 */
export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:pt-5">
      {/* Desktop pill */}
      <div className="glass mx-auto hidden w-fit items-center gap-8 rounded-[999px] border border-line py-1.5 pl-5 pr-1.5 md:flex">
        <Brand />
        <nav aria-label="Primary">
          <ul className="flex items-center gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[14px] text-muted transition-colors hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link href="/#contact" className={bookCall}>
          Book a call
        </Link>
      </div>

      {/* Mobile bar + drawer */}
      <div className="glass overflow-hidden rounded-[24px] border border-line md:hidden">
        <div className="flex h-14 items-center justify-between pl-4 pr-2">
          <Brand />
          <div className="flex items-center gap-2">
            <Link href="/#contact" className={bookCall}>
              Book a call
            </Link>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="grid size-9 place-items-center rounded-full text-ink"
            >
              <span className="relative block h-3 w-4">
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                    open ? "top-[5px] rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute left-0 h-[1.5px] w-4 bg-current transition-transform duration-300 ${
                    open ? "top-[5px] -rotate-45" : "top-[10px]"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          hidden={!open}
          className="border-t border-line px-4 pb-4 pt-2"
        >
          <ul>
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[17px] text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
