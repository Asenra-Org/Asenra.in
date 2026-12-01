import type { Metadata } from "next";
import {
  ArrowUpRight,
  Compass,
  Layers,
  LayoutGrid,
  Lightbulb,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Design Innovation - Interior Designing Studio | Residential & Modular Interiors in Dhankawadi, Pune",
  description:
    "Design Innovation Interior Designing Studio near Bharati Vidyapeeth University, Dhankawadi, Pune crafts bespoke modular kitchens, full-home interiors, and commercial spaces.",
};

const SERVICES = [
  {
    code: "01",
    title: "Full-Home Residential Interiors",
    description:
      "End-to-end interior design and turnkey execution for apartments, duplexes, and family residences across Pune with balanced proportions and storage.",
  },
  {
    code: "02",
    title: "Custom Modular Kitchens",
    description:
      "Ergonomic L-shaped, U-shaped, and parallel modular kitchens built with moisture-resistant boards, soft-close channels, and durable finishes.",
  },
  {
    code: "03",
    title: "Bespoke Wardrobes & Furniture",
    description:
      "Floor-to-ceiling wardrobes, TV consoles, study desks, and custom carpentry crafted to maximize floor space without visual clutter.",
  },
  {
    code: "04",
    title: "Space Planning & 3D Visualization",
    description:
      "Detailed furniture layouts, elevation drawings, and material moodboards prepared before execution so every corner works seamlessly.",
  },
  {
    code: "05",
    title: "False Ceiling & Architectural Lighting",
    description:
      "Layered ambient, task, and cove lighting plans paired with clean POP and gypsum ceiling details for warm everyday living.",
  },
  {
    code: "06",
    title: "Commercial & Office Styling",
    description:
      "Functional workspace planning, reception branding, and durable commercial fitouts tailored for clinics, studios, and retail fronts.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Ruler,
    title: "Precision Space Planning",
    detail:
      "Every layout begins with accurate site measurements, circulation checks, and ergonomic clearances suited to modern Pune apartments.",
  },
  {
    icon: Layers,
    title: "Curated Materials & Hardware",
    detail:
      "Thoughtful pairing of laminates, veneers, stone surfaces, and long-life hardware built to handle daily Indian household use.",
  },
  {
    icon: Compass,
    title: "End-to-End Site Supervision",
    detail:
      "Coordinated carpentry, electrical, false ceiling, and finishing schedules managed closely from concept sign-off to final handover.",
  },
  {
    icon: ShieldCheck,
    title: "5.0-Star Pune Client Trust",
    detail:
      "Backed by a 5.0-star rating across 446+ verified ratings from homeowners and commercial clients across Dhankawadi and South Pune.",
  },
];

