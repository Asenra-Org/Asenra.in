import type { LucideIcon } from "lucide-react";
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  CalendarCheck,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Dumbbell,
  Flame,
  GraduationCap,
  LayoutGrid,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { DemoInquiryForm } from "./DemoInquiryForm";

export type DemoTheme = "stone" | "carbon" | "clinical" | "botanical" | "ivory";

export type DemoIconName =
  | "award"
  | "book"
  | "calendar"
  | "clipboard"
  | "clock"
  | "compass"
  | "dumbbell"
  | "flame"
  | "graduation"
  | "grid"
  | "leaf"
  | "ruler"
  | "shield"
  | "sparkles"
  | "stethoscope"
  | "users"
  | "utensils";

const ICON_MAP: Record<DemoIconName, LucideIcon> = {
  award: Award,
  book: BookOpenCheck,
  calendar: CalendarCheck,
  clipboard: ClipboardCheck,
  clock: Clock,
  compass: Compass,
  dumbbell: Dumbbell,
  flame: Flame,
  graduation: GraduationCap,
  grid: LayoutGrid,
  leaf: Leaf,
  ruler: Ruler,
  shield: ShieldCheck,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  users: Users,
  utensils: UtensilsCrossed,
};

interface ThemeTokens {
  page: string;
  bodyFont: string;
  headingFont: string;
  header: string;
  brandTitle: string;
  brandSub: string;
  navText: string;
  navHover: string;
  primaryBtn: string;
  secondaryBtn: string;
  heroSection: string;
  heroGlow: string;
  pill: string;
  pillIcon: string;
  accentText: string;
  bodyText: string;
  mutedText: string;
  border: string;
  cardBg: string;
  altSectionBg: string;
  surfaceBg: string;
  iconBox: string;
  addressPill: string;
}

