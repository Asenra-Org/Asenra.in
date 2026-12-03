import type { Metadata } from "next";
import {
  ArrowUpRight,
  CalendarCheck,
  Clock,
  Leaf,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Dhindhora Fine Dine | Pure-Veg Fine Dining & Banquet Halls in Chowk, Lucknow",
  description:
    "Dhindhora Fine Dine at Bishambar Mansion, Khun Khun Ji Road, Chowk, Lucknow offers pure-vegetarian North Indian, Awadhi, and Chinese dining plus two private party & banquet halls.",
};

const OFFERINGS = [
  {
    code: "01",
    title: "Signature North Indian & Awadhi Mains",
    description:
      "Rich pure-vegetarian classics crafted for family dinners, featuring guest favorites such as Tiranga Paneer, Paneer Lababdar, and Peas Pulao.",
  },
  {
    code: "02",
    title: "Indo-Chinese & Sizzling Starters",
    description:
      "Crowd-pleasing soups, Chilli Paneer Gravy, Angaara Noodles, and Hakka Noodles prepared fresh for casual evenings and group tables.",
  },
  {
    code: "03",
    title: "100% Pure-Vegetarian Dining",
    description:
      "Dedicated pure-veg kitchen spanning North Indian, Chinese, Continental, and South Indian selections around Rs. 1,000 for two.",
  },
  {
    code: "04",
    title: "Banquet & Party Hall 1 & Hall 2",
    description:
      "Two dedicated indoor celebration halls in Chowk hosting 30 to 200 guests for birthdays, anniversaries, and pre-wedding functions.",
  },
  {
    code: "05",
    title: "In-House Catering & Event Decor",
    description:
      "Turnkey banquet packages combining customized multi-cuisine vegetarian menus with festive stage and hall decor.",
  },
  {
    code: "06",
    title: "Family Dine-In & Takeaway",
    description:
      "Spacious 1st and 2nd floor seating in Bishambar Mansion open daily from 12:00 PM to 11:00 PM for lunch, dinner, and takeaways.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Leaf,
    title: "100% Pure-Vegetarian Multi-Cuisine Kitchen",
    detail:
      "Thoughtfully curated vegetarian dining across North Indian, Awadhi, Chinese, and Continental dishes ideal for multi-generational Lucknow families.",
  },
  {
    icon: CalendarCheck,
    title: "Two Private Banquet Halls In Central Chowk",
    detail:
      "Conveniently host intimate 30-guest family dinners or up to 200-guest celebrations with in-house catering and event styling.",
  },
  {
    icon: Users,
    title: "Prime Bishambar Mansion Location",
    detail:
      "Easily reachable on Khun Khun Ji Road near Machchhi Bhavan in historic Chowk with comfortable 1st and 2nd floor seating.",
  },
  {
    icon: Sparkles,
    title: "1,800+ Local Customer Ratings",
    detail:
      "Backed by over 1,800 ratings on Justdial (4.1/5) and active Swiggy Dineout & Magicpin bookings across Old Lucknow.",
  },
];

