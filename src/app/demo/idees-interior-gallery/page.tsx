import type { Metadata } from "next";
import {
  ArrowUpRight,
  Clock,
  Compass,
  Layers,
  LayoutGrid,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Idees Interior Gallery | Architectural Hardware, Veneers & Laminates Showroom in Surat",
  description:
    "Idees Interior Gallery on Udhna-Magdalla Road near Sosyo Circle, Surat showcases 6,000+ interior products across 6,500 sq. ft. including Hettich, Dorset & Enox hardware, veneers, laminates, and wardrobe systems.",
};

const COLLECTIONS = [
  {
    code: "01",
    title: "Architectural & Furniture Hardware",
    description:
      "Authorized display of precision hinges, soft-close channels, handles, and fittings from leading brands including Hettich, Dorset, and Enox.",
  },
  {
    code: "02",
    title: "Designer Veneers & Laminates",
    description:
      "Curated textures, natural wood veneers, decorative laminates, and surface finishes ready for tactile side-by-side project selection.",
  },
  {
    code: "03",
    title: "Acrylic & ACP Interior Sheets",
    description:
      "High-gloss acrylic panels, metallic accents, and architectural cladding surfaces tailored for modern kitchens, wardrobes, and commercial lobbies.",
  },
  {
    code: "04",
    title: "Sliding Wardrobe & Storage Systems",
    description:
      "Smooth-gliding wardrobe tracks, aluminum profiles, and modular organizer hardware engineered for space-efficient residential interiors.",
  },
  {
    code: "05",
    title: "Digital Locks & Smart Access",
    description:
      "Modern biometric, keypad, and smart door lock hardware combining residential security with sleek architectural styling.",
  },
  {
    code: "06",
    title: "Architect & Homeowner Material Advisory",
    description:
      "Dedicated showroom specialists helping Surat architects, contractors, and homeowners compare finishes, hardware specs, and budgets in one visit.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: LayoutGrid,
    title: "6,500 Sq. Ft. Experiential Showroom",
    detail:
      "Expansive multi-zone display gallery near Sosyo Circle allowing clients to inspect textures, hardware motion, and large sheet samples firsthand.",
  },
  {
    icon: Layers,
    title: "6,000+ Curated Interior Products",
    detail:
      "A comprehensive one-stop catalog spanning Hettich, Dorset, and Enox fittings, veneers, laminates, acrylic sheets, and digital locks.",
  },
  {
    icon: Ruler,
    title: "Built For Architects & Homeowners",
    detail:
      "Cooperative, knowledgeable showroom staff support full specification walk-throughs for villas, apartments, and commercial offices across Surat.",
  },
  {
    icon: ShieldCheck,
    title: "Competitive Pricing & 148+ Local Ratings",
    detail:
      "Trusted across 148+ Magicpin and Justdial reviews (4.4/5) for genuine branded fittings, wide material variety, and transparent pricing.",
  },
];

