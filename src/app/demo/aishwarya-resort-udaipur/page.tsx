import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Leaf,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Trees,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Aishwarya Resort and Restaurant | Pure-Veg Garden Dining & Event Lawns in Udaipur",
  description:
    "Aishwarya Resort and Restaurant on Badi Hawala Road near Shilpgram, Udaipur offers pure-vegetarian garden dining, banquet halls, and lush wedding lawns.",
};

const OFFERINGS = [
  {
    code: "01",
    title: "Pure-Vegetarian Garden Restaurant",
    description:
      "Open-air family garden seating serving freshly prepared North Indian, Rajasthani, and Continental vegetarian meals in a serene Shilpgram setting.",
  },
  {
    code: "02",
    title: "Wedding Lawns & Reception Hosting",
    description:
      "Expansive manicured outdoor lawns suited for wedding receptions, sangeet evenings, and large family celebrations near Fateh Sagar.",
  },
  {
    code: "03",
    title: "Indoor Banquet & Gathering Spaces",
    description:
      "Versatile banquet halls tailored for engagement ceremonies, milestone birthdays, and group dining events throughout the year.",
  },
  {
    code: "04",
    title: "Jain & Custom Dietary Menus",
    description:
      "Dedicated pure-vegetarian kitchen with customizable Jain preparations, signature Paneer Tikka, Veg Biryani, and traditional thali spreads.",
  },
  {
    code: "05",
    title: "Event Catering Packages",
    description:
      "Flexible multi-course vegetarian buffet and banquet catering packages starting from Rs. 550 per plate for intimate or grand gatherings.",
  },
  {
    code: "06",
    title: "Accessible Parking & Family Comfort",
    description:
      "Wheelchair-accessible dining areas, convenient guest parking, and calm hospitality minutes from Fateh Sagar Lake and Shilpgram.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Trees,
    title: "Scenic Badi Hawala Road Setting",
    detail:
      "Peaceful location near Shilpgram and Fateh Sagar Lake offering fresh open-air ambiance away from dense city traffic.",
  },
  {
    icon: Leaf,
    title: "100% Pure-Vegetarian & Jain Kitchen",
    detail:
      "Trusted by Udaipur families and visiting groups for clean vegetarian cooking across North Indian, local Rajasthani, and Continental dishes.",
  },
  {
    icon: Users,
    title: "Dining & Event Flexibility",
    detail:
      "Seamlessly transitions from relaxed evening family dinners to structured banquet receptions and lawn celebrations.",
  },
  {
    icon: Sparkles,
    title: "217+ Local Ratings Across Platforms",
    detail:
      "Established Udaipur hospitality destination recognized across Magicpin, Justdial, and Weddingz for approachable service and value.",
  },
];