const GUEST_REVIEWS = [
  {
    category: "Warm Family Dining Ambiance",
    quote:
      "Guests highlight the pleasant interior decor, clean seating layout, and welcoming space suited for family lunches and evening celebrations.",
    source: "Justdial & Magicpin Review Summary",
  },
  {
    category: "Celebration & Banquet Convenience",
    quote:
      "Families in Chowk appreciate having Hall 1 and Hall 2 right above the restaurant for birthdays, ring ceremonies, and group dinners.",
    source: "Lucknow Event Feedback",
  },
  {
    category: "4.1 Stars · 1,800+ Local Reviews",
    quote:
      "Maintains a 4.1 rating across more than 1,800 Justdial ratings as a trusted pure-veg restaurant and party venue in Chowk, Lucknow.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Dhindhora+Fine+Dine+Bishambar+Mansion+Khun+Khun+Ji+Road+Chowk+Lucknow";

export default function DhindhoraFineDinePage() {
  return (
    <div
      className="min-h-screen bg-[#0E1611] text-[#F5EFE6] antialiased selection:bg-[#C89B54] selection:text-[#111A14]"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#C89B54]/20 bg-[#0E1611]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#F5EFE6]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Dhindhora Fine Dine
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Khun Khun Ji Road · Chowk · Lucknow
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-[#B6C4B8] md:flex">
            <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#F5EFE6] transition-colors">
              Menu &amp; Halls
            </a>
            <a href="#why-us" className="hover:text-[#F5EFE6] transition-colors">
              Highlights
            </a>
            <a href="#reviews" className="hover:text-[#F5EFE6] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#F5EFE6] transition-colors">
              Reserve
            </a>
          </nav>

          <a
            href="tel:+919305651059"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-4 py-2.5 text-xs font-semibold text-[#111A14] hover:bg-[#D9B170] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 93056 51059</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#C89B54]/20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(200,155,84,0.14),_transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#C89B54]/30 bg-[#17231B] px-4 py-1.5 text-xs font-medium text-[#E6DEC8]">
              <Star className="h-3.5 w-3.5 fill-[#C89B54] text-[#C89B54]" />
              <span>4.1 / 5 Rating · 1,800+ Reviews · Pure-Veg Fine Dine &amp; Banquets</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5EFE6] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Pure-Vegetarian{" "}
              <span className="italic text-[#C89B54]">Fine Dining &amp; Celebrations</span>{" "}
              In Chowk, Lucknow.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B6C4B8] sm:text-lg">
              Set across the 1st and 2nd floors of Bishambar Mansion on Khun Khun Ji Road,
              Dhindhora Fine Dine brings Lucknow families together for North Indian,
              Awadhi, and Indo-Chinese dining alongside private event halls for 30 to 200
              guests.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-7 py-3.5 text-sm font-semibold text-[#111A14] hover:bg-[#D9B170] transition-colors"
              >
                <span>Reserve Table Or Banquet Hall</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+918470804805"
                className="inline-flex items-center gap-2 rounded-xl border border-[#2D4234] bg-[#17231B] px-6 py-3.5 text-sm font-semibold text-[#F5EFE6] hover:border-[#C89B54]/50 transition-colors"
              >
                <Phone className="h-4 w-4 text-[#C89B54]" />
                <span>Events: +91 84708 04805</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#C89B54]/20 pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  1,800+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#8CA090]">
                  Local Ratings
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  30 – 200
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#8CA090]">
                  Banquet Capacity
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  100% Veg
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#8CA090]">
                  Fine Dine Kitchen
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#C89B54]/25 bg-[#17231B] p-8">
              <div className="flex items-center justify-between border-b border-[#2D4234] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#C89B54]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Dining &amp; Venues
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#F5EFE6]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Chowk Family Hospitality
                  </h2>
                </div>
                <UtensilsCrossed className="h-6 w-6 text-[#C89B54]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Pure-Veg Multi-Cuisine Menu",
                    meta: "North Indian, Awadhi, Indo-Chinese, Continental & South Indian",
                  },
                  {
                    title: "Two Indoor Party & Banquet Halls",
                    meta: "Hall 1 & Hall 2 for birthdays, anniversaries & pre-wedding events",
                  },
                  {
                    title: "Guest Favorite Plates",
                    meta: "Tiranga Paneer, Paneer Lababdar, Chilli Paneer & Brownie Shakes",
                  },
                  {
                    title: "Open Daily In Old Lucknow",
                    meta: "12:00 PM – 11:00 PM · Approx. Rs. 1,000 for two",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#0E1611] px-4 py-3.5"
                  >
                    <Leaf className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                    <div>
                      <p className="text-sm font-semibold text-[#F5EFE6]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#8CA090]">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#C89B54]/25 bg-[#0E1611] p-4 text-xs leading-relaxed text-[#D8CBB0]">
                313/54, 1st &amp; 2nd Floor, Bishambar Mansion, Khun Khun Ji Road, Chowk,
                Near Machchhi Bhavan, Lucknow 226003
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#C89B54]/20 bg-[#131E17] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Our Hospitality
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              A Warm Pure-Veg Gathering Place In The Heart Of Chowk.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#B6C4B8]">
            <p>
              Located at Bishambar Mansion on Khun Khun Ji Road near Machchhi Bhavan,
              Dhindhora Fine Dine pairs welcoming indoor family dining with dedicated
              banquet spaces tailored for Old Lucknow&apos;s social celebrations.
            </p>
            <p>
              From everyday lunches and weekend family dinners to birthday gatherings,
              anniversaries, and pre-wedding functions of up to 200 guests, our in-house
              kitchen and event team deliver dependable pure-vegetarian hospitality under
              one roof.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#C89B54]/20 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Dining &amp; Banquet Offerings
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Signature Vegetarian Dishes &amp; Private Celebration Halls.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OFFERINGS.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#2D4234] bg-[#17231B] p-7 transition-colors hover:border-[#C89B54]/60"
              >
                <span
                  className="text-xs font-semibold text-[#C89B54]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{item.code}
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
      <section id="why-us" className="border-b border-[#C89B54]/20 bg-[#131E17] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Guests Choose Us
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Designed For Everyday Family Meals &amp; Milestone Events.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#2D4234] bg-[#17231B] p-7"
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
      <section id="reviews" className="border-b border-[#C89B54]/20 py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                Guest Reviews
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Trusted By Over 1,800 Diners Across Lucknow.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/30 bg-[#17231B] px-4 py-2.5 text-sm font-semibold text-[#F5EFE6]">
              <Star className="h-4 w-4 fill-[#C89B54] text-[#C89B54]" />
              <span>Verified Justdial &amp; Magicpin Rating</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#2D4234] bg-[#17231B] p-7"
              >
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider text-[#C89B54]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#E6DEC8]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#2D4234] pt-4 text-xs font-medium text-[#8CA090]">
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#131E17] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Tables &amp; Banquets
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Visit Dhindhora Fine Dine In Chowk, Lucknow.
            </h2>
            <p className="text-sm leading-relaxed text-[#B6C4B8]">
              Reserve a family table or inquire about Hall 1 and Hall 2 packages for
              birthdays, anniversaries, and custom pure-vegetarian event catering.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#17231B] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Restaurant Address</p>
                  <p className="mt-1 leading-relaxed text-[#B6C4B8]">
                    313/54, 1st &amp; 2nd Floor, Bishambar Mansion, Khun Khun Ji Road,
                    Chowk, Near Machchhi Bhavan, Lucknow, Uttar Pradesh 226003
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#17231B] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Timings &amp; Booking Lines</p>
                  <p className="mt-1 text-[#B6C4B8]">Daily: 12:00 PM – 11:00 PM</p>
                  <p className="text-[#B6C4B8]">
                    Dine-In: +91 93056 51059 · Banquets: +91 84708 04805
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919305651059"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#111A14] hover:bg-[#D9B170] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 93056 51059</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#2D4234] bg-[#17231B] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] hover:border-[#C89B54]/50 transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Dhindhora Fine Dine"
              phone="+91 93056 51059"
              submitLabel="Request Reservation Or Banquet Quote"
              serviceOptions={[
                "Family Table Reservation (Pure-Veg)",
                "Banquet Hall Booking (30–200 Guests)",
                "Birthday / Anniversary Party Package",
                "Pre-Wedding Function & In-House Catering",
                "Group Takeaway / Bulk Order",
              ]}
              theme="botanical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C89B54]/20 py-8 text-center text-xs text-[#8CA090]">
        <p>Dhindhora Fine Dine · Bishambar Mansion, Chowk · Lucknow, Uttar Pradesh</p>
      </footer>
    </div>
  );
}