const THEME_TOKENS: Record<DemoTheme, ThemeTokens> = {
  clinical: {
    page: "bg-[#F5FAF9] text-[#0F2926] selection:bg-[#0D9488] selection:text-white",
    bodyFont: "var(--font-demo-jakarta), sans-serif",
    headingFont: "var(--font-demo-serif), serif",
    header: "border-[#CBE0DB] bg-[#F5FAF9]/92",
    brandTitle: "text-[#0F2926]",
    brandSub: "text-[#0D9488]",
    navText: "text-[#355A55]",
    navHover: "hover:text-[#0F2926]",
    primaryBtn: "bg-[#0F2926] text-white hover:bg-[#0D9488]",
    secondaryBtn:
      "border border-[#B7D6CE] bg-white text-[#0F2926] hover:bg-[#E7F4F1]",
    heroSection: "border-[#CBE0DB]",
    heroGlow:
      "bg-[radial-gradient(circle_at_top_left,_rgba(13,148,136,0.12),_transparent_55%)]",
    pill: "border-[#CBE0DB] bg-white text-[#284743]",
    pillIcon: "fill-[#0D9488] text-[#0D9488]",
    accentText: "text-[#0D9488]",
    bodyText: "text-[#355A55]",
    mutedText: "text-[#4D6D68]",
    border: "border-[#CBE0DB]",
    cardBg: "border-[#CBE0DB] bg-white",
    altSectionBg: "bg-white",
    surfaceBg: "border-[#D8E7E3] bg-[#F5FAF9]",
    iconBox: "bg-[#0D9488]/15 text-[#0D9488]",
    addressPill: "border-[#CBE0DB] bg-[#EBF7F4] text-[#284743]",
  },
  botanical: {
    page: "bg-[#0E1611] text-[#F5EFE6] selection:bg-[#C89B54] selection:text-[#111A14]",
    bodyFont: "var(--font-demo-jakarta), sans-serif",
    headingFont: "var(--font-demo-serif), serif",
    header: "border-[#C89B54]/20 bg-[#0E1611]/92",
    brandTitle: "text-[#F5EFE6]",
    brandSub: "text-[#C89B54]",
    navText: "text-[#B6C4B8]",
    navHover: "hover:text-[#F5EFE6]",
    primaryBtn: "bg-[#C89B54] text-[#111A14] hover:bg-[#D9B170]",
    secondaryBtn:
      "border border-[#2D4234] bg-[#17231B] text-[#F5EFE6] hover:border-[#C89B54]/60",
    heroSection: "border-[#C89B54]/20",
    heroGlow:
      "bg-[radial-gradient(circle_at_top_right,_rgba(200,155,84,0.14),_transparent_55%)]",
    pill: "border-[#2D4234] bg-[#17231B] text-[#E6DEC8]",
    pillIcon: "fill-[#C89B54] text-[#C89B54]",
    accentText: "text-[#C89B54]",
    bodyText: "text-[#C9D3CA]",
    mutedText: "text-[#9FB0A2]",
    border: "border-[#24362A]",
    cardBg: "border-[#24362A] bg-[#17231B]",
    altSectionBg: "bg-[#131D16]",
    surfaceBg: "border-[#24362A] bg-[#0E1611]",
    iconBox: "bg-[#C89B54]/15 text-[#C89B54]",
    addressPill: "border-[#C89B54]/25 bg-[#0E1611] text-[#E6DEC8]",
  },
  stone: {
    page: "bg-[#FAF8F5] text-[#181615] selection:bg-[#A47E4F] selection:text-white",
    bodyFont: "var(--font-demo-jakarta), sans-serif",
    headingFont: "var(--font-demo-serif), serif",
    header: "border-[#E5DFD5] bg-[#FAF8F5]/92",
    brandTitle: "text-[#181615]",
    brandSub: "text-[#A47E4F]",
    navText: "text-[#5C544B]",
    navHover: "hover:text-[#181615]",
    primaryBtn: "bg-[#181615] text-[#F7F4EF] hover:bg-[#A47E4F] hover:text-white",
    secondaryBtn:
      "border border-[#DDD5C9] bg-white text-[#181615] hover:bg-[#F3EFE8]",
    heroSection: "border-[#E5DFD5]",
    heroGlow:
      "bg-[radial-gradient(circle_at_top_left,_rgba(164,126,79,0.12),_transparent_55%)]",
    pill: "border-[#E5DFD5] bg-white text-[#5C544B]",
    pillIcon: "fill-[#A47E4F] text-[#A47E4F]",
    accentText: "text-[#A47E4F]",
    bodyText: "text-[#4D453D]",
    mutedText: "text-[#6E655B]",
    border: "border-[#E5DFD5]",
    cardBg: "border-[#E5DFD5] bg-white",
    altSectionBg: "bg-white",
    surfaceBg: "border-[#E5DFD5] bg-[#FAF8F5]",
    iconBox: "bg-[#A47E4F]/15 text-[#A47E4F]",
    addressPill: "border-[#E5DFD5] bg-[#F3EFE8] text-[#4D453D]",
  },
  carbon: {
    page: "bg-[#090A0C] text-zinc-100 selection:bg-[#FF5A1F] selection:text-white",
    bodyFont: "var(--font-demo-sans), sans-serif",
    headingFont: "var(--font-demo-display), sans-serif",
    header: "border-white/10 bg-[#090A0C]/92",
    brandTitle: "text-white",
    brandSub: "text-[#FF5A1F]",
    navText: "text-zinc-400",
    navHover: "hover:text-white",
    primaryBtn: "bg-[#FF5A1F] text-white hover:bg-[#FF7340]",
    secondaryBtn:
      "border border-white/15 bg-[#121419] text-white hover:border-[#FF5A1F]/60",
    heroSection: "border-white/10",
    heroGlow:
      "bg-[radial-gradient(circle_at_top_left,_rgba(255,90,31,0.15),_transparent_55%)]",
    pill: "border-white/15 bg-[#121419] text-zinc-300",
    pillIcon: "fill-[#FF5A1F] text-[#FF5A1F]",
    accentText: "text-[#FF5A1F]",
    bodyText: "text-zinc-300",
    mutedText: "text-zinc-400",
    border: "border-white/10",
    cardBg: "border-white/10 bg-[#121419]",
    altSectionBg: "bg-[#0E1015]",
    surfaceBg: "border-white/10 bg-[#090A0C]",
    iconBox: "bg-[#FF5A1F]/15 text-[#FF5A1F]",
    addressPill: "border-white/10 bg-[#090A0C] text-zinc-300",
  },
  ivory: {
    page: "bg-[#FFFDF8] text-[#1E293B] selection:bg-[#D97706] selection:text-white",
    bodyFont: "var(--font-demo-jakarta), sans-serif",
    headingFont: "var(--font-demo-serif), serif",
    header: "border-[#E7DEC8] bg-[#FFFDF8]/92",
    brandTitle: "text-[#1E293B]",
    brandSub: "text-[#B45309]",
    navText: "text-[#475569]",
    navHover: "hover:text-[#1E293B]",
    primaryBtn: "bg-[#1E293B] text-white hover:bg-[#D97706]",
    secondaryBtn:
      "border border-[#E2D6BC] bg-white text-[#1E293B] hover:bg-[#FEF8EC]",
    heroSection: "border-[#E7DEC8]",
    heroGlow:
      "bg-[radial-gradient(circle_at_top_left,_rgba(217,119,6,0.11),_transparent_55%)]",
    pill: "border-[#E7DEC8] bg-white text-[#334155]",
    pillIcon: "fill-[#D97706] text-[#D97706]",
    accentText: "text-[#B45309]",
    bodyText: "text-[#334155]",
    mutedText: "text-[#475569]",
    border: "border-[#E7DEC8]",
    cardBg: "border-[#E7DEC8] bg-white",
    altSectionBg: "bg-white",
    surfaceBg: "border-[#E7DEC8] bg-[#FFFDF8]",
    iconBox: "bg-[#D97706]/15 text-[#B45309]",
    addressPill: "border-[#E7DEC8] bg-[#FEF8EC] text-[#334155]",
  },
};

