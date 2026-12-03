import type { Metadata } from "next";
import {
  ArrowUpRight,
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
    "Designit Interior Designer | Residential, Commercial & Turnkey Interiors in Bavdhan, Pune",
  description:
    "Designit Interior Designer (Designit Intratech Services) in Patil Nagar, Bavdhan, Pune delivers residential interiors, corporate office fit-outs, retail showrooms, modular kitchens, and 3D interior design.",
};

const SERVICES = [
  {
    code: "01",
    title: "Residential Home & Apartment Interiors",
    description:
      "End-to-end apartment and villa design covering spatial planning, custom woodwork, storage cabinetry, lighting layouts, and material selection.",
  },
  {
    code: "02",
    title: "Corporate Office & Glass Partition Fit-Outs",
    description:
      "Functional workstations, acoustic conference zones, modular glass partitions, and ergonomic office execution built on predictable timelines.",
  },
  {
    code: "03",
    title: "Retail, Salon & Play School Spaces",
    description:
      "Bespoke commercial interiors tailored for optical showrooms, retail stores, salons, clinics, resorts, and early-learning play schools.",
  },
  {
    code: "04",
    title: "Modular Kitchens & Custom Woodwork",
    description:
      "Precision-crafted modular kitchens, sliding wardrobes, TV units, and durable site carpentry engineered for everyday functionality.",
  },
  {
    code: "05",
    title: "2D Drafting & 3D Interior Visualization",
    description:
      "Detailed 2D floor plans, elevations, and photorealistic 3D design renders so homeowners and businesses preview every finish before execution.",
  },
  {
    code: "06",
    title: "False Ceiling, Cladding & Civil Decor",
    description:
      "Complete POP false ceiling work, architectural wall cladding panels, painting, and textured finishes managed under single-point supervision.",
  },
];

const DIFFERENTIATORS = [
  {
    icon: LayoutGrid,
    title: "Residential + Commercial Execution",
    detail:
      "From West Pune apartments to corporate offices, optical showrooms, salons, and play schools, every space is tailored to real usage.",
  },
  {
    icon: Ruler,
    title: "2D Drafting To Final Handover",
    detail:
      "Combines 3D design visualization, civil woodwork, modular partitions, false ceiling, and cladding under one accountable Bavdhan team.",
  },
  {
    icon: Compass,
    title: "Flexible Scheduling & Site Coordination",
    detail:
      "Clients highlight responsive consultations, transparent project estimates, and coordinated execution across Bavdhan, Kothrud, and Baner.",
  },
  {
    icon: ShieldCheck,
    title: "4.9-Star Rating On Justdial",
    detail:
      "Maintains a 4.9 out of 5 rating across nearly 40 verified customer reviews recognizing craftsmanship, finish quality, and prompt support.",
  },
];

