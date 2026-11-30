import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  Compass,
  Hammer,
  Layers,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title:
    "Indore Interior and Construction | Residential Interiors & Civil Works in Silicon City, Indore",
  description:
    "Indore Interior and Construction delivers residential and commercial interior design, modular kitchens, renovations, and civil construction in Silicon City, Rau, Indore.",
};

const SERVICES = [
  {
    code: "01",
    title: "Residential Interior Design",
    description:
      "End-to-end apartment, duplex, and bungalow interiors designed for practical storage, natural lighting, and clean visual balance.",
  },
  {
    code: "02",
    title: "Civil & Building Construction",
    description:
      "Structured residential and commercial civil contracting covering masonry, RCC execution, waterproofing, and site supervision.",
  },
  {
    code: "03",
    title: "Modular Kitchens & Wardrobes",
    description:
      "Precision-fitted kitchen cabinetry, soft-close hardware, and custom floor-to-ceiling wardrobes tailored to Indian homes.",
  },
  {
    code: "04",
    title: "Home & Office Renovation",
    description:
      "Full structural remodeling, tile and stone replacement, false ceilings, electrical rewiring, and modern facade upgrades.",
  },
  {
    code: "05",
    title: "Commercial Workspace Fitouts",
    description:
      "Functional retail showrooms, clinics, and office suites engineered for durability, circulation, and brand presence.",
  },
  {
    code: "06",
    title: "Turnkey Material & Styling Execution",
    description:
      "Single-team material procurement, veneer and laminate curation, paint finishes, and lighting installation under transparent timelines.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Hammer,
    title: "Integrated Design + Civil Execution",
    detail:
      "No handoff friction between civil contractors and interior decorators—structural and aesthetic work move under one accountable team.",
  },
  {
    icon: Ruler,
    title: "Precision Site Supervision",
    detail:
      "Active project oversight across Silicon City, Rau, and Indore ensures accurate measurements, clean joints, and consistent workmanship.",
  },
  {
    icon: ShieldCheck,
    title: "4.8-Star Local Client Trust",
    detail:
      "Rated 4.8 to 4.9 out of 5 across 70+ Justdial reviews and 31+ Magicpin ratings for responsive service and reliable execution.",
  },
  {
    icon: Compass,
    title: "Tailored For Growing South Indore",
    detail:
      "Centrally based in Adinath Apartment, Silicon City near IPS College to serve new residential townships and commercial hubs.",
  },
];

