import Link from "next/link";
import { Reveal } from "./Motion";

/** Instrument Serif italic emphasis inside a Satoshi display line. */
export function Em({ children }: { children: React.ReactNode }) {
  return <span className="serif italic">{children}</span>;
}

/**
 * The "Limitless" wordmark signature applied to Asenra:
 * A (upright) · s (italic) · en (upright) · ra (50% ink), all Instrument Serif.
 */
export function AsenraSerif() {
  return (
    <span className="serif whitespace-nowrap">
      A<span className="italic">s</span>en
      <span className="text-[rgba(252,252,250,0.5)]">ra</span>
    </span>
  );
}

/** Small pill label above each section heading. */
export function Badge({ children }: { children: React.ReactNode }) {
  return (
    <p className="glass inline-flex items-center rounded-[50px] border border-line px-4 py-1.5 text-[14px] text-ink">
      {children}
    </p>
  );
}

export function SectionHeading({
  badge,
  title,
  intro,
  className = "",
}: {
  badge: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto flex max-w-[760px] flex-col items-center text-center ${className}`}>
      <Reveal>
        <Badge>{badge}</Badge>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="display mt-6 text-[clamp(2.25rem,4.86vw,4.375rem)] text-balance">{title}</h2>
      </Reveal>
      {intro ? (
        <Reveal delay={0.16}>
          <p className="mt-5 max-w-[560px] text-[17px] leading-[1.5] text-muted text-pretty md:text-[18px]">
            {intro}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}

const ctaBase =
  "inline-flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-[999px] px-6 text-[15px] font-medium tracking-[-0.02em] transition-[filter,transform] duration-200 hover:brightness-110 active:scale-[0.98]";

export function CtaPrimary({
  href = "/#contact",
  children = "Book a call",
  className = "",
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${ctaBase} cta-primary ${className}`}>
      {children}
    </Link>
  );
}

export function CtaGlass({
  href = "/#pricing",
  children = "See plans",
  className = "",
}: {
  href?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${ctaBase} cta-glass hover:bg-[rgba(30,30,30,0.6)] ${className}`}>
      {children}
    </Link>
  );
}

/* -------------------------------------------------------------------
   Icons — thin 1.5px strokes, currentColor
---------------------------------------------------------------------- */

type IconProps = { className?: string };

function Stroke({ className = "size-6", children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {children}
    </svg>
  );
}

export const Icon = {
  Scope: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M9 3h6l1 2h3v16H5V5h3z" />
      <path d="M9 11h6M9 15h4" />
    </Stroke>
  ),
  Bolt: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
    </Stroke>
  ),
  Rocket: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M5 15c-1.5 1.5-2 5-2 5s3.5-.5 5-2" />
      <path d="M9 15l-3-3c1-4 5-9 13-9 0 8-5 12-9 13z" />
      <circle cx="14.5" cy="9.5" r="1.5" />
    </Stroke>
  ),
  Tag: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9z" />
      <circle cx="7.5" cy="7.5" r="1.5" />
    </Stroke>
  ),
  Gauge: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M4 17a8 8 0 1 1 16 0" />
      <path d="m12 17 4-5" />
    </Stroke>
  ),
  Dashboard: (p: IconProps) => (
    <Stroke {...p}>
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </Stroke>
  ),
  Search: (p: IconProps) => (
    <Stroke {...p}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </Stroke>
  ),
  Shield: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" />
      <path d="m9 12 2 2 4-4" />
    </Stroke>
  ),
  Key: (p: IconProps) => (
    <Stroke {...p}>
      <circle cx="8" cy="15" r="4" />
      <path d="m11 12 9-9M17 6l3 3M15 8l2 2" />
    </Stroke>
  ),
  Layers: (p: IconProps) => (
    <Stroke {...p}>
      <path d="m12 3 9 5-9 5-9-5z" />
      <path d="m3 13 9 5 9-5" />
    </Stroke>
  ),
  Wrench: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2z" />
    </Stroke>
  ),
  Calendar: (p: IconProps) => (
    <Stroke {...p}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </Stroke>
  ),
  Users: (p: IconProps) => (
    <Stroke {...p}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5" />
      <path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.8 3 2.5 3.5 5.2" />
    </Stroke>
  ),
  Code: (p: IconProps) => (
    <Stroke {...p}>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5" />
    </Stroke>
  ),
  Spark: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <circle cx="12" cy="12" r="2.5" />
    </Stroke>
  ),
  Chat: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M4 5h16v11H9l-5 4z" />
    </Stroke>
  ),
  Card: (p: IconProps) => (
    <Stroke {...p}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" />
      <path d="M2.5 10h19M6 15h4" />
    </Stroke>
  ),
  File: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4" />
    </Stroke>
  ),
  Files: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M8 3h7l4 4v11H8z" />
      <path d="M5 7v14h11" />
    </Stroke>
  ),
  Database: (p: IconProps) => (
    <Stroke {...p}>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
      <path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5" />
    </Stroke>
  ),
  Arrow: (p: IconProps) => (
    <Stroke {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </Stroke>
  ),
};

/** Solid 4-point sparkle used for checklist rows. */
export function Sparkle({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="currentColor" aria-hidden>
      <path d="M8 0c.5 4.2 3.8 7.5 8 8-4.2.5-7.5 3.8-8 8-.5-4.2-3.8-7.5-8-8 4.2-.5 7.5-3.8 8-8z" />
    </svg>
  );
}

export function Star({ className = "size-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor" aria-hidden>
      <path d="m10 1.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
    </svg>
  );
}

/** Seamless CSS marquee: renders children twice and slides -50%. */
export function Marquee({
  children,
  duration = 40,
  reverse = false,
  gap = 16,
  className = "",
  label,
  edgeFade = true,
}: {
  children: React.ReactNode;
  duration?: number;
  reverse?: boolean;
  gap?: number;
  className?: string;
  label?: string;
  /** Default 12% side fade; pass false to supply a custom mask via className. */
  edgeFade?: boolean;
}) {
  return (
    <div className={`marquee-row overflow-hidden ${edgeFade ? "edge-fade" : ""} ${className}`} aria-label={label} role={label ? "region" : undefined}>
      <div
        className={`marquee-track flex w-max ${reverse ? "animate-marquee-reverse" : "animate-marquee"}`}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        <div className="flex shrink-0" style={{ gap, paddingRight: gap }}>
          {children}
        </div>
        <div className="flex shrink-0" style={{ gap, paddingRight: gap }} aria-hidden inert>
          {children}
        </div>
      </div>
    </div>
  );
}