const CLIENT_REVIEWS = [
  {
    category: "Craftsmanship & Woodwork",
    quote:
      "Clients consistently highlight clean carpentry finishing, practical modular storage planning, and reliable adherence to agreed layouts.",
    source: "Justdial Pune Review Summary",
  },
  {
    category: "Responsive Site Coordination",
    quote:
      "Homeowners and commercial clients in West Pune praise their flexible appointment scheduling and attentive communication from 3D concept to handover.",
    source: "Bavdhan Client Feedback",
  },
  {
    category: "4.9 Stars · Verified Pune Studio",
    quote:
      "Rated 4.9 out of 5 across verified Justdial reviews for residential interiors, office partitions, and specialized retail showrooms.",
    source: "Verified Directory Benchmark",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Designit+Interior+Designer+Atharava+Bliss+Patil+Nagar+Bavdhan+Pune";

export default function DesignitInteriorPage() {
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
              Designit Interior Designer
            </span>
            <span
              className="text-[10px] uppercase tracking-[0.22em] text-[#8E6A3F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Designit Intratech Services · Bavdhan · Pune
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
              Why Us
            </a>
            <a href="#reviews" className="hover:text-[#181615] transition-colors">
              Reviews
            </a>
            <a href="#contact" className="hover:text-[#181615] transition-colors">
              Consult
            </a>
          </nav>

          <a
            href="tel:+919890123735"
            className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-4 py-2.5 text-xs font-semibold text-[#FAF8F5] hover:bg-[#A47E4F] hover:text-white transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>+91 98901 23735</span>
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
              <span>4.9 / 5 Rating · Bavdhan Khurd, Pune · Residential &amp; Commercial</span>
            </div>

            <h1
              className="text-4xl font-semibold leading-[1.08] tracking-tight text-[#181615] sm:text-6xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Thoughtful{" "}
              <span className="italic text-[#8E6A3F]">Interior Architecture</span> &amp;
              Turnkey Fit-Outs In Pune.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C544B] sm:text-lg">
              Based at Atharava Bliss in Bavdhan, Designit Interior Designer (Designit
              Intratech Services) transforms homes, corporate offices, retail showrooms,
              and modular kitchens from 3D visualization through finished handover.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-7 py-3.5 text-sm font-semibold text-[#FAF8F5] hover:bg-[#A47E4F] hover:text-white transition-colors"
              >
                <span>Schedule Design Consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="tel:+918792499611"
                className="inline-flex items-center gap-2 rounded-xl border border-[#DDD5C9] bg-white px-6 py-3.5 text-sm font-semibold text-[#181615] hover:bg-[#F2EDE4] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#8E6A3F]" />
                <span>Call +91 87924 99611</span>
              </a>
            </div>

            <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-[#E5DFD5] pt-8">
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  4.9 / 5
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Justdial Rating
                </p>
              </div>
              <div>
                <p
                  className="text-2xl font-semibold text-[#181615] sm:text-3xl"
                  style={{ fontFamily: "var(--font-demo-serif), serif" }}
                >
                  2D &amp; 3D
                </p>
                <p className="mt-1 text-xs uppercase tracking-wider text-[#6E655B]">
                  Design To Build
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
                  Home &amp; Commercial
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex items-center">
            <div className="w-full rounded-3xl border border-[#E5DFD5] bg-white p-8 shadow-sm">
              <div className="flex items-center justify-between border-b border-[#EFEAE0] pb-5">
                <div>
                  <p
                    className="text-xs uppercase tracking-[0.2em] text-[#8E6A3F]"
                    style={{ fontFamily: "var(--font-demo-mono), monospace" }}
                  >
                    Studio Capabilities
                  </p>
                  <h2
                    className="mt-1 text-xl font-semibold text-[#181615]"
                    style={{ fontFamily: "var(--font-demo-serif), serif" }}
                  >
                    End-To-End Interior Delivery
                  </h2>
                </div>
                <Layers className="h-6 w-6 text-[#8E6A3F]" />
              </div>

              <div className="mt-6 space-y-4">
                {[
                  {
                    title: "Apartments, Villas & Modular Kitchens",
                    meta: "Bespoke residential layouts, wardrobes & site woodwork",
                  },
                  {
                    title: "Corporate Workspaces & Partitions",
                    meta: "Glass partitions, modular desks & complete office fit-outs",
                  },
                  {
                    title: "Showrooms, Salons & Play Schools",
                    meta: "Branded retail interiors designed for customer flow",
                  },
                  {
                    title: "False Ceiling, Cladding & 3D Renders",
                    meta: "Visualized upfront and executed by a single Pune team",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#EFEAE0] bg-[#FAF8F5] px-4 py-3.5"
                  >
                    <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6A3F]" />
                    <div>
                      <p className="text-sm font-semibold text-[#181615]">{item.title}</p>
                      <p className="mt-0.5 text-xs text-[#6E655B]">{item.meta}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 rounded-2xl border border-[#E5DFD5] bg-[#F5F1EA] p-4 text-xs leading-relaxed text-[#5C544B]">
                Atharava Bliss, Near Karnataka Bank, Patil Nagar, Bavdhan Khurd, Pune,
                Maharashtra 411021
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
              About Designit
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Practical Design Backed By Reliable Site Execution.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-[#5C544B]">
            <p>
              Operating from Patil Nagar in Bavdhan, Designit Interior Designer (Designit
              Intratech Services) bridges architectural aesthetics with practical on-site
              contracting across West Pune and commercial corridors.
            </p>
            <p>
              Whether designing a family apartment, modular kitchen, corporate office,
              optical showroom, or play school, the team manages 2D drafting, 3D interior
              renders, false ceilings, glass partitions, civil woodwork, and final surface
              finishing under one cohesive workflow.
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
              Design &amp; Contracting Services
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Tailored Interiors Across Homes, Offices &amp; Retail Spaces.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <div
                key={service.code}
                className="rounded-2xl border border-[#E5DFD5] bg-white p-7 transition-colors hover:border-[#A47E4F]"
              >
                <span
                  className="text-xs font-semibold text-[#8E6A3F]"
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
              className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6A3F]"
              style={{ fontFamily: "var(--font-demo-mono), monospace" }}
            >
              Why Choose Designit
            </p>
            <h2
              className="mt-3 text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Single-Point Accountability From Concept To Key Handover.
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
                    <p className="mt-2 text-sm leading-relaxed text-[#6E655B]">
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
                4.9 Stars Across Pune Interior &amp; Commercial Projects.
              </h2>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-[#E5DFD5] bg-white px-4 py-2.5 text-sm font-semibold text-[#181615]">
              <Star className="h-4 w-4 fill-[#A47E4F] text-[#A47E4F]" />
              <span>Verified Justdial Rating</span>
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
                <p className="mt-6 border-t border-[#EFEAE0] pt-4 text-xs font-medium text-[#6E655B]">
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
              Project Consultation
            </p>
            <h2
              className="text-3xl font-semibold tracking-tight text-[#181615] sm:text-4xl"
              style={{ fontFamily: "var(--font-demo-serif), serif" }}
            >
              Discuss Your Space With Designit In Bavdhan, Pune.
            </h2>
            <p className="text-sm leading-relaxed text-[#6E655B]">
              Call directly or submit your floor plan requirements to arrange a site
              walkthrough, 3D concept review, and transparent turnkey quotation.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6A3F]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#181615]">Studio Address</p>
                  <p className="mt-1 leading-relaxed text-[#6E655B]">
                    Atharava Bliss, Near Karnataka Bank, Patil Nagar, Bavdhan Khurd,
                    Pune, Maharashtra 411021
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-2xl border border-[#E5DFD5] bg-[#FAF8F5] p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#8E6A3F]" />
                <div className="text-sm">
                  <p className="font-semibold text-[#181615]">Direct Phone Lines</p>
                  <p className="mt-1 text-[#6E655B]">Primary: +91 98901 23735</p>
                  <p className="text-[#6E655B]">Alternate: +91 87924 99611</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="tel:+919890123735"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#181615] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#A47E4F] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>+91 98901 23735</span>
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E5DFD5] bg-white px-5 py-3 text-xs font-semibold uppercase tracking-wider text-[#181615] hover:bg-[#F5F1EA] transition-colors"
                >
                  <span>Open in Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <DemoInquiryForm
              businessName="Designit Interior Designer"
              phone="+91 98901 23735"
              submitLabel="Request Design Quote"
              serviceOptions={[
                "Residential Home / Apartment Interiors",
                "Modular Kitchen & Custom Woodwork",
                "Corporate Office & Glass Partitions",
                "Retail Showroom / Salon / Play School",
                "2D Drafting & 3D Interior Design",
              ]}
              theme="stone"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E5DFD5] py-8 text-center text-xs text-[#6E655B]">
        <p>Designit Interior Designer · Designit Intratech Services · Bavdhan, Pune</p>
      </footer>
    </div>
  );
}
