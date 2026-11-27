import type { Metadata } from "next";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  Phone,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import { DemoInquiryForm } from "@/components/demo/DemoInquiryForm";

export const metadata: Metadata = {
  title: "Preview Interior | Residential & Commercial Interior Design in Hinjawadi, Pune",
  description:
    "Preview Interior delivers bespoke residential, home office, and commercial interior design solutions from Streets of Europe, Hinjawadi Phase 1, Pune.",
};

const SERVICES = [
  {
    code: "01",
    title: "Residential Turnkey Interiors",
    description:
      "End-to-end apartment and villa transformations covering spatial planning, custom millwork, lighting design, and finishing.",
  },
  {
    code: "02",
    title: "Home Office & Executive Studios",
    description:
      "Ergonomic, acoustically balanced work-from-home environments tailored for Hinjawadi's technology professionals and founders.",
  },
  {
    code: "03",
    title: "Commercial & Workspace Fitouts",
    description:
      "Functional, brand-aligned office interiors engineered for modern teams across Rajiv Gandhi Infotech Park and West Pune.",
  },
  {
    code: "04",
    title: "Architectural Contracting",
    description:
      "Disciplined civil modifications, false ceiling geometry, electrical routing, and site execution under a single accountable team.",
  },
  {
    code: "05",
    title: "Modular Kitchens & Wardrobes",
    description:
      "Precision-fitted cabinetry, moisture-resistant hardware, and space-maximizing storage tailored to Indian urban layouts.",
  },
  {
    code: "06",
    title: "Interior Decoration & Styling",
    description:
      "Material curation, stone and veneer selection, soft furnishings, and architectural decor that unify every room.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: Ruler,
    title: "Precision Spatial Engineering",
    detail:
      "Every square foot in compact apartments and commercial suites is mapped for natural light, circulation, and storage.",
  },
  {
    icon: Layers,
    title: "Single-Point Turnkey Execution",
    detail:
      "Design conceptualization, architectural contracting, and final interior decoration handled seamlessly without fragmented vendors.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Client Trust in West Pune",
    detail:
      "Rated 5.0 out of 5 across 799+ client ratings for dependable site supervision, material finish, and clear communication.",
  },
  {
    icon: Compass,
    title: "Tailored for Modern Pune Living",
    detail:
      "Strategically based in Phase 1, Hinjawadi to serve residences, corporate workspaces, and mixed-use properties across Pune.",
  },
];