export interface DemoLandingData {
  theme: DemoTheme;
  businessName: string;
  taglineLocation: string;
  navServicesLabel: string;
  navContactLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  email?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  mapsUrl: string;
  address: string;
  hoursLabel: string;
  hoursLines: string[];
  heroBadge: string;
  heroTitleStart: string;
  heroTitleAccent: string;
  heroTitleEnd: string;
  heroDescription: string;
  heroPrimaryCta: string;
  metrics: { value: string; label: string }[];
  snapshotEyebrow: string;
  snapshotTitle: string;
  snapshotIcon: DemoIconName;
  snapshotItems: { title: string; meta: string }[];
  aboutEyebrow: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  servicesEyebrow: string;
  servicesHeading: string;
  services: { code: string; title: string; description: string }[];
  whyEyebrow: string;
  whyHeading: string;
  differentiators: {
    icon: DemoIconName;
    title: string;
    detail: string;
  }[];
  reviewsEyebrow: string;
  reviewsHeading: string;
  reviewsBadge: string;
  reviews: { category: string; quote: string; source: string }[];
  contactEyebrow: string;
  contactHeading: string;
  contactDescription: string;
  addressLabel: string;
  formSubmitLabel: string;
  formServiceOptions: string[];
  footerLine: string;
}

/**
 * Shared standalone homepage preview renderer for daily ASENRA lead demos.
 */
