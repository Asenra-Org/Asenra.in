import type { Metadata } from "next";
import {
  ArrowUpRight,
  Coffee,
  Leaf,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "The Leaf Cafe | Pure Veg Botanical Bistro in Parijat Nagar, Nashik",
  description:
    "The Leaf Cafe on Dr. B.S. Moonje Marg, Nashik offers a cozy underground green-themed pure vegetarian dining space known for pizzas, pastas, sandwiches, and signature shakes.",
};

const MENU_CATEGORIES = [
  {
    code: "01",
    title: "Artisanal Veg Pizzas",
    description:
      "Hand-stretched crusts topped with signature cheese blends, tandoori paneer, crisp vegetables, and house herbs.",
  },
  {
    code: "02",
    title: "Creamy White & Pink Sauce Pastas",
    description:
      "Rich slow-simmered Alfredo and rose sauces tossed with penne, seasonal veggies, olives, and garlic bread.",
  },
  {
    code: "03",
    title: "Loaded Fries & Grilled Sandwiches",
    description:
      "Golden cheesy fries, club sandwiches, and comfort café plates crafted for sharing around the table.",
  },
  {
    code: "04",
    title: "Indo-Chinese Starters & Bowls",
    description:
      "Crisp appetizers, wok-tossed noodles, and spicy house sauces prepared fresh to order in our pure-veg kitchen.",
  },
  {
    code: "05",
    title: "Signature Frappes & Thick Shakes",
    description:
      "Chilled chocolate frappes, cold coffees, and creamy milkshakes blended to pair with every meal.",
  },
  {
    code: "06",
    title: "Bakery Treats & Celebration Tables",
    description:
      "Fresh bakery accompaniments and cozy group seating ideal for birthdays, casual catch-ups, and College Road evenings.",
  },
];

const WHY_GUESTS_LOVE_IT = [
  {
    icon: Leaf,
    title: "Cozy Underground Green Sanctuary",
    detail:
      "Tucked inside Basement 1 at Anandrupa on Dr. B.S. Moonje Marg, offering a calm botanical hideaway right off College Road.",
  },
  {
    icon: Utensils,
    title: "100% Pure Vegetarian Kitchen",
    detail:
      "Dedicated pure-veg preparation spanning café classics, Italian pastas, pizzas, Chinese plates, and fresh bakery items.",
  },
  {
    icon: Coffee,
    title: "Great Value & Generous Portions",
    detail:
      "Praised across Nashik reviews for pocket-friendly pricing paired with consistent presentation and rich flavors.",
  },
  {
    icon: Sparkles,
    title: "Polite, Attentive Hospitality",
    detail:
      "Welcoming staff and relaxed ambiance suited for couples, college friends, and small family celebrations.",
  },
];

