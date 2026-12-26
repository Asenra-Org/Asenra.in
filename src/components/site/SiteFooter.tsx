import Image from "next/image";
import Link from "next/link";
import { site } from "./site";
import { CtaGlass, CtaPrimary, Em } from "./ui";

const links = [
  { label: "Services", href: "/#work" },
  { label: "Process", href: "/#process" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Client Portal", href: "/portal" },
] as const;

/**
 * Footer. With `reveal` (the homepage) it is fixed to the bottom 80vh of the
 * viewport underneath <main>; the page's rounded FAQ curtain scrolls away
 * over an equal-height spacer to uncover it. Without it (legal pages) it sits
 * in normal flow.
 */
export function SiteFooter({ reveal = true }: { reveal?: boolean }) {
  return (
    <footer
      className={
        reveal
          ? "fixed inset-x-0 bottom-0 z-[1] flex h-[80vh] min-h-[540px] flex-col justify-end overflow-hidden bg-canvas"
          : "relative overflow-hidden bg-canvas"
      }
    >
      {/* Silk backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 [mask-image:linear-gradient(rgba(0,0,0,0)_0%,rgba(0,0,0,0.5)_30%,rgba(0,0,0,0.5)_60%,rgba(0,0,0,0)_90%)]">
          <video
            src="/videos/footer-silk.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/limitless-hero-fluid.jpg"
            className="video-tint h-full w-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(to_top,#0a0a0a_0%,transparent_60%)]" />
      </div>

      <div
        className={`relative mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 pb-10 text-center ${
          reveal ? "h-full justify-between pt-[clamp(96px,14vh,160px)]" : "pt-[140px]"
        }`}
      >
        <div className="flex flex-col items-center">
          <h2 className="display text-[clamp(2.75rem,6.9vw,6.25rem)]">
            Are you <Em>ready?</Em>
          </h2>
          <p className="mt-5 max-w-[520px] text-[17px] text-muted md:text-[18px]">
            Tell us what you&apos;re building. Fixed quote in 24 hours, live in days.
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <CtaPrimary />
            <CtaGlass />
          </div>
        </div>

        <div
          className={`flex w-full flex-col items-center gap-6 border-t border-line pt-8 md:flex-row md:justify-between ${
            reveal ? "" : "mt-[120px]"
          }`}
        >
          <nav aria-label="Footer">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-[14px] text-muted transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="flex items-center gap-2 text-[14px] text-muted">
            Built by
            <Image src="/brand-mark.png" alt="" width={229} height={203} className="h-3.5 w-auto" />
            <span className="text-ink">Asenra</span>
            <span aria-hidden>·</span>
            {site.region}
          </p>
        </div>
      </div>
    </footer>
  );
}