export function DemoLandingPage({ data }: { data: DemoLandingData }) {
  const t = THEME_TOKENS[data.theme];
  const SnapshotIcon = ICON_MAP[data.snapshotIcon];

  return (
    <div
      className={`min-h-screen antialiased ${t.page}`}
      style={{ fontFamily: t.bodyFont }}
    >
      {/* Header */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md ${t.header}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className={`text-2xl font-semibold tracking-tight ${t.brandTitle}`}
              style={{ fontFamily: t.headingFont }}
            >
              {data.businessName}
            </span>
            <span
              className={`text-[10px] uppercase tracking-[0.22em] ${t.brandSub}`}
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              {data.taglineLocation}
            </span>
          </a>

          <nav
            className={`hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] md:flex ${t.navText}`}
          >
            <a href="#about" className={`transition-colors ${t.navHover}`}>
              About
            </a>
            <a href="#services" className={`transition-colors ${t.navHover}`}>
              {data.navServicesLabel}
            </a>
            <a href="#why-us" className={`transition-colors ${t.navHover}`}>
              Why Us
            </a>
            <a href="#reviews" className={`transition-colors ${t.navHover}`}>
              Reviews
            </a>
            <a href="#contact" className={`transition-colors ${t.navHover}`}>
              {data.navContactLabel}
            </a>
          </nav>

          <a
            href={`tel:${data.phoneHref}`}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors ${t.primaryBtn}`}
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{data.phoneDisplay}</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className={`relative overflow-hidden border-b ${t.heroSection}`}>
        <div className={`pointer-events-none absolute inset-0 ${t.heroGlow}`} />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="flex flex-col justify-center lg:col-span-7">
            <div
              className={`mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border px-4 py-1.5 text-xs font-medium ${t.pill}`}
            >
              <Star className={`h-3.5 w-3.5 ${t.pillIcon}`} />
              <span>{data.heroBadge}</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight sm:text-6xl"
              style={{ fontFamily: t.headingFont }}
            >
              {data.heroTitleStart}{" "}
              <span className={`italic ${t.accentText}`}>{data.heroTitleAccent}</span>{" "}
              {data.heroTitleEnd}
            </h1>

            <p className={`mt-6 max-w-2xl text-base leading-relaxed sm:text-lg ${t.bodyText}`}>
              {data.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className={`inline-flex items-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-colors ${t.primaryBtn}`}
              >
                <span>{data.heroPrimaryCta}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={`tel:${data.phoneHref}`}
                className={`inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-colors ${t.secondaryBtn}`}
              >
                <Phone className={`h-4 w-4 ${t.accentText}`} />
                <span>Call {data.phoneDisplay}</span>
              </a>
            </div>

            <div className={`mt-12 grid max-w-xl grid-cols-3 gap-6 border-t pt-8 ${t.border}`}>
              {data.metrics.map((metric) => (
                <div key={metric.label}>
                  <p
                    className="text-2xl font-semibold sm:text-3xl"
                    style={{ fontFamily: t.headingFont }}
                  >
                    {metric.value}
                  </p>
                  <p className={`mt-1 text-xs uppercase tracking-wider ${t.mutedText}`}>
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center lg:col-span-5">
            <div className={`w-full rounded-3xl border p-8 shadow-sm ${t.cardBg}`}>
              <div className={`flex items-center justify-between border-b pb-5 ${t.border}`}>
                <div>
                  <p
                    className={`text-xs uppercase tracking-[0.2em] ${t.accentText}`}
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {data.snapshotEyebrow}
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold"
                    style={{ fontFamily: t.headingFont }}
                  >
                    {data.snapshotTitle}
                  </h2>
                </div>
                <SnapshotIcon className={`h-6 w-6 ${t.accentText}`} />
              </div>

              <div className="mt-6 space-y-4">
                {data.snapshotItems.map((item) => (
                  <div
                    key={item.title}
                    className={`flex items-start gap-3.5 rounded-2xl border px-4 py-3.5 ${t.surfaceBg}`}
                  >
                    <CheckCircle2 className={`mt-0.5 h-5 w-5 shrink-0 ${t.accentText}`} />
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p className={`mt-0.5 text-xs ${t.mutedText}`}>{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={`mt-6 rounded-2xl border p-4 text-xs leading-relaxed ${t.addressPill}`}>
                {data.address}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`border-b py-20 md:py-24 ${t.border} ${t.altSectionBg}`}>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${t.accentText}`}
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              {data.aboutEyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ fontFamily: t.headingFont }}
            >
              {data.aboutHeading}
            </h2>
          </div>

          <div className={`space-y-5 text-base leading-relaxed lg:col-span-7 ${t.bodyText}`}>
            {data.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`border-b py-20 md:py-24 ${t.border}`}>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${t.accentText}`}
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              {data.servicesEyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ fontFamily: t.headingFont }}
            >
              {data.servicesHeading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.services.map((service) => (
              <div
                key={service.code}
                className={`rounded-2xl border p-7 transition-colors ${t.cardBg}`}
              >
                <span
                  className={`text-xs font-semibold ${t.accentText}`}
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{service.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold"
                  style={{ fontFamily: t.headingFont }}
                >
                  {service.title}
                </h3>
                <p className={`mt-3 text-sm leading-relaxed ${t.mutedText}`}>
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className={`border-b py-20 md:py-24 ${t.border} ${t.altSectionBg}`}>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${t.accentText}`}
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              {data.whyEyebrow}
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ fontFamily: t.headingFont }}
            >
              {data.whyHeading}
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {data.differentiators.map((item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div
                  key={item.title}
                  className={`flex gap-5 rounded-2xl border p-7 ${t.surfaceBg}`}
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${t.iconBox}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold"
                      style={{ fontFamily: t.headingFont }}
                    >
                      {item.title}
                    </h3>
                    <p className={`mt-2 text-sm leading-relaxed ${t.mutedText}`}>
                      {item.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className={`border-b py-20 md:py-24 ${t.border}`}>
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className={`text-xs font-semibold uppercase tracking-[0.22em] ${t.accentText}`}
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                {data.reviewsEyebrow}
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl"
                style={{ fontFamily: t.headingFont }}
              >
                {data.reviewsHeading}
              </h2>
            </div>
            <div
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold ${t.cardBg}`}
            >
              <Star className={`h-4 w-4 ${t.pillIcon}`} />
              <span>{data.reviewsBadge}</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {data.reviews.map((review) => (
              <div
                key={review.category}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${t.cardBg}`}
              >
                <div>
                  <p
                    className={`text-xs font-semibold uppercase tracking-wider ${t.accentText}`}
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {review.category}
                  </p>
                  <p className={`mt-4 text-sm leading-relaxed ${t.bodyText}`}>
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className={`mt-6 border-t pt-4 text-xs font-medium ${t.border} ${t.mutedText}`}>
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 md:py-24 ${t.altSectionBg}`}>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <p
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${t.accentText}`}
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              {data.contactEyebrow}
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight sm:text-4xl"
              style={{ fontFamily: t.headingFont }}
            >
              {data.contactHeading}
            </h2>
            <p className={`text-sm leading-relaxed ${t.mutedText}`}>
              {data.contactDescription}
            </p>

            <div className="space-y-4 pt-2">
              <div className={`flex items-start gap-3.5 rounded-2xl border p-4 ${t.surfaceBg}`}>
                <MapPin className={`mt-0.5 h-5 w-5 shrink-0 ${t.accentText}`} />
                <div className="text-sm">
                  <p className="font-semibold">{data.addressLabel}</p>
                  <p className={`mt-1 leading-relaxed ${t.mutedText}`}>{data.address}</p>
                </div>
              </div>

              <div className={`flex items-start gap-3.5 rounded-2xl border p-4 ${t.surfaceBg}`}>
                <Clock className={`mt-0.5 h-5 w-5 shrink-0 ${t.accentText}`} />
                <div className="text-sm">
                  <p className="font-semibold">{data.hoursLabel}</p>
                  {data.hoursLines.map((line) => (
                    <p key={line} className={`mt-1 ${t.mutedText}`}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              {data.email ? (
                <div className={`flex items-start gap-3.5 rounded-2xl border p-4 ${t.surfaceBg}`}>
                  <Mail className={`mt-0.5 h-5 w-5 shrink-0 ${t.accentText}`} />
                  <div className="text-sm">
                    <p className="font-semibold">Direct Email</p>
                    <a
                      href={`mailto:${data.email}`}
                      className={`mt-1 block underline underline-offset-4 ${t.mutedText}`}
                    >
                      {data.email}
                    </a>
                  </div>
                </div>
              ) : null}

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`tel:${data.phoneHref}`}
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${t.primaryBtn}`}
                >
                  <Phone className="h-4 w-4" />
                  <span>{data.phoneDisplay}</span>
                </a>
                <a
                  href={data.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${t.secondaryBtn}`}
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                {data.instagramUrl && data.instagramHandle ? (
                  <a
                    href={data.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold uppercase tracking-wider transition-colors ${t.secondaryBtn}`}
                  >
                    <span>Instagram ({data.instagramHandle})</span>
                    <ArrowUpRight className={`h-4 w-4 ${t.accentText}`} />
                  </a>
                ) : null}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName={data.businessName}
              phone={data.phoneDisplay}
              submitLabel={data.formSubmitLabel}
              serviceOptions={data.formServiceOptions}
              theme={data.theme}
            />
          </div>
        </div>
      </section>

      <footer className={`border-t py-8 text-center text-xs ${t.border} ${t.mutedText}`}>
        <p>{data.footerLine}</p>
      </footer>
    </div>
  );
}