const CLIENT_REVIEWS = [
  {
    category: "Modular Kitchens & Carpentry",
    quote:
      "Homeowners commend Design Innovation for practical storage planning, neat carpentry finishes, and custom modular kitchens that fit tight floor plans.",
    source: "Pune Homeowner Review Summary",
  },
  {
    category: "Design Clarity & Execution",
    quote:
      "Clients highlight responsive communication from initial layout discussions through site execution near Bharati Vidyapeeth and Dhankawadi.",
    source: "Justdial & Magicpin Feedback",
  },
  {
    category: "5.0-Star Rated Studio",
    quote:
      "Holds a standout 5.0 out of 5 rating across 446+ online ratings for dependable interior design and residential transformation services.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Design+Innovation+Chaitanya+Classic+Chaitanya+Nagar+Dhankawadi+Pune";

export default function DesignInnovationStudioPage() {
  return (
    <div
      className="min-h-screen bg-[#F7F4EF] text-[#181615] antialiased selection:bg-[#A47E4F] selection:text-white"
      style={{ fontFamily: "var(--font-demo-jakarta), sans-serif" }}
    >
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#F7F4EF]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-2xl font-semibold tracking-tight text-[#181615]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Design Innovation
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#A47E4F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Interior Designing Studio · Dhankawadi, Pune
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-semibold uppercase tracking-[0.15em] text-[#5C544B] md:flex">
            <a href="#about" className="hover:text-[#181615] transition-colors">
              Studio
            </a>
            <a href="#services" className="hover:text-[#181615] transition-colors">
              Services
            </a>
            <a href="#why-us" className="hover:text-[#181615] transition-colors">
              Process
            </a>
            <a href="#reviews" className="hover:text-[#181615] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#181615] transition-colors">
              Consult
            </a>
          </nav>

          <a
            href="tel:+918380943356"
            className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-4 py-2.5 text-xs font-semibold text-[#F7F4EF] hover:bg-[#A47E4F] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 83809 43356</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#E5DFD5]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(164,126,79,0.14),_transparent_52%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#DDD5C9] bg-white px-4 py-1.5 text-xs font-medium text-[#5C544B]">
              <Star className="h-3.5 w-3.5 fill-[#A47E4F] text-[#A47E4F]" />
              <span>5.0 / 5 Rating · 446+ Ratings · Dhankawadi, Pune</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.06] tracking-tight text-[#181615] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Thoughtful Interiors Shaped Around{" "}
              <span className="italic text-[#A47E4F]">Everyday Living.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C544B] sm:text-lg">
              Based at Chaitanya Classic near Bharati Vidyapeeth University in
              Dhankawadi, Pune, Design Innovation delivers custom modular kitchens,
              tailored furniture, and full-home interior architecture built to endure.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-7 py-3.5 text-sm font-semibold text-[#F7F4EF] hover:bg-[#A47E4F] transition-colors"
              >
                <span>Book a Design Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+918380943356"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDD5C9] bg-white px-6 py-3.5 text-sm font-semibold text-[#181615] hover:bg-[#EFEAE1] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#A47E4F]" />
                <span>Call +91 83809 43356</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#E5DFD5] pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  5.0 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Client Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  446+
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Verified Ratings
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  Turnkey
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Design To Handover
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E5DFD5] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#EFEAE1] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#A47E4F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Studio Discipline
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#181615]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Core Interior Capabilities
                  </h2>
                </div>
                <LayoutGrid className="h-6 w-6 text-[#A47E4F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: LayoutGrid,
                    title: "Residential Space Architecture",
                    meta: "2BHK, 3BHK, duplex & bungalow layouts",
                  },
                  {
                    icon: Layers,
                    title: "Modular Kitchens & Wardrobes",
                    meta: "Tailored cabinetry & soft-close fittings",
                  },
                  {
                    icon: Lightbulb,
                    title: "Ceiling, Lighting & Decor",
                    meta: "Warm architectural lighting & styling",
                  },
                  {
                    icon: Sparkles,
                    title: "Commercial & Retail Fitouts",
                    meta: "Showrooms, offices & hospitality spaces",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-3.5 rounded-2xl border border-[#EFEAE1] bg-[#FAF8F5] px-4 py-3.5"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A47E4F]/15 text-[#A47E4F]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#181615]">{item.title}</p>
                        <p className="text-xs text-[#6E655B]">{item.meta}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E5DFD5] bg-[#F7F4EF] p-4 text-xs leading-relaxed text-[#5C544B]">
                Sr. No. 29, 32/B Wing, Chaitanya Classic, Chaitanya Nagar, Near Bharati
                Vidyapeeth University, Dhankawadi, Pune 411043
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
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              About Design Innovation
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Architectural Craft Grounded In Functional Storage & Clean Lines.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#5C544B]">
            <p>
              Serving Balaji Nagar, Chaitanya Nagar, Dhankawadi, and surrounding Pune
              neighborhoods, Design Innovation Interior Designing Studio bridges visual
              refinement with day-to-day practicality.
            </p>
            <p>
              Whether redesigning an existing apartment kitchen or planning full-home
              interiors for a new possession, the studio emphasizes space efficiency,
              durable material selection, tailored furniture detailing, and reliable
              site coordination from concept drawings to final finishing.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#E5DFD5] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Design & Execution Scope
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Comprehensive Interior Services Tailored To Your Floor Plan.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.code}
                className="rounded-2xl border border-[#E5DFD5] bg-white p-7 transition-colors hover:border-[#A47E4F]"
              >
                <span
                  className="text-xs font-semibold text-[#A47E4F]"
                  style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                >
                  /{service.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#181615]"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#6E655B]">
                  {service.description}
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
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Homeowners Choose Us
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Measured Planning, Clean Detailing & Accountable Delivery.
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
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A47E4F]/15 text-[#A47E4F]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-semibold text-[#181615]"
                      style={{ fontFamily: "var(--font-demo-serif), serif" }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6E655B]">{item.detail}</p>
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
                className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]"
                style={{ fontFamily: "var(--font-demo-mono), monospace" }}
              >
                Client Feedback
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                5.0 Stars Across 446+ Local Ratings In Pune.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#DDD5C9] bg-white px-4 py-2.5 text-sm font-semibold text-[#181615]">
              <Star className="h-4 w-4 fill-[#A47E4F] text-[#A47E4F]" />
              <span>Verified Magicpin & Justdial Profile</span>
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
                    className="text-xs font-semibold uppercase tracking-wider text-[#A47E4F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C544B]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#EFEAE1] pt-4 text-xs font-medium text-[#8C8276]">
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
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Schedule Site Visit
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Discuss Your Home Or Commercial Project.
            </h2>
            <p className="text-sm leading-relaxed text-[#6E655B]">
              Share your property type, locality, and timeline to arrange an in-studio
              discussion or an on-site measurement visit in Pune.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A47E4F]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#181615]">Studio Address</p>
                  <p className="mt-1 leading-relaxed text-[#6E655B]">
                    Sr. No. 29, 32/B Wing, Chaitanya Classic, Chaitanya Nagar, Near
                    Bharati Vidyapeeth University, Dhankawadi, Pune, Maharashtra 411043
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+918380943356"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#F7F4EF] hover:bg-[#A47E4F] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 83809 43356</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DDD5C9] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#181615] hover:bg-[#FAF8F5] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Design Innovation"
              phone="+91 83809 43356"
              submitLabel="Request Interior Consultation"
              serviceOptions={[
                "Full-Home Residential Interiors",
                "Custom Modular Kitchen",
                "Wardrobes & Custom Furniture",
                "Commercial / Office Fitout",
                "Home Renovation & False Ceiling",
              ]}
              theme="stone"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5DFD5] py-8 text-center text-xs text-[#8C8276]">
        <p>Design Innovation · Interior Designing Studio · Dhankawadi, Pune 411043</p>
      </footer>
    </div>
  );
}
