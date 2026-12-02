import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Coffee,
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
    "The Aigiri Cafe | Pure Nandini Ghee South Indian Dining & Filter Coffee in Mysuru",
  description:
    "The Aigiri Cafe near Apollo Hospital in Saraswathipuram & Kuvempunagar, Mysuru serves pure-vegetarian South Indian tiffins, ghee pudi masala dosa, idlis, and filter coffee.",
};

const SPECIALTIES = [
  {
    code: "01",
    title: "Ghee Pudi Masala Dosa",
    description:
      "Crisp golden South Indian dosas roasted in pure Nandini ghee and finished with aromatic house-ground gunpowder pudi and traditional chutneys.",
  },
  {
    code: "02",
    title: "Steamed Idli & Ghee Pudi Tiffins",
    description:
      "Soft, pillowy steamed idlis, vadas, and morning tiffin plates served piping hot with comforting lentil sambar and fresh coconut chutney.",
  },
  {
    code: "03",
    title: "Bisi Bele Bath & Comfort Meals",
    description:
      "Wholesome Karnataka heritage rice dishes, bisi bele bath, and pure-vegetarian family meals crafted with balanced spices and pure ghee.",
  },
  {
    code: "04",
    title: "Authentic Mysuru Filter Coffee",
    description:
      "Slow-brewed South Indian decoction coffee served frothy in traditional davara tumblers from morning opening until night.",
  },
  {
    code: "05",
    title: "100% Pure-Vegetarian Kitchen",
    description:
      "Dedicated vegetarian kitchen focused on clean ingredients, pure Nandini ghee preparations, and dependable family dining standards.",
  },
  {
    code: "06",
    title: "Family Dine-In & Quick Takeaways",
    description:
      "Welcoming neighborhood cafe seating near Apollo Hospital ideal for early breakfasts, casual lunches, and evening coffee catch-ups.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Leaf,
    title: "Prepared With Pure Nandini Ghee",
    detail:
      "Every signature dosa, idli, and traditional dish stays true to Karnataka flavors by using pure Nandini ghee and fresh local ingredients.",
  },
  {
    icon: Coffee,
    title: "Early 7:00 AM Breakfast To 10:30 PM Dinner",
    detail:
      "Open daily across breakfast, lunch, evening tiffin, and dinner hours so Mysuru locals and travelers can drop in anytime.",
  },
  {
    icon: Users,
    title: "Saraswathipuram & Kuvempunagar Landmark",
    detail:
      "Conveniently situated near Apollo Hospital at the Saraswathipuram–Kuvempunagar junction with approachable dining around Rs. 800 for two.",
  },
  {
    icon: Sparkles,
    title: "2,700+ Local Ratings Across Mysuru",
    detail:
      "A beloved neighborhood favorite backed by over 2,000 Swiggy Dineout/Google ratings and 2,700+ Justdial customer reviews.",
  },
];