const GUEST_REVIEWS = [
  {
    category: "Peaceful Garden Ambiance",
    quote:
      "Guests highlight the calm outdoor garden atmosphere near Shilpgram and Fateh Sagar, making it an easy favorite for family dinners.",
    source: "Udaipur Diner Feedback Summary",
  },
  {
    category: "Pure-Veg Family Dining",
    quote:
      "Visitors praise the pure-vegetarian menu variety—including Paneer Tikka, Veg Biryani, and Jain options—served in comfortable surroundings.",
    source: "Magicpin & Justdial Reviews",
  },
  {
    category: "Banquets & Group Events",
    quote:
      "Rated 4.2 out of 5 across 217+ ratings for dependable event lawn hosting, accessible parking, and value catering packages.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Aishwarya+Resort+and+Restaurant+Badi+Hawala+Road+Shilpgram+Udaipur";

export default function AishwaryaResortUdaipurPage() {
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
              Aishwarya Resort
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Badi Hawala Road · Udaipur
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-[#B6C4B8] md:flex">
            <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
              Property
            </a>
            <a href="#services" className="hover:text-[#F5EFE6] transition-colors">
              Dining & Events
            </a>
            <a href="#why-us" className="hover:text-[#F5EFE6] transition-colors">
              Highlights
            </a>
            <a href="#reviews" className="hover:text-[#F5EFE6] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#F5EFE6] transition-colors">
              Reservations
            </a>
          </nav>

          <a
            href="tel:+917300266274"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111A14] hover:bg-[#D9B170] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 73002 66274</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#C89B54]/20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(200,155,84,0.16),_transparent_52%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#C89B54]/30 bg-[#17231B] px-4 py-1.5 text-xs font-medium text-[#E6DEC8]">
              <Star className="h-3.5 w-3.5 fill-[#C89B54] text-[#C89B54]" />
              <span>4.2 / 5 Rating · 217+ Reviews · Pure-Veg Garden & Lawns</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.06] tracking-tight text-[#F5EFE6] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Garden Dining & Celebrations Near{" "}
              <span className="italic text-[#C89B54]">Shilpgram, Udaipur.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B6C4B8] sm:text-lg">
              Set along scenic Badi Hawala Road near Fateh Sagar Lake, Aishwarya Resort
              and Restaurant brings together pure-vegetarian family dining, open garden
              lawns, and dedicated banquet spaces for memorable Udaipur gatherings.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-7 py-3.5 text-sm font-bold text-[#111A14] hover:bg-[#D9B170] transition-colors"
              >
                <span>Book a Table or Event Lawn</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+917300266274"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/35 bg-[#17231B] px-6 py-3.5 text-sm font-semibold text-[#F5EFE6] hover:bg-[#1E2E24] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#C89B54]" />
                <span>Call +91 73002 66274</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#C89B54]/20 pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  Pure Veg
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#92A696]">
                  & Jain Options
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  217+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#92A696]">
                  Guest Ratings
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  11 PM
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#92A696]">
                  Dinner Until Daily
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#C89B54]/25 bg-[#17231B] p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#C89B54]/20 pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#C89B54]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Property Overview
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#F5EFE6]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Dining & Venue Highlights
                  </h2>
                </div>
                <UtensilsCrossed className="h-6 w-6 text-[#C89B54]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: UtensilsCrossed,
                    title: "North Indian, Rajasthani & Continental",
                    meta: "Pure-vegetarian menu with Jain choices",
                  },
                  {
                    icon: Trees,
                    title: "Lush Outdoor Garden Lawns",
                    meta: "Ideal for weddings, receptions & parties",
                  },
                  {
                    icon: Clock,
                    title: "Daily Lunch & Dinner Hours",
                    meta: "10:00 AM – 3:00 PM & 6:00 PM – 11:00 PM",
                  },
                  {
                    icon: Users,
                    title: "Event Catering From Rs. 550/Plate",
                    meta: "Tailored veg buffets & family gatherings",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#2D4234] bg-[#0E1611] px-4 py-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C89B54]/15 text-[#C89B54]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#F5EFE6]">{item.title}</p>
                        <p className="text-xs text-[#92A696]">{item.meta}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#C89B54]/25 bg-[#0E1611] p-4 text-xs leading-relaxed text-[#E6DEC8]">
                Badi Hawala Road, Near Kanton&apos;s & Shilpgram, Hawala Khurd, Udaipur,
                Rajasthan 313011
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#C89B54]/20 bg-[#121D16] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              About Aishwarya Resort
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              From Beloved Pure-Veg Kitchen To Full-Scale Udaipur Event Retreat.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#B6C4B8]">
            <p>
              Originating as a well-loved pure-vegetarian restaurant, Aishwarya Resort
              and Restaurant grew into a spacious Udaipur hospitality landmark featuring
              open garden dining, wedding lawns, and indoor banquet facilities.
            </p>
            <p>
              Positioned just off Badi Hawala Road near Shilpgram and Fateh Sagar Lake,
              the property welcomes families for lunch and dinner every day while hosting
              receptions, sangeet nights, and private celebrations with accessible parking
              and custom vegetarian menus.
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
              Dining & Hospitality
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Pure-Vegetarian Cuisine & Event Spaces Under Open Skies.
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
      <section id="why-us" className="border-b border-[#C89B54]/20 bg-[#121D16] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Guests Return
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Quiet Greenery, Honest Vegetarian Food & Warm Service.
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
                    <p className="mt-2 text-sm leading-relaxed text-[#B6C4B8]">{item.detail}</p>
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
                Guest Impressions
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                4.2 Stars Across 217+ Udaipur Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/30 bg-[#17231B] px-4 py-2.5 text-sm font-semibold text-[#F5EFE6]">
              <Star className="h-4 w-4 fill-[#C89B54] text-[#C89B54]" />
              <span>Listed on Magicpin, Justdial & Weddingz</span>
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
                <p className="mt-6 border-t border-[#2D4234] pt-4 text-xs font-medium text-[#92A696]">
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-[#121D16] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Reservations & Event Bookings
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Plan Your Visit Or Celebration In Udaipur.
            </h2>
            <p className="text-sm leading-relaxed text-[#B6C4B8]">
              Reserve a family dinner table in the garden or connect with our team to
              inspect the wedding lawn, banquet hall, and vegetarian catering packages.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#17231B] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Location</p>
                  <p className="mt-1 leading-relaxed text-[#B6C4B8]">
                    Badi Hawala Road, Near Kanton&apos;s & Shilpgram, Hawala Khurd,
                    Udaipur, Rajasthan 313011
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#17231B] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Restaurant Timings</p>
                  <p className="mt-1 text-[#B6C4B8]">
                    Monday – Sunday: 10:00 AM – 3:00 PM &amp; 6:00 PM – 11:00 PM
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#17231B] p-4">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Email & Alternate Phone</p>
                  <p className="mt-1 text-[#B6C4B8]">sunilpagaria24@gmail.com</p>
                  <p className="text-[#B6C4B8]">Alternate Desk: +91 94141 66274</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+917300266274"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#111A14] hover:bg-[#D9B170] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 73002 66274</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/35 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#F5EFE6] hover:bg-[#17231B] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Aishwarya Resort and Restaurant"
              phone="+91 73002 66274"
              submitLabel="Request Table or Venue Booking"
              serviceOptions={[
                "Family Garden Dining Reservation",
                "Wedding Lawn & Reception Booking",
                "Banquet Hall & Party Event",
                "Pure-Veg & Jain Group Catering",
              ]}
              theme="botanical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C89B54]/20 py-8 text-center text-xs text-[#92A696]">
        <p>Aishwarya Resort and Restaurant · Badi Hawala Road, Udaipur, Rajasthan 313011</p>
      </footer>
    </div>
  );
}