const GUEST_REVIEWS = [
  {
    topic: "Ambience & Atmosphere",
    quote:
      "Described by Nashik diners as a cozy, green-themed hidden gem off College Road—ideal for relaxed hangouts and celebrations.",
    source: "Google & Wanderlog Summary",
  },
  {
    topic: "Signature Dishes",
    quote:
      "Guests consistently recommend the cheese and tandoori pizzas, white and pink sauce pastas, cheesy fries, and chocolate frappes.",
    source: "Verified Diner Highlights",
  },
  {
    topic: "Service & Value",
    quote:
      "Rated 4.5 out of 5 across 213+ Magicpin ratings and ~200 Google reviews for polite staff and reasonable pricing.",
    source: "Magicpin & Local Listings",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Leaf+Cafe+Anandrupa+Moonje+Marg+Parijat+Nagar+Nashik";

export default function TheLeafCafePage() {
  return (
    <div
      className="min-h-screen bg-[#111A14] text-[#F5EFE6] antialiased selection:bg-[#C89B54] selection:text-[#111A14]"
      style={{ fontFamily: "var(--font-demo-sans), sans-serif" }}
    >
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#25382B] bg-[#111A14]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C89B54]/40 bg-[#1B2B20] text-[#C89B54]">
              <Leaf className="h-4 w-4" />
            </span>
            <div>
              <span
                className="block text-2xl font-semibold tracking-tight text-[#F5EFE6]"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                The Leaf Cafe
              </span>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#C89B54]">
                Parijat Nagar · Nashik
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-xs font-medium uppercase tracking-[0.16em] text-[#B6C4B8] md:flex">
            <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
              Story
            </a>
            <a href="#services" className="hover:text-[#F5EFE6] transition-colors">
              Menu
            </a>
            <a href="#why-us" className="hover:text-[#F5EFE6] transition-colors">
              Vibe
            </a>
            <a href="#reviews" className="hover:text-[#F5EFE6] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#F5EFE6] transition-colors">
              Reserve
            </a>
          </nav>

          <a
            href="tel:+919767111027"
            className="inline-flex items-center gap-2 rounded-full bg-[#C89B54] px-4 py-2.5 text-xs font-semibold text-[#111A14] transition-colors hover:bg-[#D9B170]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 97671 11027</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#25382B] pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-[#C89B54]/10 blur-[140px]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2D4234] bg-[#17231B] px-4 py-1.5 text-xs font-medium text-[#E6DEC8]">
              <Star className="h-3.5 w-3.5 fill-[#C89B54] text-[#C89B54]" />
              <span>4.5 Rating · 213+ Reviews · Pure Veg Bistro, Nashik</span>
            </div>

            <h1
              className="text-5xl font-medium leading-[1.03] tracking-tight text-[#F5EFE6] sm:text-6xl lg:text-7xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Nashik&apos;s Botanical Hideaway for Comfort Food & Coffee.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#B6C4B8] md:text-lg">
              Set below Dr. B.S. Moonje Marg near College Road, The Leaf Cafe
              pairs lush underground ambiance with fresh pure-vegetarian pizzas,
              creamy pastas, and signature chocolate frappes.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#C89B54] px-7 py-3.5 text-sm font-semibold text-[#111A14] transition-colors hover:bg-[#D9B170]"
              >
                <span>Reserve a Table</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-[#2D4234] bg-[#17231B] px-7 py-3.5 text-sm font-semibold text-[#F5EFE6] transition-colors hover:border-[#C89B54]"
              >
                <span>Explore Signature Menu</span>
              </a>
            </div>
          </div>

          {/* Botanical Menu Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#2D4234] bg-[#17231B] p-8 shadow-2xl">
              <div className="mb-6 flex items-center justify-between border-b border-[#2D4234] pb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C89B54]">
                    House Favorites
                  </p>
                  <p
                    className="mt-1 text-2xl font-medium text-[#F5EFE6]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Guest-Recommended Plates
                  </p>
                </div>
                <Coffee className="h-6 w-6 text-[#C89B54]" />
              </div>

              <div className="space-y-3.5 text-sm">
                {[
                  { dish: "Tandoori & Classic Cheese Pizza", tag: "Pure Veg" },
                  { dish: "White & Pink Sauce Penne Pasta", tag: "Bestseller" },
                  { dish: "Loaded Cheesy Fries & Club Sandwich", tag: "Sharing" },
                  { dish: "Signature Chocolate Frappe", tag: "House Blend" },
                ].map((row) => (
                  <div
                    key={row.dish}
                    className="flex items-center justify-between rounded-xl border border-[#25382B] bg-[#111A14] px-4 py-3.5"
                  >
                    <span className="font-medium text-[#F5EFE6]">
                      {row.dish}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#C89B54]">
                      {row.tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-[#2D4234] pt-6">
                <div>
                  <p className="text-2xl font-semibold text-[#F5EFE6]">4.5</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#8DA392]">
                    Google Score
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-[#F5EFE6]">213+</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#8DA392]">
                    Ratings
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-[#F5EFE6]">100%</p>
                  <p className="text-[11px] uppercase tracking-wider text-[#8DA392]">
                    Pure Veg
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#25382B] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
              Our Story
            </p>
            <h2
              className="text-4xl font-medium tracking-tight text-[#F5EFE6] md:text-5xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              A Refreshing Escape Off College Road.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-[#B6C4B8] leading-relaxed">
            <p className="text-base md:text-lg text-[#E6DEC8]">
              Located in Basement 1 at Anandrupa on Dr. B.S. Moonje Marg in
              Samartha Nagar / Parijat Nagar, The Leaf Cafe is celebrated by
              Nashik regulars as a peaceful underground bistro filled with warm
              lighting and botanical greenery.
            </p>
            <p className="text-base">
              Whether you are stopping by after lectures on College Road,
              meeting friends for coffee and pasta, or hosting an intimate
              celebration, our pure-vegetarian menu balances comfort, flavor, and
              everyday value.
            </p>
          </div>
        </div>
      </section>

      {/* Services / Menu Section */}
      <section id="services" className="border-b border-[#25382B] bg-[#0E1611] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
                The Menu
              </p>
              <h2
                className="mt-3 text-4xl font-medium tracking-tight text-[#F5EFE6] md:text-5xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Pure Vegetarian Cafe & Dining Selections
              </h2>
            </div>
            <p className="max-w-md text-sm text-[#B6C4B8]">
              Crafted fresh to order across fast food favorites, Italian comfort
              bowls, Indo-Chinese starters, and thick beverages.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {MENU_CATEGORIES.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#25382B] bg-[#17231B] p-7 transition-colors hover:border-[#C89B54]/60"
              >
                <span
                  className="text-xs font-semibold tracking-[0.2em] text-[#C89B54]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  {item.code}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-[#F5EFE6]">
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
      <section id="why-us" className="border-b border-[#25382B] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
              Why Dine With Us
            </p>
            <h2
              className="mt-3 text-4xl font-medium tracking-tight text-[#F5EFE6] md:text-5xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Warm Ambience Meets Everyday Nashik Hospitality.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_GUESTS_LOVE_IT.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#25382B] bg-[#17231B] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C89B54]/15 text-[#C89B54]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F5EFE6]">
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

      {/* Reviews / Testimonials */}
      <section id="reviews" className="border-b border-[#25382B] bg-[#0E1611] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
                Guest Reviews
              </p>
              <h2
                className="mt-3 text-4xl font-medium tracking-tight text-[#F5EFE6] md:text-5xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Loved by Coffee & Food Enthusiasts Across Nashik
              </h2>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#2D4234] bg-[#17231B] px-5 py-2.5 text-sm font-semibold">
              <Star className="h-4 w-4 fill-[#C89B54] text-[#C89B54]" />
              <span>4.5 / 5.0 · 213+ Ratings</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {GUEST_REVIEWS.map((review) => (
              <div
                key={review.topic}
                className="flex flex-col justify-between rounded-2xl border border-[#25382B] bg-[#17231B] p-7"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#C89B54]">
                    {review.topic}
                  </span>
                  <p className="mt-4 text-sm leading-relaxed text-[#E6DEC8]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#25382B] pt-4 text-xs text-[#8DA392]">
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]">
              Plan Your Visit
            </p>
            <h2
              className="text-4xl font-medium tracking-tight text-[#F5EFE6] md:text-5xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Find Us on Dr. B.S. Moonje Marg
            </h2>
            <p className="text-sm leading-relaxed text-[#B6C4B8]">
              Book a table for evening coffee, weekend group dinners, or
              celebration gatherings in Parijat Nagar, Nashik.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8DA392]">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#F5EFE6]">
                    Basement 1, Anandrupa, Dr. B.S. Moonje Marg, Samartha Nagar,
                    Parijat Nagar, Nashik, Maharashtra 422005
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#C89B54] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8DA392]">
                    Cafe Reservations
                  </p>
                  <a
                    href="tel:+919767111027"
                    className="mt-1 block text-base font-semibold text-[#F5EFE6] hover:text-[#C89B54]"
                  >
                    +91 97671 11027
                  </a>
                  <a
                    href="tel:+919359332020"
                    className="mt-0.5 block text-sm text-[#B6C4B8] hover:text-[#C89B54]"
                  >
                    Alternate: +91 93593 32020
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#8DA392]">
                    Instagram
                  </p>
                  <a
                    href="https://instagram.com/theleafcafenashik"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1 inline-block text-sm font-medium text-[#F5EFE6] underline underline-offset-4 hover:text-[#C89B54]"
                  >
                    @theleafcafenashik
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="The Leaf Cafe"
              phone="+91 97671 11027"
              submitLabel="Request Table Reservation"
              serviceOptions={[
                "Table for Two / Casual Hangout",
                "Group Seating / Small Celebration",
                "Pure Veg Pizza & Pasta Dining",
                "Takeaway / Bulk Order Inquiry",
              ]}
              theme="botanical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#25382B] bg-[#0B120E] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-xs text-[#8DA392] sm:flex-row md:px-10">
          <span>The Leaf Cafe · Parijat Nagar, Nashik, Maharashtra</span>
          <span>Design Preview Prepared by Asenra</span>
        </div>
      </footer>
    </div>
  );
}
