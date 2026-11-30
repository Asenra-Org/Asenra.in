import type { Metadata } from "next";
import {
  ArrowUpRight,
  Coffee,
  Compass,
  Dice5,
  Gamepad2,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "The Board Game Cafe | Tabletop Gaming & Bistro in Himayatnagar, Hyderabad",
  description:
    "The Board Game Cafe on Old MLA Quarters Road, Himayatnagar, Hyderabad brings together hundreds of tabletop games, dedicated game gurus, and cafe dining.",
};

const SERVICES = [
  {
    code: "01",
    title: "Curated Board & Strategy Library",
    description:
      "From quick party favorites and Jenga stacks to deep multi-hour strategy and tabletop card games ready for every skill level.",
  },
  {
    code: "02",
    title: "In-House Game Gurus",
    description:
      "Friendly hosts help match your group with the right title, set up the board, and explain rules quickly so you jump straight into play.",
  },
  {
    code: "03",
    title: "Artisan Pizzas, Pastas & Fast Bites",
    description:
      "Hot continental and Indo-Chinese platters, loaded fries, pizzas, and pastas crafted to share effortlessly across the game table.",
  },
  {
    code: "04",
    title: "Thick Shakes, Coffee & Mocktails",
    description:
      "Freshly brewed coffees, signature milkshakes, coolers, and mocktails designed to fuel long evening tabletop sessions.",
  },
  {
    code: "05",
    title: "Group Hangouts & Birthday Tables",
    description:
      "Cozy group seating on the 4th floor of Tirumala Estate tailored for college reunions, weekend meetups, and casual celebrations.",
  },
  {
    code: "06",
    title: "Console & Digital Gaming Corners",
    description:
      "Alongside classic tabletop boards, guests can unwind with casual digital and multiplayer console setups with friends.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Dice5,
    title: "Huge Tabletop Collection",
    detail:
      "A deep library spanning classic board games, social deduction cards, and intensive strategy titles for groups of two to twelve.",
  },
  {
    icon: Users,
    title: "Guided Rule Walkthroughs",
    detail:
      "First-time players never struggle with thick rulebooks; staff step in to teach mechanics in minutes.",
  },
  {
    icon: UtensilsCrossed,
    title: "Full Bistro Menu At Your Table",
    detail:
      "Pair every round with freshly baked pizzas, pastas, cafe snacks, shakes, and beverages without leaving your game.",
  },
  {
    icon: Compass,
    title: "Prime Himayatnagar Landmark",
    detail:
      "Centrally situated on Old MLA Quarters Road opposite AP State Housing Board, easy to reach from across Hyderabad.",
  },
];