const REVIEW_HIGHLIGHTS = [
  {
    category: "Turnkey Interior & Civil Delivery",
    quote:
      "Clients highlight strong structural and design capability, smooth execution across renovation stages, and dependable workmanship.",
    source: "Justdial Client Feedback Summary",
  },
  {
    category: "Responsive Local Coordination",
    quote:
      "Recognized across Silicon City and Rau for responsive communication, clear site updates, and practical modular solutions.",
    source: "Magicpin & Local Directory Reviews",
  },
  {
    category: "High Verified Satisfaction",
    quote:
      "Consistent 4.8 to 4.9 star reputation across 70+ local reviews for residential interiors, renovations, and civil construction.",
    source: "Verified Directory Rating Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Indore+Interior+and+Construction+Adinath+Apartment+Silicon+City+Indore";

export default function IndoreInteriorConstructionPage() {
  return (
    <div
      className="min-h-screen bg-[#F7F4EF] text-[#181615] antialiased selection:bg-[#A47E4F] selection:text-white"
      style={{ fontFamily: "var(--font-demo-sans), sans-serif" }}
    >
      {/* Navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E5DFD5] bg-[#F7F4EF]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex flex-col">
            <span
              className="text-xl font-semibold tracking-tight text-[#181615] sm:text-2xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Indore Interior & Construction
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#7A6F63]">
              Silicon City · Rau · Indore
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs font-medium uppercase tracking-[0.16em] text-[#5C544B] md:flex">
            <a href="#about" className="hover:text-[#181615] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#181615] transition-colors">
              Services
            </a>
            <a href="#why-us" className="hover:text-[#181615] transition-colors">
              Why Us
            </a>
            <a href="#reviews" className="hover:text-[#181615] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#181615] transition-colors">
              Contact
            </a>
          </nav>

          <a
            href="tel:+919131741957"
            className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-4 py-2.5 text-xs font-semibold text-[#F7F4EF] hover:bg-[#A47E4F] hover:text-white transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 91317 41957</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="border-b border-[#E5DFD5]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-20 md:px-10 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#DDD5C9] bg-white px-4 py-1.5 text-xs font-medium text-[#5C544B]">
              <Star className="h-3.5 w-3.5 fill-[#A47E4F] text-[#A47E4F]" />
              <span>4.8 / 5 Rating · 70+ Reviews · Silicon City, Indore</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#181615] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Thoughtful Interiors & Civil Craft For{" "}
              <span className="italic text-[#A47E4F]">Indore Homes.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C544B] sm:text-lg">
              Based in Silicon City near IPS College, Indore Interior and Construction
              delivers residential interiors, modular kitchens, full renovations, and civil
              building construction under one accountable execution team.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-7 py-3.5 text-sm font-semibold text-[#F7F4EF] hover:bg-[#A47E4F] hover:text-white transition-colors"
              >
                <span>Schedule a Site Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+919131741957"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDD5C9] bg-white px-6 py-3.5 text-sm font-semibold text-[#181615] hover:border-[#A47E4F] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#A47E4F]" />
                <span>Call +91 91317 41957</span>
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#E5DFD5] pt-8 max-w-xl">
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4.8 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#7A6F63]">
                  70+ Client Reviews
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  Turnkey
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#7A6F63]">
                  Design + Civil Works
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  Indore
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#7A6F63]">
                  Silicon City & Rau
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E5DFD5] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#EFEAE2] pb-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A47E4F]">
                    Execution Scope
                  </p>
                  <h2
                    className="mt-1 text-2xl font-semibold text-[#181615]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    From Structure To Styling
                  </h2>
                </div>
                <Building2 className="h-6 w-6 text-[#A47E4F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    icon: Hammer,
                    title: "Civil Construction & Remodeling",
                    desc: "Structural works, flooring, electrical & plumbing",
                  },
                  {
                    icon: Layers,
                    title: "Modular Kitchens & Wardrobes",
                    desc: "Custom millwork & durable hardware fittings",
                  },
                  {
                    icon: Ruler,
                    title: "False Ceiling & Lighting",
                    desc: "Clean architectural geometry & layered illumination",
                  },
                  {
                    icon: Compass,
                    title: "Commercial Fitouts",
                    desc: "Offices, clinics & retail spaces across Indore",
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-start gap-3.5 rounded-2xl border border-[#EFEAE2] bg-[#FAF8F5] p-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#A47E4F]/15 text-[#A47E4F]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#181615]">{item.title}</p>
                        <p className="mt-0.5 text-xs text-[#6E655B]">{item.desc}</p>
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
      <section id="about" className="border-b border-[#E5DFD5] py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
              About The Practice
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Practical Design Backed By Solid Civil Execution.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#5C544B]">
            <p>
              Operating from 317A, Adinath Apartment in Silicon City, Indore Interior and
              Construction bridges the gap between architectural aesthetics and dependable
              on-site contracting.
            </p>
            <p>
              Homeowners and commercial property owners across Rau, Silicon City, and Indore
              rely on the team for complete interior makeovers, custom modular carpentry,
              renovations, and ground-up civil works managed with transparent communication.
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#E5DFD5] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
              Core Capabilities
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Interior & Construction Services Under One Roof.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.code}
                className="rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-7 transition-colors hover:border-[#A47E4F]"
              >
                <span className="text-xs font-semibold tracking-widest text-[#A47E4F]">
                  {service.code}
                </span>
                <h3
                  className="mt-3 text-xl font-semibold text-[#181615]"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5C544B]">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#E5DFD5] py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
              Why Work With Us
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Accountable Contracting With Refined Finishes.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#E5DFD5] bg-white p-7 shadow-xs"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#A47E4F]/12 text-[#A47E4F]">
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
      <section id="reviews" className="border-b border-[#E5DFD5] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
                Client Feedback
              </p>
              <h2
                className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Trusted Across Silicon City & Indore.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E5DFD5] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#181615]">
              <Star className="h-4 w-4 fill-[#A47E4F] text-[#A47E4F]" />
              <span>4.8 / 5 Across 70+ Reviews</span>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_HIGHLIGHTS.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-7"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#A47E4F]">
                    {review.category}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#3D3731]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-[#E5DFD5] pt-4 text-xs font-medium text-[#7A6F63]">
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
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
              Start A Project
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Discuss Your Interior Or Construction Brief.
            </h2>
            <p className="text-sm leading-relaxed text-[#5C544B]">
              Call our Silicon City office directly or send your project requirements below
              to arrange a site visit and estimate.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DFD5] bg-white p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A47E4F]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#181615]">Studio Address</p>
                  <p className="mt-1 leading-relaxed text-[#6E655B]">
                    317A, Adinath Apartment, Silicon City, Rau, Indore, Madhya Pradesh
                    452012
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919131741957"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-5 py-3 text-xs font-semibold text-[#F7F4EF] hover:bg-[#A47E4F] hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 91317 41957</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#DDD5C9] bg-white px-5 py-3 text-xs font-semibold text-[#181615] hover:border-[#A47E4F] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Indore Interior and Construction"
              phone="+91 91317 41957"
              submitLabel="Request Site Visit & Estimate"
              serviceOptions={[
                "Full Home Interior Design",
                "Civil & Building Construction",
                "Modular Kitchen & Wardrobes",
                "Home or Office Renovation",
              ]}
              theme="stone"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5DFD5] bg-white py-8 text-center text-xs text-[#7A6F63]">
        <p>Indore Interior and Construction · Silicon City, Rau, Indore 452012</p>
      </footer>
    </div>
  );
}