const GUEST_REVIEWS = [
  {
    category: "Signature Ghee Pudi Classics",
    quote:
      "Diners repeatedly recommend the ghee pudi masala dosa, soft idlis, bisi bele bath, and aromatic filter coffee made with pure Nandini ghee.",
    source: "Mysuru Diner Review Summary",
  },
  {
    category: "Clean Family Atmosphere",
    quote:
      "Guests appreciate the warm, welcoming cafe atmosphere near Apollo Hospital, consistent taste quality, and friendly counter service.",
    source: "Justdial & Swiggy Dineout Feedback",
  },
  {
    category: "2,700+ Local Reviews",
    quote:
      "Maintains strong 4.1 to 4.5 ratings across 2,000+ Dineout ratings and 2,700+ Justdial reviews as a go-to South Indian spot in Mysuru.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=The+Aigiri+Cafe+Apollo+Hospital+Saraswathipuram+Kuvempunagar+Mysuru";

export default function TheAigiriCafePage() {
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
              The Aigiri Cafe
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Saraswathipuram · Kuvempunagar · Mysuru
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-[#B6C4B8] md:flex">
            <a href="#about" className="hover:text-[#F5EFE6] transition-colors">
              Story
            </a>
            <a href="#services" className="hover:text-[#F5EFE6] transition-colors">
              Menu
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
            href="tel:+918861536905"
            className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-4 py-2.5 text-xs font-semibold text-[#111A14] hover:bg-[#D9B170] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 88615 36905</span>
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
              <span>4.5 / 5 Rating · 2,700+ Reviews · Mysuru, Karnataka</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5EFE6] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Pure Nandini Ghee{" "}
              <span className="italic text-[#C89B54]">South Indian Craft</span> In Mysuru.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B6C4B8] sm:text-lg">
              Located near Apollo Hospital on the Saraswathipuram–Kuvempunagar corridor,
              The Aigiri Cafe serves crisp ghee pudi masala dosas, soft idlis, bisi bele
              bath, and freshly brewed Mysuru filter coffee from 7:00 AM daily.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-7 py-3.5 text-sm font-semibold text-[#111A14] hover:bg-[#D9B170] transition-colors"
              >
                <span>Plan a Table or Group Order</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+918861536905"
                className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/35 bg-[#17231B] px-6 py-3.5 text-sm font-semibold text-[#F5EFE6] hover:bg-[#1E2E24] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#C89B54]" />
                <span>Call +91 88615 36905</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#C89B54]/20 pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4.5 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#92A696]">
                  Diner Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  2,700+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#92A696]">
                  Local Reviews
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#F5EFE6] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  100% Veg
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#92A696]">
                  Pure Nandini Ghee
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
                    House Favorites
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#F5EFE6]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Daily Tiffin &amp; Coffee Menu
                  </h2>
                </div>
                <UtensilsCrossed className="h-6 w-6 text-[#C89B54]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Ghee Pudi Masala Dosa",
                    meta: "Crisp dosa finished with pure Nandini ghee & spiced pudi",
                  },
                  {
                    title: "Ghee Pudi Idli & Vada",
                    meta: "Freshly steamed tiffins with hot sambar and chutneys",
                  },
                  {
                    title: "Bisi Bele Bath & Meals",
                    meta: "Traditional Karnataka comfort plates served all day",
                  },
                  {
                    title: "Mysuru Filter Coffee",
                    meta: "Aromatic decoction brew poured fresh from 7:00 AM – 10:30 PM",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-[#2D4234] bg-[#0E1611] px-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#F5EFE6]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#92A696]">{item.meta}</p>
                    </div>
                    <span
                      className="shrink-0 text-[11px] uppercase tracking-wider text-[#C89B54]"
                      style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                    >
                      Fresh
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#C89B54]/25 bg-[#0E1611] p-4 text-xs leading-relaxed text-[#E6DEC8]">
                Near Apollo Hospital, Saraswathipuram / Kuvempunagar, Mysuru, Karnataka
                570009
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
              About The Cafe
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Authentic Karnataka Flavors Crafted For Families &amp; Morning Regulars.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#B6C4B8]">
            <p>
              Set along the bustling Saraswathipuram and Kuvempunagar stretch near Apollo
              Hospital, The Aigiri Cafe has earned a loyal following across Mysuru as a
              warm, dependable pure-vegetarian cafe and family restaurant.
            </p>
            <p>
              By preparing signature dosas, idlis, and traditional dishes exclusively with
              pure Nandini ghee alongside aromatic filter coffee, the kitchen brings
              timeless South Indian hospitality to quick morning stops and relaxed family
              dinners alike.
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
              Menu &amp; Dining
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Traditional Tiffins, Heritage Meals &amp; Filter Coffee.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SPECIALTIES.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#2D4234] bg-[#17231B] p-7 transition-colors hover:border-[#C89B54]"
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
              Why Guests Return
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Pure Ingredients, Warm Service &amp; Everyday Mysuru Value.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#2D4234] bg-[#0E1611] p-7"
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
                Guest Feedback
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Trusted Across 2,700+ Mysuru Reviews.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/30 bg-[#17231B] px-4 py-2.5 text-sm font-semibold text-[#F5EFE6]">
              <Star className="h-4 w-4 fill-[#C89B54] text-[#C89B54]" />
              <span>Verified Justdial &amp; Dineout Reviews</span>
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
      <section id="contact" className="bg-[#131E17] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C89B54]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Visit &amp; Inquiries
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#F5EFE6] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Dine With Us In Saraswathipuram, Mysuru.
            </h2>
            <p className="text-sm leading-relaxed text-[#B6C4B8]">
              Call the cafe directly for family table availability, morning tiffin
              pickups, or bulk South Indian catering orders across Mysuru.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#0E1611] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Cafe Location</p>
                  <p className="mt-1 leading-relaxed text-[#B6C4B8]">
                    Near Apollo Hospital, Saraswathipuram / Kuvempunagar, Mysuru,
                    Karnataka 570009
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#2D4234] bg-[#0E1611] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C89B54]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#F5EFE6]">Opening Hours</p>
                  <p className="mt-1 text-[#B6C4B8]">Daily: 7:00 AM – 10:30 PM</p>
                  <p className="text-[#92A696]">Pure Vegetarian · Approx. Rs. 800 for two</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+918861536905"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#C89B54] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#111A14] hover:bg-[#D9B170] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 88615 36905</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/35 bg-[#0E1611] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] hover:bg-[#17231B] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href="https://www.instagram.com/theaigiricafe/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#C89B54]/35 bg-[#0E1611] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F5EFE6] hover:bg-[#17231B] transition-colors"
                >
                  <span>Instagram (@theaigiricafe)</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C89B54]" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="The Aigiri Cafe"
              phone="+91 88615 36905"
              submitLabel="Request Table or Catering Inquiry"
              serviceOptions={[
                "Family Table Reservation",
                "Bulk Morning Tiffin / Breakfast Box",
                "Group Dining & Celebration",
                "Corporate South Indian Catering",
                "Takeaway Order Inquiry",
              ]}
              theme="botanical"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#C89B54]/20 py-8 text-center text-xs text-[#92A696]">
        <p>The Aigiri Cafe · Saraswathipuram &amp; Kuvempunagar, Mysuru 570009</p>
      </footer>
    </div>
  );
}