const REVIEW_HIGHLIGHTS = [
  {
    category: "Game Variety & Game Gurus",
    quote:
      "Visitors consistently praise the massive board game collection and friendly staff who cheerfully explain rules and help groups pick great games.",
    source: "Google & Justdial Diner Reviews",
  },
  {
    category: "Group Hangout Atmosphere",
    quote:
      "Celebrated across Hyderabad as a lively, cozy space where friends, families, and college groups spend hours playing without screen fatigue.",
    source: "Local City Guide & Platform Feedback",
  },
  {
    category: "Scale of Community Trust",
    quote:
      "Backed by 4.2-star ratings across 2,000+ Google reviews and 2,500+ Justdial ratings in the heart of Himayatnagar.",
    source: "Aggregated Review Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Board+Game+Cafe+Tirumala+Estate+Old+MLA+Quarters+Rd+Himayatnagar+Hyderabad";

export default function TheBoardGameCafePage() {
  return (
    <div
      className="min-h-screen bg-[#0E1611] text-[#F5EFE6] antialiased selection:bg-[#C89B54] selection:text-[#111A14]"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#C89B54]/20 bg-[#0E1611]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#F5EFE6]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              The Board Game Cafe
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#C89B54]">
              Himayatnagar · Hyderabad
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-[#B6C4B8] md:flex">
            <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#F5EFE6] transition-colors">
              Menu & Games
            </a>
            <a href="#why-us" className="hover:text-[#F5EFE6] transition-colors">
              Experience
            </a>
            <a href="#reviews" className="hover:text-[#F5EFE6] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#F5EFE6] transition-colors">
              Reserve
            </a>
          </nav>

          <a
            href="tel:+918519801975"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111A14] hover:bg-[#D9B170] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 85198 01975</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#C89B54]/20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(200,155,84,0.14),_transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#C89B54]/30 bg-[#17231B] px-4 py-1.5 text-xs font-medium text-[#E6DEC8]">
              <Star className="h-3.5 w-3.5 fill-[#C89B54] text-[#C89B54]" />
              <span>4.2 / 5 Rating · 2,000+ Google Reviews · Himayatnagar</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5EFE6] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Tabletop Strategy, Warm Coffee &{" "}
              <span className="italic text-[#C89B54]">Unplugged Evenings.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B6C4B8] sm:text-lg">
              Perched on the 4th floor of Tirumala Estate on Old MLA Quarters Road, The
              Board Game Cafe pairs Hyderabad&apos;s favorite tabletop game library and
              rule-teaching staff with pizzas, pastas, shakes, and late-evening group tables.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-7 py-3.5 text-sm font-bold text-[#111A14] hover:bg-[#D9B170] transition-colors"
              >
                <span>Reserve a Game Table</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="https://www.instagram.com/theboardgamecafe/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/35 bg-[#17231B] px-6 py-3.5 text-sm font-semibold text-[#F5EFE6] hover:border-[#C89B54] transition-colors"
              >
                <Sparkles className="h-4 w-4 text-[#C89B54]" />
                <span>@theboardgamecafe</span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#C89B54]/20 pt-8 max-w-xl">
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  2,500+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#8FA293]">
                  Justdial Ratings
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4.2 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#8FA293]">
                  Google Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4th Floor
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#8FA293]">
                  Tirumala Estate
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#C89B54]/25 bg-[#17231B] p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C89B54]/20 pb-5">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C89B54]">
                    House Format
                  </p>
                  <h2
                    className="mt-1 text-2xl font-semibold text-[#F5EFE6]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Play & Dine Highlights
                  </h2>
                </div>
                <Dice5 className="h-6 w-6 text-[#C89B54]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Dice5,
                    title: "Strategy & Party Games",
                    desc: "Curated shelves for casual groups & serious gamers",
                  },
                  {
                    icon: Users,
                    title: "Dedicated Game Gurus",
                    desc: "Setup & quick rule briefings at your table",
                  },
                  {
                    icon: Coffee,
                    title: "Cafe Bites & Shakes",
                    desc: "Pizzas, pastas, fries, thick shakes & coolers",
                  },
                  {
                    icon: Gamepad2,
                    title: "Digital Gaming Setups",
                    desc: "Console corners alongside classic tabletop boards",
                  },
                ].map((row) => {
                  const Icon = row.icon;
                  return (
                    <div
                      key={row.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#0E1611] p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89B54]/15 text-[#C89B54]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#F5EFE6]">{row.title}</p>
                        <p className="mt-0.5 text-xs text-[#9BB09F]">{row.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#C89B54]/20 py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
              About The Cafe
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Where Hyderabad Gathers To Play, Eat & Stay Awhile.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#B6C4B8]">
            <p>
              Built as a welcoming third place in Himayatnagar, The Board Game Cafe takes
              the pressure out of choosing where a group of friends or family can spend a
              meaningful evening together.
            </p>
            <p>
              Located at Tirumala Estate on Old MLA Quarters Road, the cafe pairs an
              expansive shelf of board games, card decks, and Jenga towers with comforting
              continental and Indo-Chinese kitchen favorites—so every match turns into a
              full evening out.
            </p>
          </div>
        </div>
      </section>

      {/* Services / Offerings Section */}
      <section id="services" className="border-b border-[#C89B54]/20 bg-[#121C16] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
              What Awaits Inside
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Board Games, Comfort Food & Group-Ready Tables.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#C89B54]/20 bg-[#17231B] p-7 transition-colors hover:border-[#C89B54]/50"
              >
                <span className="text-xs font-semibold tracking-widest text-[#C89B54]">
                  {item.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#F5EFE6]"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#B6C4B8]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#C89B54]/20 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
              Why Guests Return
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Built For Effortless Group Evenings.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#C89B54]/20 bg-[#17231B] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C89B54]/15 text-[#C89B54]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#F5EFE6]"
                      style={{ fontFamily: "var(--font-demo-serif), serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#B6C4B8]">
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
      <section id="reviews" className="border-b border-[#C89B54]/20 bg-[#121C16] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
                Guest Sentiment
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Loved By Over 2,000 Hyderabad Reviewers.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/30 bg-[#17231B] px-4 py-2.5 text-sm font-medium text-[#F5EFE6]">
              <Star className="h-4 w-4 fill-[#C89B54] text-[#C89B54]" />
              <span>4.2 / 5 Across Google & Justdial</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_HIGHLIGHTS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#C89B54]/20 bg-[#17231B] p-7"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#C89B54]">
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#E6DEC8]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#C89B54]/15 pt-4 text-xs font-medium text-[#8FA293]">
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
              Book A Table
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Reserve Your Spot In Himayatnagar.
            </h2>
            <p className="text-sm leading-relaxed text-[#B6C4B8]">
              Planning a weekend board game session, birthday meetup, or group dinner?
              Reach our cafe desk directly or submit your group size below.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#C89B54]/20 bg-[#17231B] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Cafe Location</p>
                  <p className="mt-1 leading-relaxed text-[#B6C4B8]">
                    4th Floor, Tirumala Estate, Old MLA Quarters Road, AP State Housing
                    Board, Himayatnagar, Hyderabad, Telangana 500029
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+918519801975"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#111A14] hover:bg-[#D9B170] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 85198 01975</span>
                </a>
                <a
                  href="tel:+919618349819"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/30 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F5EFE6] hover:bg-[#17231B] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C89B54]" />
                  <span>+91 96183 49819</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/30 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F5EFE6] hover:bg-[#17231B] transition-colors"
                >
                  <span>Directions</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="The Board Game Cafe"
              phone="+91 85198 01975"
              submitLabel="Request Table Reservation"
              serviceOptions={[
                "Group Tabletop Session (4–8 Guests)",
                "Duo / Small Table Session",
                "Birthday or Celebration Booking",
                "Corporate Team Game Evening",
              ]}
              theme="botanical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C89B54]/20 py-8 text-center text-xs text-[#8FA293]">
        <p>The Board Game Cafe · Himayatnagar, Hyderabad, Telangana 500029</p>
      </footer>
    </div>
  );
}