const CLIENT_REVIEWS = [
  {
    category: "Unmatched Material Variety",
    quote:
      "Visitors praise the spacious 6,500 sq. ft. gallery as a true one-stop destination in Surat for branded fittings, decorative laminates, and veneers.",
    source: "Magicpin Showroom Review Summary",
  },
  {
    category: "Cooperative Staff & Fair Pricing",
    quote:
      "Customers and interior contractors highlight polite, helpful staff guidance during selection and reasonable rates across genuine architectural brands.",
    source: "Surat Buyer Feedback",
  },
  {
    category: "4.4 Stars · 148+ Verified Ratings",
    quote:
      "Consistently rated 4.4 out of 5 across 148+ local ratings on Justdial and Magicpin for organized product displays and dependable availability.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Idees+Interior+Gallery+Navjivan+Industrial+Estate+Sosyo+Circle+Udhna+Surat";

export default function IdeesInteriorGalleryPage() {
  return (
    <div
      className="min-h-screen bg-[#FAF8F5] text-[#181615] antialiased selection:bg-[#A47E4F] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#FAF8F5]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#181615]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Idees Interior Gallery
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#8E6A3F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Udhna–Magdalla Road · Sosyo Circle · Surat
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#5C544B] md:flex">
            <a href="#about" className="hover:text-[#181615] transition-colors">
              Showroom
            </a>
            <a href="#services" className="hover:text-[#181615] transition-colors">
              Collections
            </a>
            <a href="#why-us" className="hover:text-[#181615] transition-colors">
              Why Us
            </a>
            <a href="#reviews" className="hover:text-[#181615] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#181615] transition-colors">
              Visit
            </a>
          </nav>

          <a
            href="tel:+919687831314"
            className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-4 py-2.5 text-xs font-semibold text-[#F7F4EF] hover:bg-[#A47E4F] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 96878 31314</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#E5DFD5]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(164,126,79,0.12),_transparent_55%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#DDD5C9] bg-white px-4 py-1.5 text-xs font-medium text-[#5C544B]">
              <Star className="h-3.5 w-3.5 fill-[#A47E4F] text-[#A47E4F]" />
              <span>4.4 / 5 Rating · 148+ Reviews · 6,500 Sq. Ft. Gallery · Surat</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.06] tracking-tight text-[#181615] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              6,000+ Architectural Surfaces &amp;{" "}
              <span className="italic text-[#8E6A3F]">Hardware Fittings</span> In Surat.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C544B] sm:text-lg">
              Located near Sosyo Circle on Udhna-Magdalla Road, Idees Interior Gallery is
              Surat&apos;s 6,500 sq. ft. destination for Hettich, Dorset, and Enox
              architectural hardware, designer veneers, laminates, acrylic sheets, and
              digital locks.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-7 py-3.5 text-sm font-semibold text-[#F7F4EF] hover:bg-[#A47E4F] transition-colors"
              >
                <span>Schedule a Showroom Visit</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919687831314"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDD5C9] bg-white px-6 py-3.5 text-sm font-semibold text-[#181615] hover:bg-[#F3EEE6] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#A47E4F]" />
                <span>Call +91 96878 31314</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#E5DFD5] pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  6,500
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Sq. Ft. Display
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  6,000+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Interior Products
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  148+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Verified Ratings
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E5DFD5] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#EFEAE2] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#8E6A3F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Gallery Directory
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#181615]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Featured Categories
                  </h2>
                </div>
                <Compass className="h-6 w-6 text-[#A47E4F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Hettich, Dorset & Enox Hardware",
                    meta: "Architectural fittings, hinges & soft-close mechanisms",
                  },
                  {
                    title: "Veneers, Laminates & Acrylic Sheets",
                    meta: "Large-format surface displays for residential & commercial specs",
                  },
                  {
                    title: "Sliding Wardrobe Systems",
                    meta: "Space-saving modular storage & smooth-glide tracks",
                  },
                  {
                    title: "Digital Locks & Smart Fittings",
                    meta: "Keyless security & contemporary door hardware",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#EFEAE2] bg-[#FAF8F5] px-4 py-3.5"
                  >
                    <p className="text-sm font-semibold text-[#181615]">{item.title}</p>
                    <p className="mt-0.5 text-xs text-[#6E655B]">{item.meta}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E5DFD5] bg-[#F4EFE7] p-4 text-xs leading-relaxed text-[#5C544B]">
                25, 26, Navjivan Industrial Estate, Cross Road BRTS Road, Near Sosyo
                Circle, Udhna, Surat, Gujarat
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#E5DFD5] bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6A3F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              About The Gallery
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Surat&apos;s One-Stop Material Destination For Designers &amp; Homeowners.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#5C544B]">
            <p>
              Spanning 6,500 square feet near Unique Hospital and Sosyo Circle along the
              Udhna-Magdalla BRTS corridor, Idees Interior Gallery eliminates the need to
              source hardware, veneers, and surface finishes from multiple vendors across
              Surat.
            </p>
            <p>
              With over 6,000 displayed products and genuine architectural fittings from
              Hettich, Dorset, and Enox, our showroom helps interior designers,
              architects, turnkey contractors, and homeowners evaluate materials side by
              side with informed guidance.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#E5DFD5] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6A3F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Product Collections
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Hardware, Surfaces &amp; Architectural Systems In Stock.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#E5DFD5] bg-white p-7 transition-colors hover:border-[#A47E4F]"
              >
                <span
                  className="text-xs font-semibold text-[#8E6A3F]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{item.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#181615]"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C544B]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#E5DFD5] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6A3F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Choose Idees Interior Gallery
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Scale, Authenticity &amp; Guided Material Selection.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A47E4F]/15 text-[#8E6A3F]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#181615]"
                      style={{ fontFamily: "var(--font-demo-serif), serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C544B]">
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
      <section id="reviews" className="border-b border-[#E5DFD5] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6A3F]"
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                Client Reviews
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                4.4 Stars Across 148+ Verified Surat Ratings.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E5DFD5] bg-white px-4 py-2.5 text-sm font-semibold text-[#181615]">
              <Star className="h-4 w-4 fill-[#A47E4F] text-[#A47E4F]" />
              <span>Verified Justdial &amp; Magicpin Reviews</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-white p-7"
              >
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider text-[#8E6A3F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C544B]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#EFEAE2] pt-4 text-xs font-medium text-[#6E655B]">
                  {review.source}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6A3F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Showroom Inquiry
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Visit Idees Interior Gallery Near Sosyo Circle, Surat.
            </h2>
            <p className="text-sm leading-relaxed text-[#5C544B]">
              Call our showroom desk or book a material selection walkthrough for
              architectural hardware, veneers, laminates, or residential project quotes.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A47E4F]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#181615]">Showroom Address</p>
                  <p className="mt-1 leading-relaxed text-[#5C544B]">
                    25, 26, Navjivan Industrial Estate, Cross Road BRTS Road, Near
                    Unique Hospital, Near Sosyo Circle, Laxmi Nagar, Udhna-Magdalla Road,
                    Surat, Gujarat 395001
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#A47E4F]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#181615]">Showroom Hours</p>
                  <p className="mt-1 text-[#5C544B]">Mon – Sat: 10:00 AM – 8:00 PM</p>
                  <p className="text-[#6E655B]">Call +91 96878 31314 for appointments</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919687831314"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F7F4EF] hover:bg-[#A47E4F] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 96878 31314</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5DFD5] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#181615] hover:bg-[#FAF8F5] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Idees Interior Gallery"
              phone="+91 96878 31314"
              submitLabel="Request Showroom Walkthrough"
              serviceOptions={[
                "Architectural Hardware (Hettich / Dorset / Enox)",
                "Veneers, Laminates & Acrylic Sheets",
                "Sliding Wardrobe Systems",
                "Digital Locks & Smart Access",
                "Architect / Bulk Project Quotation",
              ]}
              theme="stone"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5DFD5] py-8 text-center text-xs text-[#6E655B]">
        <p>Idees Interior Gallery · Udhna-Magdalla Road, Near Sosyo Circle, Surat, Gujarat</p>
      </footer>
    </div>
  );
}