const REVIEW_THEMES = [
  {
    category: "Residential & Home Office Execution",
    quote:
      "Structured turnkey planning from layout conceptualization to handover, delivering refined finishes without constant follow-ups.",
    source: "Magicpin Client Feedback Summary",
  },
  {
    category: "Commercial Space Planning",
    quote:
      "Practical workspace zoning, clean material detailing, and responsive coordination tailored to modern office schedules.",
    source: "Pune Business Directory Highlight",
  },
  {
    category: "Material Quality & Detailing",
    quote:
      "Consistent 5.0-star recognition across 799+ local ratings for balanced aesthetics, durable hardware, and attentive site execution.",
    source: "Verified Local Rating Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Preview+Interior+Streets+of+Europe+Hinjawadi+Pune";

export default function PreviewInteriorPage() {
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
              className="text-2xl font-semibold tracking-tight text-[#181615]"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Preview Interior
            </span>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#7A6F63]">
              Hinjawadi · Pune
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
            href="tel:+918799952263"
            className="inline-flex items-center gap-2 rounded-full bg-[#181615] px-4 py-2.5 text-xs font-semibold tracking-wide text-[#F7F4EF] transition-colors hover:bg-[#A47E4F]"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 87999 52263</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="relative overflow-hidden border-b border-[#E5DFD5] pt-14 pb-20 md:pt-24 md:pb-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-3 rounded-full border border-[#DDD5C9] bg-white px-4 py-1.5 text-xs font-medium text-[#5C544B]">
              <Star className="h-3.5 w-3.5 fill-[#A47E4F] text-[#A47E4F]" />
              <span>5.0 Rating · 799+ Client Reviews · Hinjawadi Phase 1</span>
            </div>

            <h1
              className="text-5xl font-medium leading-[1.02] tracking-tight text-[#181615] sm:text-6xl lg:text-7xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Architectural Clarity for Modern Homes & Workspaces.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-[#5C544B] md:text-lg">
              Preview Interior designs and executes bespoke residential interiors,
              home-office environments, and commercial spaces from the heart of
              Rajiv Gandhi Infotech Park, Hinjawadi, Pune.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#181615] px-7 py-3.5 text-sm font-semibold text-[#F7F4EF] transition-colors hover:bg-[#A47E4F]"
              >
                <span>Book a Design Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFC5B7] bg-white px-7 py-3.5 text-sm font-semibold text-[#181615] transition-colors hover:border-[#181615]"
              >
                <span>Explore Capabilities</span>
              </a>
            </div>
          </div>

          {/* Architectural Blueprint Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl border border-[#DDD5C9] bg-[#181615] p-8 text-[#F7F4EF] shadow-2xl">
              <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#C8B294]">
                    Studio Overview
                  </p>
                  <p
                    className="mt-1 text-2xl font-medium"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    Turnkey Design & Contracting
                  </p>
                </div>
                <Building2 className="h-6 w-6 text-[#C8B294]" />
              </div>

              {/* Minimal SVG Architectural Elevation Diagram */}
              <div className="mb-8 rounded-2xl border border-white/10 bg-[#221F1D] p-5">
                <svg
                  viewBox="0 0 360 160"
                  className="w-full h-36"
                  aria-label="Architectural spatial grid diagram"
                >
                  <rect x="12" y="14" width="336" height="132" fill="none" stroke="#A47E4F" strokeOpacity="0.45" strokeWidth="1" />
                  <rect x="28" y="28" width="130" height="104" fill="#A47E4F" fillOpacity="0.08" stroke="#F7F4EF" strokeOpacity="0.35" strokeWidth="1" />
                  <rect x="172" y="28" width="160" height="58" fill="none" stroke="#F7F4EF" strokeOpacity="0.35" strokeWidth="1" />
                  <rect x="172" y="98" width="76" height="34" fill="#A47E4F" fillOpacity="0.16" stroke="#A47E4F" strokeWidth="1" />
                  <rect x="256" y="98" width="76" height="34" fill="none" stroke="#F7F4EF" strokeOpacity="0.35" strokeWidth="1" />
                  <line x1="93" y1="28" x2="93" y2="132" stroke="#A47E4F" strokeDasharray="3 3" strokeOpacity="0.6" />
                  <text x="38" y="48" fill="#C8B294" fontSize="9" letterSpacing="2">LIVING &amp; LOUNGE</text>
                  <text x="182" y="48" fill="#E6DFD5" fontSize="9" letterSpacing="2">EXECUTIVE HOME OFFICE</text>
                  <text x="180" y="119" fill="#C8B294" fontSize="8" letterSpacing="1.5">MILLWORK</text>
                </svg>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                <div>
                  <p className="text-2xl font-semibold text-white">5.0</p>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                    Client Rating
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">799+</p>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                    Reviews
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-semibold text-white">Pune</p>
                  <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                    Phase 1 Hub
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-[#E5DFD5] py-20 md:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
              About the Studio
            </p>
            <h2
              className="text-4xl font-medium leading-tight tracking-tight text-[#181615] md:text-5xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Crafted Spaces Built Around How You Live and Work.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 text-[#5C544B] leading-relaxed">
            <p className="text-base md:text-lg">
              Located at Streets of Europe in Hinjawadi Phase 1, Preview Interior
              partners with homeowners, corporate leaders, and commercial
              operators across Pune to transform bare concrete shells into
              cohesive, functional interiors.
            </p>
            <p className="text-base">
              By combining interior architecture, custom joinery, home-office
              ergonomics, and turnkey contracting under one roof, the studio
              eliminates guesswork between concept drawings and on-site
              craftsmanship.
            </p>
            <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A47E4F]">
                  Studio Location
                </p>
                <p className="mt-2 text-sm font-medium text-[#181615]">
                  Streets of Europe, Phase 1, Rajiv Gandhi Infotech Park, Hinjawadi, Pune
                </p>
              </div>
              <div className="rounded-2xl border border-[#E5DFD5] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#A47E4F]">
                  Social Showcase
                </p>
                <p className="mt-2 text-sm font-medium text-[#181615]">
                  Active project walkthroughs on Instagram &amp; YouTube (@preview.interior)
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="border-b border-[#E5DFD5] bg-white py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
                Capabilities
              </p>
              <h2
                className="mt-3 text-4xl font-medium tracking-tight text-[#181615] md:text-5xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Comprehensive Interior & Contracting Services
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#5C544B]">
              From single-room home office upgrades to complete residential and
              commercial turnkey fitouts across Pune.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.code}
                className="flex flex-col justify-between rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-7 transition-colors hover:border-[#A47E4F]"
              >
                <div>
                  <span
                    className="text-xs font-semibold tracking-[0.2em] text-[#A47E4F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    {service.code}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#181615]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5C544B]">
                    {service.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-[#E5DFD5] pt-4">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#181615] hover:text-[#A47E4F]"
                  >
                    <span>Request Estimate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="border-b border-[#E5DFD5] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
              Why Preview Interior
            </p>
            <h2
              className="mt-3 text-4xl font-medium tracking-tight text-[#181615] md:text-5xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Built on Accountability, Craft, and Client Confidence.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {DIFFERENTIATORS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex gap-5 rounded-2xl border border-[#E5DFD5] bg-white p-7"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F7F4EF] text-[#A47E4F]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#181615]">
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

      {/* Reviews / Testimonials */}
      <section id="reviews" className="border-b border-[#E5DFD5] bg-[#181615] py-20 text-[#F7F4EF] md:py-28">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C8B294]">
                Reputation & Client Feedback
              </p>
              <h2
                className="mt-3 text-4xl font-medium tracking-tight text-white md:text-5xl"
                style={{ fontFamily: "var(--font-demo-serif), serif" }}
              >
                Trusted Across 799+ Local Client Ratings
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-5 py-3">
              <div className="flex items-center gap-1 text-[#C8B294]">
                <Star className="h-4 w-4 fill-[#C8B294]" />
                <Star className="h-4 w-4 fill-[#C8B294]" />
                <Star className="h-4 w-4 fill-[#C8B294]" />
                <Star className="h-4 w-4 fill-[#C8B294]" />
                <Star className="h-4 w-4 fill-[#C8B294]" />
              </div>
              <span className="text-sm font-semibold text-white">5.0 / 5.0</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REVIEW_THEMES.map((review) => (
              <div
                key={review.category}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#221F1D] p-7"
              >
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C8B294]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{review.category}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#E6DFD5]">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <p className="mt-6 border-t border-white/10 pt-4 text-xs text-neutral-400">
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
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47E4F]">
              Start Your Project
            </p>
            <h2
              className="text-4xl font-medium tracking-tight text-[#181615] md:text-5xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Visit or Speak With Preview Interior
            </h2>
            <p className="text-sm leading-relaxed text-[#5C544B]">
              Schedule a site walk-through or floor-plan consultation for your
              home, apartment, or commercial office in Pune.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#A47E4F]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6F63]">
                    Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#181615]">
                    Streets of Europe, Phase 1, Rajiv Gandhi Infotech Park,
                    Hinjawadi, Pune, Maharashtra 411057
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[#A47E4F] hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#A47E4F]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6F63]">
                    Direct Phone
                  </p>
                  <a
                    href="tel:+918799952263"
                    className="mt-1 block text-base font-semibold text-[#181615] hover:text-[#A47E4F]"
                  >
                    +91 87999 52263
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#A47E4F]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6F63]">
                    Portfolio Channels
                  </p>
                  <div className="mt-1 flex flex-wrap gap-4 text-sm font-medium">
                    <a
                      href="https://www.instagram.com/preview.interior"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#181615] underline underline-offset-4 hover:text-[#A47E4F]"
                    >
                      Instagram (@preview.interior)
                    </a>
                    <a
                      href="https://www.youtube.com/@preview.interior"
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#181615] underline underline-offset-4 hover:text-[#A47E4F]"
                    >
                      YouTube (@preview.interior)
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Preview Interior"
              phone="+91 87999 52263"
              submitLabel="Request Interior Consultation"
              serviceOptions={[
                "Residential Turnkey Interiors",
                "Home Office & Executive Studio",
                "Commercial Office Fitout",
                "Modular Kitchen & Wardrobes",
                "Architectural Contracting",
              ]}
              theme="stone"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5DFD5] bg-[#EFEAE1] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-xs text-[#6E655B] sm:flex-row md:px-10">
          <span>Preview Interior · Hinjawadi, Pune, Maharashtra</span>
          <span>Design Preview Prepared by Asenra</span>
        </div>
      </footer>
    </div>
  );
}
